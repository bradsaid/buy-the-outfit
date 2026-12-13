#!/usr/bin/env node
// Merges research JSON files into data/. A research file can hold any of:
//   celebs:      [{ slug, name, bio, bio_source, department, credits, credits_source, stylists }]
//   titles:      [{ slug, title, type, years, network, costume_designers, costume_source }]
//   looks:       [{ celeb, title, character, season, episode, episode_title, scene, items }]
//   appearances: [{ celeb, date, event, place, kind, summary, items }]
//   repairs:     [{ brand, name, color, alt_urls }]  more stores for pieces already on file (matched
//                by person, brand and name, and by color when one is given); the photo script then
//                tries them
//   posts:       [{ key, instagram, photo }]  a post or free photo of an outfit already on file;
//                key is "A|date|event" or "L|title|season|episode|character|scene", as
//                scripts/brief.js writes it. Never replaces a post or photo already set.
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
const counts = { celebs: 0, updated: 0, titles: 0, looks: 0, appearances: 0, items: 0, skipped: 0, repaired: 0, posts: 0 };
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

  // Repairs: the person is the research folder's name (research/people/<slug>/...) unless given.
  const folderSlug = (file.match(/people\/([^/]+)\//) || [])[1];
  for (const rep of r.repairs || []) {
    const who = rep.celeb || folderSlug;
    const urls = (rep.alt_urls || []).filter((u) => /^https?:\/\//.test(u));
    if (!who || !urls.length) { counts.skipped++; continue; }
    let hit = 0;
    const colors = new Set();
    const byColor = rep.color && !/not given/i.test(rep.color);
    const fix = (it) => {
      if (norm(it.brand) !== norm(rep.brand) || norm(it.name) !== norm(rep.name)) return false;
      if (byColor && norm(it.color || '') !== norm(rep.color)) return false;
      // A repair adds stores for a piece that already has one; it never links an unlinked piece.
      if (!it.product_url) return false;
      colors.add(it.color || '');
      const all = [it.product_url, ...(it.alt_urls || []), ...urls].filter(Boolean);
      const uniq = [...new Set(all)];
      it.product_url = uniq[0];
      it.alt_urls = uniq.slice(1);
      if (!it.alt_urls.length) delete it.alt_urls;
      return true;
    };
    for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
      const p = path.join(ROOT, 'data/titles', f);
      const t = read(p);
      let changed = false;
      for (const l of t.looks || []) if (l.celeb === who) for (const it of l.items || []) if (fix(it)) { changed = true; hit++; }
      if (changed) write(p, t);
    }
    const ap = path.join(ROOT, 'data/appearances', `${who}.json`);
    if (fs.existsSync(ap)) {
      const cur = read(ap);
      let changed = false;
      for (const a of cur.appearances || []) for (const it of a.items || []) if (fix(it)) { changed = true; hit++; }
      if (changed) write(ap, cur);
    }
    if (colors.size > 1) console.warn(`Repair matched ${hit} pieces in different colors (give "color" to pick one): ${rep.brand} | ${rep.name}`);
    if (hit) counts.repaired++; else { console.warn(`Repair matched nothing: ${rep.brand} | ${rep.name}`); counts.skipped++; }
  }

  // Posts: a photo of the person in an outfit already on file, matched by the brief's key.
  for (const post of r.posts || []) {
    const who = post.celeb || folderSlug;
    const media = {};
    if (/^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(post.instagram || '')) media.instagram = post.instagram.replace('/reel/', '/p/').replace(/\/?$/, '/');
    else if (/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(post.photo || '')) media.photo = post.photo;
    if (!who || !post.key || !Object.keys(media).length) { counts.skipped++; continue; }
    const [kind, ...parts] = String(post.key).split('|');
    let done = false;
    const apply = (o) => { if (o.instagram || o.photo) return 'already has one'; Object.assign(o, media); return 'ok'; };
    if (kind === 'A') {
      const [date, ...ev] = parts;
      const ap = path.join(ROOT, 'data/appearances', `${who}.json`);
      if (fs.existsSync(ap)) {
        const cur = read(ap);
        const a = (cur.appearances || []).find((x) => x.date === date && norm(x.event) === norm(ev.join('|')));
        if (a) { const res = apply(a); if (res === 'ok') { write(ap, cur); counts.posts++; } else console.warn(`Post skipped, ${res}: ${post.key}`); done = true; }
      }
    } else if (kind === 'L') {
      const [titleSlug, season, episode, character, ...scene] = parts;
      const tp = path.join(ROOT, 'data/titles', `${titleSlug}.json`);
      if (fs.existsSync(tp)) {
        const t = read(tp);
        const l = (t.looks || []).find((x) => x.celeb === who && String(x.season ?? '-') === season && String(x.episode ?? '-') === episode && norm(x.character) === norm(character) && norm(x.scene) === norm(scene.join('|')));
        if (l) { const res = apply(l); if (res === 'ok') { write(tp, t); counts.posts++; } else console.warn(`Post skipped, ${res}: ${post.key}`); done = true; }
      }
    }
    if (!done) { console.warn(`Post matched no outfit: ${post.key}`); counts.skipped++; }
  }
}
console.log(`Imported ${counts.celebs} new people (${counts.updated} updated), ${counts.titles} titles, ${counts.looks} looks, ${counts.appearances} appearances (${counts.items} items), ${counts.repaired} repairs, ${counts.posts} posts; ${counts.skipped} skipped as duplicates or unmatched.`);
