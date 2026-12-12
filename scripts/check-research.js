#!/usr/bin/env node
// Checks research JSON (profile.json, on_screen.json, off_screen.json) before it is imported, and
// lists everything that needs a human look: missing sources, banned sources, research notes left
// in fields, made-up-looking values, looks with nothing to buy. Nothing is changed.
//
//   node scripts/check-research.js research/people/<slug>/*.json
//
// Exit code 1 if anything is an ERROR (fix before importing); WARN lines are judgment calls.
'use strict';
const fs = require('fs');

const CATS = new Set('coat jacket blazer suit vest sweater cardigan sweatshirt shirt polo tee top pants jeans shorts dress skirt jumpsuit set uniform robe costume swimwear lingerie shoes boots sneakers bag necklace earrings ring bracelet watch jewelry sunglasses glasses hat belt scarf tie gloves socks tights accessory other'.split(' '));
const STATUS = new Set(['confirmed', 'identified', 'custom', 'vintage']);
const KINDS = new Set(['red carpet', 'premiere', 'press tour', 'award show', 'talk show', 'event', 'fashion show', 'street style', 'photo call', 'social post']);
const BANNED = /wornontv|spotern|shopyourtv|thetake|pinterest\.|reddit\.com|instagram\.com\/(?!p\/)|amazon\.|amzn\./i;
const HEDGES = /\b(not specified|unspecified|unclear|unknown|possibly|probably|likely|maybe|appears to|seems|unconfirmed|tbd|n\/a|per the|according to)\b|\?|\(episode/i;
const isHttp = (s) => typeof s === 'string' && /^https?:\/\/[^\s]+$/.test(s);
const issues = [];
const add = (level, where, msg) => issues.push(`${level.padEnd(5)} ${where}: ${msg}`);

function checkItem(it, where, seen) {
  const w = `${where} › ${[it.brand, it.name].filter(Boolean).join(' ') || it.category || 'item'}`;
  if (!isHttp(it.source)) add('ERROR', w, 'no source URL');
  else if (BANNED.test(it.source)) add('ERROR', w, `source is a banned site (${it.source})`);
  if (!STATUS.has(it.status)) add('ERROR', w, `status "${it.status}" is not confirmed, identified, custom or vintage`);
  if (!CATS.has(it.category)) add('ERROR', w, `category "${it.category}" is not allowed`);
  if (!it.name && !it.brand) add('ERROR', w, 'no brand and no name');
  if (/^(unknown|none|n\/a|custom|vintage)$/i.test(String(it.brand || '').trim())) add('ERROR', w, `brand "${it.brand}" should be null`);
  for (const f of ['name', 'color', 'brand']) if (it[f] && HEDGES.test(it[f])) add('WARN', w, `${f} reads like a research note: "${it[f]}"`);
  if (it.name && /,\s*(worn|styled|paired|layered|teamed|with)\b/i.test(it.name)) add('WARN', w, `name carries a styling note (put it in the scene or summary): "${it.name}"`);
  if (it.product_url != null && !isHttp(it.product_url)) add('ERROR', w, `product_url isn't a URL: ${it.product_url}`);
  if (isHttp(it.product_url) && BANNED.test(it.product_url)) add('ERROR', w, `product_url is a banned or Amazon link`);
  if (isHttp(it.product_url) && /[?&](q|query|search|s)=|\/search\b|\/s\?/i.test(it.product_url)) add('ERROR', w, 'product_url is a search page');
  if (it.status === 'custom' && it.product_url) add('WARN', w, 'custom piece with a product_url');
  for (const a of it.alt_urls || []) if (!isHttp(a) || BANNED.test(a)) add('ERROR', w, `bad alt_url: ${a}`);
  if (it.price && !/\(\w{3,9} \d{4}\)|\d{4}\)/.test(it.price)) add('WARN', w, `price has no date: "${it.price}"`);
  if (it.price && !/[$£€¥]|USD|GBP|EUR/.test(it.price)) add('WARN', w, `price has no currency: "${it.price}"`);
  if (!it.source_note) add('WARN', w, 'no source_note saying who identified it');
  if (!it.color) add('WARN', w, 'no color');
  const key = `${String(it.brand).toLowerCase()}|${String(it.name).toLowerCase()}|${String(it.color).toLowerCase()}`;
  if (seen.has(key)) add('WARN', w, `same piece already listed in ${seen.get(key)}`);
  else seen.set(key, where);
}

for (const file of process.argv.slice(2)) {
  let r;
  try { r = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { add('ERROR', file, `not valid JSON: ${e.message}`); continue; }
  const f = file.split('/').slice(-2).join('/');
  const seen = new Map();

  for (const c of r.celebs || []) {
    if (!c.slug || !c.name) add('ERROR', f, 'person without slug or name');
    if (!c.bio || c.bio.split(/[.!?]\s/).length > 5) add('WARN', `${f} › ${c.name}`, 'bio missing or longer than 2–3 sentences');
    if (!isHttp(c.bio_source)) add('ERROR', `${f} › ${c.name}`, 'bio has no source');
    if (c.bio && /\b(married|divorc|husband|wife|boyfriend|girlfriend|dating|engaged|pregnan|daughter|son\b|children|baby|diagnos|rehab)\w*/i.test(c.bio)) add('ERROR', `${f} › ${c.name}`, 'bio mentions personal life');
    if (!(c.credits || []).length) add('WARN', `${f} › ${c.name}`, 'no credits');
    else if (!isHttp(c.credits_source)) add('WARN', `${f} › ${c.name}`, 'credits have no source');
    for (const cr of c.credits || []) if (!cr.title || !cr.year || !/^(film|series)$/.test(cr.type || '')) add('WARN', `${f} › credits`, `incomplete credit: ${JSON.stringify(cr)}`);
  }

  for (const t of r.titles || []) {
    if (!t.slug || !t.title || !/^(film|series)$/.test(t.type || '')) add('ERROR', `${f} › titles`, `incomplete title: ${t.title || t.slug}`);
    if ((t.costume_designers || []).length && !isHttp(t.costume_source)) add('WARN', `${f} › ${t.title}`, 'costume designers without a source');
  }

  for (const [i, l] of (r.looks || []).entries()) {
    const w = `${f} › ${l.title} ${l.season != null ? `S${l.season}E${l.episode ?? '?'}` : ''} ${l.character || ''} (look ${i + 1})`.replace(/\s+/g, ' ');
    if (!l.celeb || !l.title) add('ERROR', w, 'look without celeb or title');
    if (l.episode != null && l.season == null) add('ERROR', w, 'episode without season');
    if (l.episode != null && !l.episode_title) add('WARN', w, 'episode number without an episode title: check the source states it');
    if (l.scene && HEDGES.test(l.scene)) add('WARN', w, `scene reads like a research note: "${l.scene}"`);
    if (!(l.items || []).length) add('ERROR', w, 'no items');
    if ((l.items || []).length && !l.items.some((it) => isHttp(it.product_url))) add('WARN', w, 'nothing in this look can be bought');
    for (const it of l.items || []) checkItem(it, w, seen);
  }

  for (const [i, a] of (r.appearances || []).entries()) {
    const w = `${f} › ${a.date || '?'} ${a.event || '(no event)'} (appearance ${i + 1})`;
    if (!a.celeb || !a.event) add('ERROR', w, 'appearance without celeb or event');
    if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(a.date || '')) add('ERROR', w, `date "${a.date}" isn't YYYY-MM-DD, YYYY-MM or YYYY`);
    if (a.kind && !KINDS.has(a.kind)) add('ERROR', w, `kind "${a.kind}" is not allowed`);
    if (!a.kind) add('WARN', w, 'no kind');
    if (a.summary && HEDGES.test(a.summary)) add('WARN', w, `summary reads like a research note: "${a.summary}"`);
    if (!(a.items || []).length) add('ERROR', w, 'no items');
    if ((a.items || []).length && !a.items.some((it) => isHttp(it.product_url))) add('WARN', w, 'nothing in this appearance can be bought');
    for (const it of a.items || []) checkItem(it, w, seen);
  }

  for (const rep of r.repairs || []) {
    const w = `${f} › repair ${rep.brand} ${rep.name}`;
    if (!rep.brand || !rep.name) add('ERROR', w, 'repair without brand and name');
    if (!(rep.alt_urls || []).length) add('WARN', w, 'repair without store URLs');
    for (const a of rep.alt_urls || []) if (!isHttp(a) || BANNED.test(a)) add('ERROR', w, `bad store URL: ${a}`);
  }

  // Posts: a photo of the person in an outfit (Instagram embed or a Wikimedia Commons file).
  const keys = new Set();
  for (const p of r.posts || []) {
    const w = `${f} › post ${String(p.key || '?').slice(0, 70)}`;
    if (!/^(A\|\d{4}-\d{2}(-\d{2})?\||L\|[a-z0-9-]+\|[^|]+\|[^|]+\|[^|]+\|)/.test(p.key || '')) add('ERROR', w, 'key not copied from the brief ("A|date|event" or "L|title|season|episode|character|scene")');
    if (keys.has(p.key)) add('ERROR', w, 'same outfit twice'); keys.add(p.key);
    const ig = p.instagram, ph = p.photo;
    if (ig && ph) add('ERROR', w, 'give instagram or photo, not both');
    if (!ig && !ph) add('ERROR', w, 'neither instagram nor photo');
    if (ig && !/^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(ig)) add('ERROR', w, `not an Instagram post URL (https://www.instagram.com/p/CODE/): ${ig}`);
    if (ph && !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(ph)) add('ERROR', w, `not a Wikimedia Commons file page: ${ph}`);
    if (!p.account) add('WARN', w, 'no account or photographer named');
    if (p.account && /(fan|fashion_?id|outfits?of|style(file|watch)|closet|wardrobe|paparazzi|getty|backgrid|splash|shutterstock|justjared|dailymail|tmz|pagesix|hollywoodlife|perezhilton|celebrityaccess)/i.test(p.account)) add('WARN', w, `account looks like a fan, outfit-ID or agency account: ${p.account}`);
  }
}

const errors = issues.filter((x) => x.startsWith('ERROR')).length;
console.log(issues.length ? issues.join('\n') : 'No issues.');
console.log(`\n${errors} error(s), ${issues.length - errors} warning(s).`);
process.exit(errors ? 1 : 0);
