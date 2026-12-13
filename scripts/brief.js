#!/usr/bin/env node
// Fills in a research brief from docs/briefs/ for one person and prints it (and saves a copy in
// research/people/<slug>/). The brief is what a research agent is given. See docs/PROCESS.md.
//
//   node scripts/brief.js profile <slug>
//   node scripts/brief.js on-screen <slug>
//   node scripts/brief.js off-screen <slug> [--since 2024-01]
//   node scripts/brief.js photos <slug>        # other stores for pieces with no product photo
//   node scripts/brief.js posts <slug>         # an Instagram post or free photo of each outfit
//   node scripts/brief.js grok-off-screen <slug> [--since 2024-01]   # a prompt to paste into Grok
//   node scripts/brief.js audit <slug>         # re-check on-screen pieces made before the current rules
//
// The person's name and department come from data/roster.json (or data/celebs/<slug>.json).
// on-screen and off-screen read the step 1 output, research/people/<slug>/profile.json.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const [kind, slug, ...rest] = process.argv.slice(2);
const KINDS = ['profile', 'on-screen', 'off-screen', 'photos', 'posts', 'grok-off-screen', 'audit'];
if (!KINDS.includes(kind) || !slug) { console.error(`Usage: node scripts/brief.js <${KINDS.join('|')}> <slug> [--since YYYY-MM]`); process.exit(1); }
const opt = (name, def) => { const i = rest.indexOf(`--${name}`); return i >= 0 ? rest[i + 1] : def; };

const roster = fs.existsSync(path.join(ROOT, 'data/roster.json')) ? read(path.join(ROOT, 'data/roster.json')).people || [] : [];
const celebFile = path.join(ROOT, 'data/celebs', `${slug}.json`);
const celeb = fs.existsSync(celebFile) ? read(celebFile) : {};
const person = roster.find((p) => p.slug === slug) || {};
const name = person.name || celeb.name;
if (!name) { console.error(`No one with slug "${slug}" in data/roster.json or data/celebs/.`); process.exit(1); }
const dept = person.department || celeb.department || 'women';
const outDir = path.join(ROOT, 'research/people', slug);
fs.mkdirSync(outDir, { recursive: true });
const profilePath = path.join(outDir, 'profile.json');
const profile = fs.existsSync(profilePath) ? read(profilePath) : null;
if (['on-screen', 'off-screen'].includes(kind) && !profile) { console.error(`Run step 1 first: research/people/${slug}/profile.json is missing.`); process.exit(1); }
const today = new Date().toLocaleDateString('en-CA');
const since = opt('since', `${new Date().getFullYear() - 2}-01`);

// What's already on the site for this person, so research doesn't repeat it.
function existingScreen() {
  const lines = [];
  const dir = path.join(ROOT, 'data/titles');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
    const t = read(path.join(dir, f));
    for (const l of t.looks || []) {
      if (l.celeb !== slug) continue;
      const ep = l.season != null ? ` S${l.season}${l.episode != null ? `E${l.episode}` : ''}` : '';
      const pieces = (l.items || []).map((it) => [it.brand, it.name].filter(Boolean).join(' ')).join('; ');
      lines.push(`- ${t.title}${ep}, ${l.character}: ${pieces}`);
    }
  }
  return lines.length ? lines.join('\n') : '- Nothing yet.';
}
function existingApps() {
  const p = path.join(ROOT, 'data/appearances', `${slug}.json`);
  if (!fs.existsSync(p)) return '- Nothing yet.';
  const lines = (read(p).appearances || []).map((a) => `- ${a.date || '?'} ${a.event}: ${(a.items || []).map((it) => [it.brand, it.name].filter(Boolean).join(' ')).join('; ')}`);
  return lines.length ? lines.join('\n') : '- Nothing yet.';
}

// This person's pieces already on the site that can't be promoted yet: no store link we could
// check, so no photo. The researcher looks for the same piece at other stores.
function repairs(kindWanted) {
  const images = fs.existsSync(path.join(ROOT, 'data/images.json')) ? read(path.join(ROOT, 'data/images.json')) : { images: {}, failed: {} };
  const lines = [];
  const consider = (it, where) => {
    if (['custom', 'vintage'].includes(it.status) || it.color_sold_out || it.photo === false || !it.brand) return;
    // Only pieces that already have a store page the source names: finding a store for a piece
    // described only in general words would be matching it ourselves (the name rule).
    if (!it.product_url || /^(sold_out|dead)$/.test(it.link_status || '')) return;
    if (images.images && images.images[it.product_url]) return;
    const why = `store link refused our check (${(images.failed[it.product_url] || {}).reason || 'not checked yet'}): ${it.product_url}`;
    lines.push(`- ${it.brand} | ${it.name} | ${it.color || 'color not given'} | worn in ${where} | ${why}`);
  };
  if (kindWanted === 'screen') {
    for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
      const t = read(path.join(ROOT, 'data/titles', f));
      for (const l of t.looks || []) if (l.celeb === slug) for (const it of l.items || []) consider(it, `${t.title}${l.season != null ? ` S${l.season}${l.episode != null ? `E${l.episode}` : ''}` : ''}`);
    }
  } else {
    const p = path.join(ROOT, 'data/appearances', `${slug}.json`);
    if (fs.existsSync(p)) for (const a of read(p).appearances || []) for (const it of a.items || []) consider(it, `${a.event} (${a.date})`);
  }
  return lines.length ? lines.join('\n') : '- None.';
}

// Each outfit of this person's with no post or photo yet, keyed so the import can find it again.
// The key format is shared with scripts/import-research.js (postKey).
function outfits() {
  const lines = [];
  const pieces = (items) => (items || []).map((it) => [it.brand, it.name, it.color && `(${it.color})`].filter(Boolean).join(' ')).join('; ');
  const sources = (items) => [...new Set((items || []).map((it) => it.source).filter(Boolean))].join(' , ');
  const p = path.join(ROOT, 'data/appearances', `${slug}.json`);
  if (fs.existsSync(p)) for (const a of read(p).appearances || []) {
    if (a.instagram || a.photo) continue;
    lines.push(`- key "A|${a.date}|${a.event}": ${a.event}${a.place ? `, ${a.place}` : ''}, ${a.date} (${a.kind || 'appearance'}). ${a.summary ? `${a.summary.replace(/[.\s]*$/, '')}. ` : ''}Pieces: ${pieces(a.items)}. Sources: ${sources(a.items)}`);
  }
  for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
    const t = read(path.join(ROOT, 'data/titles', f));
    for (const l of t.looks || []) {
      if (l.celeb !== slug || l.instagram || l.photo) continue;
      const ep = l.season != null ? ` S${l.season}${l.episode != null ? `E${l.episode}` : ''}` : '';
      lines.push(`- key "L|${t.slug}|${l.season ?? '-'}|${l.episode ?? '-'}|${l.character}|${l.scene || ''}": ${t.title}${ep}, as ${l.character}: ${l.scene || ''}. Pieces: ${pieces(l.items)}. Sources: ${sources(l.items)}`);
    }
  }
  return lines.length ? lines.join('\n') : '- None: every outfit already has one.';
}

// Every on-screen piece of this person's, with an id "<title slug>#<look>.<item>" (both counted from 0
// in the title file) that scripts/apply-audit.js uses to find it again.
function auditItems() {
  const lines = [];
  for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json')).sort()) {
    const t = read(path.join(ROOT, 'data/titles', f));
    (t.looks || []).forEach((l, li) => {
      if (l.celeb !== slug) return;
      const ep = l.season != null ? ` S${l.season}${l.episode != null ? `E${l.episode}` : ''}` : '';
      lines.push(`\n${t.title}${ep}, as ${l.character}${l.scene ? `: ${l.scene}` : ''}`);
      (l.items || []).forEach((it, ii) => {
        lines.push(`- id "${t.slug}#${li}.${ii}": ${it.brand} | ${it.name} | color ${it.color || 'not given'} | status ${it.status} | store ${it.product_url || 'none'}${(it.alt_urls || []).length ? ` | also ${it.alt_urls.join(' , ')}` : ''}\n  source ${it.source}${it.source_note ? `\n  note: ${it.source_note}` : ''}`);
      });
    });
  }
  return lines.join('\n').trim() || '- None.';
}

// Stores by whether our photo script could read their product pages (data/images.json).
function storeList(good) {
  const images = fs.existsSync(path.join(ROOT, 'data/images.json')) ? read(path.join(ROOT, 'data/images.json')) : { images: {}, failed: {} };
  const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return null; } };
  const ok = new Set(Object.keys(images.images || {}).map(host).filter(Boolean));
  if (good) return [...ok].sort().join(', ') || '- None yet.';
  const bad = new Set(Object.entries(images.failed || {}).filter(([, v]) => /HTTP (403|429|503)|bot/i.test(v.reason)).map(([u]) => host(u)).filter((h) => h && !ok.has(h)));
  return [...bad].sort().join(', ') || '- None yet.';
}

const rank = { high: 0, medium: 1, low: 2, none: 3 };
const titles = () => (profile.on_screen_map || []).filter((t) => t.coverage !== 'none')
  .sort((a, b) => (rank[a.coverage] ?? 3) - (rank[b.coverage] ?? 3))
  .map((t) => `- ${t.title} (slug "${t.slug}"; ${[t.years, t.type, t.network].filter(Boolean).join(', ')})${(t.costume_designers || []).length ? `, costume design ${t.costume_designers.join(' and ')}` : ''}; coverage ${t.coverage}${(t.articles || []).length ? `; articles: ${t.articles.join(' , ')}` : ''}`)
  .join('\n') || '- None were rated; check the credits for modern-day roles.';
const apps = () => (profile.off_screen_map || [])
  .sort((a, b) => (a.buyable === 'likely' ? 0 : 1) - (b.buyable === 'likely' ? 0 : 1) || String(b.date).localeCompare(String(a.date)))
  .map((a) => `- ${a.date || '?'} ${a.event}${a.place ? `, ${a.place}` : ''} (${a.kind || '?'}; buyable ${a.buyable || '?'})${(a.articles || []).length ? `: ${a.articles.join(' , ')}` : ''}`)
  .join('\n') || '- None found in step 1; search for them.';
const stylists = () => {
  const s = ((profile.celebs || [])[0] || {}).stylists || celeb.stylists || [];
  return s.length ? s.map((x) => x.name).join(', ') : 'not found in step 1';
};

let text = fs.readFileSync(path.join(ROOT, 'docs/briefs', `${kind}.md`), 'utf8');
const fill = {
  TODAY: today, NAME: name, SLUG: slug, DEPT: dept, OUT: outDir, SINCE: since,
  RULES: () => fs.readFileSync(path.join(ROOT, 'docs/briefs/_rules.md'), 'utf8').trim(),
  TITLES: titles, APPEARANCES: apps, STYLISTS: stylists,
  SITE_TITLES: () => fs.readdirSync(path.join(ROOT, 'data/titles')).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')).join(', '),
  EXISTING: () => (/off-screen/.test(kind) ? existingApps() : existingScreen()),
  REPAIRS: () => repairs(kind === 'off-screen' ? 'off' : 'screen'),
  REPAIRS_ALL: () => [repairs('screen'), repairs('off')].filter((x) => x !== '- None.').join('\n') || '- None.',
  GOOD_STORES: () => storeList(true), BAD_STORES: () => storeList(false),
  OUTFITS: outfits, COMMONS_NAME: () => name.replace(/ /g, '_'), AUDIT_ITEMS: auditItems,
};
text = text.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => {
  if (!(k in fill)) throw new Error(`Unknown placeholder ${m} in docs/briefs/${kind}.md`);
  return typeof fill[k] === 'function' ? fill[k]() : fill[k];
});
fs.writeFileSync(path.join(outDir, `brief-${kind}.md`), text);
process.stdout.write(text);
