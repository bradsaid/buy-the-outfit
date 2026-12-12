#!/usr/bin/env node
// Applies the verdicts in research/people/<slug>/audit.json (written from the "audit" brief) to the
// person's on-screen pieces in data/titles/. Ids are "<title slug>#<look>.<item>", counted from 0, as
// scripts/brief.js wrote them; run this before anything else changes those title files.
//
//   node scripts/apply-audit.js <slug>           # show what would change
//   node scripts/apply-audit.js <slug> --apply   # change data/titles/
//
// keep: nothing. unlink: the store links go, the piece stays. drop: the piece goes (and a look left
// with no pieces goes too). fix: the fields given are set. unchecked: listed, nothing changes.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const [slug] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const APPLY = process.argv.includes('--apply');
if (!slug) { console.error('Usage: node scripts/apply-audit.js <slug> [--apply]'); process.exit(1); }
const auditFile = path.join(ROOT, 'research/people', slug, 'audit.json');
const { verdicts = [] } = JSON.parse(fs.readFileSync(auditFile, 'utf8'));

const titles = new Map();
const titleFile = (s) => path.join(ROOT, 'data/titles', `${s}.json`);
const FIELDS = ['color', 'name', 'status', 'category', 'product_url', 'alt_urls', 'brand', 'price', 'source', 'source_note', 'color_sold_out', 'photo'];
const counts = {};
const drops = new Set();
for (const v of verdicts) {
  counts[v.verdict] = (counts[v.verdict] || 0) + 1;
  const m = /^([a-z0-9-]+)#(\d+)\.(\d+)$/.exec(v.id || '');
  if (!m) { console.warn(`?? bad id "${v.id}"`); continue; }
  const [, ts, li, ii] = m;
  if (!titles.has(ts)) titles.set(ts, JSON.parse(fs.readFileSync(titleFile(ts), 'utf8')));
  const look = (titles.get(ts).looks || [])[+li];
  const it = look && (look.items || [])[+ii];
  if (!it || look.celeb !== slug) { console.warn(`?? ${v.id} is not one of ${slug}'s pieces`); continue; }
  const label = `${v.id} ${it.brand} ${it.name}`;
  if (v.verdict === 'keep') continue;
  if (v.verdict === 'unchecked') { console.log(`UNCHECKED ${label}: ${v.reason}`); continue; }
  if (v.verdict === 'unlink') {
    console.log(`UNLINK    ${label}\n          was ${it.product_url}${(it.alt_urls || []).length ? ` + ${it.alt_urls.length} more` : ''}\n          ${v.reason}`);
    it.product_url = null; it.alt_urls = []; delete it.color_sold_out; delete it.photo;
  } else if (v.verdict === 'drop') {
    console.log(`DROP      ${label}\n          ${v.reason}`);
    drops.add(it);
  } else if (v.verdict === 'fix') {
    const fix = v.fix || {};
    const changes = FIELDS.filter((k) => k in fix).map((k) => `${k}: ${JSON.stringify(it[k])} -> ${JSON.stringify(fix[k])}`);
    console.log(`FIX       ${label}\n          ${changes.join('; ') || '(no fields given)'}\n          ${v.reason}`);
    for (const k of FIELDS) if (k in fix) it[k] = fix[k];
  } else console.warn(`?? ${v.id}: unknown verdict "${v.verdict}"`);
}
for (const [ts, t] of titles) {
  for (const l of t.looks || []) l.items = (l.items || []).filter((it) => !drops.has(it));
  const before = (t.looks || []).length;
  t.looks = (t.looks || []).filter((l) => l.celeb !== slug || l.items.length);
  if (t.looks.length < before) console.log(`          ${before - t.looks.length} look(s) in ${ts} left with no pieces, removed`);
  if (APPLY) fs.writeFileSync(titleFile(ts), `${JSON.stringify(t, null, 2)}\n`);
}
console.log(`\n${verdicts.length} verdicts: ${Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ')}.${APPLY ? ' Applied.' : ' Nothing written: add --apply.'}`);
