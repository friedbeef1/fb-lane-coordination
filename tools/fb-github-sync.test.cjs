'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { checkTree } = require('./fb-github-sync.cjs');

test('same version cannot hide changed, missing, extra or linked runtime files', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fb-sync-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const expected = new Map([['tools/cli', 'e69de29bb2d1d6434b8b29ae775ad8c2e48c5391']]);
  fs.mkdirSync(path.join(dir, 'tools'));
  const file = path.join(dir, 'tools/cli');
  assert.throws(() => checkTree(dir, expected), /Missing file/);
  fs.writeFileSync(file, '');
  checkTree(dir, expected);
  fs.writeFileSync(file, 'changed');
  assert.throws(() => checkTree(dir, expected), /Changed file/);
  fs.writeFileSync(file, '');
  const extra = path.join(dir, 'other');
  fs.writeFileSync(extra, '');
  assert.throws(() => checkTree(dir, expected), /Unexpected file/);
  fs.unlinkSync(file);
  fs.symlinkSync(extra, file);
  fs.unlinkSync(extra);
  assert.throws(() => checkTree(dir, expected), /Unexpected file or link/);
});
