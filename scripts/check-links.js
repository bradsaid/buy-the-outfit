#!/usr/bin/env node
// Checks every store link (product_url and alt_urls) and source link in data/titles/ and
// data/appearances/, and writes reports/link-check.json. 404/410 means the page is gone;
// 403/429 means the site refuses scripts: check those in a browser, never by retrying or
// changing how we identify ourselves. One request per site at a time, with a pause between.
//
//   node scripts/check-links.js                 # everything
//   node scripts/check-links.js --stores-only   # store links only
//   node scripts/check-links.js <celeb-slug>    # one person
'use strict';
const fs = require('fs');
const path = require('path');
const UA = require('./ua');
const ROOT = path.join(__dirname, '..');
const storesOnly = process.argv.includes('--stores-only');
const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const read = (d) => fs.readdirSync(path.join(ROOT, d)).filter((x) => x.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, d, f), 'utf8')));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const links = [];
const add = (it, what) => {
  for (const url of [it.product_url, ...(it.alt_urls || [])]) if (url) links.push({ kind: 'store', url, what });
  if (it.source && !storesOnly) links.push({ kind: 'source', url: it.source, what });
};
for (const t of read('data/titles')) for (const l of t.looks || []) {
  if (only && l.celeb !== only) continue;
  for (const it of l.items || []) add(it, `${t.slug}: ${it.brand} ${it.name}`);
}
for (const f of read('data/appearances')) {
  if (only && f.celeb !== only) continue;
  for (const a of f.appearances || []) for (const it of a.items || []) add(it, `${f.celeb} at ${a.event}: ${it.brand} ${it.name}`);
}
const unique = [...new Map(links.map((l) => [l.kind + l.url, l])).values()];

async function check(l) {
  try {
    const res = await fetch(l.url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(20000) });
    l.status = res.status;
    l.final = res.url !== l.url ? res.url : undefined;
    const body = res.ok ? (await res.text()).slice(0, 400000) : '';
    if (res.ok && l.kind === 'store' && /no longer available|page not found|product not found/i.test(body)) l.note = 'page says not found / no longer available';
    if (res.ok && l.kind === 'store' && l.final && /\/(search|s)(\/|$)|[?&](q|query|searchterm|keyword|oosredirected)=/i.test(new URL(l.final).pathname + new URL(l.final).search)) l.note = 'redirected to a search page (sold out?)';
  } catch (e) { l.status = 0; l.note = e.name === 'TimeoutError' ? 'timeout' : e.message; }
}

(async () => {
  // Group by site: sites are checked in parallel, but each site gets one request at a time.
  const bySite = new Map();
  for (const l of unique) { const h = new URL(l.url).hostname; if (!bySite.has(h)) bySite.set(h, []); bySite.get(h).push(l); }
  const sites = [...bySite.values()];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (sites.length) {
      const list = sites.shift();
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
  const flagged = unique.filter((l) => l.note && l.status === 200);
  console.log(`Checked ${unique.length} links: ${unique.filter((l) => l.status >= 200 && l.status < 300).length} OK, ${gone.length} gone, ${blocked.length} refused or failed, ${flagged.length} flagged.`);
  for (const l of gone) console.log(`  GONE ${l.kind} ${l.status} ${l.what}\n       ${l.url}`);
  for (const l of flagged) console.log(`  CHECK ${l.kind} ${l.what}: ${l.note}\n       ${l.url}`);
  const bySiteBlocked = {};
  for (const l of blocked) bySiteBlocked[new URL(l.url).hostname] = (bySiteBlocked[new URL(l.url).hostname] || 0) + 1;
  if (blocked.length) console.log(`  Refused or failed, by site (check these in a browser): ${Object.entries(bySiteBlocked).sort((a, b) => b[1] - a[1]).map(([h, n]) => `${h} (${n})`).join(', ')}`);
})();
