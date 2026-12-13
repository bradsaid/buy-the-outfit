#!/usr/bin/env node
// Fills in each piece's source_quote: the sentence in its source article's own text that names the
// piece. Only paragraph, caption and heading text is read, never "shop" boxes or product cards, and
// a quote is written only when it carries the brand and every distinctive word of the name.
// Syndicated copies (Yahoo, AOL, MSN) also get original_publisher, read from the page's own data.
//
//   node scripts/quote-sources.js              # dry run: report only (reports/quotes.json)
//   node scripts/quote-sources.js --write      # write source_quote / original_publisher into data/
//   node scripts/quote-sources.js --write <slug>   # one person
//
// Pages are fetched once with the honest User-Agent and cached in reports/cache/ for a week. A page
// that refuses us (403/429) is listed, not retried.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const UA = require('./ua');
const { norm, hasBrand, missingWords, hedgedQuote, garmentMismatch, nameWordsFound, ownWordsMissing } = require('./lib/names');

const ROOT = path.join(__dirname, '..');
const WRITE = process.argv.includes('--write');
const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const CACHE = path.join(ROOT, 'reports/cache');
fs.mkdirSync(CACHE, { recursive: true });
const SYNDICATORS = /(^|\.)(yahoo\.com|aol\.com|msn\.com)$/;

// --- the data, with handles to write back
const files = [];
for (const dir of ['titles', 'appearances']) for (const f of fs.readdirSync(path.join(ROOT, 'data', dir)).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', dir, f), 'utf8'));
  files.push({ file: `${dir}/${f}`, d });
}
const items = [];
for (const { file, d } of files) {
  const looks = file.startsWith('titles/') ? d.looks : Array.isArray(d) ? d : d.appearances;
  const celeb = d.celeb;
  for (const l of looks) if (!only || (l.celeb || celeb) === only) for (const it of l.items || []) items.push({ file, it, who: l.celeb || celeb, where: [l.event, l.scene, l.summary].filter(Boolean).join(' ') });
}

// --- fetching, cached
async function getPage(url) {
  const key = path.join(CACHE, crypto.createHash('sha1').update(url).digest('hex') + '.json');
  if (fs.existsSync(key) && Date.now() - fs.statSync(key).mtimeMs < 7 * 864e5) return JSON.parse(fs.readFileSync(key, 'utf8'));
  let out;
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(25000) });
    out = { status: r.status, final: r.url, html: r.ok ? await r.text() : '' };
  } catch (e) { out = { status: 0, error: e.name, html: '' }; }
  fs.writeFileSync(key, JSON.stringify(out));
  return out;
}

const decode = (s) => s.replace(/&#(x?)([0-9a-f]+);/gi, (m, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…');
// Article text: paragraphs, captions, quotes and headings. Product cards are short and priced, or
// start with Shop/Buy; those blocks are dropped.
function textBlocks(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ');
  const blocks = [];
  for (const m of body.matchAll(/<(p|li|figcaption|blockquote|h2|h3|h4)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const t = decode(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (t.length < 12) continue;
    const words = t.split(' ').length;
    if (/^(shop|buy|see|get)\b|shop now|add to (bag|cart)/i.test(t)) continue;
    if (/"\s*:\s*"|\{"|"\s*,\s*"/.test(t)) continue; // widget data, not prose
    if ((t.match(/[A-Z]/g) || []).length > (t.match(/[a-z]/g) || []).length) continue; // PHOTO CREDITS IN CAPITALS
    if (/[$£€]\s?\d/.test(t) && words < 14 && !/\b(wore|wears|wearing|paired|chose|donned|carried|styled|stepped)\b/i.test(t)) continue;
    blocks.push(t);
  }
  return blocks;
}
const sentences = (t) => t.split(/(?<=[.!?…])\s+(?=[A-Z"“‘'(])/);

// The shortest run of 1-3 consecutive sentences (across paragraph breaks) that names the piece.
// Words that help pick the right sentence when an article covers several looks: the piece's color and
// the look's scene or event.
const wordsOf = (s) => new Set(norm(s).replace(/grey/g, 'gray').replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter((w) => w.length > 3));
function bestQuote(blocks, brand, name, color, context) {
  const all = blocks.flatMap((b) => sentences(b)).map((x) => x.replace(/^(?:[A-Z][A-Z&'’.]*\s+|\|\s+)+(?=[A-Z][a-z])/, '')); // drop a leading credit line in capitals
  const colorWords = [...wordsOf(color || '')];
  const ctx = wordsOf(context || '');
  let best = null;
  for (let i = 0; i < all.length; i++) for (let n = 1; n <= 3 && i + n <= all.length; n++) {
    const w = all.slice(i, i + n).join(' ');
    const brandOk = brand ? hasBrand(w, brand) : nameWordsFound(w, name);
    const miss = missingWords(w, name, brand);
    const kind = garmentMismatch(w, name);
    const score = (brandOk ? 0 : 100) + miss.length * 10 + (kind ? 5 : 0) + (hedgedQuote(w, brand, name) ? 8 : 0) + (n - 1) * 1.5 + ownWordsMissing(w, name) * 0.6 + (/\?\s*$/.test(w) ? 4 : 0) + w.length / 1000;
    const ww = wordsOf(w);
    const bonus = (colorWords.length && colorWords.every((c) => ww.has(c)) ? 0.8 : 0) + Math.min(3, [...ctx].filter((c) => ww.has(c)).length) * 0.15;
    if (!best || score - bonus < best.score) best = { quote: w, brandOk, miss, kind, score: score - bonus };
  }
  return best;
}

function publisherOf(html) {
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1]);
      for (const x of [].concat(j['@graph'] || j)) {
        const n = x && x.provider && x.provider.name;
        if (n && !/yahoo|aol|msn/i.test(n)) return n;
      }
    } catch (e) { /* not JSON */ }
  }
  const id = (html.match(/"providerId":"([a-z_]+?)(?:_\d+)?"/) || [])[1];
  if (id && !/yahoo|aol/.test(id)) return id.split('_').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
  const orig = (html.match(/originally appeared on ([^<.]{3,60})/i) || [])[1];
  return orig ? decode(orig).trim() : null;
}

(async () => {
  const urls = [...new Set(items.map((x) => x.it.source).filter((u) => /^https?:/.test(u || '')))];
  const pages = new Map();
  const queue = urls.slice();
  await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) { const u = queue.shift(); pages.set(u, await getPage(u)); } }));

  const rep = { filled: [], already: [], partial: [], hedged: [], refused: [], publishers: [] };
  for (const x of items) {
    const { it } = x;
    const p = pages.get(it.source);
    const label = `${x.who} | ${it.brand || '-'} ${it.name} | ${it.source}`;
    let host = '';
    try { host = new URL(it.source).hostname; } catch (e) { /* no source */ }
    if (p && p.html && SYNDICATORS.test(host) && !it.original_publisher) {
      const pub = publisherOf(p.html);
      if (pub) { rep.publishers.push(`${label} → ${pub}`); if (WRITE) it.original_publisher = pub; }
    }
    if (it.source_quote) { rep.already.push(label); continue; }
    if (!p || !p.html) { rep.refused.push(`${label} (HTTP ${p ? p.status : '?'})`); continue; }
    const b = bestQuote(textBlocks(p.html), it.brand, it.name, it.color, x.where);
    // A product card or image label: a short line in Title Case, with almost no lowercase words.
    const lower = b ? b.quote.split(/\s+/).filter((w) => /^[a-z]/.test(w) && !/^(in|with|and|of|x|de|la|le|by|the|a)$/.test(w)).length : 0;
    const short = b && (/\?\s*$/.test(b.quote) || (b.quote.split(/\s+/).length < 12 && lower < 2 && !/^episode\b/i.test(b.quote)));
    if (b && b.brandOk && !b.miss.length && !b.kind && !short) {
      const q = b.quote.length > 600 ? `${b.quote.slice(0, 597)}…` : b.quote;
      (hedgedQuote(q, it.brand, it.name) && !it.hedge_ok ? rep.hedged : rep.filled).push(`${label}\n      "${q}"`);
      if (WRITE) { it.source_quote = q; it.sourced_on = new Date().toLocaleDateString('en-CA'); }
    } else {
      rep.partial.push(`${label}\n      ${b ? `${b.brandOk ? '' : it.brand ? 'brand not in any sentence; ' : 'name not in any sentence; '}${b.kind ? 'doesn\'t say the kind of garment; ' : ''}${short ? 'only a short caption or product title; ' : ''}missing: ${b.miss.join(', ') || '-'}\n      closest: "${b.quote.slice(0, 300)}"` : 'no article text found'}`);
    }
  }
  if (WRITE) for (const { file, d } of files) fs.writeFileSync(path.join(ROOT, 'data', file), JSON.stringify(d, null, 2) + '\n');
  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reports/quotes.json'), JSON.stringify(rep, null, 1));
  for (const k of ['hedged', 'partial', 'refused']) if (rep[k].length) console.log(`\n${k.toUpperCase()} (${rep[k].length})\n  ${rep[k].join('\n  ')}`);
  console.log(`\n${items.length} pieces: ${rep.filled.length} quoted, ${rep.hedged.length} quoted but hedged, ${rep.already.length} already had a quote, ${rep.partial.length} name or brand not found in the text, ${rep.refused.length} source refused us. ${rep.publishers.length} syndicated copies with a publisher found.${WRITE ? '' : '\nDry run: nothing written (add --write).'}`);
})();
