#!/usr/bin/env node
// One-off (Dec 12, 2026): every source_quote on file was copied from its source page on this day
// (scripts/quote-sources.js and scripts/fixes/2026-12-12-quotes.js), so that is each piece's
// sourced_on. From now on quote-sources.js sets it when it writes a quote. Safe to rerun.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '../..');
let n = 0;
for (const dir of ['titles', 'appearances']) for (const f of fs.readdirSync(path.join(ROOT, 'data', dir)).filter((x) => x.endsWith('.json'))) {
  const file = path.join(ROOT, 'data', dir, f);
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const looks = dir === 'titles' ? d.looks : (Array.isArray(d) ? d : d.appearances);
  for (const l of looks) for (const it of l.items || []) if (it.source_quote && !it.sourced_on) { it.sourced_on = '2026-12-12'; n++; }
  fs.writeFileSync(file, `${JSON.stringify(d, null, 2)}\n`);
}
console.log(`${n} pieces dated.`);
