'use strict';
// Before a commit: every photo file the data lists must be on disk AND tracked by git, or the
// deployed site (built from the repo) will be missing it. Exits 1 and lists the files otherwise.
//   node scripts/check-assets.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const read = (f) => (fs.existsSync(path.join(ROOT, f)) ? JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')) : {});
const images = read('data/images.json').images || {};
const commons = read('data/people-photos.json').commons || {};
const listed = [...Object.values(images), ...Object.values(commons)].map((x) => x && x.image).filter(Boolean).map((f) => `src/assets/${f}`);
const tracked = new Set(execSync('git ls-files src/assets', { cwd: ROOT }).toString().split('\n'));
const missing = listed.filter((f) => !fs.existsSync(path.join(ROOT, f)));
const untracked = listed.filter((f) => fs.existsSync(path.join(ROOT, f)) && !tracked.has(f));
if (missing.length) console.log(`Missing from disk (${missing.length}):\n  ${missing.join('\n  ')}`);
if (untracked.length) console.log(`On disk but not committed (${untracked.length}): run git add src/assets\n  ${untracked.join('\n  ')}`);
if (missing.length || untracked.length) process.exit(1);
console.log(`${listed.length} photo files listed, all on disk and committed.`);
