#!/usr/bin/env node
// Merges research JSON files ({celebs, titles, looks}) into data/celebs/ and data/titles/.
// Existing files are kept; new looks are appended unless the same celeb, character, season,
// episode and scene are already on file. Usage: node scripts/import-research.js file.json [...]
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const write = (p, obj) => fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const counts = { celebs: 0, titles: 0, looks: 0, items: 0, skipped: 0 };

for (const file of process.argv.slice(2)) {
  const r = read(file);
  for (const c of r.celebs || []) {
    const p = path.join(ROOT, 'data/celebs', `${c.slug}.json`);
    if (fs.existsSync(p)) continue;
    write(p, { slug: c.slug, name: c.name, bio: c.bio || '', bio_source: c.bio_source || '' });
    counts.celebs++;
  }
  for (const t of r.titles || []) {
    const p = path.join(ROOT, 'data/titles', `${t.slug}.json`);
    if (fs.existsSync(p)) continue;
    const { slug, title, type, years, network, costume_designers, costume_source, ...rest } = t;
    write(p, { slug, title, type, years, network, costume_designers: costume_designers || [], costume_source: costume_source || '', ...rest, looks: [] });
    counts.titles++;
  }
  for (const l of r.looks || []) {
    const p = path.join(ROOT, 'data/titles', `${l.title}.json`);
    if (!fs.existsSync(p)) { console.warn(`No title file for "${l.title}" (look by ${l.celeb}); skipped`); counts.skipped++; continue; }
    const t = read(p);
    const key = (x) => [x.celeb, x.character, x.season, x.episode, x.scene].join('|');
    if (t.looks.some((x) => key(x) === key(l))) { counts.skipped++; continue; }
    const { title, ...look } = l;
    t.looks.push(look);
    write(p, t);
    counts.looks++;
    counts.items += (l.items || []).length;
  }
}
console.log(`Imported ${counts.celebs} celebrities, ${counts.titles} titles, ${counts.looks} looks (${counts.items} items); ${counts.skipped} skipped.`);
