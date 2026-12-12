#!/usr/bin/env node
// Merges research JSON files into data/. A research file can hold any of:
//   celebs:      [{ slug, name, bio, bio_source, department, credits, credits_source, stylists }]
//   titles:      [{ slug, title, type, years, network, costume_designers, costume_source }]
//   looks:       [{ celeb, title, character, season, episode, episode_title, scene, items }]
//   appearances: [{ celeb, date, event, place, kind, summary, items }]
//
// New people and titles get new files. For a person already on file, empty fields are filled in
// (bio, credits, stylists...) but nothing written by hand is overwritten. Looks and appearances are
// appended unless the same one is already on file. Usage: node scripts/import-research.js file.json [...]
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const write = (p, obj) => fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const counts = { celebs: 0, updated: 0, titles: 0, looks: 0, appearances: 0, items: 0, skipped: 0 };
const empty = (v) => v == null || v === '' || (Array.isArray(v) && !v.length);
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

fs.mkdirSync(path.join(ROOT, 'data/appearances'), { recursive: true });

for (const file of process.argv.slice(2)) {
  const r = read(file);

  for (const c of r.celebs || []) {
    const p = path.join(ROOT, 'data/celebs', `${c.slug}.json`);
    const fields = ['bio', 'bio_source', 'department', 'credits', 'credits_source', 'stylists'];
    if (!fs.existsSync(p)) {
      const out = { slug: c.slug, name: c.name };
      for (const f of fields) if (!empty(c[f])) out[f] = c[f];
      if (!out.department) out.department = 'women';
      write(p, out);
      counts.celebs++;
      continue;
    }
    const cur = read(p);
    let changed = false;
    for (const f of fields) if (empty(cur[f]) && !empty(c[f])) { cur[f] = c[f]; changed = true; }
    if (changed) { write(p, cur); counts.updated++; }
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
    const key = (x) => [x.celeb, x.character, x.season, x.episode, norm(x.scene)].join('|');
    if (t.looks.some((x) => key(x) === key(l))) { counts.skipped++; continue; }
    const { title, ...look } = l;
    t.looks.push(look);
    write(p, t);
    counts.looks++;
    counts.items += (l.items || []).length;
  }

  for (const a of r.appearances || []) {
    if (!a.celeb || !a.event) { console.warn(`Appearance without celeb or event; skipped`); counts.skipped++; continue; }
    const p = path.join(ROOT, 'data/appearances', `${a.celeb}.json`);
    const cur = fs.existsSync(p) ? read(p) : { celeb: a.celeb, appearances: [] };
    const key = (x) => [String(x.date || '').slice(0, 7), norm(x.event)].join('|');
    if (cur.appearances.some((x) => key(x) === key(a))) { counts.skipped++; continue; }
    const { celeb, ...rest } = a;
    cur.appearances.push(rest);
    cur.appearances.sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')));
    write(p, cur);
    counts.appearances++;
    counts.items += (a.items || []).length;
  }
}
console.log(`Imported ${counts.celebs} new people (${counts.updated} updated), ${counts.titles} titles, ${counts.looks} looks, ${counts.appearances} appearances (${counts.items} items); ${counts.skipped} skipped as duplicates or unmatched.`);
