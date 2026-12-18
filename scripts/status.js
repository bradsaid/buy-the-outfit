#!/usr/bin/env node
// Progress for everyone in data/roster.json: which steps are done and how much is on the site.
// Everything is counted from data/ and research/, so it can't drift from the truth.
//
//   node scripts/status.js          # the whole roster
//   node scripts/status.js <slug>   # one person, with detail
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const list = (d) => exists(d) ? fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.json')).map((f) => read(`${d}/${f}`)) : [];

const roster = exists('data/roster.json') ? read('data/roster.json').people : [];
const titles = list('data/titles');
const images = exists('data/images.json') ? read('data/images.json').images || {} : {};
const only = process.argv[2];

const rows = [];
for (const p of roster.filter((x) => !only || x.slug === only)) {
  const celeb = exists(`data/celebs/${p.slug}.json`) ? read(`data/celebs/${p.slug}.json`) : null;
  const looks = titles.flatMap((t) => (t.looks || []).filter((l) => l.celeb === p.slug).map((l) => ({ ...l, t })));
  const apps = exists(`data/appearances/${p.slug}.json`) ? read(`data/appearances/${p.slug}.json`).appearances || [] : [];
  const items = [...looks.flatMap((l) => l.items || []), ...apps.flatMap((a) => a.items || [])];
  const shop = items.filter((i) => i.product_url && i.status !== 'custom');
  const photo = shop.filter((i) => images[i.product_url]);
  const r = `research/people/${p.slug}`;
  const steps = [exists(`${r}/profile.json`) ? 'P' : '·', exists(`${r}/on_screen.json`) ? 'S' : '·', exists(`${r}/off_screen.json`) ? 'O' : '·'].join('');
  rows.push({ rank: p.rank, dept: p.department === 'men' ? 'men' : 'women', name: p.name, steps, credits: (celeb?.credits || []).length, titles: new Set(looks.map((l) => l.t.slug)).size, apps: apps.length, items: items.length, shop: shop.length, photo: photo.length, celeb, looks, apps2: apps });
}

const pad = (s, n) => String(s).padEnd(n);
const lpad = (s, n) => String(s).padStart(n);
console.log(`${pad('#', 4)}${pad('Dept', 8)}${pad('Person', 24)}${pad('Steps', 7)}${lpad('Credits', 8)}${lpad('Titles', 8)}${lpad('Appear.', 9)}${lpad('Pieces', 8)}${lpad('Buyable', 9)}${lpad('Photo', 7)}`);
for (const dept of ['women', 'men']) {
  const group = rows.filter((x) => x.dept === dept);
  if (!group.length) continue;
  if (rows.some((x) => x.dept !== dept)) console.log(`\n${dept}`);
  for (const x of group) console.log(`${pad(x.rank ?? '', 4)}${pad(x.dept, 8)}${pad(x.name, 24)}${pad(x.steps, 7)}${lpad(x.credits, 8)}${lpad(x.titles, 8)}${lpad(x.apps, 9)}${lpad(x.items, 8)}${lpad(x.shop, 9)}${lpad(x.photo, 7)}`);
}
const tot = (k) => rows.reduce((n, x) => n + x[k], 0);
console.log(`\nSteps: P = profile, S = on screen, O = off screen researched.  Totals: ${tot('items')} pieces, ${tot('shop')} buyable, ${tot('photo')} with a photo.`);

if (only && rows[0]) {
  const x = rows[0];
  console.log(`\n${x.name}: ${x.celeb ? 'profile on file' : 'no profile yet'}${x.celeb?.stylists?.length ? `; stylists ${x.celeb.stylists.map((s) => s.name).join(', ')}` : ''}`);
  const byTitle = new Map();
  for (const l of x.looks) byTitle.set(l.t.title, (byTitle.get(l.t.title) || 0) + (l.items || []).length);
  for (const [t, n] of byTitle) console.log(`  ${t}: ${n} pieces`);
  for (const a of x.apps2) console.log(`  ${a.date} ${a.event}: ${(a.items || []).length} pieces, ${(a.items || []).filter((i) => images[i.product_url]).length} with photo`);
}
