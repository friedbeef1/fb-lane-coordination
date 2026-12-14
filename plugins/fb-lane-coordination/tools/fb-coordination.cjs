'use strict';

// The default delivery core records scope, exclusive claims and observable facts.
// Native task execution and the existing cross-project resource guard stay external.
const fs = require('node:fs');
const path = require('node:path');
const DISPOSITIONS = new Set(['Include now', 'Blocked', 'Deferred', 'Duplicate', 'Rejected', 'Superseded']);
function required(value, label) {
  if (typeof value !== 'string' || !value.trim() || value.length > 2048) throw new Error(`${label} proof/reference required`);
  return value.trim();
}
function scopePath(root, value) {
  required(value, 'scope path');
  if (path.isAbsolute(value) || value.includes('\\') || value.split('/').some(p => ['..', '.', '.git', ''].includes(p))) throw new Error('Unsafe scope path');
  let current = root;
  for (const part of value.split('/')) {
    current = path.join(current, part);
    try { if (fs.lstatSync(current).isSymbolicLink()) throw new Error('Scope path crosses a symbolic link'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  // Conservative on case-sensitive volumes; avoids aliases on default macOS APFS.
  return value.normalize('NFC').toLowerCase();
}
function overlaps(a, b) {
  return (a.paths || []).some(x => (b.paths || []).some(y => x === y || x.startsWith(`${y}/`) || y.startsWith(`${x}/`)))
    || (a.resources || []).some(x => (b.resources || []).includes(x));
}
function validateSlice(slice, task, context) {
  if (!slice || slice.task !== task || !/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/.test(task)
    || ['constructor', 'prototype', '__proto__'].includes(task)) throw new Error('Invalid selected task');
  required(slice.owner, 'slice owner'); required(slice.digest, 'selected evidence');
  if (!Array.isArray(slice.paths) || !slice.paths.length
    || JSON.stringify(slice.paths) !== JSON.stringify([...new Set(slice.paths.map(p => scopePath(context.root, p)))])) throw new Error('Invalid selected scope');
  if (!Array.isArray(slice.resources) || slice.resources.some(r => typeof r !== 'string' || !/^[a-z0-9][a-z0-9_.:-]{0,99}$/.test(r))
    || !Array.isArray(slice.dependencies) || slice.dependencies.some(id => typeof id !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/.test(id))) throw new Error('Invalid selected resource/dependency');
}
function readState(file, context) {
  if (!fs.existsSync(file)) return { version: 2, projectId: context.projectId, productTaskId: context.productTaskId, selection: {}, claims: {} };
  try {
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 1024 * 1024) throw new Error();
    const state = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (state.version !== 2 || state.projectId !== context.projectId || state.productTaskId !== context.productTaskId
      || !state.selection || !state.claims || Array.isArray(state.claims) || Array.isArray(state.selection)) throw new Error();
    for (const [task, slice] of Object.entries(state.selection)) validateSlice(slice, task, context);
    for (const [task, claim] of Object.entries(state.claims)) {
      if (!claim || typeof claim.holding !== 'boolean' || !Array.isArray(claim.paths) || !Array.isArray(claim.resources)
        || !['assigned', 'dispatched', 'running', 'blocked', 'completed', 'retired'].includes(claim.status)
        || claim.task !== task || !Object.hasOwn(state.selection, task)
        || (['assigned', 'dispatched', 'running'].includes(claim.status) && !claim.holding)
        || (['completed', 'retired'].includes(claim.status) && claim.holding)) throw new Error();
      const selected = state.selection[task];
      for (const key of ['task', 'owner', 'paths', 'resources', 'digest', 'handoff', 'dependencies']) {
        if (JSON.stringify(claim[key]) !== JSON.stringify(selected[key])) throw new Error();
      }
      if (claim.status === 'dispatched' && (claim.dispatchOutcome !== 'accepted' || !claim.receiptRef)) throw new Error();
      if (claim.status === 'blocked' && (!claim.receiptRef || !['rejected', 'unknown'].includes(claim.dispatchOutcome)
        || claim.holding !== (claim.dispatchOutcome === 'unknown'))) throw new Error();
      if (claim.status === 'running' && (!claim.jobRef || !claim.startEvidenceRef)) throw new Error();
      if (['completed', 'retired'].includes(claim.status) && (!claim.terminalRef || !claim.evidenceRef)) throw new Error();
      if (claim.status === 'completed' && !claim.candidateRef) throw new Error();
    }
    return state;
  } catch { throw new Error('Invalid coordination state; preserve and reconcile it before mutation'); }
}
function coordinate(event, context) {
  if (!event || !context || !context.projectId || !context.productTaskId || !path.isAbsolute(context.root) || !path.isAbsolute(context.directory)) throw new Error('Verified project context required');
  const file = path.join(context.directory, 'fb-delivery-v2.json');
  if (event.type === 'preview') return { queue: context.candidates, empty: context.candidates.length === 0, executes: false };
  if (event.type === 'status') return readState(file, context);
  if (event.actor !== context.productTaskId) throw new Error('Only the exact project Product task may coordinate execution');
  const lock = path.join(context.directory, 'fb-delivery-v2.lock');
  let descriptor;
  try { descriptor = fs.openSync(lock, 'wx', 0o600); }
  catch (error) { if (error.code === 'EEXIST') throw new Error('Coordination transaction busy; never steal an unresolved lock'); throw error; }
  const temporary = `${file}.${process.pid}.tmp`;
  let temporaryOwned = false;
  try {
    const state = readState(file, context);
    let result;
    if (event.type === 'select') {
      if (event.intent !== '$bfm') throw new Error('Explicit user BFM invocation required; passive delivery stays queued');
      required(event.invocationRef, 'user invocation'); required(event.briefRef, 'Product brief');
      const retained = Object.fromEntries(Object.entries(state.claims).filter(([, c]) => c.holding));
      const candidates = context.candidates;
      if (!event.dispositions || candidates.some(c => !DISPOSITIONS.has(event.dispositions[c.task]))
        || Object.keys(event.dispositions).some(id => !candidates.some(c => c.task === id))) throw new Error('Every candidate needs one disposition');
      const included = candidates.filter(c => event.dispositions[c.task] === 'Include now');
      if (included.some(c => c.status !== 'ready')) throw new Error('Only ready, supported inputs may be included');
      if (included.length && context.executionAllowed !== true) throw new Error('Existing authority, dependency or safety gate blocks execution');
      const slices = event.slices || [];
      if (slices.some(s => !included.some(c => c.task === s.task)) || included.some(c => slices.filter(s => s.task === c.task).length !== 1)) throw new Error('Each included task requires exactly one owned slice');
      const selection = {};
      for (const slice of slices) {
        if (typeof slice.task !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/.test(slice.task)
          || ['constructor', 'prototype', '__proto__'].includes(slice.task)) throw new Error('Invalid task identity');
        required(slice.owner, 'slice owner');
        if (!Array.isArray(slice.paths) || !slice.paths.length) throw new Error('Every source slice needs explicit scope paths');
        const resources = slice.resources || [];
        if (!Array.isArray(resources) || resources.some(r => typeof r !== 'string' || !/^[a-z0-9][a-z0-9_.:-]{0,99}$/.test(r))) throw new Error('Invalid resource scope');
        const candidate = included.find(c => c.task === slice.task);
        selection[slice.task] = { task: slice.task, owner: slice.owner, paths: [...new Set(slice.paths.map(p => scopePath(context.root, p)))], resources: [...new Set(resources)], digest: candidate.digest,
          handoff: candidate.handoff, dependencies: [...(candidate.dependencies || [])] };
        validateSlice(selection[slice.task], slice.task, context);
      }
      if (Object.values(selection).some(slice => Object.values(retained).some(c => c.task === slice.task || overlaps(slice, c)))) {
        throw new Error('Unretired execution owns overlapping work; retain its claim until actual terminal evidence');
      }
      state.selection = { ...Object.fromEntries(Object.keys(retained).map(id => [id, state.selection[id]])), ...selection };
      state.claims = retained;
      state.invocationRef = event.invocationRef; state.briefRef = event.briefRef; state.dispositions = event.dispositions;
      result = { selected: Object.keys(selection), retainedOwners: Object.keys(retained), executionStarted: false };
    } else if (event.type === 'reserve') {
      const slice = Object.hasOwn(state.selection, event.task) ? state.selection[event.task] : null;
      if (!slice) throw new Error('Task is outside Product-selected scope');
      if (state.claims[event.task]) throw new Error('Task already claimed; inspect its actual state instead of dispatching twice');
      if (!context.candidates.some(c => c.task === event.task && c.status === 'ready' && c.digest === slice.digest)) throw new Error('Selected handoff changed; refresh Product scope');
      if (context.executionAllowed !== true) throw new Error('Current execution gate blocks reservation');
      if (slice.dependencies.some(id => state.claims[id]?.status !== 'completed' && !(context.completedTasks || []).includes(id))) {
        throw new Error('Dependency completion is required before this slice starts');
      }
      const currentClaims = Object.values(state.claims).filter(c => c.holding);
      const external = (context.activeLocks || []).map(c => ({ ...c, paths: (c.paths || []).map(p => scopePath(context.root, p)) }));
      if ([...currentClaims, ...external].some(c => overlaps(slice, c))) throw new Error('Writer/resource conflict; retain ownership and sequence this slice');
      if (slice.resources.length) {
        const admission = context.resourceAdmission;
        if (!admission || !admission.proofRef || !(admission.expiresAt > context.now)
          || !slice.resources.every(r => admission.resources?.includes(r))) throw new Error('Current existing resource admission required');
      }
      result = state.claims[event.task] = { ...slice, status: 'assigned', holding: true };
    } else {
      const claim = Object.hasOwn(state.claims, event.task) ? state.claims[event.task] : null;
      if (!claim || !claim.holding) throw new Error('No active owned claim');
      if (event.type === 'dispatch') {
        if (claim.status !== 'assigned') throw new Error('Dispatch already attempted; inspect outcome before any retry');
        required(event.receiptRef, 'dispatch');
        if (!['accepted', 'rejected', 'unknown'].includes(event.outcome)) throw new Error('Unknown dispatch outcome');
        claim.status = event.outcome === 'accepted' ? 'dispatched' : 'blocked';
        claim.holding = event.outcome !== 'rejected';
        claim.dispatchOutcome = event.outcome; claim.receiptRef = event.receiptRef;
      } else if (event.type === 'start') {
        if (!['assigned', 'dispatched'].includes(claim.status)) throw new Error('Blocked/unknown dispatch cannot become running without reconciliation');
        claim.jobRef = required(event.jobRef, 'actual job'); claim.startEvidenceRef = required(event.evidenceRef, 'start'); claim.status = 'running';
      } else if (event.type === 'finish') {
        required(event.terminalRef, 'actual terminal');
        if (claim.status !== 'running') throw new Error('Completion needs an actual running job and terminal proof');
        claim.candidateRef = required(event.candidateRef, 'candidate'); claim.evidenceRef = required(event.evidenceRef, 'completion');
        claim.terminalRef = event.terminalRef; claim.status = 'completed'; claim.holding = false;
      } else if (event.type === 'retire') {
        claim.terminalRef = required(event.terminalRef, 'actual terminal/cancellation');
        claim.evidenceRef = required(event.evidenceRef, 'retirement'); claim.status = 'retired'; claim.holding = false;
      } else throw new Error('Unsupported coordination event');
      result = claim;
    }
    const fd = fs.openSync(temporary, 'wx', 0o600); temporaryOwned = true;
    try { fs.writeFileSync(fd, JSON.stringify(state, null, 2) + '\n'); fs.fsyncSync(fd); }
    finally { fs.closeSync(fd); }
    fs.renameSync(temporary, file);
    temporaryOwned = false;
    return result;
  } finally {
    if (temporaryOwned) { try { fs.unlinkSync(temporary); } catch (error) { if (error.code !== 'ENOENT') throw error; } }
    fs.closeSync(descriptor); fs.unlinkSync(lock);
  }
}

module.exports = { coordinate, overlaps };
