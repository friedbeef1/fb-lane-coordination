'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { coordinate } = require('./fb-coordination.cjs');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'fb-coordination-'));
  fs.mkdirSync(path.join(root, '.git'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const context = { root, directory: path.join(root, '.git'), projectId: 'project', productTaskId: 'product',
    candidates: [{ task: 'TASK-A', digest: 'a', status: 'ready' }, { task: 'TASK-B', digest: 'b', status: 'ready' }],
    executionAllowed: true, activeLocks: [], now: 1000 };
  const call = event => coordinate({ actor: 'product', ...event }, context);
  const select = (slices = [{ task: 'TASK-A', owner: 'worker-a', paths: ['src/a'] }, { task: 'TASK-B', owner: 'worker-b', paths: ['src/b'] }]) => call({ type: 'select', intent: '$bfm', invocationRef: 'human-turn', briefRef: 'docs/brief.md',
    dispositions: Object.fromEntries(context.candidates.map(c => [c.task, slices.some(s => s.task === c.task) ? 'Include now' : 'Deferred'])), slices });
  return { root, context, call, select };
}

test('passive arrival only previews and creates no state or lock', t => {
  const f = fixture(t); const before = fs.readdirSync(path.join(f.root, '.git'));
  assert.equal(f.call({ type: 'preview', actor: 'workstream' }).queue.length, 2);
  assert.deepEqual(fs.readdirSync(path.join(f.root, '.git')), before);
  assert.throws(() => f.call({ type: 'select', actor: 'workstream', intent: '$bfm' }), /Product/);
});
test('selection requires explicit invocation, every disposition and safe included scope', t => {
  const f = fixture(t);
  assert.throws(() => f.call({ type: 'select', intent: 'handoff', invocationRef: 'message' }), /invocation/);
  assert.throws(() => f.call({ type: 'select', intent: '$bfm', invocationRef: 'turn', briefRef: 'brief', dispositions: {} }), /disposition/);
  assert.throws(() => f.select([{ task: 'TASK-A', owner: 'worker', paths: ['../outside'] }]), /path/);
  f.context.executionAllowed = false;
  assert.throws(() => f.select(), /gate/);
});
test('independent writers can reserve; ancestor and case-equivalent paths conflict', t => {
  const f = fixture(t); f.select();
  assert.equal(f.call({ type: 'reserve', task: 'TASK-A' }).status, 'assigned');
  assert.equal(f.call({ type: 'reserve', task: 'TASK-B' }).status, 'assigned');
  const g = fixture(t); g.select([{ task: 'TASK-A', owner: 'a', paths: ['src'] }, { task: 'TASK-B', owner: 'b', paths: ['SRC/a/file.js'] }]);
  g.call({ type: 'reserve', task: 'TASK-A' });
  assert.throws(() => g.call({ type: 'reserve', task: 'TASK-B' }), /conflict/);
});
test('shared resource holds conflict but ordinary work needs no Root admission', t => {
  const f = fixture(t); f.context.resourceAdmission = { resources: ['mac-heavy'], expiresAt: 2000, proofRef: 'actual-existing-guard-admission' };
  f.select([{ task: 'TASK-A', owner: 'a', paths: ['src/a'], resources: ['mac-heavy'] }, { task: 'TASK-B', owner: 'b', paths: ['src/b'], resources: ['mac-heavy'] }]);
  f.call({ type: 'reserve', task: 'TASK-A' });
  assert.throws(() => f.call({ type: 'reserve', task: 'TASK-B' }), /conflict/);
  const g = fixture(t);g.select([{ task: 'TASK-A', owner: 'a', paths: ['src/a'], resources: ['mac-heavy'] }]);
  assert.throws(() => g.call({ type: 'reserve', task: 'TASK-A' }), /resource admission/);
});
test('legacy active locks, changed evidence and symlink scope remain blocking', t => {
  const f = fixture(t);f.select();f.context.activeLocks = [{ task: 'LEGACY', paths: ['src/a'], resources: [] }];
  assert.throws(() => f.call({ type: 'reserve', task: 'TASK-A' }), /conflict/);
  f.context.activeLocks = [{ task: 'TASK-A', paths: ['src/a'], resources: [] }];
  assert.throws(() => f.call({ type: 'reserve', task: 'TASK-A' }), /conflict/);
  f.context.activeLocks=[];f.context.candidates[0].digest='changed';
  assert.throws(() => f.call({ type: 'reserve', task: 'TASK-A' }), /changed/);
  const g=fixture(t);fs.symlinkSync(os.tmpdir(),path.join(g.root,'linked'));
  assert.throws(() => g.select([{task:'TASK-A',owner:'a',paths:['linked/file']}]),/symbolic/);
});
test('corrupt live scope or owner cannot disappear from collision protection', t => {
  for(const mutation of [{paths:[]},{paths:['other']},{owner:'another-owner'},{resources:['different']},{digest:'forged'}]) {
    const f=fixture(t);f.select();f.call({type:'reserve',task:'TASK-A'});f.call({type:'start',task:'TASK-A',jobRef:'actual-job',evidenceRef:'actual-start'});
    const file=path.join(f.context.directory,'fb-delivery-v2.json');const state=JSON.parse(fs.readFileSync(file));Object.assign(state.claims['TASK-A'],mutation);const bytes=JSON.stringify(state);fs.writeFileSync(file,bytes);
    assert.throws(()=>f.call({type:'reserve',task:'TASK-B'}),/state/);assert.equal(fs.readFileSync(file,'utf8'),bytes);
  }
});
test('dependent disjoint work waits for actual predecessor completion', t => {
  const f=fixture(t);f.context.candidates[1].dependencies=['TASK-A'];f.select();
  assert.throws(()=>f.call({type:'reserve',task:'TASK-B'}),/Dependency/);
  f.call({type:'reserve',task:'TASK-A'});f.call({type:'start',task:'TASK-A',jobRef:'actual-job',evidenceRef:'actual-start'});
  f.call({type:'finish',task:'TASK-A',terminalRef:'actual-exit',candidateRef:'sha',evidenceRef:'result'});
  assert.equal(f.call({type:'reserve',task:'TASK-B'}).status,'assigned');
});
test('unknown dispatch is blocked, not running, and retains ownership across resumes', t => {
  const f=fixture(t);f.select();f.call({type:'reserve',task:'TASK-A'});
  const result=f.call({type:'dispatch',task:'TASK-A',outcome:'unknown',receiptRef:'tool-unconfirmed'});
  assert.equal(result.status,'blocked');assert.equal(result.holding,true);
  assert.throws(()=>f.select(),/unretired/i);
  assert.throws(()=>f.call({type:'finish',task:'TASK-A',candidateRef:'candidate',evidenceRef:'qa'}),/terminal/);
  assert.equal(f.call({type:'status'}).claims['TASK-A'].holding,true);
});
test('accepted dispatch is not started; start and completion need separate actual proof', t => {
  const f=fixture(t);f.select();f.call({type:'reserve',task:'TASK-A'});
  assert.equal(f.call({type:'dispatch',task:'TASK-A',outcome:'accepted',receiptRef:'native-message-receipt'}).status,'dispatched');
  assert.throws(()=>f.call({type:'start',task:'TASK-A'}),/proof/);
  assert.equal(f.call({type:'start',task:'TASK-A',jobRef:'actual-command-id',evidenceRef:'native-running-result'}).status,'running');
  assert.throws(()=>f.call({type:'finish',task:'TASK-A',terminalRef:'exit-0'}),/candidate/);
  const done=f.call({type:'finish',task:'TASK-A',candidateRef:'candidate-sha',evidenceRef:'qa',terminalRef:'native-exit-0'});
  assert.equal(done.status,'completed');assert.equal(done.holding,false);
});
test('failed dispatch cannot become success and retirement needs actual terminal evidence', t => {
  const f=fixture(t);f.select();f.call({type:'reserve',task:'TASK-A'});
  f.call({type:'dispatch',task:'TASK-A',outcome:'unknown',receiptRef:'native-unconfirmed'});
  assert.throws(()=>f.call({type:'retire',task:'TASK-A',reason:'document says retired'}),/terminal/);
  assert.equal(f.call({type:'retire',task:'TASK-A',terminalRef:'actual-cancelled-receipt',evidenceRef:'native-no-live-job'}).holding,false);
});
test('transaction exclusion and corrupt state fail closed without stealing', t => {
  const f=fixture(t);f.select();const lock=path.join(f.context.directory,'fb-delivery-v2.lock');fs.writeFileSync(lock,'other writer');
  assert.throws(()=>f.call({type:'reserve',task:'TASK-A'}),/busy/);assert.equal(fs.readFileSync(lock,'utf8'),'other writer');fs.unlinkSync(lock);
  fs.writeFileSync(path.join(f.context.directory,'fb-delivery-v2.json'),'{');
  assert.throws(()=>f.call({type:'status'}),/state/);
});
test('a blocked old owner does not serialize a new disjoint Product scope', t => {
  const f=fixture(t);f.select([{task:'TASK-A',owner:'a',paths:['src/a']}]);f.call({type:'reserve',task:'TASK-A'});
  f.call({type:'dispatch',task:'TASK-A',outcome:'unknown',receiptRef:'native-unknown'});
  const plan=f.select([{task:'TASK-B',owner:'b',paths:['src/b']}]);
  assert.deepEqual(plan.retainedOwners,['TASK-A']);assert.equal(f.call({type:'reserve',task:'TASK-B'}).status,'assigned');
  assert.equal(f.call({type:'status'}).claims['TASK-A'].holding,true);
});
test('failed temporary-file creation never deletes somebody else\'s file', t => {
  const f=fixture(t);f.select();const tmp=path.join(f.context.directory,`fb-delivery-v2.json.${process.pid}.tmp`);fs.writeFileSync(tmp,'preserve');
  assert.throws(()=>f.call({type:'reserve',task:'TASK-A'}),/EEXIST/);assert.equal(fs.readFileSync(tmp,'utf8'),'preserve');
});
test('empty intake stops, blocked inputs cannot be included, foreign Product cannot mutate', t => {
  const f=fixture(t);f.context.candidates=[];assert.equal(f.call({type:'preview'}).empty,true);
  const g=fixture(t);g.context.candidates[0].status='blocked';assert.throws(()=>g.select(),/ready/);
  assert.throws(()=>g.call({type:'reserve',task:'TASK-A',actor:'another-project-product'}),/Product/);
});
