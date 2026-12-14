'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync, spawnSync } = require('node:child_process');
const api = require('./fb-lane.cjs');
const onboarding = require('./fb-onboarding.cjs');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
function fixture(t) {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'fb-recovery-')));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const old = path.join(base, 'former'), current = path.join(base, 'current'), registryDir = path.join(base, 'registry');
  const previousRegistry = process.env.FB_CHECKOUT_MIGRATION_REGISTRY;
  process.env.FB_CHECKOUT_MIGRATION_REGISTRY = registryDir;
  t.after(() => previousRegistry === undefined ? delete process.env.FB_CHECKOUT_MIGRATION_REGISTRY : process.env.FB_CHECKOUT_MIGRATION_REGISTRY = previousRegistry);
  for (const root of [old, current]) {
    fs.mkdirSync(root);
    execFileSync('git', ['init', '-q', '-b', 'main'], { cwd: root });
    fs.writeFileSync(path.join(root, 'app.txt'), root === old ? 'old\n' : 'current\n');
    execFileSync('git', ['add', '.'], { cwd: root });
    execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'fixture'], { cwd: root });
  }
  const inventory = (root, projectId) => ({ complete: true, attemptedActions: [], tasks: onboarding.WORKSTREAMS.map((w, i) => ({ id: `original-${i}`, title: w.title, pinned: true, projectId, repositoryPath: root })) });
  const previous = api.commitCheckoutMigration(api.inventoryCheckoutMigration({ canonicalPath: old, repository: { repositoryPath: old, projectId: 'old-project' }, taskInventory: inventory(old, 'old-project') }), { registryDir });
  const original = fs.readFileSync(previous.registryPath);
  const repository = { repositoryPath: current, projectId: 'current-project' };
  const taskInventory = inventory(current, repository.projectId);
  onboarding.ensureOnboardingReceipt(current);
  onboarding.recordPermission(current, 'granted');
  onboarding.recordReconciliation(current, taskInventory, { repository });
  fs.renameSync(path.join(old, '.git'), path.join(base, 'retained-former-git'));
  fs.writeFileSync(path.join(current, 'app.txt'), 'owned dirty work\n');
  const request = { canonicalPath: current, repository, taskInventory, priorManifestPath: previous.registryPath, priorManifestSha256: hash(original), approvalRef: 'codex://threads/owner — explicit named recovery approval', unavailableFormerRoots: [{ path: old, reason: 'Former folder no longer contains its Git inventory; historical completeness is unknown.' }] };
  return { base, old, current, original, request, previous };
}
function approved(f) {
  const draft = api.inventoryCheckoutRecovery(f.request);
  for (const d of draft.differences) d.disposition = d.kind === 'unavailable-inventory'
    ? 'Explicitly accepted historical inventory gap; preserve prior evidence, not current proof.'
    : 'Preserve former evidence as historical only; current owned checkout is selected, no app change.';
  return draft;
}
test('approved recovery records an honest historical gap, preserves original bytes and all seven IDs', t => {
  const f = fixture(t), before = fs.readFileSync(path.join(f.current, '.git/fb-onboarding.json'));
  const indexBefore = fs.readFileSync(path.join(f.current, '.git/index'));
  assert.throws(() => api.inventoryCheckoutMigration({ ...f.request, formerPaths: [f.old] }), /MIGRATION_ROOT_INVENTORY_INCOMPLETE/);
  const result = api.commitCheckoutRecovery(approved(f), f.request);
  assert.equal(result.manifest.version, 1);
  assert.equal(result.manifest.canonicalPath, f.current);
  assert.equal(result.manifest.checkouts[f.old].inventoryState, 'unavailable');
  assert.equal(result.manifest.recovery.status, 'accepted-historical-gap');
  assert.equal(result.manifest.recovery.priorManifestSha256, f.request.priorManifestSha256);
  assert.deepEqual(fs.readFileSync(f.previous.registryPath), f.original);
  assert.deepEqual(fs.readFileSync(path.join(f.current, '.git/fb-onboarding.json')), before);
  assert.deepEqual(fs.readFileSync(path.join(f.current, '.git/index')), indexBefore);
  assert.equal(fs.readFileSync(path.join(f.current, 'app.txt'), 'utf8'), 'owned dirty work\n');
  assert.equal(fs.existsSync(path.join(f.old, '.git')), false);
  assert.deepEqual(Object.values(result.manifest.taskBindings).map(b => b.taskId), Array.from({ length: 7 }, (_, i) => `original-${i}`));
  assert.equal(api.checkoutMigrationSnapshot(f.current).state, 'active');
});
test('recovery refuses missing approval, changed prior evidence, incomplete inventory and replacement IDs', t => {
  const f = fixture(t);
  for (const patch of [
    { approvalRef: '' }, { priorManifestSha256: '0'.repeat(64) },
    { taskInventory: { complete: false, tasks: [] } },
    { taskInventory: { ...f.request.taskInventory, tasks: f.request.taskInventory.tasks.map((x, i) => i ? x : { ...x, id: 'replacement' }) } },
    { unavailableFormerRoots: [] },
    { unavailableFormerRoots: [{ path: f.old, reason: 'TBD' }] },
  ]) assert.throws(() => api.inventoryCheckoutRecovery({ ...f.request, ...patch }), /RECOVERY_/);
  assert.equal(fs.existsSync(path.join(f.current, '.git/fb-checkout-migration.json')), false);
  assert.deepEqual(fs.readFileSync(f.previous.registryPath), f.original);
});
test('readable former Git cannot be declared unavailable and an unrelated registry is rejected', t => {
  const f = fixture(t);
  const copied = path.join(f.base, 'forged.json');
  fs.writeFileSync(copied, f.original);
  assert.throws(() => api.inventoryCheckoutRecovery({ ...f.request, priorManifestPath: copied }), /RECOVERY_PRIOR/);
  fs.renameSync(path.join(f.base, 'retained-former-git'), path.join(f.old, '.git'));
  assert.throws(() => api.inventoryCheckoutRecovery(f.request), /RECOVERY_ROOT_READABLE/);
});
test('commit refuses undispositioned differences, stale current work and changed prior bytes before writing', t => {
  const f = fixture(t), draft = api.inventoryCheckoutRecovery(f.request);
  assert.throws(() => api.commitCheckoutRecovery(draft, f.request), /RECOVERY_DISPOSITION/);
  const accepted = approved(f);
  fs.writeFileSync(path.join(f.current, 'app.txt'), 'newer owned work\n');
  assert.throws(() => api.commitCheckoutRecovery(accepted, f.request), /RECOVERY_STALE/);
  assert.equal(fs.existsSync(path.join(f.current, '.git/fb-checkout-migration.json')), false);
  const fresh = approved(f);
  fs.appendFileSync(f.previous.registryPath, '\n');
  assert.throws(() => api.commitCheckoutRecovery(fresh, f.request), /RECOVERY_PRIOR/);
});
test('CLI rejects a changed reviewed inventory even when a previously reviewed difference disappears', t => {
  const f = fixture(t), reviewedInventory = approved(f);
  const dispositions = Object.fromEntries(reviewedInventory.differences.map(d => [d.id, d.disposition]));
  fs.writeFileSync(path.join(f.current, 'app.txt'), 'current\n');
  const requestPath = path.join(f.base, 'request.json');
  fs.writeFileSync(requestPath, JSON.stringify({ ...f.request, reviewedInventory, dispositions }));
  const result = spawnSync(process.execPath, [path.join(__dirname, 'fb-lane.cjs'), 'migration', 'recover', requestPath], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /RECOVERY_STALE/);
  assert.equal(fs.existsSync(path.join(f.current, '.git/fb-checkout-migration.json')), false);
});
test('request cannot choose a different registry or overwrite an existing malformed target receipt', t => {
  const f = fixture(t);
  assert.throws(() => api.inventoryCheckoutRecovery({ ...f.request, registryDir: path.join(f.base, 'other') }), /RECOVERY_REGISTRY/);
  const target = path.join(path.dirname(f.previous.registryPath), `${hash(f.current)}.json`);
  fs.writeFileSync(target, '{malformed');
  assert.throws(() => api.inventoryCheckoutRecovery(f.request), /RECOVERY_ALREADY_MANAGED/);
  assert.equal(fs.readFileSync(target, 'utf8'), '{malformed');
});
test('a functioning former Git checkout with a broken routing file is never treated as lost Git inventory', t => {
  const f = fixture(t);
  fs.renameSync(path.join(f.base, 'retained-former-git'), path.join(f.old, '.git'));
  fs.mkdirSync(path.join(f.old, 'PROJECT_BOARD.md'));
  assert.throws(() => api.inventoryCheckoutRecovery(f.request), /RECOVERY_ROOT_READABLE/);
});
test('the previously active canonical root itself must be explicitly unavailable', t => {
  const f = fixture(t), prior = JSON.parse(f.original), secondary = path.join(f.base, 'secondary');
  prior.checkouts[secondary] = { ...prior.checkouts[f.old], state: 'quarantined' };
  const bytes = JSON.stringify(prior);
  fs.writeFileSync(f.previous.registryPath, bytes);
  assert.throws(() => api.inventoryCheckoutRecovery({ ...f.request, priorManifestSha256: hash(bytes), unavailableFormerRoots: [{ path: secondary, reason: 'Secondary former Git directory is no longer available for inventory.' }] }), /RECOVERY_PRIOR_CANONICAL/);
});
