#!/usr/bin/env node
'use strict';

// Compare both the marketplace and the active cache to Git objects at public main.
// This tool never fetches into a checkout, installs code or changes preferences.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const source = 'https://github.com/friedbeef1/fb-lane-coordination.git';
const name = 'fb-lane-coordination';
const pkg = 'plugins/' + name;
const run = (cmd, args) => execFileSync(cmd, args, {
  encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, timeout: 60000,
});
function requireMatch(ok, message) {
  if (!ok) throw new Error(message);
}
function checkTree(root, expected) {
  requireMatch(fs.lstatSync(root).isDirectory(), 'Invalid package directory');
  const remaining = new Set(expected.keys());
  function visit(dir) {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const file = path.posix.join(dir, entry.name);
      if (entry.isDirectory()) { visit(file); continue; }
      requireMatch(entry.isFile() && remaining.delete(file), 'Unexpected file or link: ' + file);
      const bytes = fs.readFileSync(path.join(root, file));
      const hash = crypto.createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
      requireMatch(hash === expected.get(file), 'Changed file: ' + file);
    }
  }
  visit('');
  requireMatch(!remaining.size, 'Missing file: ' + remaining.values().next().value);
}
function verify() {
  const list = (...args) => JSON.parse(run('codex', ['plugin', ...args, 'list', '--json']));
  const markets = list('marketplace').marketplaces.filter(m => m.name === 'fb-lane');
  const plugins = list().installed.filter(p => p.pluginId === name + '@fb-lane');
  requireMatch(markets.length === 1 && plugins.length === 1, 'Expected one fb-lane marketplace and installation');
  const [market] = markets, [plugin] = plugins;
  const origin = market.marketplaceSource;
  requireMatch(origin.sourceType === 'git' && [source, source.slice(0, -4), 'git@github.com:friedbeef1/fb-lane-coordination.git'].includes(origin.source)
    && (!origin.ref || origin.ref === 'main'), 'Register the official GitHub marketplace on main');
  const git = (...args) => run('git', ['-C', market.root, ...args]).trim();
  const sha = run('git', ['ls-remote', '--exit-code', source, 'refs/heads/main']).split(/\s/)[0];
  requireMatch(/^[a-f0-9]{40}$/.test(sha) && git('rev-parse','HEAD') === sha, 'Refresh the marketplace from GitHub main');
  const files = new Map(git('ls-tree','-r','-z',sha + ':' + pkg).split('\0').filter(Boolean).map(row => {
    const [info, file] = row.split('\t');
    requireMatch(/^100(644|755) blob /.test(info) && file, 'Unexpected Git package entry');
    return [file, info.split(' ')[2]];
  }));
  const version = JSON.parse(git('show', sha + ':' + pkg + '/.codex-plugin/plugin.json')).version;
  requireMatch(plugin.installed && plugin.enabled && plugin.version === version && /^[\w.+-]+$/.test(version)
    && /^\d+\.\d+\.\d+/.test(version) && fs.realpathSync(plugin.source.path) === fs.realpathSync(path.join(market.root, pkg)),
    'Install and enable the current GitHub package');
  checkTree(path.join(market.root, pkg), files);
  const home = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
  checkTree(path.join(home, 'plugins', 'cache', 'fb-lane', name, version), files);
  console.log('Verified GitHub main ' + sha + ' · ' + version + ' · enabled · ' + files.size + ' files match');
}
if (require.main === module) {
  try { verify(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { checkTree };
