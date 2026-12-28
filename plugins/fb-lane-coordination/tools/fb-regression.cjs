'use strict';
// Local data only. Never execute commands from project records.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const text = value => typeof value === 'string' && value.trim().length > 0;
function cases(list) {
  if (!Array.isArray(list) || !list.length) throw Error('No registered checks');
  const ids = new Set();
  for (const c of list) {
    if (!c || !text(c.id) || !/^[a-z0-9-]+$/i.test(c.id) || ids.has(c.id) ||
        ![c.risk,c.steps,c.expected,c.surface].every(text) ||
        !(c.kind === 'automated' ? text(c.test) : c.kind === 'manual' && text(c.reason) && text(c.owner))) {
      throw Error('Invalid or duplicate regression case');
    }
    ids.add(c.id);
  }
  return ids;
}
function inspect(root, previous) {
  const list=read(path.join(root,'.fb-regressions.json'));
  const ids=cases(list);
  if (previous !== undefined) for(const id of cases(previous)) {
    if (!ids.has(id)) throw Error('Missing prior case '+id);
  }
  const hash=createHash('sha256').update(JSON.stringify(list));
  const base=fs.realpathSync(root);
  for(const c of list.filter(c=>c.kind==='automated')) {
    const file=fs.realpathSync(path.resolve(base,c.test));
    const rel=path.relative(base,file);
    if (path.isAbsolute(c.test)||path.isAbsolute(rel)||rel.split(path.sep)[0]==='..'||!fs.statSync(file).isFile()||!fs.statSync(file).size)
      throw Error('Invalid test path for '+c.id);
    hash.update(JSON.stringify([c.id,createHash('sha256').update(fs.readFileSync(file)).digest('hex')]));
  }
  return {digest:hash.digest('hex'),ids:[...ids]};
}
function verify(plan,candidate,receipt) {
  if (!text(candidate)||!receipt||receipt.candidate!==candidate||receipt.digest!==plan.digest||
      !Array.isArray(receipt.results)||receipt.results.length!==plan.ids.length) throw Error('Missing or stale regression evidence');
  const pending=new Set(plan.ids);
  for(const row of receipt.results) {
    if (!row||!pending.delete(row.id)||row.status!=='passed'||!text(row.evidence)||!text(row.environment))
      throw Error('Failed, duplicate or unverified regression case');
  }
  if(pending.size) throw Error('Incomplete regression evidence');
}
module.exports={inspect,verify};
if(require.main===module) {
  const args=process.argv.slice(2);
  try {
    if(![1,2,4].includes(args.length))throw Error('Usage: fb-regression.cjs ROOT [PRIOR.json|- [CANDIDATE RECEIPT.json]]');
    const [root,prior,candidate,file]=args;
    const plan=inspect(root,prior && prior!=='-' ? read(prior) : undefined);
    if(file!==undefined)verify(plan,candidate,read(file));
    console.log(JSON.stringify({...plan,priorCompared:!!prior&&prior!=='-',evidenceChecked:file!==undefined}));
  } catch(e) { console.error(e.message); process.exitCode=1; }
}
