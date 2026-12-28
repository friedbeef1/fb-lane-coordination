const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {inspect,verify}=require('./fb-regression.cjs');
test('keep old cases and require exact, complete candidate evidence',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'regression-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const c={id:'layout',risk:'overlap',steps:'open card',expected:'clear face',surface:'mobile',kind:'automated',test:'check.js'};
 const manual={...c,id:'camera',kind:'manual',reason:'physical lens',owner:'QA'};
 const save=list=>fs.writeFileSync(path.join(root,'.fb-regressions.json'),JSON.stringify(list));
 save([c]); assert.throws(()=>inspect(root));
 fs.writeFileSync(path.join(root,c.test),'// fixture');
 assert.throws(()=>inspect(root,[c,manual]),/Missing prior/);
 for(const list of [[],[c,c],[{...manual,reason:''}],[{...c,test:__filename}]]){save(list);assert.throws(()=>inspect(root))}
 save([c,manual]);
 const plan=inspect(root,[c]);
 const receipt={candidate:'build1',digest:plan.digest,results:plan.ids.map(id=>({id,status:'passed',environment:'fixture',evidence:'report#'+id}))};
 verify(plan,'build1',receipt);
 assert.throws(()=>verify(plan,'build2',receipt));
 const [a,b]=receipt.results;
 for(const results of [[a],[a,a],[a,{...b,status:'skipped'}],[a,{...b,status:'failed'}],[a,{...b,evidence:''}]])
   assert.throws(()=>verify(plan,'build1',{...receipt,results}));
 fs.appendFileSync(path.join(root,c.test),' changed');
 assert.throws(()=>verify(inspect(root),'build1',receipt));
});
test('Quick checks retain native tests and flag a deleted register',t=>{
 const {selectAutomatedChecks,runAutomatedCheck}=require('./fb-efficiency.cjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'guard-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 fs.writeFileSync(path.join(root,'package.json'),'{"scripts":{"test":"node --test"}}');
 const checks=selectAutomatedChecks(['.fb-regressions.json'],root);
 assert.deepEqual(checks.map(c=>c.id),['regression-register','project-test']);
 assert.throws(()=>runAutomatedCheck(checks[0],root));
 fs.writeFileSync(path.join(root,'.fb-regressions.json'),JSON.stringify([{id:'lens',kind:'manual',reason:'physical lens',owner:'QA',steps:'open',expected:'live preview',risk:'blank',surface:'phone'}]));
 runAutomatedCheck(selectAutomatedChecks(['src/app.js'],root)[0],root);
});
