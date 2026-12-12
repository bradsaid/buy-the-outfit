#!/usr/bin/env node
// Checks every store link (product_url) and source link in data/titles/ and writes
// reports/link-check.json. 404/410 means the page is gone; 403/429 usually means the site
// blocks scripts, so check those in a browser. Usage: node scripts/check-links.js [--stores-only]
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const storesOnly = process.argv.includes('--stores-only');
const links = [];
for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
  const t = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/titles', f), 'utf8'));
  for (const l of t.looks || []) for (const it of l.items || []) {
    const what = `${t.slug}: ${it.brand} ${it.name}`;
    if (it.product_url) links.push({ kind: 'store', url: it.product_url, what });
    if (it.source && !storesOnly) links.push({ kind: 'source', url: it.source, what });
  }
}
const unique = [...new Map(links.map((l) => [l.kind + l.url, l])).values()];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';
async function check(l) {
  try {
    const res = await fetch(l.url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(20000) });
    l.status = res.status;
    l.final = res.url !== l.url ? res.url : undefined;
    const body = res.ok ? (await res.text()).slice(0, 400000) : '';
    if (res.ok && l.kind === 'store' && /sold out|no longer available|out of stock|page not found|product not found/i.test(body)) l.note = 'page mentions sold out / not found';
  } catch (e) { l.status = 0; l.note = e.name === 'TimeoutError' ? 'timeout' : e.message; }
}
(async () => {
  const queue = unique.slice();
  await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await check(queue.shift()); }));
  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reports/link-check.json'), JSON.stringify(unique, null, 1));
  const gone = unique.filter((l) => l.status === 404 || l.status === 410);
  const blocked = unique.filter((l) => [401, 403, 429, 0].includes(l.status) || l.status >= 500);
  const flagged = unique.filter((l) => l.note && l.status === 200);
  console.log(`Checked ${unique.length} links: ${unique.filter((l) => l.status >= 200 && l.status < 300).length} OK, ${gone.length} gone, ${blocked.length} blocked or failed, ${flagged.length} flagged.`);
  for (const l of gone) console.log(`  GONE ${l.kind} ${l.status} ${l.what}\n       ${l.url}`);
  for (const l of flagged) console.log(`  CHECK ${l.kind} ${l.what}: ${l.note}\n       ${l.url}`);
  for (const l of blocked) console.log(`  BLOCKED ${l.kind} ${l.status} ${l.what}${l.note ? ` (${l.note})` : ''}\n       ${l.url}`);
})();
