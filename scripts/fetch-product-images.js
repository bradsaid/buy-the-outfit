#!/usr/bin/env node
// Gets a product photo for every item that has a store link (product_url) in data/titles/ and
// data/appearances/, and records it in data/images.json, keyed by the store URL.
//
// Where the photo comes from, in order:
//   1. The item's own `image_source` (a photo URL copied from the product page by hand).
//   2. The product page itself: its JSON-LD Product image, else its og:image. The page must name the
//      product (brand or a distinctive word of its name) or it isn't used.
// If product_url refuses scripts, the item's `alt_urls` (other stores selling the same piece) are
// tried in turn. When one works, it becomes the item's product_url (the old one moves to alt_urls),
// so the shop button goes to a page we could check.
// Each photo is shrunk to 600px on the long side with macOS `sips`, saved as JPEG in
// src/assets/products/, and committed with the site.
//
// Sites that refuse scripts (403, 429, bot checks) are recorded as failed and skipped; this script
// never tries to get around them. Add an `image_source` to those items by hand instead.
//
//   node scripts/fetch-product-images.js            # fetch photos that are missing
//   RETRY=1 node scripts/fetch-product-images.js    # also retry pages that failed before
//   node scripts/fetch-product-images.js --try <url> "<brand>" "<name>"   # test one page, save nothing
//   FORCE=1 node scripts/fetch-product-images.js    # re-fetch every photo
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'data/images.json');
const OUT_DIR = path.join(ROOT, 'src/assets/products');
const MAX = 600;
// --person=<slug> limits processing and preserves other people's cached photos.
const ONLY = (process.argv.find((a) => a.startsWith('--person=')) || '').slice('--person='.length);
const FORCE = process.env.FORCE === '1';
const RETRY = FORCE || process.env.RETRY === '1';
// --skip-host=a.com,b.com: sites that refused another script today (403/429) aren't requested again.
const SKIP = new Set((process.argv.find((a) => a.startsWith('--skip-host=')) || '').slice('--skip-host='.length).split(',').filter(Boolean));
const UA = require('./ua');
const today = new Date().toLocaleDateString('en-CA');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PLACEHOLDER = /fallback|placeholder|no[-_]?image|default[-_]?(image|og|share)|og[-_]?(image|default)\.|share[-_]?image|\/logo[^/]*\.(png|jpe?g|svg|webp)/i;

const hasSips = (() => { try { execFileSync('sips', ['--help'], { stdio: 'ignore' }); return true; } catch { return false; } })();
const sips = (...args) => execFileSync('sips', args, { encoding: 'utf8' });
const dims = (file) => {
  const out = sips('-g', 'pixelWidth', '-g', 'pixelHeight', file);
  return { w: Number(/pixelWidth: (\d+)/.exec(out)[1]), h: Number(/pixelHeight: (\d+)/.exec(out)[1]) };
};
const slugify = (s) => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Only trust the bytes: a real JPEG, PNG or WebP file, whatever the server claims.
function sniff(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') return 'webp';
  return null;
}

// Every data file holding items: shows and films (looks) and public appearances.
function dataFiles() {
  const out = [];
  for (const dir of ['data/titles', 'data/appearances']) {
    const d = path.join(ROOT, dir);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) {
      if (ONLY && dir === 'data/appearances' && f !== `${ONLY}.json`) continue;
      const file = path.join(d, f);
      out.push({ file, rel: `${dir}/${f}`, data: JSON.parse(fs.readFileSync(file, 'utf8')), changed: false });
    }
  }
  return out;
}
const isHttp = (u) => /^https?:\/\//.test(u || '');

// Does the page title name the product? Brand, or a distinctive word from the product name.
const STOP = new Set('the and with for from women womens mens men new dress top skirt pants pant trousers jeans jacket coat sweater shirt tee t-shirt bag shoes shoe boots boot sneakers leather cotton wool silk cashmere linen mini midi maxi long short black white cream navy blue red green pink brown grey gray beige gold silver print printed knit wrap slip high rise wide straight sale shop buy online official site'.split(' '));
function namesProduct(title, brand, name) {
  const t = ` ${String(title || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ')} `;
  const words = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  // A word from the product's own name, not just the brand: a store's homepage title names the brand too.
  const b = words(brand), n = words(name).filter((w) => !b.includes(w));
  return (n.length ? n : b).some((w) => t.includes(` ${w} `));
}
const pageTitle = (html) => {
  // The content attribute ends at its own closing quote: "Women's" must not cut the title short.
  const m = html.match(/<meta[^>]+property=["']og:title["'][^>]*content=(?:"([^"]*)"|'([^']*)')/i) || html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const t = m ? (m[1] || m[2] || '') : '';
  return t.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&apos;/g, "'").trim();
};

// The product photo named on the page: JSON-LD Product image first, then og:image / twitter:image.
function imageFromHtml(html, pageUrl) {
  const abs = (u) => { try { return new URL(u.replace(/&amp;/g, '&'), pageUrl).href; } catch { return null; } };
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let json;
    try { json = JSON.parse(m[1].trim()); } catch { continue; }
    const nodes = [].concat(json, json && json['@graph'] ? json['@graph'] : []);
    for (const n of nodes) {
      if (!n || !/Product/i.test([].concat(n['@type'] || []).join(' '))) continue;
      let img = n.image;
      if (Array.isArray(img)) img = img[0];
      if (img && typeof img === 'object') img = img.url || img.contentUrl;
      if (typeof img === 'string' && img) return abs(img);
    }
  }
  const meta = (prop) => {
    const re1 = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']+)["']`, 'i');
    const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${prop}["']`, 'i');
    const m = html.match(re1) || html.match(re2);
    return m ? abs(m[1]) : null;
  };
  return meta('og:image:secure_url') || meta('og:image') || meta('twitter:image');
}

async function get(url, accept) {
  return fetch(url, { headers: { 'User-Agent': UA, Accept: accept, 'Accept-Language': 'en-US,en;q=0.9' }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
}

async function main() {
  const store = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
  store._note = 'Product photos by store URL, written by scripts/fetch-product-images.js. "failed" lists store pages that refused scripts or had no usable photo; give those items alt_urls or an image_source.';
  store.images = store.images || {};
  store.failed = store.failed || {};
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'product-photos-'));
  const lastHit = {};
  let ok = 0, failed = 0, skipped = 0, switched = 0;

  // A host that answers 403 or 429 has refused us: no further requests to it in this run.
  const refused = {};
  for (const h of SKIP) refused[h] = 429;
  async function politeGet(url, accept) {
    // At least 2 seconds between requests to any one host.
    const host = new URL(url).hostname;
    if (refused[host]) throw new Error(`page HTTP ${refused[host]} (host refused earlier in this run; not retried)`);
    const wait = (lastHit[host] || 0) + 2000 - Date.now();
    if (wait > 0) await sleep(wait);
    lastHit[host] = Date.now();
    const res = await get(url, accept);
    if (res.status === 403 || res.status === 429) refused[host] = res.status;
    return res;
  }

  // Finds the product photo on a store page, checking the page is the product.
  async function photoFromPage(url, it) {
    const res = await politeGet(url, 'text/html,application/xhtml+xml');
    if (!res.ok) throw new Error(`page HTTP ${res.status}`);
    const finalPath = new URL(res.url).pathname;
    if (finalPath === '/' || finalPath.length < 3) throw new Error(`page redirected to ${res.url} (product may be gone)`);
    // Sold-out products often redirect to a search or listing page that still names the product.
    if (res.url !== url && /\/(search|s)(\/|$)|[?&](q|query|searchterm|keyword|oosredirected)=/i.test(new URL(res.url).pathname + new URL(res.url).search)) {
      throw new Error(`page redirected to a search page: ${res.url} (product may be sold out)`);
    }
    const html = await res.text();
    if (/captcha|access denied|are you a robot|px-captcha|cf-chl/i.test(html.slice(0, 5000)) && !/og:image/i.test(html)) throw new Error('page shows a bot check');
    const title = pageTitle(html);
    if (title && !namesProduct(title, it.brand, it.name)) throw new Error(`page title doesn't name the product: "${title.slice(0, 80)}"`);
    const img = imageFromHtml(html, res.url);
    if (!img) throw new Error('no product photo named on the page');
    // Pages for products that aren't shown (sold out, other region) often name a stock image instead.
    if (PLACEHOLDER.test(img)) throw new Error(`page names a placeholder image, not a product photo (${img.split('/').pop()})`);
    const usedFor = Object.entries(store.images).find(([u, im]) => im.source === img && u !== url);
    if (usedFor) throw new Error(`page names the same photo as another product (${usedFor[0]})`);
    return img;
  }

  // --try <url> "<brand>" "<name>": can this script read the page and find the product photo?
  // For researchers checking a candidate store page. Saves nothing.
  const ti = process.argv.indexOf('--try');
  if (ti > 0) {
    const [url, brand = '', name = ''] = process.argv.slice(ti + 1);
    try {
      const img = await photoFromPage(url, { brand, name });
      console.log(`ok    our script can read this page and found the photo:\n      ${img}`);
    } catch (e) {
      console.log(`FAIL  ${e.message}`);
    }
    return;
  }

  async function savePhoto(imgUrl, key, label) {
    const res = await politeGet(imgUrl, 'image/jpeg,image/png,image/webp;q=0.9,*/*;q=0.5');
    if (!res.ok) throw new Error(`photo HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 15 * 1024 * 1024) throw new Error('photo over 15 MB');
    const avif = buf.subarray(4, 12).toString('latin1').startsWith('ftypavi');
    // macOS's sips reads AVIF, so convert it like any other photo.
    const kind = sniff(buf) || (avif && hasSips ? 'avif' : null);
    if (!kind) throw new Error(avif ? 'server sent AVIF' : 'not a JPEG, PNG or WebP image');
    const id = `${slugify(label).slice(0, 60) || 'product'}-${crypto.createHash('sha1').update(key).digest('hex').slice(0, 6)}`;
    const src = path.join(tmp, `${id}.${kind}`);
    fs.writeFileSync(src, buf);
    let file = `${id}.${kind}`, w = null, h = null;
    if (hasSips) {
      file = `${id}.jpg`;
      const d = dims(src);
      const args = [];
      if (Math.max(d.w, d.h) > MAX) args.push('-Z', String(MAX));
      args.push('-s', 'format', 'jpeg', '-s', 'formatOptions', '82');
      sips(...args, src, '--out', path.join(OUT_DIR, file));
      ({ w, h } = dims(path.join(OUT_DIR, file)));
      if (Math.max(w, h) < 200) { fs.unlinkSync(path.join(OUT_DIR, file)); throw new Error(`photo too small (${w}x${h})`); }
    } else {
      fs.copyFileSync(src, path.join(OUT_DIR, file));
    }
    const old = store.images[key];
    if (old && old.image !== `products/${file}`) fs.rmSync(path.join(ROOT, 'src/assets', old.image), { force: true });
    store.images[key] = { image: `products/${file}`, w, h, source: imgUrl, fetched: today };
    return { w, h };
  }

  const files = dataFiles();
  const used = new Set();
  for (const df of files) {
    const groups = df.data.looks || df.data.appearances || [];
    for (const g of groups) for (let it of g.items || []) {
      if (ONLY && (g.celeb || df.data.celeb) !== ONLY) continue;
      if (it.status === 'custom' || it.color_sold_out || it.photo === false) continue;
      if (!isHttp(it.product_url) && !(it.close_match && isHttp(it.close_match.product_url))) continue;
      // Amazon pages are never loaded by script.
      if (/(^|\.)(amazon\.[a-z.]+|amzn\.to)$/i.test(new URL(isHttp(it.product_url) ? it.product_url : it.close_match.product_url).hostname)) continue;
      if (!isHttp(it.product_url) && it.close_match) {
        it = { ...it, product_url: it.close_match.product_url, image_source: it.close_match.image_source || it.image_source, brand: it.close_match.brand || it.brand, name: it.close_match.name || it.name };
      }
      const label = `${it.brand || ''} ${it.name || ''}`.trim();
      const have = store.images[it.product_url];
      if (!FORCE && have && fs.existsSync(path.join(ROOT, 'src/assets', have.image)) && (!it.image_source || have.source === it.image_source)) { used.add(it.product_url); skipped++; continue; }

      // A photo URL given by hand wins; the store page isn't fetched.
      if (isHttp(it.image_source)) {
        try {
          const d = await savePhoto(it.image_source, it.product_url, label);
          delete store.failed[it.product_url];
          used.add(it.product_url); ok++;
          console.log(`ok    ${label}  ${d.w || '?'}x${d.h || '?'}  (image_source)`);
        } catch (e) { failed++; console.log(`FAIL  ${label}  ${e.message}  (image_source ${it.image_source})`); used.add(it.product_url); }
        continue;
      }

      const candidates = [it.product_url, ...(it.alt_urls || []).filter(isHttp)];
      let done = false;
      const reasons = [];
      for (const url of candidates) {
        if (!RETRY && store.failed[url]) { reasons.push(`${new URL(url).hostname}: ${store.failed[url].reason} (earlier)`); continue; }
        try {
          const img = await photoFromPage(url, it);
          const d = await savePhoto(img, url, label);
          delete store.failed[url];
          if (url !== it.product_url) {
            it.alt_urls = [it.product_url, ...(it.alt_urls || []).filter((x) => x !== url)];
            it.product_url = url;
            df.changed = true;
            switched++;
            console.log(`ok    ${label}  ${d.w || '?'}x${d.h || '?'}  (switched to ${new URL(url).hostname})`);
          } else console.log(`ok    ${label}  ${d.w || '?'}x${d.h || '?'}`);
          ok++;
          done = true;
          break;
        } catch (e) {
          store.failed[url] = { reason: e.message, label, file: df.rel, tried: today };
          reasons.push(`${new URL(url).hostname}: ${e.message}`);
        }
      }
      used.add(it.product_url);
      if (!done) { failed++; console.log(`FAIL  ${label}  ${reasons.join(' | ')}`); }
    }
  }

  for (const df of files) if (df.changed) fs.writeFileSync(df.file, JSON.stringify(df.data, null, 2) + '\n');

  // Photos for store URLs no longer in the data are removed; so are stale failures.
  if (!ONLY) {
    const allUrls = new Set();
    for (const df of files) for (const g of df.data.looks || df.data.appearances || []) for (const it of g.items || []) {
      if (isHttp(it.product_url)) allUrls.add(it.product_url);
      if (isHttp(it.image_key)) allUrls.add(it.image_key);
      if (it.close_match && isHttp(it.close_match.product_url)) allUrls.add(it.close_match.product_url);
      for (const a of it.alt_urls || []) allUrls.add(a);
    }
    for (const [url, im] of Object.entries(store.images)) {
      if (allUrls.has(url) && used.has(url)) continue;
      fs.rmSync(path.join(ROOT, 'src/assets', im.image), { force: true });
      delete store.images[url];
    }
    for (const url of Object.keys(store.failed)) if (!allUrls.has(url)) delete store.failed[url];

  }

  fs.rmSync(tmp, { recursive: true, force: true });
  fs.writeFileSync(FILE, JSON.stringify(store, null, 2) + '\n');
  console.log(`\n${ok} photo(s) saved${switched ? ` (${switched} via another store, now the shop link)` : ''}, ${failed} without a photo, ${skipped} already done. ${[...used].filter((u) => store.images[u]).length} of ${used.size} processed store links have a photo.`);
  if (!hasSips) console.log('sips not found: photos were saved at full size.');
}

main();
