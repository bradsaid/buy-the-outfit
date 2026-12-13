#!/usr/bin/env node
// Checks that each item's source page actually names the item's brand (and, where possible, a word
// from the product name). Writes reports/source-check.json and prints anything that needs a look.
// Pages that block scripts (403/429) are listed as "unchecked": open those in a browser.
//   node scripts/verify-sources.js          # everyone
//   node scripts/verify-sources.js <slug>   # one person's pieces (shows, films and appearances)
//   node scripts/verify-sources.js <slug> --skip-host=a.com   # leave out sites that refused another script today
'use strict';
// Other ways sources write a brand.
const BRAND_SPELLINGS = { bulgari: ['bvlgari'], 'by malene birger': ['malene birger', 'marlene birger'], 'la doublej': ['le double j', 'la double j'], 'sa su phi': ['sasuphi'], 'saint laurent': ['ysl', 'yves saint laurent'] };
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const UA = require('./ua');
const norm = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&amp;/g, '&').replace(/[’'`]/g, '').replace(/\s+/g, ' ');
const STOP = new Set(['the', 'and', 'with', 'for', 'in', 'a', 'of', 'her', 'from', 'made', 'worn', 'custom', 'vintage', 'dress', 'top', 'set', 'style', 'bought', 'show', 'film']);
const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
// --skip-host=a.com,b.com: sites that refused another script today (403/429) aren't requested again.
const SKIP = new Set((process.argv.find((a) => a.startsWith('--skip-host=')) || '').slice('--skip-host='.length).split(',').filter(Boolean));
const items = [];
for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
  const t = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/titles', f), 'utf8'));
  for (const l of t.looks || []) if (!only || l.celeb === only) for (const it of l.items || []) items.push({ title: t.slug, character: l.character, ...it });
}
const appDir = path.join(ROOT, 'data/appearances');
if (fs.existsSync(appDir)) for (const f of fs.readdirSync(appDir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(appDir, f), 'utf8'));
  if (only && d.celeb !== only) continue;
  for (const a of d.appearances || []) for (const it of a.items || []) items.push({ title: `${d.celeb}: ${a.event}`, ...it });
}
const pages = new Map();
// A host that answers 403 or 429 has refused us: its other pages aren't requested in this run.
const refused = {};
for (const h of SKIP) refused[h] = 429;
async function get(url) {
  if (!pages.has(url)) pages.set(url, (async () => {
    const host = new URL(url).hostname;
    if (refused[host]) return { status: refused[host] };
    try {
      const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(25000) });
      if (r.status === 403 || r.status === 429) refused[host] = r.status;
      if (!r.ok) return { status: r.status };
      const html = await r.text();
      // Product links in the page count too: an article may link the product without naming the brand.
      const links = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((m) => decodeURIComponent(m[1].replace(/&amp;/g, '&')).toLowerCase()).join(' ');
      return { status: r.status, links, text: norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&#(x?)([0-9a-f]+);/gi, (m, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&nbsp;/g, ' ')) };
    } catch (e) { return { status: 0, error: e.name }; }
  })());
  return pages.get(url);
}
(async () => {
  const queue = items.slice();
  const results = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const it = queue.shift();
      const p = await get(it.source);
      const r = { title: it.title, brand: it.brand, name: it.name, source: it.source, status: p.status };
      if (!p.text) { r.result = 'unchecked'; results.push(r); continue; }
      const brandWords = it.brand ? norm(it.brand).replace(/\b(new york|paris|london)\b/g, '').trim() : null;
      const brandAlts = brandWords ? [brandWords, brandWords.replace(/[^a-z0-9 ]/g, ''), brandWords.replace(/ & /g, ' and '), brandWords.replace(/[^a-z0-9]+/g, ' ').trim(), brandWords.split(/[^a-z0-9]+/)[0], ...(BRAND_SPELLINGS[brandWords] || [])] : [];
      r.brandFound = brandWords ? brandAlts.some((b) => b && b.length > 2 && p.text.includes(b)) : null;
      if (r.brandFound === false && it.product_url) {
        const prod = it.product_url.toLowerCase().replace(/[?#].*$/, '');
        if (p.links.includes(prod) || p.links.includes(prod.replace(/^https?:\/\/(www\.)?/, ''))) { r.brandFound = true; r.linked = true; }
      }
      const words = norm(it.name).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((w) => w.length > 3 && !STOP.has(w));
      r.nameWords = words.length ? `${words.filter((w) => p.text.includes(w)).length}/${words.length}` : '-';
      r.result = r.brandFound === false ? 'BRAND NOT FOUND' : 'ok';
      results.push(r);
    }
  }));
  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, only ? `reports/source-check-${only}.json` : 'reports/source-check.json'), JSON.stringify(results, null, 1));
  const by = (k) => results.filter((r) => r.result === k);
  console.log(`${results.length} items, ${pages.size} source pages: ${by('ok').length} ok, ${by('BRAND NOT FOUND').length} brand not found, ${by('unchecked').length} unchecked.`);
  for (const r of by('BRAND NOT FOUND')) console.log(`  BRAND NOT FOUND  ${r.title}: ${r.brand} — ${r.name}\n     ${r.source}`);
  const weak = by('ok').filter((r) => r.nameWords !== '-' && r.nameWords.startsWith('0/'));
  for (const r of weak) console.log(`  name words absent (${r.nameWords})  ${r.title}: ${r.brand || '(no brand)'} — ${r.name}`);
  const blocked = [...new Set(by('unchecked').map((r) => `${r.status} ${new URL(r.source).hostname}`))];
  if (blocked.length) console.log(`  Unchecked hosts: ${blocked.join(', ')}`);
})();
