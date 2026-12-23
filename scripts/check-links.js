#!/usr/bin/env node
// Checks every store link (product_url and alt_urls) and source link in data/titles/ and
// data/appearances/, and writes reports/link-check.json. 404/410 means the page is gone;
// 403/429 means the site refuses scripts: check those in a browser, never by retrying or
// changing how we identify ourselves. One request per site at a time, with a pause between.
//
//   node scripts/check-links.js                          # everything
//   node scripts/check-links.js --stores-only            # store links only
//   node scripts/check-links.js <celeb-slug>             # one person
//   node scripts/check-links.js --stores-only --write    # also record link_status on each piece
//   node scripts/check-links.js <slug> --skip-host=a.com,b.com   # don't request sites that refused another script today
//
// A store link is also flagged when it redirects to another color, or to a page with no product on
// it (a category or home page), and its schema.org availability is read for sold-out pieces.
// With --write each linked piece gets link_status, checked_on and checked_by "script"; once its
// product_url has failed two checks in a row (dead_checks), a working alt_url takes its place.
// A piece a person checked in a browser (checked_by "human") in the last 30 days keeps its status
// when our script is refused, and so does any piece already found sold out or dead.
'use strict';
const fs = require('fs');
const path = require('path');
const UA = require('./ua');
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const storesOnly = args.includes('--stores-only');
const WRITE = args.includes('--write');
const only = args.find((a) => !a.startsWith('--'));
// --skip-host=a.com,b.com: sites that refused another script today (403/429) aren't requested again.
const SKIP = new Set((args.find((a) => a.startsWith('--skip-host=')) || '').slice('--skip-host='.length).split(',').filter(Boolean));
const TODAY = new Date().toLocaleDateString('en-CA');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const files = ['titles', 'appearances'].flatMap((d) => fs.readdirSync(path.join(ROOT, 'data', d)).filter((x) => x.endsWith('.json')).map((f) => {
  const file = path.join(ROOT, 'data', d, f);
  return { file, dir: d, data: JSON.parse(fs.readFileSync(file, 'utf8')) };
}));

const links = [];
const pieces = [];
const add = (it, what, file) => {
  if (it.product_url) pieces.push({ it, what, file });
  // Amazon pages are never loaded by script.
  for (const url of [it.product_url, ...(it.alt_urls || [])]) if (url && !/^https?:\/\/([^/]+\.)?(amazon\.[a-z.]+|amzn\.to)\//i.test(url)) links.push({ kind: 'store', url, what });
  if (it.source && !storesOnly) links.push({ kind: 'source', url: it.source, what });
};
for (const f of files) {
  if (f.dir === 'titles') {
    for (const l of f.data.looks || []) {
      if (only && l.celeb !== only) continue;
      for (const it of l.items || []) add(it, `${f.data.slug}: ${it.brand} ${it.name}`, f);
    }
  } else {
    if (only && f.data.celeb !== only) continue;
    for (const a of (Array.isArray(f.data) ? f.data : f.data.appearances) || []) for (const it of a.items || []) add(it, `${f.data.celeb} at ${a.event}: ${it.brand} ${it.name}`, f);
  }
}
const unique = [...new Map(links.map((l) => [l.kind + l.url, l])).values()];
const byUrl = new Map(unique.filter((l) => l.kind === 'store').map((l) => [l.url, l]));

// The color a store URL asks for, from a color= style parameter or a color path segment.
const COLOR_KEY = /(^|_)(colou?r|col|variant_color|dwvar_[^=]*_color)$/i;
function colorOf(url) {
  try {
    const u = new URL(url);
    for (const [k, v] of u.searchParams) if (COLOR_KEY.test(k) && v) return v.toLowerCase().replace(/[^a-z0-9]/g, '');
    const m = u.pathname.match(/\/colou?r[-/]([^/]+)/i);
    return m ? m[1].toLowerCase().replace(/[^a-z0-9]/g, '') : null;
  } catch (e) { return null; }
}
// Whether the page is a single product: schema.org Product, og:type product, or a product price tag.
const isProductPage = (html) => /"@type"\s*:\s*"Product"|"@type"\s*:\s*\[[^\]]*"Product"|property=["']og:type["'][^>]*content=["']product|<meta[^>]+(product:price|itemprop=["']price)/i.test(html);
function availability(html) {
  // Only schema.org's words count; some stores also use "availability" for their own codes ("1", "5").
  const found = [...html.matchAll(/"availability"\s*:\s*"(?:https?:\/\/schema\.org\/)?([A-Za-z]+)"/gi)].map((m) => m[1].toLowerCase())
    .filter((a) => /^(instock|outofstock|soldout|discontinued|limitedavailability|preorder|presale|backorder|onlineonly|instoreonly)$/.test(a));
  if (!found.length) return null;
  if (found.some((a) => /instock|limitedavailability|preorder|backorder|onlineonly/.test(a))) return 'in_stock';
  return found.every((a) => /outofstock|soldout|discontinued/.test(a)) ? 'out_of_stock' : null;
}

async function check(l) {
  try {
    const res = await fetch(l.url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(20000) });
    l.status = res.status;
    l.final = res.url !== l.url ? res.url : undefined;
    const body = res.ok ? (await res.text()).slice(0, 600000) : '';
    if (!res.ok || l.kind !== 'store') return;
    const fin = l.final ? new URL(l.final) : null;
    // Store templates carry "no longer available" text on live pages, so it counts only on a page
    // with no product on it.
    if (!isProductPage(body) && /no longer available|page not found|product not found/i.test(body)) l.note = 'page says not found / no longer available';
    else if (fin && /\/(search|s)(\/|$)|[?&](q|query|searchterm|keyword|oosredirected)=/i.test(fin.pathname + fin.search)) l.note = 'redirected to a search page (sold out?)';
    else if (fin && !isProductPage(body)) l.note = 'redirected to a page with no product on it (category or home page?)';
    else if (fin && colorOf(l.url) && colorOf(l.url) !== colorOf(l.final)) l.note = `redirect changed the color (${colorOf(l.url)} → ${colorOf(l.final) || 'none'})`;
    l.availability = availability(body);
  } catch (e) { l.status = 0; l.note = e.name === 'TimeoutError' ? 'timeout' : e.message; }
}

// What one check says about a store link.
function verdict(l) {
  if (!l || l.status == null) return 'unchecked';
  if (l.status === 404 || l.status === 410) return 'dead';
  if (l.status >= 200 && l.status < 300) {
    if (/not found|search page|no product/.test(l.note || '')) return 'dead';
    if (/changed the color/.test(l.note || '')) return 'sold_out_color';
    if (l.availability === 'out_of_stock') return 'sold_out';
    return 'live';
  }
  return 'blocked';
}
const daysSince = (d) => (Date.parse(TODAY) - Date.parse(d)) / 864e5;

function record() {
  const changed = new Set();
  const promoted = [];
  for (const p of pieces) {
    const { it } = p;
    const v = verdict(byUrl.get(it.product_url));
    if (v === 'unchecked') continue;
    if (v === 'blocked') {
      if (it.checked_by === 'human' && it.checked_on && daysSince(it.checked_on) <= 30) continue;
      // A refused check learns nothing: a sold-out or dead finding (by a person, a researcher
      // reading the store page, or an earlier check) stays until a check that gets through.
      if (/^(sold_out|sold_out_color|dead)$/.test(it.link_status || '')) continue;
      it.link_status = 'unchecked_blocked';
    } else if (v === 'dead') {
      // Two failed checks on different days.
      if (!it.dead_checks || it.checked_on !== TODAY) it.dead_checks = (it.dead_checks || 0) + 1;
      const alt = (it.alt_urls || []).find((a) => verdict(byUrl.get(a)) === 'live');
      if (it.dead_checks >= 2 && alt) {
        promoted.push(`${p.what}: ${it.product_url} → ${alt}`);
        it.alt_urls = it.alt_urls.filter((a) => a !== alt);
        it.product_url = alt;
        delete it.dead_checks;
        it.link_status = 'live';
      } else if (it.dead_checks >= 2) it.link_status = 'dead';
      // One failed check isn't enough to hide the button: keep the last status until the second.
    } else {
      delete it.dead_checks;
      it.link_status = v;
    }
    it.checked_on = TODAY;
    it.checked_by = 'script';
    changed.add(p.file);
  }
  for (const f of changed) fs.writeFileSync(f.file, `${JSON.stringify(f.data, null, 2)}\n`);
  console.log(`Recorded link_status on linked pieces in ${changed.size} files.`);
  for (const x of promoted) console.log(`  PROMOTED alt_url: ${x}`);
}

(async () => {
  // Group by site: sites are checked in parallel, but each site gets one request at a time.
  const bySite = new Map();
  for (const l of unique) { const h = new URL(l.url).hostname; if (!bySite.has(h)) bySite.set(h, []); bySite.get(h).push(l); }
  const sites = [...bySite.values()];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (sites.length) {
      const list = sites.shift();
      if (SKIP.has(new URL(list[0].url).hostname)) { for (const l of list) { l.status = 429; l.note = 'not tried: the site refused another script earlier (--skip-host)'; } continue; }
      for (const l of list) {
        await check(l);
        if (l.status === 429) { for (const rest of list.slice(list.indexOf(l) + 1)) { rest.status = 429; rest.note = 'not tried: the site asked us to slow down'; } break; }
        await sleep(1500);
      }
    }
  }));
  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reports/link-check.json'), JSON.stringify(unique, null, 1));
  const gone = unique.filter((l) => l.status === 404 || l.status === 410);
  const blocked = unique.filter((l) => [401, 403, 429, 0].includes(l.status) || l.status >= 500);
  const flagged = unique.filter((l) => (l.note || l.availability === 'out_of_stock') && l.status === 200);
  console.log(`Checked ${unique.length} links: ${unique.filter((l) => l.status >= 200 && l.status < 300).length} OK, ${gone.length} gone, ${blocked.length} refused or failed, ${flagged.length} flagged.`);
  for (const l of gone) console.log(`  GONE ${l.kind} ${l.status} ${l.what}\n       ${l.url}`);
  for (const l of flagged) console.log(`  CHECK ${l.kind} ${l.what}: ${l.note || 'schema.org says out of stock'}\n       ${l.url}${l.final ? `\n    →  ${l.final}` : ''}`);
  const bySiteBlocked = {};
  for (const l of blocked) bySiteBlocked[new URL(l.url).hostname] = (bySiteBlocked[new URL(l.url).hostname] || 0) + 1;
  if (blocked.length) console.log(`  Refused or failed, by site (check these in a browser): ${Object.entries(bySiteBlocked).sort((a, b) => b[1] - a[1]).map(([h, n]) => `${h} (${n})`).join(', ')}`);
  if (WRITE) record();
})();
