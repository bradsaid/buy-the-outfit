#!/usr/bin/env node
// Checks the built site in dist/ (run node build.js first):
//   - every JSON-LD block parses and has @context and @type
//   - no Product, Offer, Review or AggregateRating markup anywhere (we don't sell or rate)
//   - WebSite only on the home page; a BreadcrumbList on every page with breadcrumbs
//   - every Product's #anchor exists on its page; no duplicate ids on a page
//   - <title> at most 60 characters and unique among indexed pages; a meta description on every page
//   - sitemap lists every indexed page and no noindex page
// Exit code 1 on any failure.
'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const REJECTED = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/rejected-stores.json'), 'utf8'));
const rejectedHost = (u) => {
  try {
    const host = new URL(u, 'https://celeboutfitlist.com').hostname.replace(/^www\./, '').toLowerCase();
    return (REJECTED.stores || []).find((s) => host === s.domain || host.endsWith(`.${s.domain}`)) || null;
  } catch { return null; }
};
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.html')) files.push(p); } })(DIST);

const fails = [];
const fail = (file, msg) => fails.push(`${path.relative(DIST, file)}: ${msg}`);
const FORBIDDEN_TYPES = /^(Product|Offer|AggregateOffer|Review|AggregateRating|Rating)$/;
const FORBIDDEN_KEYS = new Set(['lowPrice', 'highPrice', 'aggregateRating', 'review', 'reviewRating']);
const titles = new Map();
const descs = new Map();
let blocks = 0, products = 0, indexed = 0, noindexed = 0;
const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8') : '';
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
const BASE = (fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').match(/data-base="([^"]*)"/) || [, ''])[1];

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const isHome = rel === '/';
  const is404 = /404\.html$/.test(file);
  if (/^\/[0-9a-f]{32}\.html$/.test(rel)) continue; // retailer verification file, not a content page
  const noindex = /<meta name="robots" content="noindex">/.test(html);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const idSet = new Set(ids);
  if (idSet.size !== ids.length) fail(file, `duplicate ids: ${[...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))].slice(0, 5).join(', ')}`);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const t = title && title.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  if (!t) fail(file, 'no <title>');
  else if (!is404) {
    if (t.length > 60) fail(file, `title over 60 characters (${t.length}): ${t}`);
    if (!noindex) { if (titles.has(t)) fail(file, `same title as ${titles.get(t)}: ${t}`); else titles.set(t, rel); }
  }
  // Measure the text a reader sees, as the title check does: &quot; is one character, not six.
  const desc = ((html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"') || undefined;
  if (is404) { /* the 404 page needs no description */ }
  else if (!desc || desc.length < 50) fail(file, 'no meta description (or under 50 characters)');
  else if (desc.length > 160) fail(file, `meta description over 160 characters (${desc.length})`);
  else if (/…$|\.\.\.$/.test(desc)) fail(file, 'meta description is cut off');
  else if (!noindex && (desc.length < 135 || desc.length > 155)) fail(file, `meta description is ${desc.length} characters (want 135-155)`);
  else if (!noindex) { if (descs.has(desc)) fail(file, `same meta description as ${descs.get(desc)}`); else descs.set(desc, rel); }
  for (const m of html.matchAll(/<(?:a|span) class="item-img"[^>]*>\s*<img [^>]*>/g)) if (!/alt="[^"]{10,}"/.test(m[0])) fail(file, 'product photo without alt text');
  for (const m of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const hit = rejectedHost(m[1]);
    if (hit) fail(file, `rejected store link to ${hit.name}: ${m[1]}`);
  }
  if (!is404) {
    if (noindex) { noindexed++; if (inSitemap.has(BASE + rel)) fail(file, 'noindex page is in the sitemap'); }
    else { indexed++; if (!inSitemap.has(BASE + rel)) fail(file, 'indexed page missing from the sitemap'); }
  }
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let types = [];
  for (const raw of lds) {
    blocks++;
    let d;
    try { d = JSON.parse(raw); } catch (e) { fail(file, `JSON-LD doesn't parse: ${e.message}`); continue; }
    if (d['@context'] !== 'https://schema.org' || !d['@type']) fail(file, 'JSON-LD block without @context or @type');
    types.push(d['@type']);
    (function visit(o, where) {
      if (Array.isArray(o)) return o.forEach((x, i) => visit(x, `${where}[${i}]`));
      if (!o || typeof o !== 'object') return;
      if (o['@type'] && FORBIDDEN_TYPES.test(o['@type'])) fail(file, `forbidden type ${o['@type']} at ${where}`);
      for (const k of Object.keys(o)) if (FORBIDDEN_KEYS.has(k)) fail(file, `forbidden property ${k} at ${where}`);
      if (o['@type'] === 'Product') {
        products++;
        if (!o.name) fail(file, `Product without a name at ${where}`);
        if (!o.description || !String(o.description).trim()) fail(file, `Product without a description (${o.name})`);
        const anchor = String(o.url || '').split('#')[1];
        if (!anchor || !idSet.has(anchor)) fail(file, `Product anchor #${anchor} isn't on the page (${o.name})`);
        if (!o.image) fail(file, `Product without an image (${o.name})`);
        else if (!/^https:\/\/celeboutfitlist\.com\//.test(Array.isArray(o.image) ? o.image[0] : o.image)) fail(file, `Product image is not an absolute site URL (${o.name})`);
        if (o.brand && (o.brand['@type'] !== 'Brand' || !o.brand.name)) fail(file, `Product brand is not a Brand (${o.name})`);
        const offer = o.offers;
        if (!offer || offer['@type'] !== 'Offer') fail(file, `Product without an Offer (${o.name})`);
        else {
          if (offer.priceCurrency !== 'USD') fail(file, `Offer priceCurrency is not USD (${o.name})`);
          if (!/^\d+\.\d{2}$/.test(String(offer.price || ''))) fail(file, `Offer price is not a plain USD amount (${o.name})`);
          if (!/^https:\/\/schema\.org\/(InStock|OutOfStock)$/.test(offer.availability || '')) fail(file, `Offer availability is missing (${o.name})`);
          if (!/^https?:\/\//.test(offer.url || '')) fail(file, `Offer url is not absolute (${o.name})`);
        }
      }
      if (o['@type'] === 'ListItem' && typeof o.position !== 'number') fail(file, `ListItem without a position at ${where}`);
      for (const [k, v] of Object.entries(o)) visit(v, `${where}.${k}`);
    })(d, d['@type']);
  }
  if (types.includes('WebSite') && !isHome) fail(file, 'WebSite outside the home page');
  if (isHome && !types.includes('WebSite')) fail(file, 'home page has no WebSite');
  if (/class="crumbs"/.test(html) && !types.includes('BreadcrumbList')) fail(file, 'breadcrumbs without a BreadcrumbList');
  for (const m of html.matchAll(/<a\b[^>]*\bdata-shop="[^"]+"[^>]*>/g)) {
    const tag = m[0];
    if (!/\bdata-shop="(exact|close_match|resale|similar)"/.test(tag)) fail(file, `shop link has unknown data-shop: ${tag.slice(0, 120)}`);
    if (!/\bdata-retailer="[^"]+"/.test(tag)) fail(file, 'shop link missing data-retailer');
    if (!/\bdata-item-name="/.test(tag)) fail(file, 'shop link missing data-item-name');
    if (!/\bdata-item-brand="/.test(tag)) fail(file, 'shop link missing data-item-brand');
    if (!/\bdata-affiliate="(true|false)"/.test(tag)) fail(file, 'shop link missing data-affiliate');
  }
  if ((html.match(/fetchpriority="high"/g) || []).length > 1) fail(file, 'more than one high-priority image');
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/width="\d+"/.test(m[0]) || !/height="\d+"/.test(m[0]) || !/\salt="/.test(m[0])) fail(file, `image without width, height or alt: ${m[0].slice(0, 100)}`);
    if (!/loading="(lazy|eager)"/.test(m[0]) && !/class="brand-mark"|favicon|logo/.test(m[0])) fail(file, `image without a loading attribute: ${m[0].slice(0, 100)}`);
  }
  if (/FAQPage|nosnippet|noarchive/.test(html)) fail(file, 'FAQPage, nosnippet or noarchive found');
  for (const m of html.matchAll(/<a\b[^>]*data-affiliate="(true|false)"[^>]*>/g)) {
    const paid = m[1] === 'true', sponsored = /rel="sponsored nofollow noopener"/.test(m[0]);
    if (paid !== sponsored) fail(file, `${paid ? 'affiliate link not marked sponsored' : 'unpaid store link marked sponsored'}: ${m[0].slice(0, 100)}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*rel="sponsored nofollow noopener"[^>]*>/g)) {
    if (!/\bdata-shop="/.test(m[0])) fail(file, 'sponsored shop link missing data-shop tracking attributes');
  }
}
const appJs = fs.existsSync(path.join(DIST, 'assets/app.js')) ? fs.readFileSync(path.join(DIST, 'assets/app.js'), 'utf8') : '';
if (!/gtag\('event',\s*'affiliate_click'/.test(appJs)) fails.push('assets/app.js: missing affiliate_click event');
if (!/transport_type:\s*'beacon'/.test(appJs)) fails.push('assets/app.js: affiliate clicks must use beacon transport');
if (!/addEventListener\('auxclick'/.test(appJs)) fails.push('assets/app.js: missing middle-click (auxclick) tracking');
console.log(`${files.length} pages: ${indexed} indexed, ${noindexed} noindex. ${blocks} JSON-LD blocks, ${products} products. ${titles.size} unique titles among indexed pages.`);
if (fails.length) { console.log(`${fails.length} problem(s):`); for (const f of fails.slice(0, 80)) console.log(`  ${f}`); if (fails.length > 80) console.log(`  … and ${fails.length - 80} more`); process.exit(1); }
console.log('All checks passed.');
