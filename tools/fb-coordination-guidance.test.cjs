'use strict';
const test = require('node:test');const assert = require('node:assert/strict');
const fs = require('node:fs');const path = require('node:path');
const root = path.resolve(__dirname, '..');const read = file => fs.readFileSync(path.join(root, file), 'utf8');
test('one replacement protocol controls BFM, Product and coordination', () => {
  const workflow=read('docs/fb/workflow.md');
  for (const phrase of ['ONE integrated end-of-candidate', 'No per-slice QA/tests', 'Unknown delivery retains ownership', 'actual terminal/cancellation proof', 'Only explicit **Push Live**']) assert.ok(workflow.toLowerCase().includes(phrase.toLowerCase()),phrase);
  for (const name of ['bfm','fb-product','fb-lane-coordination','fb-user','fb-business','fb-design','fb-tech','fb-discovery','fb-bugs','fb-setup','project-coordination-setup']) {
    const text=read(`skills/${name}/SKILL.md`);assert.match(text,/workflow\.md/);assert.doesNotMatch(text,/Default execution uses focused proof per slice/);
  }
  assert.match(read('tools/fb-lane.cjs'),/fb_delivery_coordinate/);
  assert.match(read('docs/fb/local-tools.md'),/not independently[\s\S]*authenticated/);
  assert.doesNotMatch(read('docs/fb/guardrails.md'),/Default execution uses focused proof per slice/);
  assert.doesNotMatch(read('docs/fb/autonomy.md'),/focused proof per slice/);
  for(const name of ['fb-tech','fb-design','fb-business'])assert.doesNotMatch(read(`skills/${name}/SKILL.md`),/cleared the Goal Approval Gate/);
});
test('legacy history and capability remain; default skills are bounded', () => {
  assert.ok(read('skills/bfm/SKILL.md').length<4000);assert.ok(read('docs/fb/workflow.md').length<11000);
  for(const file of ['tools/fb-session.cjs','tools/fb-graph-bfm.cjs','docs/fb/records.md','docs/fb/guardrails.md'])assert.ok(fs.existsSync(path.join(root,file)));
  const manifestPath=path.join(root,'tools/fb-package-manifest.json');
  for(const file of ['tools/fb-coordination.cjs','tools/fb-coordination.test.cjs','tools/fb-coordination-guidance.test.cjs']) {
    assert.ok(fs.existsSync(path.join(root,file)));
    if(fs.existsSync(manifestPath))assert.ok(JSON.parse(read('tools/fb-package-manifest.json')).includes(file));
  }
});

test('substantive side-chat handoffs are indexed by the receiving lane at intake', () => {
  const route = 'records.md#record-a-side-chat-handoff';
  for (const name of ['bfm', 'fb-product', 'fb-user', 'fb-business', 'fb-design', 'fb-tech', 'fb-discovery', 'fb-bugs', 'fb-lane-coordination']) {
    assert.ok(read(`skills/${name}/SKILL.md`).includes(route), name);
  }
  const records = read('docs/fb/records.md').split('## Record a side-chat handoff')[1].split('\n## ')[0];
  for (const required of ['source reference', 'parent job', 'owner', 'unblock', 'existing amendment', 'docs/handoffs/index.md', 'PROJECT_BOARD.md', 'workstream card', 'read back', 'Pending routing']) {
    assert.ok(records.includes(required), required);
  }
  assert.match(read('docs/fb/guardrails.md'), /originating parent[\s\S]*Pending routing/);
  assert.doesNotMatch(read('docs/fb/workflow.md'), /stops without intake or execution/);
});

test('settled work returns to its original chats, including earlier coverage and partial outcomes', () => {
  const route = 'records.md#return-results-to-the-originating-stream';
  for (const name of ['bfm','fb-product','fb-lane-coordination','fb-user','fb-business','fb-design','fb-tech','fb-discovery','fb-bugs']) {
    const skill = read(`skills/${name}/SKILL.md`);
    assert.ok(skill.includes(route), name);
  }
  const records = read('docs/fb/records.md').split('## Return results to the originating stream\n')[1].split('\n## ')[0].replace(/\s+/g,' ');
  for (const term of ['BFM ran · DD Mon YYYY', 'Already covered by BFM on', 'never label a preview', 'blocked parent', 'original evidence', 'read back', 'Return delivery: pending', 'unchanged result', 'outside generated blocks']) {
    assert.ok(records.includes(term), term);
  }
  assert.ok(read('docs/fb/workflow.md').includes(route));
  const generator=read('tools/fb-lane.cjs');
  assert.ok(generator.includes('docs/fb/'+route));
  assert.ok(generator.includes('fb/'+route));
  for (const file of ['templates/AGENTS.md','templates/PROJECT_BOARD.md','.codex/rules.md']) {
    if (fs.existsSync(path.join(root,file))) assert.ok(read(file).includes(route),file);
  }
});
