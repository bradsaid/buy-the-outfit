#!/usr/bin/env node
// Static site generator for the on-screen outfit site. No dependencies: `node build.js`
// reads data/ and src/ and writes the finished site to dist/.
//
// Data:
//   data/celebs/<slug>.json       one person: name, fashion bio of at least 250 words, film and TV credits
//   data/titles/<slug>.json       one show or film: details, costume designers and every sourced look
//   data/appearances/<slug>.json  one person's public appearances (premieres, red carpets, press, street)
//   data/images.json              product photos, fetched by scripts/fetch-product-images.js
//   data/people-photos.json       portraits and outfit photos (Wikimedia Commons) and checked
//                                 Instagram posts, from scripts/fetch-people-photos.js
//   data/colors.json              color and pattern words: swatches and the color filter in search
//
// Every item must carry a source. Items without one are left off the site and listed as warnings.
//
// Environment overrides (the GitHub Pages workflow sets BASE_PATH):
//   SITE_URL   absolute site address. Defaults to site.config.json. The workflow
//              does not override this: Pages reports http until Enforce HTTPS is on.
//   BASE_PATH  path prefix when served from a subfolder ("" on a custom domain)
//   AMAZON_TAG Amazon Associates tracking ID
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { makeLinker } = require('./lib/affiliate');
const { execFileSync } = require('child_process');
const { distinctiveWords } = require('./scripts/lib/names');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const readDir = (d) => fs.existsSync(path.join(ROOT, d))
  ? fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.json')).sort().map((f) => ({ file: `${d}/${f}`, ...readJSON(`${d}/${f}`) }))
  : [];

function build() {
  const config = readJSON('site.config.json');
  const SITE = config.site_name;
  const SITE_URL = (process.env.SITE_URL || config.site_url).replace(/\/+$/, '');
  const BASE = (process.env.BASE_PATH !== undefined ? process.env.BASE_PATH : config.base_path || '').replace(/\/+$/, '');
  const TAG = process.env.AMAZON_TAG || config.amazon_tag || '';
  const YEAR = new Date().getFullYear();
  const pages = [];
  const warnings = [];

  // ---------- helpers ----------
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const u = (p) => BASE + p;
  const abs = (p) => SITE_URL + p;
  // Last change per data file, from git (the deploy checks out full history), for sitemap lastmod.
  const BUILD_DAY = new Date().toLocaleDateString('en-CA');
  const fileDates = (() => {
    try {
      const out = execFileSync('git', ['log', '--format=%cs', '--name-only', '--', 'data/titles', 'data/appearances'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      const m = {};
      let d = null;
      for (const line of out.split('\n')) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(line)) d = line;
        else if (line && d && !m[line]) m[line] = d;
      }
      return m;
    } catch (e) { return {}; }
  })();
  // A piece's date: its last link check or its data file's last change, whichever is later.
  const itemDate = (it) => [it.checked_on || '', fileDates[it.file] || ''].sort().pop() || BUILD_DAY;
  const lastmodOf = (items) => (items || []).map(itemDate).sort().pop() || BUILD_DAY;
  const slugify = (s) => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const amazonSearch = (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}${TAG ? `&tag=${encodeURIComponent(TAG)}` : ''}`;
  const AFF = 'rel="sponsored nofollow noopener" target="_blank"';
  const EXT = 'rel="noopener" target="_blank"';
  const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
  const clip = (s, max = 155) => {
    s = String(s).replace(/\s+/g, ' ').trim();
    if (s.length <= max) return s;
    return s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,;:.\s]+$/, '') + '…';
  };
  const listify = (arr) => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + (arr.length > 2 ? ',' : '') + ' and ' + arr[arr.length - 1];
  // Meta descriptions are whole sentences: the first candidate that lands between 135 and 155
  // characters wins, with optional extra sentences added to reach it. Nothing is cut off mid-phrase.
  const DESC_MIN = 135, DESC_MAX = 155;
  const DESC_EXTRAS = ['Exact pieces and close matches are clearly labeled.', 'Every piece links the source that names it.', 'US store links only.', 'Photos are product shots, never paparazzi.', 'Each piece says how sure we are.'];
  const fitDesc = (bases, extras = DESC_EXTRAS) => {
    const cands = [];
    for (const b of [].concat(bases)) for (let m = 0; m < (1 << extras.length); m++) cands.push([b, ...extras.filter((_, i) => m & (1 << i))].join(' ').replace(/\s+/g, ' ').replace(/([.!?])\.(\s|$)/g, '$1$2').trim());
    // A title such as "And Just Like That..." must not end the description, or it reads as cut off.
    const fits = cands.filter((c) => c.length >= DESC_MIN && c.length <= DESC_MAX);
    if (fits.length) return fits.find((c) => !/\.\.\.$/.test(c)) || fits[0];
    const under = cands.filter((c) => c.length <= DESC_MAX).sort((a, b) => b.length - a.length);
    return under[0] || cands.sort((a, b) => a.length - b.length)[0];
  };
  // "A, B, and C and more": the first n names, saying so when there are others.
  const some = (arr, k) => (arr.length > k ? `${arr.slice(0, k).join(', ')} and more` : listify(arr));
  const down = (max, min = 1) => { const out = []; for (let i = Math.max(max, min); i >= min; i--) out.push(i); return out; };
  const possessive = (name) => /s$/i.test(name) ? `${name}’` : `${name}’s`;
  const cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
  const isHttp = (s) => typeof s === 'string' && /^https?:\/\//.test(s);
  // Dates may be a full day (2026-05-04), a month (2026-05) or a year (2026).
  const fmtDate = (d, month = 'long') => {
    d = String(d || '');
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' });
    if (/^\d{4}-\d{2}$/.test(d)) return new Date(d + '-15T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month, timeZone: 'UTC' });
    return d;
  };
  const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };

  // Store links go through lib/affiliate.js, which applies whatever programs config.affiliate lists.
  const linker = makeLinker(config, fs.existsSync(path.join(ROOT, 'data/retailers.json')) ? readJSON('data/retailers.json') : { retailers: [] });

  // ---------- colors ----------
  const colorData = readJSON('data/colors.json');
  const colorWords = Object.keys(colorData.colors).sort((a, b) => b.length - a.length);
  const patternWords = Object.keys(colorData.patterns);
  const unknownColors = new Set();
  // Color families drive the color filter in search: every color word belongs to one family.
  const FAMILIES = colorData.families || {};
  const familyOf = {};
  for (const [key, f] of Object.entries(FAMILIES)) for (const w of f.words) familyOf[w] = key;
  const noFamily = colorWords.filter((w) => !familyOf[w] && !(colorData.no_family || []).includes(w));
  if (noFamily.length) warnings.push(`color words with no family in data/colors.json: ${noFamily.join(', ')}`);
  const PATTERNS = { solid: 'Solid', stripe: 'Striped', check: 'Plaid & check', dot: 'Polka dot', print: 'Print & floral', animal: 'Animal print' };
  const patternIn = (text) => {
    const t = String(text || '').toLowerCase();
    const w = patternWords.find((x) => new RegExp(`\\b${x}\\b`).test(t));
    return w ? colorData.patterns[w] : null;
  };
  function swatchOf(color) {
    const c = String(color || '').toLowerCase();
    const found = [];
    let rest = ` ${c.replace(/[^a-z\- ]/g, ' ')} `;
    for (const w of colorWords) {
      const i = rest.indexOf(` ${w} `);
      if (i >= 0) { found.push([i, w]); rest = rest.slice(0, i) + ' '.repeat(w.length + 1) + rest.slice(i + w.length + 1); }
    }
    found.sort((a, b) => a[0] - b[0]);
    const pattern = patternIn(c);
    if (!found.length && !pattern && c) unknownColors.add(color);
    const hex = found.map(([, w]) => colorData.colors[w]);
    const families = [...new Set(found.map(([, w]) => familyOf[w]).filter(Boolean))];
    return { a: hex[0] || '#cfc8bd', b: hex[1] || null, pattern, families };
  }
  const swatch = (color, cls = 'sw') => {
    const s = swatchOf(color);
    // Near-white solids vanish against the white cards: mark them so the strip can draw an edge.
    const rgb = /^#([0-9a-f]{6})$/i.test(s.a) ? [0, 2, 4].map((i) => parseInt(s.a.slice(1 + i, 3 + i), 16)) : null;
    const light = rgb && !s.b && !s.pattern && 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 238;
    return `<span class="${cls}${s.pattern ? ` p-${s.pattern}` : ''}${s.b ? ' two' : ''}${light ? ' light' : ''}" style="--a:${s.a}${s.b ? `;--b:${s.b}` : ''}" aria-hidden="true"></span>`;
  };

  // ---------- categories ----------
  const CATS = {
    coat: 'Coat', jacket: 'Jacket', blazer: 'Blazer', sweater: 'Sweater', cardigan: 'Cardigan', top: 'Top', shirt: 'Shirt', tee: 'T-shirt',
    dress: 'Dress', skirt: 'Skirt', pants: 'Pants', jeans: 'Jeans', shorts: 'Shorts', jumpsuit: 'Jumpsuit', shoes: 'Shoes', boots: 'Boots',
    sneakers: 'Sneakers', bag: 'Bag', necklace: 'Necklace', earrings: 'Earrings', ring: 'Ring', bracelet: 'Bracelet', watch: 'Watch',
    sunglasses: 'Sunglasses', glasses: 'Glasses', hat: 'Hat', belt: 'Belt', scarf: 'Scarf', gloves: 'Gloves', socks: 'Socks', tights: 'Tights', swimwear: 'Swimwear', lingerie: 'Lingerie',
    suit: 'Suit', set: 'Set', uniform: 'Uniform', vest: 'Vest', sweatshirt: 'Sweatshirt', robe: 'Robe', costume: 'Costume', jewelry: 'Jewelry', accessory: 'Accessory', other: 'Other',
    polo: 'Polo', tie: 'Tie',
  };
  // Groups for the "piece" filter in search.
  const CAT_GROUPS = [
    ['tops', 'Tops', ['top', 'shirt', 'tee', 'polo', 'sweater', 'cardigan', 'sweatshirt', 'vest']],
    ['outerwear', 'Coats and jackets', ['coat', 'jacket', 'blazer']],
    ['dresses', 'Dresses, suits and sets', ['dress', 'jumpsuit', 'suit', 'set', 'uniform', 'robe', 'costume']],
    ['bottoms', 'Pants, jeans and skirts', ['pants', 'jeans', 'shorts', 'skirt']],
    ['shoes', 'Shoes', ['shoes', 'boots', 'sneakers']],
    ['bags', 'Bags', ['bag']],
    ['jewelry', 'Jewelry and watches', ['necklace', 'earrings', 'ring', 'bracelet', 'watch', 'jewelry']],
    ['accessories', 'Accessories', ['sunglasses', 'glasses', 'hat', 'belt', 'scarf', 'tie', 'gloves', 'socks', 'tights', 'accessory']],
    ['swim', 'Swim and lingerie', ['swimwear', 'lingerie']],
    ['other', 'Other', ['other']],
  ];
  // Words that describe a garment well enough to search for something similar.
  const DESCRIPTORS = ['faux fur', 'faux leather', 'vegan leather', 'cable knit', 'cable-knit', 'mock neck', 'turtleneck', 'crewneck', 'crew neck', 'v-neck', 'scoop neck', 'square neck', 'halter', 'one-shoulder', 'off-the-shoulder', 'button-down', 'button-up',
    'double-breasted', 'single-breasted', 'wide-leg', 'wide leg', 'straight-leg', 'straight leg', 'high-rise', 'high-waisted', 'low-rise', 'bootcut', 'flare', 'flared', 'barrel', 'cropped', 'oversized', 'relaxed', 'slim', 'fitted', 'boxy', 'longline', 'belted', 'wrap', 'slip',
    'midi', 'maxi', 'mini', 'a-line', 'pleated', 'tiered', 'ruffle', 'ruffled', 'puff-sleeve', 'puff sleeve', 'sleeveless', 'strapless', 'corset', 'bustier', 'bodysuit', 'tank', 'camisole', 'cami', 'blouse', 'polo', 'henley', 'hoodie', 'sweatshirt', 'vest', 'waistcoat',
    'trench', 'peacoat', 'pea coat', 'car coat', 'overcoat', 'teddy', 'shearling', 'puffer', 'quilted', 'bomber', 'moto', 'biker', 'aviator', 'shacket', 'cape', 'poncho', 'tweed', 'boucle', 'bouclé', 'cashmere', 'wool', 'merino', 'mohair', 'alpaca', 'angora',
    'cotton', 'linen', 'silk', 'satin', 'velvet', 'velour', 'corduroy', 'denim', 'leather', 'suede', 'patent', 'sequin', 'sequined', 'beaded', 'lace', 'crochet', 'mesh', 'sheer', 'chiffon', 'tulle', 'organza', 'jersey', 'ribbed', 'knit', 'fair isle', 'argyle',
    'plaid', 'striped', 'stripe', 'gingham', 'houndstooth', 'floral', 'polka dot', 'leopard', 'cheetah', 'zebra', 'snake', 'graphic', 'embroidered', 'fringe', 'fringed', 'feather',
    'chelsea', 'loafer', 'loafers', 'mary jane', 'mary janes', 'ballet flat', 'ballet flats', 'slingback', 'mule', 'mules', 'pump', 'pumps', 'stiletto', 'kitten heel', 'block heel', 'platform', 'wedge', 'sandal', 'sandals', 'knee-high', 'knee high', 'over-the-knee', 'ankle', 'cowboy', 'western', 'combat', 'riding', 'lug sole',
    'tote', 'crossbody', 'shoulder bag', 'clutch', 'hobo', 'bucket bag', 'top handle', 'saddle bag', 'baguette', 'backpack', 'hoop', 'hoops', 'huggie', 'stud', 'studs', 'drop', 'pendant', 'locket', 'chain', 'choker', 'pearl', 'pearls', 'signet', 'tennis', 'cuff', 'bangle', 'charm',
    'cat-eye', 'cat eye', 'oval', 'round', 'square', 'rectangular', 'shield', 'beret', 'bucket hat', 'baseball cap', 'cap', 'fedora', 'beanie', 'headband', 'bandana', 'silk scarf'];
  const descRe = DESCRIPTORS.slice().sort((a, b) => b.length - a.length).map((d) => [d, new RegExp(`(^|[^a-z])${d.replace(/[-]/g, '[- ]?')}($|[^a-z])`, 'i')]);
  const NOUN = { tee: 't-shirt', bag: 'handbag', suit: 'pant suit', set: 'two piece set', swimwear: 'swimsuit', costume: 'costume', jewelry: 'jewelry', accessory: '', other: '' };
  // dept is the Amazon department word ("women" or "men"): the person's `department`, or the item's own.
  function similarQuery(it, dept = 'women') {
    if (it.similar) return it.similar;
    const text = `${it.name || ''}`;
    const words = [];
    for (const [d, re] of descRe) if (re.test(text) && !words.some((w) => w.includes(d) || d.includes(w))) words.push(d);
    const color = String(it.color || '').toLowerCase().split(/[\/,]| and | with /)[0].trim();
    const noun = NOUN[it.category] ?? it.category;
    const parts = [color, ...words.slice(0, 3)].filter(Boolean);
    if (noun && !parts.join(' ').includes(noun.replace(/s$/, ''))) parts.push(noun);
    return [...parts, dept].join(' ').replace(/\s+/g, ' ').trim();
  }

  // ---------- statuses ----------
  const STATUS = {
    confirmed: { label: 'Confirmed', long: 'Named by the costume designer, the brand, the studio or the actor.' },
    identified: { label: 'Identified', long: 'Identified by a fashion publication; not confirmed by the production.' },
    custom: { label: 'Made for the show', long: 'Made by the costume department, so it was never sold.' },
    vintage: { label: 'Vintage', long: 'Vintage or no longer made. Resale sites sometimes have it.' },
  };

  // ---------- data ----------
  const celebs = readDir('data/celebs').map((c) => ({ ...c, url: `/celebrities/${c.slug}/`, looks: [], titles: new Set(), items: [], appearances: [] }));
  const celebBySlug = Object.fromEntries(celebs.map((c) => [c.slug, c]));
  const brands = new Map();
  const allItems = [];
  // Product photos, keyed by store URL. scripts/fetch-product-images.js downloads them into
  // src/assets/products/ and records them in data/images.json.
  const imageData = fs.existsSync(path.join(ROOT, 'data/images.json')) ? readJSON('data/images.json').images || {} : {};
  const imageFor = (url) => {
    const im = url && imageData[url];
    return im && im.image && fs.existsSync(path.join(ROOT, 'src/assets', im.image)) ? im : null;
  };
  // Photos of the people (scripts/fetch-people-photos.js): free-licensed portraits and outfit
  // photos from Wikimedia Commons, credited, and Instagram posts shown with Instagram's own embed.
  // A post is shown only if the script found it live; a Commons file only if it was saved.
  const peoplePhotos = fs.existsSync(path.join(ROOT, 'data/people-photos.json')) ? readJSON('data/people-photos.json') : {};
  // Every photo the data lists must be on disk. On the deploy server a file that was never
  // committed is missing, and the page would quietly lose its photo, so stop the build instead.
  {
    const listed = [...Object.values(imageData), ...Object.values(peoplePhotos.commons || {})].map((x) => x && x.image).filter(Boolean);
    const missing = listed.filter((f) => !fs.existsSync(path.join(ROOT, 'src/assets', f)));
    if (missing.length) {
      console.error(`Build stopped: ${missing.length} photo file(s) listed in data/images.json or data/people-photos.json are missing from src/assets/ (commit them, or remove the entries):\n  ${missing.join('\n  ')}`);
      process.exit(1);
    }
  }
  const commonsKey = (u) => { const m = decodeURIComponent(String(u || '')).match(/File:(.+)$/); return m ? `https://commons.wikimedia.org/wiki/${encodeURI(`File:${m[1]}`.replace(/ /g, '_'))}` : null; };
  const commonsFor = (key) => {
    const c = key && (peoplePhotos.commons || {})[key];
    return c && fs.existsSync(path.join(ROOT, 'src/assets', c.image)) ? c : null;
  };
  const postFor = (u) => {
    const m = String(u || '').match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(?:p|reel|tv)\/([A-Za-z0-9_-]+)/);
    if (!m) return null;
    const url = `https://www.instagram.com/p/${m[1]}/`;
    const p = (peoplePhotos.instagram || {})[url];
    return p && p.ok ? { url, code: m[1], account: p.account } : null;
  };
  const portraitFor = (slug) => commonsFor((peoplePhotos.portraits || {})[slug]);
  const credit = (c) => `Photo: ${esc(c.artist.length > 60 ? `${c.artist.slice(0, 57)}…` : c.artist)}, ${c.license_url ? `<a href="${esc(c.license_url)}" ${EXT}>${esc(c.license)}</a>` : esc(c.license)}, via <a href="${esc(c.file_page)}" ${EXT}>Wikimedia Commons</a>`;
  const addBrand = (it) => {
    if (!it.brandSlug) return;
    let b = brands.get(it.brandSlug);
    if (!b) brands.set(it.brandSlug, (b = { slug: it.brandSlug, name: it.brandName, items: [], url: `/brands/${it.brandSlug}/` }));
    b.items.push(it);
  };

  // Resale searches for a sold-out piece: brand plus the name's own words.
  const resaleLinks = (it) => {
    const q = [it.brand, String(it.name || '').replace(/\(.*?\)/g, '')].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    const e = encodeURIComponent(q);
    return [
      { label: 'The RealReal', url: `https://www.therealreal.com/products?keywords=${e}` },
      { label: 'Vestiaire', url: `https://us.vestiairecollective.com/search/?q=${e}` },
      { label: 'eBay', url: `https://www.ebay.com/sch/i.html?_nkw=${e.replace(/%20/g, '+')}` },
    ];
  };
  // A brand's own US store, from any product link on file that is on the brand's site.
  let brandHomes = null;
  const brandHome = (it) => {
    if (!brandHomes) {
      brandHomes = new Map();
      for (const x of allItems) {
        const words = slugify(x.brandName || '').split('-').filter((w) => w.length > 3 && w !== 'and');
        for (const url of [x.product_url, ...(x.alt_urls || [])]) {
          if (!isHttp(url) || !words.length || brandHomes.has(x.brandSlug)) continue;
          const h = hostOf(url);
          if (words.some((w) => h.replace(/[^a-z0-9]/g, '').includes(w))) brandHomes.set(x.brandSlug, `https://${new URL(url).hostname}/`);
        }
      }
    }
    return it.brandSlug ? brandHomes.get(it.brandSlug) : null;
  };

  // Checks a look's items and adds store links, Amazon searches, photos and search facets.
  // Shared by show and film looks and by public appearances.
  function makeItems(rawItems, look, where) {
    const dept = (look.celeb && look.celeb.department) || 'women';
    return (rawItems || []).filter((it, ii) => {
      // listed:false keeps the piece in the data and drops it from the site. Sold-out
      // pieces that still have a store page are not flagged, so they stay.
      if (it.listed === false) return false;
      if (!isHttp(it.source)) { warnings.push(`${where}, item ${ii + 1} (${it.brand} ${it.name}) has no source; left off the site`); return false; }
      if (!STATUS[it.status]) { warnings.push(`${where}: ${it.brand} ${it.name} has unknown status "${it.status}"`); it.status = 'identified'; }
      if (!CATS[it.category]) { warnings.push(`${where}: ${it.brand} ${it.name} has unknown category "${it.category}"`); it.category = 'other'; }
      return true;
    }).map((it) => {
      const brandName = (it.brand || '').trim();
      const item = { ...it, look, file: look.file || (look.title && look.title.file), brandName, brandSlug: brandName && !/^(unknown|custom|vintage|n\/a)$/i.test(brandName) ? slugify(brandName) : null };
      // link_status sold_out or dead: the piece stays, with a greyed button and resale searches.
      item.soldOut = /^(sold_out|dead)$/.test(it.link_status || '');
      item.shop = isHttp(it.product_url) && it.status !== 'custom' && !item.soldOut ? it.product_url : null;
      item.resale = item.soldOut && it.status !== 'custom' ? resaleLinks(it) : [];
      item.shopLink = item.shop ? linker.link(item.shop) : null;
      // color_sold_out: the store still sells the piece, but not in the color worn, so its photo
      // would show the wrong color. Keep the link, drop the photo, and say so.
      // photo: false: one store page sells several colors or metals and its photo may not show the
      // one worn (e.g. the same necklace worn in white gold in one look and yellow gold in another).
      // Photos are keyed in data/images.json by the store URL that supplied them.
      // image_key keeps that photo after a rejected-store product_url is removed.
      const photoOk = !it.color_sold_out && it.photo !== false;
      item.img = photoOk ? (imageFor(it.image_key) || (item.shop ? imageFor(item.shop) : null)) : null;
      // close_match is a labeled lookalike for a discontinued film piece. It never replaces product_url.
      const cm = it.close_match && typeof it.close_match === 'object' ? it.close_match : null;
      item.closeMatch = !item.shop && cm && isHttp(cm.product_url) ? cm : null;
      item.closeShop = item.closeMatch ? item.closeMatch.product_url : null;
      item.closeLink = item.closeShop ? linker.link(item.closeShop) : null;
      // An expensive piece with its own store link can also offer a labeled close match (a second button).
      item.alsoMatch = item.shop && cm && isHttp(cm.product_url) ? cm : null;
      item.alsoLink = item.alsoMatch ? linker.link(cm.product_url) : null;
      if (item.closeMatch && !item.img) { item.img = imageFor(item.closeShop); item.imgIsClose = !!item.img; }
      item.filmPiece = !!(look.title && look.title.film);
      item.query = similarQuery(it, it.department || dept);
      item.amazon = amazonSearch(item.query);
      // Amazon is only linked as a /dp/ product page (the exact piece, or a labeled close match), never a search.
      item.similarLinks = linker.similar(item.query);
      const sw = swatchOf(it.color);
      item.families = sw.families;
      item.pattern = sw.pattern || patternIn(it.name) || (sw.families.length ? 'solid' : '');
      return item;
    }).map((item, i, all) => {
      // A link target for each piece, unique on any page that shows the look.
      // Appearance ids are unique per person, so theirs carry the person too (press-tour pages mix people).
      const lookKey = look.kind === 'appearance' ? `${look.celeb.slug}-${look.id}` : look.id;
      const base = `${lookKey}-${slugify(`${item.brandName} ${item.name || item.category}`)}`.slice(0, 90).replace(/-+$/, '');
      item.anchor = all.slice(0, i).some((x) => x.anchor === base) ? `${base}-${i + 1}` : base;
      return item;
    }).sort((a, b) => {
      const rank = (it) => it.shop ? 0 : it.closeMatch ? 1 : 2;
      return rank(a) - rank(b);
    });
  }

  const titles = readDir('data/titles').map((t) => {
    t.film = t.type === 'film';
    t.url = `/${t.film ? 'movies' : 'shows'}/${t.slug}/`;
    t.kindLabel = t.film ? 'Film' : 'TV series';
    t.designers = t.costume_designers || [];
    const usedIds = new Set();
    t.looks = (t.looks || []).map((l, li) => {
      const celeb = celebBySlug[l.celeb];
      if (!celeb) warnings.push(`${t.file}: look ${li + 1} names unknown celeb "${l.celeb}"`);
      let id = [l.season != null ? `s${l.season}${l.episode != null ? `e${l.episode}` : ''}` : '', slugify(l.character || l.celeb || 'look')].filter(Boolean).join('-');
      for (let n = 2, base = id; usedIds.has(id); n++) id = `${base}-${n}`;
      usedIds.add(id);
      const look = { ...l, kind: 'screen', id, title: t, celeb, url: `${t.url}#${id}` };
      const sceneKey = `${l.celeb}|${l.character}|${String(l.scene || '').toLowerCase().trim()}`;
      if (l.scene && (t.sceneKeys = t.sceneKeys || new Set()).has(sceneKey)) warnings.push(`${t.title}: the same scene is recorded twice for ${l.character} ("${l.scene}"); merge the looks`);
      if (l.scene) t.sceneKeys.add(sceneKey);
      look.items = makeItems(l.items, look, `${t.file}: ${l.character} look ${li + 1}`);
      return look;
    }).filter((l) => l.items.length);
    t.items = t.looks.flatMap((l) => l.items);
    t.characters = [...new Map(t.looks.filter((l) => l.celeb).map((l) => [l.character, { name: l.character, celeb: l.celeb, slug: slugify(l.character) }])).values()];
    t.celebs = [...new Set(t.looks.map((l) => l.celeb).filter(Boolean))];
    for (const l of t.looks) {
      if (!l.celeb) continue;
      l.celeb.looks.push(l);
      l.celeb.titles.add(t);
      l.celeb.items.push(...l.items);
    }
    for (const it of t.items) { allItems.push(it); addBrand(it); }
    t.seasons = [...new Set(t.looks.map((l) => l.season).filter((s) => s != null))].sort((a, b) => a - b);
    t.shoppable = t.items.filter((i) => i.shop).length;
    t.confirmed = t.items.filter((i) => i.status === 'confirmed').length;
    t.startYear = parseInt(String(t.years || '').slice(0, 4), 10) || 0;
    return t;
  }).filter((t) => {
    if (!t.items.length) warnings.push(`${t.file}: no sourced items yet; no page built`);
    return t.items.length;
  });
  // A show or film needs MIN_TITLE_ITEMS sourced pieces for a page of its own; until then its looks
  // appear only on the actor's page, so the site never publishes a one-item page.
  const MIN_TITLE_ITEMS = 3;
  for (const t of titles) {
    t.page = t.items.length >= MIN_TITLE_ITEMS;
    if (t.page || !t.celebs.length) continue;
    t.url = `${t.celebs[0].url}#${t.slug}`;
    for (const l of t.looks) l.url = `${(l.celeb || t.celebs[0]).url}#${t.slug}-${l.id}`;
  }

  // Public appearances: data/appearances/<person>.json holds { celeb, appearances: [...] }, one entry
  // per outfit (premiere, red carpet, press tour, talk show, street style). An appearance with
  // MIN_APPEARANCE_ITEMS or more pieces gets its own page; smaller ones appear on the person's page.
  const MIN_APPEARANCE_ITEMS = 2;
  const KINDS = { 'red carpet': 'Red carpet', premiere: 'Premiere', 'press tour': 'Press tour', 'award show': 'Award show', 'talk show': 'Talk show', event: 'Event', 'fashion show': 'Fashion show', 'street style': 'Street style', 'photo call': 'Photo call', 'social post': 'Social post' };
  const appearances = [];
  for (const f of readDir('data/appearances')) {
    const celeb = celebBySlug[f.celeb];
    if (!celeb) { warnings.push(`${f.file}: unknown celeb "${f.celeb}"`); continue; }
    const usedIds = new Set();
    for (const [ai, a] of (f.appearances || []).entries()) {
      if (!a.event) { warnings.push(`${f.file}: appearance ${ai + 1} has no event name; skipped`); continue; }
      if (a.kind && !KINDS[a.kind]) warnings.push(`${f.file}: ${a.event} has unknown kind "${a.kind}"`);
      const year = String(a.date || '').slice(0, 4);
      let id = slugify(`${a.event}${year && !a.event.includes(year) ? ` ${year}` : ''}`);
      for (let n = 2, base = id; usedIds.has(id); n++) id = `${base}-${n}`;
      usedIds.add(id);
      const look = { ...a, kind: 'appearance', id, celeb, character: null, title: null, scene: a.summary || '', file: f.file };
      look.items = makeItems(a.items, look, `${f.file}: ${a.event}`);
      if (!look.items.length) continue;
      // Every sourced appearance is on the site; search engines get only the ones worth a visit:
      // 3+ sourced pieces with at least one to buy, or 2+ to buy. One with a single piece is shown
      // on the person's page and gets no page of its own.
      look.buyable = look.items.filter((it) => it.shop).length;
      look.indexable = (look.items.length >= 3 && look.buyable >= 1) || look.buyable >= 2;
      look.page = look.items.length >= MIN_APPEARANCE_ITEMS;
      look.url = look.page ? `${celeb.url}${id}/` : `${celeb.url}#${id}`;
      appearances.push(look);
      celeb.appearances.push(look);
      celeb.items.push(...look.items);
      for (const it of look.items) { allItems.push(it); addBrand(it); }
    }
  }
  appearances.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  for (const c of celebs) {
    c.titleList = [...c.titles].sort((a, b) => b.startYear - a.startYear || b.items.length - a.items.length);
    c.appearances.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    if (!c.items.length) warnings.push(`${c.file}: no sourced items yet; no page built`);
  }
  const liveCelebs = celebs.filter((c) => c.items.length).sort((a, b) => (a.rank || 999) - (b.rank || 999) || b.items.length - a.items.length || a.name.localeCompare(b.name));
  const deptOf = (c) => c.department === 'men' ? 'men' : 'women';
  const womenCelebs = liveCelebs.filter((c) => deptOf(c) === 'women');
  const menCelebs = liveCelebs.filter((c) => deptOf(c) === 'men');
  const deptPath = (dept) => dept === 'men' ? '/celebrities/men/' : '/celebrities/women/';
  const deptLabel = (dept) => dept === 'men' ? 'Men' : 'Women';
  const shows = titles.filter((t) => !t.film && t.page).sort((a, b) => b.items.length - a.items.length);
  const films = titles.filter((t) => t.film && t.page).sort((a, b) => b.items.length - a.items.length);
  const allBrands = [...brands.values()].sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
  // A brand gets its own page once two or more pieces are on file; one piece is too thin for a page.
  for (const b of allBrands) {
    b.page = b.items.length >= 2;
    // Indexed once it has 3+ pieces across two or more people or titles; thinner pages are noindex.
    const people = new Set(b.items.map((i) => i.look.celeb && i.look.celeb.slug).filter(Boolean));
    const tset = new Set(b.items.map((i) => i.look.title && i.look.title.slug).filter(Boolean));
    b.indexable = b.items.length >= 3 && (people.size >= 2 || tset.size >= 2);
  }
  const brandLink = (it) => {
    const b = it.brandSlug && brands.get(it.brandSlug);
    if (b && b.page) return `<a href="${u(b.url)}">${esc(it.brandName)}</a>`;
    // Without a brand, custom and vintage pieces say so in their badge; don't repeat it.
    return esc(it.brandName || (it.status === 'custom' || it.status === 'vintage' ? '' : 'Brand not named'));
  };

  // ---------- groups with pages of their own: repeat pieces, characters, episodes, press tours ----------
  // A product worn in two or more looks: same store page, or same brand and model name.
  const normUrl = (x) => { try { const v = new URL(x); return `${v.hostname.replace(/^www\./, '')}${v.pathname.replace(/\/+$/, '')}`.toLowerCase(); } catch (e) { return null; } };
  const pieceKey = (it) => {
    if (it.shop) return `u:${normUrl(it.shop)}`;
    if (it.brandSlug && it.name && distinctiveWords(it.name, it.brandName).length) return `n:${it.brandSlug}|${slugify(it.name)}`;
    return null;
  };
  const pieceGroups = new Map();
  for (const it of allItems) {
    const k = pieceKey(it);
    if (!k) continue;
    if (!pieceGroups.has(k)) pieceGroups.set(k, []);
    pieceGroups.get(k).push(it);
  }
  const pieces = [];
  const pieceSlugs = new Set();
  for (const items of pieceGroups.values()) {
    const looks = [...new Set(items.map((i) => i.look))];
    if (looks.length < 2) continue;
    const lead = items.find((i) => i.shop) || items[0];
    let slug = slugify(`${lead.brandName || ''} ${lead.name}`);
    for (let n = 2, b = slug; pieceSlugs.has(slug); n++) slug = `${b}-${n}`;
    pieceSlugs.add(slug);
    const pc = { items, looks, lead, name: lead.name, brandName: lead.brandName, slug, url: `/pieces/${slug}/` };
    for (const i of items) i.piece = pc;
    pieces.push(pc);
  }
  // A character with 6+ pieces, unless they're the title's only character (the title page covers them).
  const characterPages = [];
  for (const t of titles.filter((x) => x.page)) for (const ch of t.characters) {
    const looks = t.looks.filter((l) => l.character === ch.name && l.celeb === ch.celeb);
    const items = looks.flatMap((l) => l.items);
    if (items.length < 6 || items.length === t.items.length) continue;
    Object.assign(ch, { url: `${t.url}${ch.slug}/`, looks, items, title: t });
    characterPages.push(ch);
  }
  // An episode with 3+ pieces, with links to the episodes before and after it.
  const episodePages = [];
  for (const t of titles.filter((x) => x.page && !x.film)) {
    const byEp = new Map();
    for (const l of t.looks) {
      if (l.season == null || l.episode == null) continue;
      const k = `${l.season}-${l.episode}`;
      if (!byEp.has(k)) byEp.set(k, { title: t, season: l.season, episode: l.episode, looks: [] });
      byEp.get(k).looks.push(l);
    }
    const eps = [...byEp.values()].map((e) => ({ ...e, items: e.looks.flatMap((l) => l.items) })).filter((e) => e.items.length >= 3)
      .sort((a, b) => a.season - b.season || a.episode - b.episode);
    eps.forEach((e, i) => {
      e.url = `${t.url}s${e.season}e${e.episode}/`;
      e.prev = eps[i - 1] || null;
      e.next = eps[i + 1] || null;
      e.episode_title = (e.looks.find((l) => l.episode_title) || {}).episode_title || null;
      for (const l of e.looks) l.epPage = e;
    });
    t.episodePages = eps;
    episodePages.push(...eps);
  }
  // Press tours: appearances whose event names the project they promote ("tour"), 2+ looks.
  const tourMap = new Map();
  for (const a of appearances) {
    if (!a.tour) continue;
    const k = slugify(a.tour);
    if (!tourMap.has(k)) tourMap.set(k, { slug: k, name: a.tour, looks: [] });
    tourMap.get(k).looks.push(a);
  }
  const tourPages = [...tourMap.values()].filter((x) => x.looks.length >= 2).sort((a, b) => b.looks.length - a.looks.length);
  for (const tp of tourPages) {
    tp.url = `/press-tours/${tp.slug}/`;
    tp.looks.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
    tp.items = tp.looks.flatMap((l) => l.items);
    tp.people = [...new Set(tp.looks.map((l) => l.celeb))];
    for (const l of tp.looks) l.tourPage = tp;
  }

  // ---------- page shell ----------
  const GA4 = (config.ga4_id || '').trim();
  const GA_ON = /^G-[A-Z0-9]+$/.test(GA4);
  const liveHost = (() => { try { return new URL(SITE_URL).hostname; } catch { return ''; } })();
  const gaTag = GA_ON ? `<script>
if (location.hostname === ${JSON.stringify(liveHost)}) { window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', '${GA4}'); var ga = document.createElement('script'); ga.async = true; ga.src = 'https://www.googletagmanager.com/gtag/js?id=${GA4}'; document.head.appendChild(ga); }
</script>\n` : '';
  const cssFile = fs.readFileSync(path.join(ROOT, 'src/assets/style.css'));
  const jsFile = fs.readFileSync(path.join(ROOT, 'src/assets/app.js'));
  const ver = crypto.createHash('md5').update(cssFile).update(jsFile).digest('hex').slice(0, 8);
  // Display ads: paste the network's head snippet into config.ads.head_html once approved, and its
  // ads.txt lines into config.ads.ads_txt. Ads go on content pages only (not About, Privacy or Search).
  const ADS = config.ads || {};
  const adsHead = (ADS.head_html || '').trim();
  // Some programs (Sovrn Commerce, Skimlinks) review a site only after their script is installed:
  // paste it into config.affiliate.script_html. Links are still rewritten at build time either way.
  const affScript = ((config.affiliate || {}).script_html || '').trim();
  const OG_IMAGE = { path: '/assets/og-default.png', w: 1200, h: 630, alt: `${SITE}: what they wore on screen and off, and where to buy it` };
  // The Amazon Associates line appears only once a tracking ID is set.
  const AMAZON_LINE = TAG ? ' As an Amazon Associate we earn from qualifying purchases.' : '';
  const DISCLOSURE = `<p class="disclosure"><span class="disc-full">Some links here are affiliate links: we may earn a commission if you buy, at no cost to you.${AMAZON_LINE} <a href="${u('/about/#disclosure')}">How this works</a></span><span class="disc-short">Affiliate links: we may earn a commission. <a href="${u('/about/#disclosure')}">How this works</a></span></p>`;

  // Share cards: build lists them in reports/share-cards.json; scripts/render-share-cards.js draws them.
  const shareCards = [];
  // Up to seven pieces for a card: confirmed and shoppable first, one per category where possible.
  function cardRows(items, n = 7) {
    // Prefer confirmed, shoppable pieces with a known color and a specific name (not just "Jacket").
    const score = (it) => (it.status === 'confirmed' ? 0 : it.status === 'identified' ? 0.6 : 1.5) + (it.shop ? 0 : 0.4)
      + (it.color ? 0 : 1) + (String(it.name).trim().split(/\s+/).length < 2 ? 1 : 0) + (/\(/.test(it.name) ? 0.3 : 0) + (it.brandName ? 0 : 2);
    // A piece with no known brand still fills a row (after the branded ones), so a page of unbranded pieces has a card that lists them.
    const sorted = items.filter((it) => it.name).slice().sort((a, b) => score(a) - score(b));
    const picked = [], cats = new Set();
    for (const it of sorted) if (picked.length < n && !cats.has(it.category)) { picked.push(it); cats.add(it.category); }
    for (const it of sorted) if (picked.length < n && !picked.includes(it)) picked.push(it);
    // A close-match photo shows the lookalike, so the pin must caption it as the lookalike, not as the piece worn.
    return picked.map((it) => ({ brand: it.brandName || "", name: it.name, sw: swatchOf(it.color), img: it.img && it.img.image ? it.img.image : null,
      close: it.imgIsClose && it.closeMatch ? { brand: it.closeMatch.brand || it.closeMatch.retailer || "", name: it.closeMatch.name || "" } : null }));
  }
  // Pins show real product photos. Pieces here are already the ones on the page (listed:false never
  // reaches this list). If any of them has a photo, the pin shows only those. A row with no photo
  // is used only when none of the listed pieces has one.
  // What a card may promise: a store for the piece itself, a close match, or neither.
  const buyTail = (items, exact, look) => ((items || []).some((it) => it.shop) ? exact : (items || []).some((it) => it.closeShop) ? look : "");
  function pinRows(items, n = 6) {
    const ranked = cardRows(items, Math.max(n, (items || []).length));
    const photos = ranked.filter((r) => r.img);
    const picked = photos.length ? photos.slice(0, n) : ranked.slice(0, Math.min(5, ranked.length));
    return picked.map(({ brand, name, img, close }) => ({ brand, name, img: photos.length ? img : null, ...(photos.length && close ? { close } : {}) }));
  }
  // Alt text names listed pieces only. Items passed in are already the ones on the page.
  function listedPieceAlt(items) {
    const names = (items || []).filter((it) => it.brandName && it.name).map((it) => `${it.brandName} ${it.name}`);
    const shown = names.slice(0, 4);
    if (!shown.length) return '';
    return names.length > shown.length ? `${listify(shown)}, and more` : listify(shown);
  }
  function pinBlock(card, p) {
    const pinPath = `/assets/pins/${card.key}.jpg`;
    if (!fs.existsSync(path.join(ROOT, 'src', pinPath))) return '';
    const share = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(abs(p))}&media=${encodeURIComponent(abs(pinPath))}&description=${encodeURIComponent(card.alt)}`;
    return `<aside class="pin wrap" aria-label="Save this guide">
  <img src="${u(pinPath)}" alt="${esc(card.alt)}" width="200" height="300" loading="lazy">
  <div><h2>Save this guide</h2><p>Pin it for later, or send it to a friend with the same taste.</p><a class="btn" href="${esc(share)}" target="_blank" rel="noopener">Save to Pinterest</a></div>
</aside>`;
  }

  function crumbsHtml(crumbs) {
    if (!crumbs) return { html: '', ld: null };
    const all = [{ name: 'Home', path: '/' }, ...crumbs];
    return {
      html: `<nav class="crumbs" aria-label="Breadcrumb"><ol>${all.map((c, i) => i === all.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${u(c.path)}">${esc(c.name)}</a></li>`).join('')}</ol></nav>`,
      ld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })) },
    };
  }

  function page({ path: p, title, description, body, crumbs, jsonld = [], noindex = false, bodyClass = '', shopping = false, card = null, ads = true, lastmod = null, leadCards = 0 }) {
    // Index grids: photos in the first row of cards load at once, the very first at high priority.
    // Every other image on the site stays lazy.
    if (leadCards) {
      let seen = 0, first = true;
      body = body.replace(/<a class="card"[^]*?<\/a>/g, (m) => (seen++ >= leadCards ? m : m.replace(/loading="lazy" decoding="async"/g, () => { const v = first ? 'loading="eager" fetchpriority="high"' : 'loading="eager"'; first = false; return v; })));
    }
    // A store link that earns nothing is an ordinary link: only links that go through an affiliate
    // program (data-affiliate="true") are marked sponsored.
    body = body.replace(/<a\b[^>]*data-affiliate="false"[^>]*>/g, (m) => m.replace('rel="sponsored nofollow noopener"', 'rel="noopener"'));
    if (shopping) body += `\n<div class="wrap"><p class="verify-line">Every piece here names its source. <a href="${u('/methods/')}">How we verify each piece</a> · <a href="${u('/corrections/')}">Corrections</a> · <a href="${u('/about/')}">About this site</a></p></div>`;
    // A page with a rendered share card (src/assets/og/<key>.jpg) uses it; others use the default image.
    if (card) shareCards.push(card);
    const og = card && fs.existsSync(path.join(ROOT, 'src/assets/og', `${card.key}.jpg`))
      ? { path: `/assets/og/${card.key}.jpg`, w: 1200, h: 630, alt: card.alt } : OG_IMAGE;
    if (card) body = body.replace('<!--pin-->', pinBlock(card, p));
    let full = title === SITE ? `${SITE}: Celebrity Outfits and Where to Buy Them` : `${title} | ${SITE}`;
    if (full.length > 60) full = title;
    if (full.length > 60) warnings.push(`title over 60 chars (${full.length}): ${full}`);
    description = String(description).replace(/\s+/g, ' ').trim();
    if (!noindex && p !== '/404.html' && (description.length < DESC_MIN || description.length > DESC_MAX)) warnings.push(`description is ${description.length} chars (want ${DESC_MIN}-${DESC_MAX}): ${p}`);
    if (description.length > 160) description = clip(description, 155);
    const cr = crumbsHtml(crumbs);
    const ld = [...jsonld, cr.ld].filter(Boolean);
    const nav = [['/celebrities/women/', 'Women'], ['/celebrities/men/', 'Men'], ['/shows/', 'Shows'], ['/movies/', 'Movies'], ['/brands/', 'Brands'], ['/press-tours/', 'Press Tours']];
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="verification" content="7bff87a1810670112128d2805bef948f" />
${gaTag}<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(abs(p))}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(abs(p))}">
<meta property="og:image" content="${esc(abs(og.path))}">
<meta property="og:image:width" content="${og.w}">
<meta property="og:image:height" content="${og.h}">
<meta property="og:image:alt" content="${esc(og.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(abs(og.path))}">
<meta name="theme-color" content="#f7f3ec">
<link rel="icon" href="${u('/assets/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${u('/assets/fonts/bodoni-moda-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('/assets/fonts/inter-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('/assets/style.css')}?v=${ver}">
${adsHead && ads && !noindex ? adsHead + '\n' : ''}${affScript ? affScript + '\n' : ''}${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${bodyClass}" data-base="${esc(BASE)}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="${u('/')}">${esc(SITE)}</a>
    <nav class="main-nav" aria-label="Main">${nav.map(([href, label]) => `<a href="${u(href)}"${p.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <button class="search-toggle" type="button" aria-expanded="false" aria-controls="q-top">Search</button>
    <form class="header-search" action="${u('/search/')}" method="get" role="search">
      <label class="sr" for="q-top">Search</label>
      <input id="q-top" name="q" type="search" placeholder="Search actors, shows, outfits" autocomplete="off">
    </form>
  </div>
</header>
<main id="main">
${cr.html || shopping ? `<div class="wrap">${cr.html}${shopping ? DISCLOSURE : ''}</div>` : ''}
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="${u('/')}">${esc(SITE)}</a>
      <p>${esc(config.tagline)}</p>
    </div>
    <nav aria-label="Footer">
      <a href="${u('/celebrities/women/')}">Women</a>
      <a href="${u('/celebrities/men/')}">Men</a>
      <a href="${u('/celebrities/')}">All celebrities</a>
      <a href="${u('/shows/')}">TV shows</a>
      <a href="${u('/movies/')}">Movies</a>
      <a href="${u('/brands/')}">Brands</a>
      ${tourPages.length ? `<a href="${u('/press-tours/')}">Press tours</a>` : ''}
      <a href="${u('/about/')}">How we source</a>
      <a href="${u('/methods/')}">Methods</a>
      <a href="${u('/corrections/')}">Corrections</a>
      <a href="${u('/about/#disclosure')}">Disclosure</a>
      <a href="${u('/privacy/')}">Privacy</a>
    </nav>
    <div class="fine">
      <p>${TAG ? 'As an Amazon Associate we earn from qualifying purchases. Other retailer links may also earn us a commission.' : 'Retailer links may earn us a commission.'}</p>
      <p>An independent site. Not affiliated with, endorsed or sponsored by any actor, studio, network, costume designer, stylist or brand named here. Names are used only to identify the people, the shows, the events and the clothes.</p>
      <p>© ${YEAR} ${esc(SITE)}</p>
    </div>
  </div>
</footer>
<script src="${u('/assets/app.js')}?v=${ver}" defer></script>
</body>
</html>
`;
    pages.push({ path: p, html, noindex, lastmod });
  }

  // ---------- fragments ----------
  const epLabel = (l) => l.season == null ? null
    : `Season ${l.season}${l.episode != null ? `, Episode ${l.episode}` : ''}${l.episode_title ? ` · “${esc(l.episode_title)}”` : ''}`;
  const PUBS = { 'marieclaire.com': 'Marie Claire', 'hellomagazine.com': 'Hello!', 'thezoereport.com': 'The Zoe Report', 'whowhatwear.com': 'Who What Wear', 'whowhatwear.co.uk': 'Who What Wear UK',
    'hollywoodreporter.com': 'The Hollywood Reporter', 'harpersbazaar.com': "Harper's Bazaar", 'bustle.com': 'Bustle', 'netflix.com': 'Netflix Tudum', 'theknot.com': 'The Knot', 'wmagazine.com': 'W Magazine',
    'cinemablend.com': 'CinemaBlend', 'vogue.com': 'Vogue', 'purewow.com': 'PureWow', 'thegloss.ie': 'The Gloss', 'thecontending.com': 'The Contending', 'en.worldtempus.com': 'WorldTempus', 'christies.com.cn': "Christie's",
    'christies.com': "Christie's", 'jckonline.com': 'JCK', 'newsletter.oscars.org': 'A.frame (the Academy)', 'interviewmagazine.com': 'Interview', 'yahoo.com': 'Yahoo', 'uk.news.yahoo.com': 'Yahoo', 'coveteur.com': 'Coveteur',
    'glossy.co': 'Glossy', 'refinery29.com': 'Refinery29', 'culturedmag.com': 'Cultured', 'voguescandinavia.com': 'Vogue Scandinavia', 'thewrap.com': 'TheWrap', 'syfy.com': 'SYFY Wire', 'nylon.com': 'Nylon',
    'nz.homebodii.com': 'Homebodii', 'papermag.com': 'Paper', 'eonline.com': 'E! News', 'thedailybeast.com': 'The Daily Beast', 'awardsfocus.com': 'Awards Focus',
    'aol.com': 'AOL', 'about.netflix.com': 'Netflix', 'cosmopolitan.com': 'Cosmopolitan', 'usmagazine.com': 'Us Weekly', 'indiewire.com': 'IndieWire', 'rollingstone.com': 'Rolling Stone', 'elle.com': 'ELLE', 'instyle.com': 'InStyle', 'glamour.com': 'Glamour', 'people.com': 'People', 'today.com': 'TODAY', 'variety.com': 'Variety', 'townandcountrymag.com': 'Town & Country',
    'tudum.com': 'Netflix Tudum', 'hulu.com': 'Hulu', 'vanityfair.com': 'Vanity Fair', 'allure.com': 'Allure', 'nytimes.com': 'The New York Times', 'wwd.com': 'WWD', 'popsugar.com': 'POPSUGAR', 'stylecaster.com': 'StyleCaster', 'en.wikipedia.org': 'Wikipedia', 'russh.com': 'RUSSH', 'thefader.com': 'The Fader', 'bustle.com': 'Bustle', 'pagesix.com': 'Page Six', 'footwearnews.com': 'Footwear News', 'harpersbazaar.co.uk': "Harper's Bazaar UK", 'vogue.co.uk': 'British Vogue', 'elle.co.uk': 'ELLE UK', 'glamourmagazine.co.uk': 'Glamour UK', 'hypebae.com': 'Hypebae', 'nylon.com': 'Nylon', 'cheatsheet.com': 'Cheat Sheet' };
  const pubName = (url) => { const h = hostOf(url); return PUBS[h] || PUBS[h.split('.').slice(-2).join('.')] || h; };
  // Syndicated copies (Yahoo, AOL) name the original outlet in the note: show "ELLE via Yahoo".
  const ORIGINALS = ['ELLE', 'PEOPLE', 'Us Weekly', 'Cosmopolitan', 'InStyle', 'StyleCaster', 'The Hollywood Reporter', 'Rolling Stone', 'Town & Country', 'Yahoo Entertainment', 'IndieWire', 'Harper\'s Bazaar', 'Marie Claire', 'Vogue'];
  const sourceName = (it) => {
    const pub = pubName(it.source);
    if (!/^(Yahoo|AOL)$/.test(pub)) return pub;
    const note = it.source_note || '';
    const orig = ORIGINALS.map((o) => [o, note.search(new RegExp(`\\b${o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, o === 'PEOPLE' ? '' : 'i'))]).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1])[0];
    return orig && orig[0] !== pub ? `${orig[0]} via ${pub}` : pub;
  };
  const sourceLine = (it) => `${it.source_note ? `${esc(it.source_note)} ` : ''}<a class="src-link" href="${esc(it.source)}" ${EXT}>Source: ${esc(sourceName(it))}</a>`;
  // Product snippets need an Offer. We quote the listed USD price and the store URL; we don't rate.
  const priceOf = (it) => {
    const m = String(it.price || '').replace(/,/g, '').match(/\$\s*(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const n = Number(m[1]);
    return Number.isFinite(n) && n > 0 ? n.toFixed(2) : null;
  };
  const priceShort = (it) => {
    const p = priceOf(it);
    if (!p) return '';
    const n = Number(p);
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: n % 1 ? 2 : 0 });
  };
  const shopRetailerName = (it) => {
    if (it.shopLink && it.shopLink.retailer) return it.shopLink.retailer.name;
    if (/(^|\.)amazon\.com$/.test(hostOf(it.shop))) return 'Amazon';
    const host = hostOf(it.shop).replace(/[^a-z0-9]/g, '');
    const words = slugify(it.brandName || '').split('-').filter((w) => w.length > 3 && w !== 'and');
    return words.length && words.some((w) => host.includes(w)) ? it.brandName : hostOf(it.shop);
  };
  const shopLabel = (it) => {
    const price = priceShort(it);
    return `Shop at ${esc(shopRetailerName(it))}${price ? ` · ${esc(price)}` : ''}`;
  };
  // GA4 retailer key: amazon, nordstrom, bergdorfgoodman. Prefer the store host, not an affiliate hop.
  const retailerKey = (url, name) => {
    const host = hostOf(url || '').toLowerCase();
    const hop = /(?:^|\.)(awin1\.com|linksynergy\.com|anrdoezrs\.net|jdoqocy\.com|prf\.hn|skimresources\.com|viglink\.com)$/;
    if (host && !hop.test(host)) {
      const parts = host.split('.').filter(Boolean);
      let core = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
      if ((core === 'co' || core === 'com' || core === 'net' || core === 'org') && parts.length >= 3) core = parts[parts.length - 3];
      const key = String(core || '').replace(/[^a-z0-9]/g, '');
      if (key) return key;
    }
    return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  };
  const shopAttrs = (it, kind, retailer, shopUrl, affiliate, itemName, itemBrand) => {
    const celeb = it.look && it.look.celeb ? it.look.celeb.slug : '';
    const brand = itemBrand != null ? itemBrand : (it.brandName || '');
    const name = itemName != null ? itemName : (it.name || '');
    const piece = [brand, name].filter(Boolean).join(' ');
    const price = priceOf(kind === 'close_match' && it.closeMatch ? { price: it.closeMatch.price } : it);
    const linkType = kind === 'product' ? 'exact' : kind;
    return ` data-shop="${esc(linkType)}" data-celeb="${esc(celeb)}" data-brand="${esc(brand)}" data-retailer="${esc(retailerKey(shopUrl, retailer))}" data-price="${price ? esc(String(Number(price))) : ''}" data-piece="${esc(piece)}" data-item-name="${esc(name)}" data-item-brand="${esc(brand)}" data-affiliate="${affiliate ? 'true' : 'false'}"`;
  };
  const tourPhrase = (names) => {
    const list = listify(names);
    return /^the\s/i.test(names[0] || '') ? list : `the ${list}`;
  };
  const bioParts = (bio) => {
    const paragraphs = String(bio || '').replace(/\r\n/g, '\n').split(/\n\s*\n/).map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const first = paragraphs[0] || '';
    // Split on a sentence end, not on initials such as "K.C." or "U.S."
    // The page shows a short introduction only: two sentences, or three when they stay brief.
    const ends = [...first.matchAll(/(?<=[a-z0-9)\]"'])[.!?](?=\s+[A-Z])/g)].map((x) => x.index + 1);
    ends.push(first.length);
    const cut = ends.length >= 3 && ends[2] <= 420 ? ends[2] : ends[Math.min(1, ends.length - 1)];
    return { lead: first.slice(0, cut).trim(), rest: [] };
  };
  const celebHref = (c) => c && c.url && liveCelebs.some((x) => x.slug === c.slug) ? c.url : '';
  const shopStrip = (items) => {
    const buyable = (items || []).filter((it) => it.shop && it.shopLink);
    if (!buyable.length) return '';
    return `<nav class="shop-strip" aria-label="Shop these pieces">
  <p class="shop-strip-k">Shop these pieces</p>
  <ul>${buyable.map((it) => {
    const name = [it.brandName, it.name].filter(Boolean).join(' ');
    const price = priceShort(it);
    const img = it.img ? `<img src="${u('/assets/' + it.img.image)}" alt="${esc([it.brandName, it.name].filter(Boolean).join(' ') + (it.color ? ` in ${it.color}` : ''))}" width="${it.img.w || 80}" height="${it.img.h || 100}" loading="lazy" decoding="async">` : '';
    return `<li><a href="${esc(it.shopLink.url)}" ${AFF}${shopAttrs(it, 'product', shopRetailerName(it), it.shop, !!(it.shopLink && it.shopLink.via), it.name, it.brandName)}>${img}<span class="shop-strip-name">${esc(name)}</span>${price ? `<span class="shop-strip-price">${esc(price)}</span>` : ''}</a></li>`;
  }).join('')}</ul>
</nav>`;
  };
  // Where a look is from, in a few words: "Nobody Wants This S1E3" or "Met Gala 2026, May 4, 2026".
  const epShort = (l) => l.season != null ? ` S${l.season}${l.episode != null ? `E${l.episode}` : ''}` : '';
  const lookWhereText = (l) => l.kind === 'appearance' ? `${l.event}${l.date ? `, ${fmtDate(l.date, 'short')}` : ''}` : `${l.title.title}${epShort(l)}`;
  const lookWhoHtml = (l) => l.kind === 'appearance'
    ? `${esc(l.celeb.name)} at ${esc(l.event)}${l.date ? `, ${esc(fmtDate(l.date, 'short'))}` : ''}`
    : `${esc(l.celeb ? l.celeb.name : '')} as ${esc(l.character)}, <em>${esc(l.title.title)}</em>${epShort(l)}`;
  const itemPhoto = (it) => {
    const close = !it.shop && it.closeMatch;
    const label = close ? [it.closeMatch.brand, it.closeMatch.name].filter(Boolean).join(' ') : [it.brandName, it.name].filter(Boolean).join(' ');
    const color = close ? it.closeMatch.color : it.color;
    const img = `<img src="${u('/assets/' + it.img.image)}" alt="${esc(`${label}${color ? ` in ${color}` : ''}, product photo`)}" width="${it.img.w || 400}" height="${it.img.h || 500}" loading="lazy" decoding="async">`;
    // Keep the photo visible even when a rejected store link was removed and no replacement shop exists.
    if (!it.shop && !it.closeMatch) return `<span class="item-img">${img}</span>`;
    const href = close ? it.closeLink.url : it.shopLink.url;
    const attrs = close
      ? shopAttrs(it, 'close_match', it.closeMatch.retailer || hostOf(it.closeShop), it.closeShop, !!(it.closeLink && it.closeLink.via), it.closeMatch.name, it.closeMatch.brand)
      : shopAttrs(it, 'product', shopRetailerName(it), it.shop, !!(it.shopLink && it.shopLink.via), it.name, it.brandName);
    return `<a class="item-img" href="${esc(href)}" ${AFF}${attrs} tabindex="-1" aria-hidden="true">${img}</a>`;
  };
  const WHERE_LABEL = { caption: 'photo caption', credit_line: 'credit line', heading: 'headline', brand: "the brand's own page", costume_designer: 'the costume designer' };
  // "Sourced Dec 12, 2026 · Link checked Dec 12, 2026": when the quote was taken, and the store link's last check.
  const datesLine = (it) => {
    const parts = [];
    if (it.sourced_on) parts.push(`Sourced ${esc(fmtDate(it.sourced_on, 'short'))}`);
    const linked = it.shop || it.soldOut;
    if (linked && it.checked_on && (it.link_status !== 'unchecked_blocked' || it.checked_by === 'human')) parts.push(`Link checked ${esc(fmtDate(it.checked_on, 'short'))}`);
    return parts.length ? `<p class="item-dates">${parts.join(' · ')}</p>` : '';
  };
  function itemCard(it, { showLook = false, heading = 'h4', id = it.anchor } = {}) {
    const st = STATUS[it.status];
    const look = it.look;
    return `<li class="item${it.img ? ' has-img' : ''}"${id ? ` id="${esc(id)}"` : ''}>
  ${it.img ? itemPhoto(it) : ''}
  <div class="item-body">
    <p class="item-kicker">${it.img ? swatch(it.color, 'dot') : ''}${esc(CATS[it.category])}${it.color ? ` · ${esc(it.color)}` : ''}</p>
    <${heading} class="item-name">${brandLink(it) ? `<span class="item-brand">${brandLink(it)}</span> ` : ''}${esc(it.name || CATS[it.category])}${id ? ` <a class="anchor" href="#${esc(id)}" aria-label="Link to this piece">#</a>` : ''}</${heading}>
    ${showLook ? `<p class="item-look"><a href="${u(look.url)}">${lookWhoHtml(look)}</a></p>` : ''}
    <p class="item-meta"><span class="badge b-${it.status}" title="${esc(st.long)}">${st.label}</span>${it.closeMatch ? ' <span class="badge b-close" title="A buyable lookalike, not the exact piece worn on screen.">Close match</span>' : ''}${it.price ? ` <span class="price">${esc(it.price)}</span>` : ''}${it.shop && it.color_sold_out ? ' <span class="note">This color is sold out; the store has others.</span>' : ''}</p>
    ${(it.closeMatch || it.alsoMatch) ? `<p class="close-match"><span class="close-k">Get the look:</span> ${esc([(it.closeMatch || it.alsoMatch).brand, (it.closeMatch || it.alsoMatch).name].filter(Boolean).join(' '))}${(it.closeMatch || it.alsoMatch).color ? ` · ${esc((it.closeMatch || it.alsoMatch).color)}` : ''}${(it.closeMatch || it.alsoMatch).price ? ` · ${esc((it.closeMatch || it.alsoMatch).price)}` : ''}</p>` : ''}
    <p class="item-shop">${it.shop ? `<a class="btn" href="${esc(it.shopLink.url)}" ${AFF}${shopAttrs(it, 'product', shopRetailerName(it), it.shop, !!(it.shopLink && it.shopLink.via), it.name, it.brandName)}>${shopLabel(it)}</a>${it.alsoMatch ? `<a class="btn ghost" href="${esc(it.alsoLink.url)}" ${AFF}${shopAttrs({ ...it, closeMatch: it.alsoMatch }, 'close_match', it.alsoMatch.retailer || hostOf(it.alsoMatch.product_url), it.alsoMatch.product_url, !!it.alsoLink.via, it.alsoMatch.name, it.alsoMatch.brand)}>Get the look${/(^|\.)amazon\.com$/.test(hostOf(it.alsoMatch.product_url)) ? ' on Amazon' : ''}${priceShort({ price: it.alsoMatch.price }) ? ` · ${esc(priceShort({ price: it.alsoMatch.price }))}` : ''}</a>` : ''}` : it.closeMatch ? `<a class="btn" href="${esc(it.closeLink.url)}" ${AFF}${shopAttrs(it, 'close_match', it.closeMatch.retailer || hostOf(it.closeShop), it.closeShop, !!(it.closeLink && it.closeLink.via), it.closeMatch.name, it.closeMatch.brand)}>Get the look${/(^|\.)amazon\.com$/.test(hostOf(it.closeShop)) ? ' on Amazon' : ''}${priceShort({ price: it.closeMatch.price }) ? ` · ${esc(priceShort({ price: it.closeMatch.price }))}` : ''}</a>` : it.soldOut ? `<span class="btn btn-off" aria-disabled="true">Sold out</span>` : `<span class="na">${it.status === 'custom' ? 'Not sold' : it.filmPiece ? 'Archival piece' : 'No current listing found'}</span>`}${it.resale.map((r) => `<a class="btn ghost" href="${esc(r.url)}" ${EXT}${shopAttrs(it, 'resale', r.label, r.url, false, it.name, it.brandName)}>Resale: ${esc(r.label)}</a>`).join('')}${it.soldOut && brandHome(it) ? `<a class="btn ghost" href="${esc(brandHome(it))}" ${EXT}${shopAttrs(it, 'resale', it.brandName, brandHome(it), false, it.name, it.brandName)}>Shop ${esc(it.brandName)}</a>` : ''}${it.shop || it.closeMatch ? '' : it.similarLinks.map((s) => `<a class="btn ghost" href="${esc(s.url)}" ${AFF}${shopAttrs(it, 'similar', s.label, s.url, !!s.via, it.name, it.brandName)}>Similar at ${esc(s.label)}</a>`).join('')}</p>
    ${it.piece && it.piece.items.length > 1 ? `<p class="item-also"><a href="${u(it.piece.url)}">Worn in ${it.piece.looks.length} looks</a></p>` : ''}
    <details class="item-details">
      <summary>Source &amp; details</summary>
      ${it.source_quote ? `<p class="how"><span class="how-k">How we know:</span> <q>${esc(clip(it.source_quote, 240))}</q>${WHERE_LABEL[it.source_where] ? ` <span class="how-w">(${WHERE_LABEL[it.source_where]})</span>` : ''}</p>` : ''}
      <p class="item-source">${sourceLine(it)}</p>
      ${datesLine(it)}
    </details>
  </div>
</li>`;
  }
  const appearanceMeta = (a) => [KINDS[a.kind] || cap(a.kind || ''), fmtDate(a.date), a.place].filter(Boolean).map(esc).join(' · ');
  // The person in the outfit: their (or their stylist's, the brand's, the show's) Instagram post,
  // shown with Instagram's embed so nothing is copied here; or a credited free-licensed photo.
  function lookMedia(l) {
    const who = l.kind === 'appearance' ? `${l.celeb.name} at ${l.event}` : `${l.character}${l.celeb ? ` (${l.celeb.name})` : ''}`;
    const post = postFor(l.instagram);
    if (post) return `<figure class="look-media ig">
    <iframe class="ig-frame" src="https://www.instagram.com/p/${esc(post.code)}/embed/" title="Instagram post by @${esc(post.account)}: ${esc(who)}" loading="lazy" scrolling="no" allowtransparency="true"></iframe>
    <figcaption>Posted by <a href="${esc(post.url)}" ${EXT}>@${esc(post.account)}</a> on Instagram</figcaption>
  </figure>`;
    const ph = commonsFor(commonsKey(l.photo));
    if (ph) return `<figure class="look-media"><img src="${u('/assets/' + ph.image)}" alt="${esc(who)}" width="${ph.w}" height="${ph.h}" loading="lazy" decoding="async"><figcaption>${credit(ph)}</figcaption></figure>`;
    return '';
  }

  function lookBlock(l, { heading = 'h3', idPrefix = '', bare = false, withName = false, linkCeleb = false, moreCeleb = false } = {}) {
    const app = l.kind === 'appearance';
    const ep = app ? appearanceMeta(l) : epLabel(l);
    const onAmazon = (x) => /(^|\.)amazon\.com$/.test(hostOf(x || ''));
    const shops = l.items.flatMap((it) => [it.shop, it.closeShop]).filter(Boolean);
    const paidKinds = [shops.some((x) => !onAmazon(x)) && 'Store', TAG && shops.some(onAmazon) && 'Amazon'].filter(Boolean);
    const paid = paidKinds.length ? `${paidKinds.join(' and ')} links` : '';
    const celebName = l.celeb ? (linkCeleb && celebHref(l.celeb) ? `<a href="${u(l.celeb.url)}">${esc(l.celeb.name)}</a>` : esc(l.celeb.name)) : '';
    const who = app
      ? `${withName ? `${celebName} at ` : ''}${l.page && !bare ? `<a href="${u(l.url)}">${esc(l.event)}</a>` : esc(l.event)}`
      : `${esc(l.character)}${l.celeb ? ` <span>${celebName}</span>` : ''}`;
    return `<article class="look${app ? ' look-app' : ''}${bare ? ' look-bare' : ''}" id="${esc(idPrefix + l.id)}" data-char="${esc(slugify(l.character || ''))}">
  ${bare ? '' : `<header class="look-head">
    ${ep ? `<p class="look-ep">${l.epPage ? `<a href="${u(l.epPage.url)}">${ep}</a>` : ep}</p>` : ''}
    <${heading} class="look-who">${who}</${heading}>
    ${l.scene ? `<p class="look-scene">${esc(l.scene)}</p>` : ''}
  </header>`}
  ${(() => {
    const items = `<ul class="items">${l.items.map((it) => itemCard(it)).join('')}</ul>`;
    const media = lookMedia(l);
    return media ? `<div class="look-body has-media">${media}${items}</div>` : items;
  })()}
  ${moreCeleb && celebHref(l.celeb) ? `<p class="more-celeb"><a href="${u(l.celeb.url)}">More ${esc(l.celeb.name)} outfits →</a></p>` : ''}
  ${paid ? `<p class="look-disc">${paid} here may earn us a commission. <a href="${u('/about/#disclosure')}">Disclosure</a></p>` : ''}
</article>`;
  }
  const statLine = (items) => {
    const conf = items.filter((i) => i.status === 'confirmed').length;
    const shop = items.filter((i) => i.shop).length;
    return `${plural(items.length, 'piece')} · ${conf} confirmed${shop ? ` · ${shop} shoppable` : ''}`;
  };
  // What a person's outfits come from, for cards and descriptions: "Euphoria, Challengers and public appearances".
  const celebSources = (c, n = 3) => {
    const parts = c.titleList.slice(0, n).map((t) => t.title);
    if (c.titleList.length > n) parts.push('more');
    if (c.appearances.length) parts.push(c.titleList.length ? 'public appearances' : plural(c.appearances.length, 'public appearance'));
    return listify(parts);
  };
  // Product photos only. A card with none shows no thumbnail, never a color or pattern swatch.
  const photoAlt = (it) => {
    const close = !it.shop && it.closeMatch;
    const label = close ? [it.closeMatch.brand, it.closeMatch.name].filter(Boolean).join(' ') : [it.brandName, it.name || CATS[it.category]].filter(Boolean).join(' ');
    const color = close ? it.closeMatch.color : it.color;
    return `${label}${color ? ` in ${color}` : ''}`;
  };
  const thumbRow = (items, max = 4) => {
    const withImg = items.filter((it) => it.img).slice(0, max);
    if (!withImg.length) return '';
    return `<span class="thumbs">${withImg.map((it) => `<img src="${u('/assets/' + it.img.image)}" alt="${esc(photoAlt(it))}" width="${it.img.w || 400}" height="${it.img.h || 500}" loading="lazy" decoding="async">`).join('')}</span>`;
  };
  const celebCard = (c, { portraitOnly = false } = {}) => `<a class="card" href="${u(c.url)}">
  ${(() => { const p = portraitFor(c.slug); return p ? `<span class="card-portrait"><img src="${u('/assets/' + p.image)}" alt="${esc(c.name)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></span>` : portraitOnly ? '' : thumbRow(c.items); })()}
  <span class="card-title">${esc(c.name)}</span>
  <span class="card-sub">${esc(cap(celebSources(c)))}</span>
  <span class="card-meta">${statLine(c.items)}</span>
</a>`;
  const appearanceCard = (a) => `<a class="card" href="${u(a.url)}">
  ${thumbRow(a.items)}
  <span class="card-eyebrow">${appearanceMeta(a)}</span>
  <span class="card-title">${esc(a.celeb.name)} at ${esc(a.event)}</span>
  <span class="card-meta">${statLine(a.items)}</span>
</a>`;
  const titleCard = (t) => `<a class="card" href="${u(t.url)}">
  ${thumbRow(t.items)}
  <span class="card-eyebrow">${esc([t.kindLabel, t.network, t.years].filter(Boolean).join(' · '))}</span>
  <span class="card-title">${esc(t.title)}</span>
  <span class="card-sub">${esc(listify(t.characters.map((ch) => `${ch.celeb.name} as ${ch.name}`)))}</span>
  <span class="card-meta">${statLine(t.items)}</span>
</a>`;
  const topBrands = (items, n = 5) => {
    const counts = new Map();
    for (const it of items) if (it.brandSlug) counts.set(it.brandSlug, (counts.get(it.brandSlug) || 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([slug, k]) => ({ b: brands.get(slug), k }));
  };
  const designerLine = (t) => t.designers.length
    ? `Costume design by ${esc(listify(t.designers))}${isHttp(t.costume_source) ? ` <a class="src" href="${esc(t.costume_source)}" ${EXT}>(source)</a>` : ''}.`
    : '';

  const famSwatch = (k) => `<span class="dot${k === 'multi' ? ' multi' : ''}" style="--a:${FAMILIES[k].hex}" aria-hidden="true"></span>`;
  const familyCounts = () => Object.entries(FAMILIES).map(([k, f]) => [k, f, allItems.filter((i) => i.families.includes(k)).length]).filter(([, , n]) => n);

  // ---------- structured data ----------
  const CTX = 'https://schema.org';
  const ORG = { '@type': 'Organization', '@id': abs('/#organization'), name: SITE, url: abs('/') };
  const orgRef = { '@id': ORG['@id'] };
  const clean = (o) => JSON.parse(JSON.stringify(o, (k, v) => (Array.isArray(v) && !v.length ? undefined : v))); // drops undefined fields and empty lists
  const personLd = (c) => clean({ '@type': 'Person', name: c.name, url: abs(c.url), sameAs: [c.bio_source].filter((x) => isHttp(x) && /wikipedia\.org/.test(x)) });
  const imageLd = (ph) => ph && clean({
    '@type': 'ImageObject', contentUrl: abs('/assets/' + ph.image), width: ph.w, height: ph.h,
    creator: { '@type': 'Person', name: ph.artist }, creditText: `${ph.artist} via Wikimedia Commons`,
    license: ph.license_url || undefined, acquireLicensePage: ph.file_page,
  });
  // No Product, Offer or price markup anywhere: we don't sell these pieces, and the price and
  // stock belong to the store. Every piece is a named Thing in the ItemList. (productLd is kept
  // for reference and returns null.)
  const productDescription = (it) => {
    const raw = String(it.note || '').trim() || [it.color, it.brandName, it.name || CATS[it.category]].filter(Boolean).join(' ');
    return raw.replace(/<[^>]+>/g, ' ').replace(/[*_`#]+/g, ' ').replace(/\s+/g, ' ').trim();
  };
  const NO_PRODUCT_MARKUP = false;
  const productLd = (it, pagePath) => {
    if (!NO_PRODUCT_MARKUP) return null;
    const price = priceOf(it);
    const shop = it.shop || (isHttp(it.product_url) ? it.product_url : null);
    if (!price || !shop || !it.img) return null;
    const description = productDescription(it);
    return clean({
      '@type': 'Product', name: it.name || CATS[it.category], brand: it.brandName ? { '@type': 'Brand', name: it.brandName } : undefined,
      description: description || undefined,
      color: it.color || undefined, category: CATS[it.category], image: abs('/assets/' + it.img.image),
      url: `${abs(pagePath)}#${it.anchor}`,
      offers: {
        '@type': 'Offer', priceCurrency: 'USD', price,
        availability: it.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
        url: shop,
      },
    });
  };
  const itemListLd = (items, pagePath) => ({
    '@type': 'ItemList', numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: productLd(it, pagePath) || clean({ '@type': 'Thing', name: [it.brandName, it.name || CATS[it.category]].filter(Boolean).join(' '), url: `${abs(pagePath)}#${it.anchor}` }),
    })),
  });
  const designerName = (d) => String(d).replace(/\s*\([^)]*\)/g, '').trim();
  const workLd = (t) => clean({
    '@type': t.film ? 'Movie' : 'TVSeries', name: t.title, url: t.page ? abs(t.url) : undefined,
    sameAs: [t.wikipedia, t.wikidata].filter(isHttp),
    productionCompany: (t.production_companies || []).map((n) => ({ '@type': 'Organization', name: n })),
    contributor: t.designers.map((d) => ({ '@type': 'Person', name: designerName(d), jobTitle: 'Costume designer' })),
    actor: t.celebs.map((c) => ({ '@type': 'Person', name: c.name, url: abs(c.url) })),
  });
  const collectionLd = (name, pagePath, extra = {}) => clean({ '@context': CTX, '@type': 'CollectionPage', name, url: abs(pagePath), isPartOf: { '@id': abs('/#website') }, publisher: orgRef, ...extra });

  // ---------- home ----------
  {
    const latest = titles.filter((t) => t.page).sort((a, b) => b.startYear - a.startYear || b.items.length - a.items.length).slice(0, 6);
    // Homepage cards lead with people who have a real portrait, so the grid shows faces rather than product photos.
    const portraitFirst = (list) => list.slice().sort((a, b) => Number(!!portraitFor(b.slug)) - Number(!!portraitFor(a.slug)));
    const homeWomen = portraitFirst(womenCelebs);
    const homeMen = portraitFirst(menCelebs);
    page({
      path: '/',
      leadCards: 4,
      title: SITE,
      description: fitDesc(down(5, 2).map((k) => `What ${some(liveCelebs.map((c) => c.name), k)} wore on screen and off: ${allItems.length} pieces, each with its source and where to buy it.`)),
      jsonld: [{ '@context': CTX, '@type': 'WebSite', '@id': abs('/#website'), name: SITE, url: abs('/'), publisher: orgRef }, { '@context': CTX, ...ORG }],
      body: `<section class="hero">
  <div class="wrap">
    <p class="eyebrow">On-screen wardrobe, sourced</p>
    <h1>What they wore, <em>and where to buy it</em></h1>
    <p class="lede">Outfits from ${plural(titles.length, 'show and film', 'shows and films')}${appearances.length ? ` and ${plural(appearances.length, 'public appearance')}` : ''}, identified by costume designers, stylists, brands and the fashion press. Every piece links its source, and says plainly whether it was confirmed or made for the production.</p>
    <p class="hero-stats">${[[allItems.length, 'pieces'], [allItems.filter((i) => i.status === 'confirmed').length, 'confirmed'], [liveCelebs.length, 'actors'], [allBrands.length, 'brands']].map(([n, w]) => `<span class="st"><strong>${n}</strong> ${w}</span>`).join('<span aria-hidden="true">·</span>')}</p>
  </div>
</section>
<section class="wrap block">
  <div class="block-head"><h2>Women</h2><a href="${u('/celebrities/women/')}">All women</a></div>
  <div class="grid">${homeWomen.map((c) => celebCard(c, { portraitOnly: true })).join('')}</div>
</section>
<section class="wrap block">
  <div class="block-head"><h2>Men</h2><a href="${u('/celebrities/men/')}">All men</a></div>
  ${homeMen.length ? `<div class="grid">${homeMen.map((c) => celebCard(c, { portraitOnly: true })).join('')}</div>` : '<p class="lede">The 2026 men are on the roster. A page appears here once a public look has a piece that is still for sale, with a product photo.</p>'}
</section>
${appearances.length ? `<section class="wrap block">
  <div class="block-head"><h2>Latest appearances</h2></div>
  <div class="grid">${appearances.slice(0, 6).map(appearanceCard).join('')}</div>
</section>` : ''}
<section class="wrap block">
  <div class="block-head"><h2>Latest shows and films</h2><a href="${u('/shows/')}">All shows</a></div>
  <div class="grid">${latest.map(titleCard).join('')}</div>
</section>
<section class="wrap block browse">
  <div class="block-head"><h2>Shop by color</h2><a href="${u('/search/')}">Search all outfits</a></div>
  <div class="chips">${familyCounts().map(([k, f, n]) => `<a class="chip" href="${u('/search/')}?color=${k}">${famSwatch(k)}${esc(f.label)} <span>${n}</span></a>`).join('')}</div>
  <h3>Shop by piece</h3>
  <div class="chips">${CAT_GROUPS.map(([k, label, cats]) => [k, label, allItems.filter((i) => cats.includes(i.category)).length]).filter(([, , n]) => n).map(([k, label, n]) => `<a class="chip" href="${u('/search/')}?cat=g:${k}">${esc(label)} <span>${n}</span></a>`).join('')}</div>
</section>
<section class="wrap block legend">
  <h2>How sure are we?</h2>
  <p>Every piece carries one of four labels, and a link to where the identification came from.</p>
  <dl>${Object.entries(STATUS).map(([k, s]) => `<div><dt><span class="badge b-${k}">${s.label}</span></dt><dd>${esc(s.long)}</dd></div>`).join('')}</dl>
  <p><a href="${u('/about/')}">How we source outfits</a></p>
</section>`,
    });
  }

  // ---------- celebrities ----------
  const deptIndex = (dept, list) => {
    const label = deptLabel(dept);
    const path = deptPath(dept);
    const named = list.slice(0, 8).map((c) => c.name);
    page({
      path,
      leadCards: 4,
      title: list.length ? `${label}: What They Wore and Where to Buy It` : `${label}: Outfits and Where to Buy Them`,
      description: list.length
        ? fitDesc(down(8, 2).map((k) => `${label}'s outfits worn by ${some(list.map((c) => c.name), k)}, on screen and off, with sources and where to buy.`))
        : `Public appearances for the men on the 2026 roster. A person is listed here once a look has a piece still for sale, with a real product photo.`,
      crumbs: [{ name: label, path }],
      body: `<section class="wrap page-head"><h1>${label}</h1><p class="lede">${list.length ? 'Pick someone to see every sourced piece from their shows, films and public appearances.' : 'No men are on the site yet. Each one is added when a public appearance has a piece that is still for sale, with a photo of the product.'}</p></section>
<section class="wrap block">${list.length ? `<div class="grid">${list.map(celebCard).join('')}</div>` : '<p class="meta-line"><a href="' + u('/celebrities/') + '">All celebrities</a></p>'}</section>`,
    });
  };
  deptIndex('women', womenCelebs);
  deptIndex('men', menCelebs);
  page({
    path: '/celebrities/',
    leadCards: 4,
    title: 'Celebrities: What They Wore and Where to Buy It',
    description: fitDesc(down(8, 2).map((k) => `Outfits worn by ${some(liveCelebs.map((c) => c.name), k)}, on screen and off, with sources and where to buy.`)),
    crumbs: [{ name: 'Celebrities', path: '/celebrities/' }],
    body: `<section class="wrap page-head"><h1>Celebrities</h1><p class="lede">Pick someone to see every sourced piece from their shows, films and public appearances. <a href="${u('/celebrities/women/')}">Women</a> and <a href="${u('/celebrities/men/')}">men</a> are listed separately too.</p></section>
<section class="wrap block"><div class="block-head"><h2>Women</h2><a href="${u('/celebrities/women/')}">All women</a></div><div class="grid">${womenCelebs.map(celebCard).join('')}</div></section>
<section class="wrap block"><div class="block-head"><h2>Men</h2><a href="${u('/celebrities/men/')}">All men</a></div>${menCelebs.length ? `<div class="grid">${menCelebs.map(celebCard).join('')}</div>` : '<p class="lede">None of the men on the 2026 roster have a buyable piece on the site yet.</p>'}</section>`,
  });

  // Film and TV credits (data/celebs/<slug>.json "credits"): linked when the title has outfits here.
  const titleBySlug = Object.fromEntries(titles.map((t) => [t.slug, t]));
  function creditsBlock(c) {
    const credits = c.credits || [];
    if (!credits.length) return '';
    const rows = credits.map((cr) => {
      const t = titleBySlug[cr.slug || slugify(cr.title)];
      const has = t && t.celebs.includes(c);
      const href = has ? (t.page ? u(t.url) : `#${t.slug}`) : null;
      return `<li${has ? ' class="has"' : ''}><span class="cr-year">${esc(cr.year || '')}</span><span class="cr-main">${href ? `<a href="${href}"><em>${esc(cr.title)}</em></a>` : `<em>${esc(cr.title)}</em>`}${cr.role ? ` <span class="cr-role">as ${esc(cr.role)}</span>` : ''}</span><span class="cr-meta">${esc([cr.type === 'series' ? 'TV' : cr.type === 'film' ? 'Film' : cap(cr.type || ''), cr.network].filter(Boolean).join(' · '))}${has ? ` · <strong>${plural(t.items.filter((i) => i.look.celeb === c).length, 'piece')}</strong>` : ''}</span></li>`;
    }).join('');
    return `<section class="block" id="film-and-tv">
  <div class="block-head"><h2>Film and TV</h2></div>
  <ul class="credits">${rows}</ul>
  ${isHttp(c.credits_source) ? `<p class="meta-line">Selected credits. <a class="src-link" href="${esc(c.credits_source)}" ${EXT}>Source: ${esc(pubName(c.credits_source))}</a></p>` : ''}
</section>`;
  }

  for (const c of liveCelebs) {
    const tb = topBrands(c.items);
    const sections = c.titleList.map((t) => {
      const looks = c.looks.filter((l) => l.title === t);
      const items = looks.flatMap((l) => l.items);
      const chars = [...new Set(looks.map((l) => l.character))];
      return `<section class="block celeb-title" id="${esc(t.slug)}">
  <div class="block-head"><h2><em>${esc(t.title)}</em> <span class="as">as ${esc(listify(chars))}</span></h2>${t.page ? `<a href="${u(t.url)}">Full ${t.film ? 'film' : 'show'} guide</a>` : ''}</div>
  <p class="meta-line">${esc([t.kindLabel, t.network, t.years].filter(Boolean).join(' · '))} · ${statLine(items)}</p>
  <div class="looks">${looks.map((l) => lookBlock(l, { heading: 'h3', idPrefix: `${t.slug}-` })).join('')}</div>
</section>`;
    }).join('');
    const appItems = c.appearances.flatMap((a) => a.items);
    const appSection = c.appearances.length ? `<section class="block celeb-title" id="appearances">
  <div class="block-head"><h2>Public appearances</h2></div>
  <p class="meta-line">${plural(c.appearances.length, 'outfit')} · ${statLine(appItems)}${(() => { const tps = tourPages.filter((tp) => tp.people.includes(c)); return tps.length ? ` · Press tours: ${tps.map((tp) => `<a href="${u(tp.url)}"><em>${esc(tp.name)}</em></a>`).join(', ')}` : ''; })()}</p>
  <div class="looks">${c.appearances.map((a) => lookBlock(a, { heading: 'h3' })).join('')}</div>
</section>` : '';
    const toc = [...c.titleList.map((t) => [t.slug, `<em>${esc(t.title)}</em>`]), ...(c.appearances.length ? [['appearances', 'Public appearances']] : []), ...((c.credits || []).length ? [['film-and-tv', 'Film and TV']] : [])];
    const both = c.titleList.length && c.appearances.length;
    let title = both ? `${possessive(c.name)} Outfits, On Screen and Off` : c.titleList.length ? `${possessive(c.name)} Outfits in Shows and Movies` : `${possessive(c.name)} Outfits${buyTail(c.items, " and Where to Buy Them", " and How to Get the Look")}`;
    if (title.length > 62) title = `${possessive(c.name)} Outfits`;
    const hasPressTour = c.appearances.some((a) => a.tour || a.kind === 'press tour');
    if (hasPressTour && !/press tour/i.test(title) && `${title} · Press Tour`.length <= 60) title = `${title} · Press Tour`;
    const descs = [];
    for (const sn of [4, 3, 2, 1]) for (const bn of down(Math.min(3, tb.length), 0)) descs.push(`What ${c.name} wore in ${celebSources(c, sn)}: ${plural(c.items.length, 'piece')} with sources${bn ? `, from ${some(tb.map((x) => x.b.name), bn)}` : ''}${buyTail(c.items, ', and where to buy them', ', and close matches to get the look')}.`);
    const tourLead = hasPressTour && !/press tour/i.test(title) && !/press tour/i.test(descs[0]);
    const description = fitDesc(tourLead ? [...descs.map((d) => `Press tour outfits. ${d}`), ...descs] : descs);
    const bio = bioParts(c.bio);
    page({
      path: c.url,
      title,
      description,
      crumbs: [{ name: deptLabel(deptOf(c)), path: deptPath(deptOf(c)) }, { name: c.name, path: c.url }],
      shopping: true,
      lastmod: lastmodOf(c.items),
      // A page with one or two pieces is too thin to index; it stays on the site and in search here.
      noindex: c.items.length < 3,
      card: (() => {
        const shown = pinRows(c.items);
        const named = listedPieceAlt(c.items);
        return {
          key: `celeb-${c.slug}`, eyebrow: both ? 'On screen and off' : c.titleList.length ? 'On-screen wardrobe' : 'Public appearances', title: c.name,
          sub: `Outfits from ${celebSources(c)}${buyTail(c.items, ", and where to buy them", ", and how to get the look")}`,
          listHead: `${plural(c.items.length, 'sourced piece')}`, rows: cardRows(c.items), pinRows: shown,
          alt: `${possessive(c.name)} outfits from ${celebSources(c)}${named ? `: ${named}` : ''}${buyTail(c.items, ", with where to buy them", ", with close matches to get the look")}`,
        };
      })(),
      jsonld: [collectionLd(`${possessive(c.name)} outfits`, c.url, { about: personLd(c), primaryImageOfPage: imageLd(portraitFor(c.slug)) || undefined, mainEntity: itemListLd(c.items, c.url) })],
      body: `<section class="wrap page-head${portraitFor(c.slug) ? ' has-portrait' : ''}">
  ${(() => { const p = portraitFor(c.slug); return p ? `<figure class="portrait"><img src="${u('/assets/' + p.image)}" alt="${esc(c.name)}" width="${p.w}" height="${p.h}" loading="eager" fetchpriority="high"><figcaption>${credit(p)}</figcaption></figure>` : ''; })()}
  <p class="eyebrow">${both ? 'On screen and off' : c.titleList.length ? 'On-screen wardrobe' : 'Public appearances'}</p>
  <h1>${esc(possessive(c.name))} outfits</h1>
  ${c.bio ? `<p class="lede">${esc(bio.lead)}${isHttp(c.bio_source) ? ` <a class="src" href="${esc(c.bio_source)}" ${EXT}>(source)</a>` : ''}</p>${bio.rest.length ? `<details class="bio-more"><summary>More about ${esc(c.name)}</summary>${bio.rest.map((p) => `<p>${esc(p)}</p>`).join('')}</details>` : ''}` : ''}
  <p class="meta-line">${statLine(c.items)}${tb.length ? ` · Most worn: ${tb.slice(0, 3).map((x) => x.b.page ? `<a href="${u(x.b.url)}">${esc(x.b.name)}</a>` : esc(x.b.name)).join(', ')}` : ''}</p>
  ${shopStrip(c.items)}
  ${toc.length > 1 ? `<nav class="toc" aria-label="On this page">${toc.map(([id, label]) => `<a href="#${esc(id)}">${label}</a>`).join('')}</nav>` : ''}
</section>
<div class="wrap">${sections}${appSection}${creditsBlock(c)}</div>
<!--pin-->`,
    });
  }

  // ---------- appearance pages ----------
  for (const a of appearances.filter((x) => x.page)) {
    const c = a.celeb;
    // Titles use the event without its bracketed detail or anything after the first comma (outside
    // quotes); the page heading keeps the full name. Pages left alike are told apart by month and
    // year, or on the same day by the event's own detail ("arrival", "departure").
    const short = (e) => e.replace(/\s*\([^)]*\)/g, '').replace(/^("[^"]*"|[^,"])*?(?=, )/, (m) => m).split(/, (?=(?:[^"]*"[^"]*")*[^"]*$)/)[0].trim();
    const ev = a.short_event || short(a.event); // short_event: a shorter name for page titles
    const twins = c.appearances.filter((x) => x !== a && x.page && (x.short_event || short(x.event)) === ev);
    let qual = '';
    if (twins.length) {
      const sameDay = twins.some((x) => x.date === a.date);
      const detail = (a.event.match(/\(([^)]+)\)/) || [])[1] || a.event.split(', ').slice(1).join(', ');
      qual = sameDay ? cap(detail || fmtDate(a.date, 'short')) : (/^\d{4}-\d{2}/.test(a.date || '') ? new Date(`${a.date.slice(0, 7)}-15T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : a.date || '');
    }
    const q = qual ? `, ${qual}` : '';
    const candidates = [
      ...(a.buyable && !qual ? [`${possessive(c.name)} Outfit at ${ev}: Where to Buy`] : []),
      `${possessive(c.name)} Outfit at ${ev}${q}`,
      `${c.name} at ${ev}${q}`,
      `${c.name}, ${ev}${q}`,
    ];
    // Still too long: try the event without a trailing year or a leading "The".
    const evTrim = ev.replace(/\s+(19|20)\d\d$/, '').replace(/^The /, '');
    if (evTrim !== ev) candidates.push(`${possessive(c.name)} Outfit at ${evTrim}${q}`, `${c.name} at ${evTrim}${q}`, `${c.name}, ${evTrim}${q}`);
    const title = candidates.find((x) => x.length <= 60) || candidates[candidates.length - 1];
    const pieces = a.items.slice(0, 3).map((it) => [it.brandName, CATS[it.category].toLowerCase()].filter(Boolean).join(' '));
    const more = c.appearances.filter((x) => x !== a).slice(0, 6);
    page({
      path: a.url,
      title,
      description: (() => {
        // Up to 3 pieces, fewer if the description would run past 160 characters.
        const tail = a.buyable ? 'with sources and where to buy each piece' : a.items.some((it) => it.closeShop) ? 'with the source for each piece and close matches to get the look' : 'with the source for each piece';
        const when = a.date ? ` (${fmtDate(a.date)})` : '';
        const out = [];
        for (const t2 of [tail, 'with sources']) for (const w2 of [when, '']) for (const k of down(Math.min(3, pieces.length))) out.push(`What ${c.name} wore to ${a.event}${w2}: ${listify(pieces.slice(0, k))}${a.items.length > k ? ' and more' : ''}, ${t2}.`);
        return fitDesc(out);
      })(),
      crumbs: [{ name: deptLabel(deptOf(c)), path: deptPath(deptOf(c)) }, { name: c.name, path: c.url }, { name: a.event, path: a.url }],
      shopping: true,
      noindex: !a.indexable,
      lastmod: lastmodOf(a.items),
      card: (() => {
        const shown = pinRows(a.items);
        const named = listedPieceAlt(a.items) || listify(pieces);
        return {
          key: `look-${c.slug}-${a.id}`, eyebrow: a.date ? fmtDate(a.date) : 'Public appearance', title: c.name,
          sub: `At ${ev}: what was worn${buyTail(a.items, ", and where to buy each piece", ", and how to get the look")}`,
          listHead: plural(a.items.length, 'sourced piece'), rows: cardRows(a.items), pinRows: shown,
          alt: `${c.name} at ${a.event}: ${named}${buyTail(a.items, ", with where to buy them", ", with close matches to get the look")}`,
        };
      })(),
      jsonld: [collectionLd(`${c.name} at ${a.event}`, a.url, {
        about: personLd(c),
        mentions: clean({ '@type': 'Event', name: a.event, startDate: /^\d{4}-\d{2}-\d{2}$/.test(a.date || '') ? a.date : undefined, location: a.place ? { '@type': 'Place', name: a.place } : undefined }),
        primaryImageOfPage: imageLd(commonsFor(commonsKey(a.photo))) || undefined,
        mainEntity: itemListLd(a.items, a.url),
      })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">${appearanceMeta(a)}</p>
  <h1>${esc(c.name)} at ${esc(a.event)}</h1>
  ${a.scene ? `<p class="lede">${esc(a.scene)}</p>` : ''}
  <p class="meta-line">${statLine(a.items)}${a.tourPage ? ` · Part of the <a href="${u(a.tourPage.url)}"><em>${esc(a.tourPage.name)}</em> press tour</a>` : ''}</p>
</section>
<div class="wrap"><section class="block"><div class="looks">${lookBlock(a, { bare: true })}</div></section>
${more.length ? `<section class="block"><div class="block-head"><h2>More from ${esc(c.name)}</h2><a href="${u(c.url)}">All outfits</a></div><div class="grid">${more.map(appearanceCard).join('')}</div></section>` : ''}</div>
<!--pin-->`,
    });
  }

  // ---------- shows and films ----------
  for (const [kind, list, label] of [['shows', shows, 'TV Shows'], ['movies', films, 'Movies']]) {
    page({
      path: `/${kind}/`,
      leadCards: 4,
      title: `${label}: Outfits and Where to Buy Them`,
      description: fitDesc(down(8, 2).map((k) => `Sourced outfits from ${some(list.map((t) => t.title), k)}, with the source for every piece and where to buy it.`)),
      crumbs: [{ name: label, path: `/${kind}/` }],
      body: `<section class="wrap page-head"><h1>${label}</h1><p class="lede">${kind === 'shows' ? 'Episode-by-episode outfit guides.' : 'Outfit guides, scene by scene.'} Each piece shows who identified it and whether it was confirmed.</p></section>
<section class="wrap block"><div class="grid">${list.map(titleCard).join('') || '<p>Nothing here yet.</p>'}</div></section>`,
    });
  }

  for (const t of titles.filter((x) => x.page)) {
    const tb = topBrands(t.items);
    const charNames = t.characters.map((ch) => ch.name.split(' ')[0]);
    const who = t.characters.map((ch) => `${ch.celeb.name} as ${ch.name}`);
    const whoHtml = t.characters.map((ch) => `${celebHref(ch.celeb) ? `<a href="${u(ch.celeb.url)}">${esc(ch.celeb.name)}</a>` : esc(ch.celeb.name)} as ${esc(ch.name)}`);
    const starCounts = new Map();
    for (const l of t.looks) if (l.celeb) starCounts.set(l.celeb.name, (starCounts.get(l.celeb.name) || 0) + 1);
    const star = [...starCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || '';
    // A title promises a store only when the page links one for a piece itself.
    const titleBuy = buyTail(t.items, 'exact', 'close');
    const titleCandidates = [
      star && titleBuy ? `${t.title} Outfits: What ${star} Wore & ${titleBuy === 'exact' ? 'Where to Buy' : 'How to Get the Look'}` : '',
      star ? `${t.title} Outfits: What ${star} Wore` : '',
      titleBuy ? `${t.title} Outfits and ${titleBuy === 'exact' ? 'Where to Buy Them' : 'How to Get the Look'}` : '',
      `${t.title} Outfits`,
    ].filter(Boolean);
    const seoTitle = titleCandidates.find((x) => x.length <= 60) || titleCandidates[titleCandidates.length - 1];
    const titleTour = tourPages.find((tp) => tp.slug === t.slug);
    if (t.film) t.looks.sort((a, b) => {
      const rank = (l) => l.items.some((it) => it.shop) ? 0 : l.items.some((it) => it.closeMatch) ? 1 : 2;
      return rank(a) - rank(b);
    });
    const groups = t.film ? [{ head: null, looks: t.looks }]
      : [...t.seasons.map((s) => ({ head: `Season ${s}`, id: `season-${s}`, looks: t.looks.filter((l) => l.season === s).sort((a, b) => (a.episode ?? 99) - (b.episode ?? 99)) })),
        { head: 'Season not stated', id: 'other', looks: t.looks.filter((l) => l.season == null) }].filter((g) => g.looks.length);
    const filters = t.characters.length > 1
      ? `<div class="filters" role="group" aria-label="Show outfits for"><button type="button" class="chip" aria-pressed="true" data-filter="">Everyone</button>${t.characters.map((ch) => `<button type="button" class="chip" aria-pressed="false" data-filter="${esc(ch.slug)}">${esc(ch.name)}</button>`).join('')}</div>` : '';
    page({
      path: t.url,
      title: seoTitle,
      description: (() => {
        const out = [];
        for (const wn of down(Math.min(4, who.length))) for (const dn of t.designers.length ? [1, 0] : [0]) for (const bn of down(Math.min(3, tb.length), 0)) out.push(`${plural(t.items.length, 'sourced piece')} worn by ${some(who, wn)} in ${t.title}${dn ? `, dressed by ${listify(t.designers)}` : ''}.${bn ? ` Brands include ${listify(tb.slice(0, bn).map((x) => x.b.name))}.` : ''}`);
        return fitDesc(out);
      })(),
      crumbs: [{ name: t.film ? 'Movies' : 'TV Shows', path: t.film ? '/movies/' : '/shows/' }, { name: t.title, path: t.url }],
      shopping: true,
      lastmod: lastmodOf(t.items),
      card: {
        key: `${t.film ? 'movie' : 'show'}-${t.slug}`, eyebrow: [t.kindLabel, t.network].filter(Boolean).join(' · '),
        title: `${t.title} outfits`, titleHtml: `<em>${esc(t.title)}</em> outfits`,
        sub: `What ${listify(t.characters.map((ch) => ch.name.split(' ')[0]))} ${t.characters.length > 1 ? 'wear' : 'wears'}${buyTail(t.items, ", and where to buy it", ", and how to get the look")}`,
        listHead: `${plural(t.items.length, 'sourced piece')}`, rows: cardRows(t.items), pinRows: pinRows(t.items),
        alt: `${t.title} outfits: what ${listify(who)} ${who.length > 1 ? 'wear' : 'wears'}${buyTail(t.items, ", and where to buy it", ", with close matches to get the look")}`,
      },
      jsonld: [collectionLd(`${t.title} outfits`, t.url, { about: workLd(t), mainEntity: itemListLd(t.items, t.url) })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">${esc([t.kindLabel, t.network, t.years].filter(Boolean).join(' · '))}</p>
  <h1><em>${esc(t.title)}</em> outfits</h1>
  <p class="lede">What ${listify(whoHtml)} ${who.length > 1 ? 'wear' : 'wears'} in <em>${esc(t.title)}</em>, ${t.film ? 'scene by scene' : 'episode by episode'}${buyTail(t.items, ', with where to buy each piece', ', with close matches to get the look')}. ${designerLine(t)}</p>
  ${titleTour ? `<p class="meta-line"><a href="${u(titleTour.url)}">${esc(t.title)} press tour outfits</a></p>` : ''}
  ${shopStrip(t.items)}
  ${t.summary ? `<p>${esc(t.summary)}</p>` : ''}
  <dl class="facts">
    <div><dt>Pieces</dt><dd>${t.items.length}</dd></div>
    <div><dt>Confirmed</dt><dd>${t.confirmed}</dd></div>
    <div><dt>Store links</dt><dd>${t.shoppable}</dd></div>
    ${tb.length ? `<div class="wide"><dt>Most worn</dt><dd>${tb.slice(0, 4).map((x) => `${x.b.page ? `<a href="${u(x.b.url)}">${esc(x.b.name)}</a>` : esc(x.b.name)} (${x.k})`).join(', ')}</dd></div>` : ''}
  </dl>
  ${groups.length > 1 ? `<nav class="toc" aria-label="Seasons">${groups.map((g) => `<a href="#${g.id}">${g.head}</a>`).join('')}</nav>` : ''}
  ${characterPages.some((ch) => ch.title === t) ? `<p class="meta-line">Character guides: ${characterPages.filter((ch) => ch.title === t).map((ch) => `<a href="${u(ch.url)}">${esc(ch.name)}</a>`).join(' · ')}</p>` : ''}
  ${(t.episodePages || []).length ? `<p class="meta-line">Episode guides: ${t.episodePages.map((e) => `<a href="${u(e.url)}">S${e.season}E${e.episode}</a>`).join(' · ')}</p>` : ''}
  ${filters}
</section>
<div class="wrap">${groups.map((g) => `<section class="block"${g.id ? ` id="${g.id}"` : ''}>${g.head ? `<h2 class="group-head">${g.head}</h2>` : ''}<div class="looks">${g.looks.map((l) => lookBlock(l, { linkCeleb: true, moreCeleb: true })).join('')}</div></section>`).join('')}</div>
<!--pin-->`,
    });
  }

  // Season groups for a run of looks: TV by season, films in one group.
  const seasonGroups = (t, looks) => t.film ? [{ head: null, looks }]
    : [...[...new Set(looks.map((l) => l.season).filter((x) => x != null))].sort((a, b) => a - b).map((s2) => ({ head: `Season ${s2}`, id: `season-${s2}`, looks: looks.filter((l) => l.season === s2).sort((a, b) => (a.episode ?? 99) - (b.episode ?? 99)) })),
      { head: 'Season not stated', id: 'other', looks: looks.filter((l) => l.season == null) }].filter((g) => g.looks.length);

  // ---------- character pages ----------
  for (const ch of characterPages) {
    const t = ch.title;
    const others = characterPages.filter((x) => x.title === t && x !== ch);
    const groups = seasonGroups(t, ch.looks);
    let title = `${possessive(ch.name)} Outfits in ${t.title}`;
    if (title.length > 60) title = `${possessive(ch.name)} Outfits`;
    page({
      path: ch.url,
      title,
      description: fitDesc(down(Math.min(3, topBrands(ch.items).length), 0).map((bn) => `Every sourced piece ${ch.celeb.name} wears as ${ch.name} in ${t.title}: ${plural(ch.items.length, 'piece')}${bn ? ` from ${some(topBrands(ch.items).map((x) => x.b.name), bn)}` : ''}${buyTail(ch.items, ', with where to buy each', ', with close matches to get the look')}.`)),
      crumbs: [{ name: t.film ? 'Movies' : 'TV Shows', path: t.film ? '/movies/' : '/shows/' }, { name: t.title, path: t.url }, { name: ch.name, path: ch.url }],
      shopping: true,
      lastmod: lastmodOf(ch.items),
      jsonld: [collectionLd(`${possessive(ch.name)} outfits in ${t.title}`, ch.url, { about: workLd(t), mentions: personLd(ch.celeb), mainEntity: itemListLd(ch.items, ch.url) })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">${esc([t.title, t.kindLabel].join(' · '))}</p>
  <h1>${esc(possessive(ch.name))} outfits in <em>${esc(t.title)}</em></h1>
  <p class="lede">What <a href="${u(ch.celeb.url)}">${esc(ch.celeb.name)}</a> wears as ${esc(ch.name)}, ${t.film ? 'scene by scene' : 'episode by episode'}. ${designerLine(t)}</p>
  <p class="meta-line">${statLine(ch.items)} · <a href="${u(t.url)}">All ${esc(t.title)} outfits</a>${others.length ? ` · Also: ${others.map((o) => `<a href="${u(o.url)}">${esc(o.name)}</a>`).join(', ')}` : ''}</p>
  ${groups.length > 1 ? `<nav class="toc" aria-label="Seasons">${groups.map((g) => `<a href="#${g.id}">${g.head}</a>`).join('')}</nav>` : ''}
</section>
<div class="wrap">${groups.map((g) => `<section class="block"${g.id ? ` id="${g.id}"` : ''}>${g.head ? `<h2 class="group-head">${g.head}</h2>` : ''}<div class="looks">${g.looks.map((l) => lookBlock(l)).join('')}</div></section>`).join('')}</div>`,
    });
  }

  // ---------- episode pages ----------
  for (const e of episodePages) {
    const t = e.title;
    const chars = [...new Set(e.looks.map((l) => l.character))];
    const epNav = `<nav class="ep-nav" aria-label="Episodes">${e.prev ? `<a rel="prev" href="${u(e.prev.url)}">← S${e.prev.season}E${e.prev.episode}</a>` : '<span></span>'}<a href="${u(t.url)}">All episodes</a>${e.next ? `<a rel="next" href="${u(e.next.url)}">S${e.next.season}E${e.next.episode} →</a>` : '<span></span>'}</nav>`;
    page({
      path: e.url,
      title: `${t.title} Season ${e.season} Episode ${e.episode} Outfits`.length <= 60 ? `${t.title} Season ${e.season} Episode ${e.episode} Outfits` : `${t.title} S${e.season}E${e.episode} Outfits`,
      description: fitDesc([1, 0].flatMap((et) => down(Math.min(4, chars.length)).map((k) => `What ${some(chars, k)} ${Math.min(k, chars.length) > 1 || chars.length > k ? 'wear' : 'wears'} in ${t.title} season ${e.season}, episode ${e.episode}${et && e.episode_title ? ` ("${e.episode_title}")` : ''}: ${plural(e.items.length, 'sourced piece')}${buyTail(e.items, ', with where to buy each', ', with close matches to get the look')}.`))),
      crumbs: [{ name: 'TV Shows', path: '/shows/' }, { name: t.title, path: t.url }, { name: `Season ${e.season}, Episode ${e.episode}`, path: e.url }],
      shopping: true,
      lastmod: lastmodOf(e.items),
      jsonld: [collectionLd(`${t.title} season ${e.season}, episode ${e.episode} outfits`, e.url, {
        about: clean({
          '@type': 'TVEpisode', name: e.episode_title || `Season ${e.season}, Episode ${e.episode}`, episodeNumber: e.episode,
          partOfSeason: { '@type': 'TVSeason', seasonNumber: e.season },
          partOfSeries: { '@type': 'TVSeries', name: t.title, url: abs(t.url), sameAs: [t.wikipedia, t.wikidata].filter(isHttp) },
        }),
        mainEntity: itemListLd(e.items, e.url),
      })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">${esc(t.title)} · ${esc(epLabel(e.looks[0]) || '')}</p>
  <h1><em>${esc(t.title)}</em> season ${e.season}, episode ${e.episode} outfits</h1>
  <p class="lede">${plural(e.items.length, 'piece')} worn by ${esc(listify(e.looks.map((l) => l.celeb ? `${l.celeb.name} as ${l.character}` : l.character).filter((x, i, a) => a.indexOf(x) === i)))} in this episode, each with its source${buyTail(e.items, " and where to buy it", " and a close match where we found one")}.</p>
  <p class="meta-line">${statLine(e.items)}</p>
  ${epNav}
</section>
<div class="wrap">${e.looks.map((l) => `<section class="block ep-look look" id="${esc(l.id)}">
  <header class="look-head"><p class="look-who">${esc(l.character)}${l.celeb ? ` <span>${esc(l.celeb.name)}</span>` : ''}</p>${l.scene ? `<p class="look-scene">${esc(l.scene)}</p>` : ''}</header>
  ${(() => { const items = `<ul class="items">${l.items.map((it) => itemCard(it, { heading: 'h2' })).join('')}</ul>`; const media = lookMedia(l); return media ? `<div class="look-body has-media">${media}${items}</div>` : items; })()}
</section>`).join('')}
${epNav}</div>`,
    });
  }

  // ---------- press tours ----------
  if (tourPages.length) {
    page({
      path: '/press-tours/',
      title: 'Press Tour Outfits',
      description: fitDesc(['premieres, press days and appearances', 'premieres and press days'].flatMap((w) => down(Math.min(8, tourPages.length), 2).map((k) => `Press tour looks from ${some(tourPages.map((x) => x.name), k)}: ${w}, with sources and where to buy each piece.`))),
      crumbs: [{ name: 'Press tours', path: '/press-tours/' }],
      lastmod: lastmodOf(tourPages.flatMap((x) => x.items)),
      body: `<section class="wrap page-head"><h1>Press tours</h1><p class="lede">Premieres, press days and appearances promoting a film or show, gathered in one place.</p></section>
<section class="wrap block"><ul class="brand-list">${tourPages.map((tp) => `<li><a href="${u(tp.url)}">${esc(tp.name)}</a> <span>${plural(tp.looks.length, 'look')}</span></li>`).join('')}</ul></section>`,
    });
  }
  for (const tp of tourPages) {
    const tt = titleBySlug[tp.slug];
    page({
      path: tp.url,
      title: `${tp.name} Press Tour Outfits`,
      description: fitDesc(['wore to premieres, press days and appearances', 'wore'].flatMap((w) => down(Math.min(5, tp.people.length)).map((k) => `${plural(tp.looks.length, 'look')} from ${/^the\s/i.test(tp.name) ? tp.name : `the ${tp.name}`} press tour: what ${some(tp.people.map((c) => c.name), k)} ${w}, with sources${buyTail(tp.items, " and where to buy each piece", " and close matches to get the look")}.`))),
      crumbs: [{ name: 'Press tours', path: '/press-tours/' }, { name: tp.name, path: tp.url }],
      shopping: true,
      lastmod: lastmodOf(tp.items),
      jsonld: [collectionLd(`${tp.name} press tour outfits`, tp.url, { about: tt ? workLd(tt) : { '@type': 'CreativeWork', name: tp.name }, mentions: tp.people.map(personLd), mainEntity: itemListLd(tp.items, tp.url) })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">Press tour</p>
  <h1><em>${esc(tp.name)}</em> press tour outfits</h1>
  <p class="lede">Premieres, press days and appearances promoting ${tt && tt.page ? `<a href="${u(tt.url)}"><em>${esc(tp.name)}</em></a>` : `<em>${esc(tp.name)}</em>`}: ${plural(tp.looks.length, 'look')} from ${tp.people.map((c) => `<a href="${u(c.url)}">${esc(c.name)}</a>`).join(', ')}, in date order.</p>
  <p class="meta-line">${statLine(tp.items)}${tt && tt.page ? ` · <a href="${u(tt.url)}">${esc(tt.film ? 'Movie' : 'Show')} guide</a>` : ''}</p>
  ${shopStrip(tp.items)}
</section>
<div class="wrap"><section class="block"><div class="looks">${tp.looks.map((l) => lookBlock(l, { heading: 'h2', withName: tp.people.length > 1, idPrefix: `${l.celeb.slug}-` })).join('')}</div></section></div>`,
    });
  }

  // ---------- repeat pieces ----------
  for (const pc of pieces) {
    const full = [pc.brandName, pc.name].filter(Boolean).join(' ');
    const people = [...new Set(pc.looks.map((l) => l.celeb && l.celeb.name).filter(Boolean))];
    const b = pc.lead.brandSlug && brands.get(pc.lead.brandSlug);
    let title = `${full}: Who Wore It${buyTail(pc.items, " and Where to Buy", " and How to Get the Look")}`;
    if (title.length > 60) title = `${full}: Who Wore It`;
    if (title.length > 60) title = full;
    page({
      path: pc.url,
      noindex: !(people.length >= 2 || pc.looks.length >= 3),
      title,
      description: fitDesc(down(Math.min(4, people.length)).map((k) => `The ${full}, worn in ${plural(pc.looks.length, 'look')} by ${some(people, k)}, with each source${buyTail(pc.items, ' and where to buy it', ' and a close match to get the look')}.`)),
      crumbs: [{ name: 'Brands', path: '/brands/' }, ...(b && b.page ? [{ name: b.name, path: b.url }] : []), { name: pc.name, path: pc.url }],
      shopping: true,
      lastmod: lastmodOf(pc.items),
      jsonld: [collectionLd(full, pc.url, { about: productLd(pc.lead, pc.url) || { '@type': 'Thing', name: full }, mentions: [...new Set(pc.looks.map((l) => l.celeb).filter(Boolean))].map(personLd) })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">${esc(CATS[pc.lead.category])} · worn in ${plural(pc.looks.length, 'look')}</p>
  <h1>${esc(full)}</h1>
  <p class="lede">Worn by ${esc(listify(people))}. Each look below links the source that names it.</p>
</section>
<div class="wrap"><section class="block"><ul class="items">${itemCard(pc.lead)}</ul></section>
<section class="block"><div class="block-head"><h2>Where it was worn</h2></div>
<ul class="worn-list">${pc.items.map((it) => `<li><a href="${u(it.look.url)}">${lookWhoHtml(it.look)}</a>${it.color ? ` · ${esc(it.color)}` : ''}<br><span class="item-source">${sourceLine(it)}</span></li>`).join('')}</ul></section></div>`,
    });
  }

  // ---------- brands ----------
  page({
    path: '/brands/',
    title: 'Brands Worn by Celebrities',
    description: fitDesc(down(5, 1).map((k) => `${allBrands.length} brands worn in ${titles.slice(0, k).map((t) => t.title).join(', ')}${appearances.length ? ', at public appearances' : ''} and more, with every piece we've sourced.`)),
    crumbs: [{ name: 'Brands', path: '/brands/' }],
    body: `<section class="wrap page-head"><h1>Brands</h1><p class="lede">Every label we've traced to a sourced outfit. Brands with two or more pieces have their own page.</p></section>
<section class="wrap block"><ul class="brand-list">${allBrands.slice().sort((a, b) => a.name.localeCompare(b.name)).map((b) => `<li>${b.page ? `<a href="${u(b.url)}">${esc(b.name)}</a>` : esc(b.name)} <span>${b.items.length}</span></li>`).join('')}</ul></section>`,
  });
  for (const b of allBrands.filter((x) => x.page)) {
    const byTitle = [...new Set(b.items.map((i) => i.look.title).filter(Boolean))];
    const offScreen = b.items.some((i) => i.look.kind === 'appearance');
    const where = [...byTitle.map((t) => t.title), ...(offScreen ? ['public appearances'] : [])];
    const whereHtml = [...byTitle.map((t) => `<a href="${u(t.url)}"><em>${esc(t.title)}</em></a>`), ...(offScreen ? ['public appearances'] : [])];
    const people = [...new Set(b.items.map((i) => i.look.celeb).filter(Boolean))];
    page({
      path: b.url,
      title: byTitle.length && !offScreen ? `${b.name} On Screen: Pieces Worn in TV and Film` : `${b.name}: Pieces Worn by Celebrities`,
      description: fitDesc(down(Math.min(5, people.length)).flatMap((pk) => down(Math.min(3, where.length)).map((wk) => `${plural(b.items.length, `${b.name} piece`)} worn by ${some(people.map((c) => c.name), pk)} in ${some(where, wk)}, with sources${buyTail(b.items, " and where to buy", " and close matches")}.`))),
      crumbs: [{ name: 'Brands', path: '/brands/' }, { name: b.name, path: b.url }],
      shopping: true,
      noindex: !b.indexable,
      lastmod: lastmodOf(b.items),
      jsonld: [collectionLd(`${b.name} pieces worn by celebrities`, b.url, { about: { '@type': 'Brand', name: b.name }, mainEntity: itemListLd(b.items, b.url) })],
      body: `<section class="wrap page-head">
  <p class="eyebrow">Brand</p>
  <h1>${esc(b.name)}${byTitle.length && !offScreen ? ' on screen' : ''}</h1>
  <p class="lede">${plural(b.items.length, 'piece')} by ${esc(b.name)} worn by ${esc(listify(people.map((c) => c.name)))} in ${listify(whereHtml)}.</p>
  ${shopStrip(b.items)}
</section>
<section class="wrap block"><ul class="items items-grid">${b.items.map((it) => itemCard(it, { showLook: true })).join('')}</ul></section>`,
    });
  }

  // ---------- about ----------
  page({
    path: '/about/',
    title: 'How We Source Outfits',
    ads: false,
    description: fitDesc(`How ${SITE} identifies celebrity outfits, what each label means, and how the site makes money.`, ['It is independent and names its sources.', 'Affiliate links are disclosed.']),
    crumbs: [{ name: 'How we source', path: '/about/' }],
    body: `<section class="wrap page-head prose">
  <h1>How we source outfits</h1>
  <p class="lede">${esc(SITE)} lists clothes and accessories worn on screen and at public appearances, and only ones someone credible has identified. Every piece links to that source.</p>
  <h2>Where identifications come from</h2>
  <p>For shows and films, mostly from costume designers, who often talk through their work in interviews with fashion and entertainment outlets. For premieres, red carpets and other appearances, from stylists, the brands' own posts and announcements, and established fashion magazines. We also use studio and network press material. We don't copy identifications from other outfit-ID sites, and we don't guess from photos.</p>
  <h2>What the labels mean</h2>
  <dl class="legend-list">${Object.entries(STATUS).map(([k, s]) => `<div><dt><span class="badge b-${k}">${s.label}</span></dt><dd>${esc(s.long)}</dd></div>`).join('')}</dl>
  <p>Prices are what the source quoted or what the linked store listed in the month shown. Stock changes quickly, so the store's own page has the current price.</p>
  <h2>Amazon</h2>
  <p>An Amazon link is used only for the exact product: the same brand, the same piece and the same color, sold by the brand or its official Amazon storefront. We don't link Amazon searches. Where a piece has no listing of its own, or costs far more than most readers would spend, we may show a similar item on Amazon, labeled "Get the look" and never presented as the piece worn.</p>
  <p>The full rules are on our <a href="${u('/methods/')}">methods page</a>; fixes are listed on the <a href="${u('/corrections/')}">corrections page</a>.</p>
  <h2 id="photos">Photos</h2>
  <p>Product photos are the brand's or store's own photo of the piece we link to, and they belong to their owners. A piece with no product photo has no thumbnail.</p>
  <p>Photos of the people come from two places only. Portraits and some outfit photos are free-licensed photos from Wikimedia Commons, credited to the photographer with their license; they don't mean the person endorses this site or anything on it. Other outfits are shown with the original Instagram post (usually the person's, their stylist's, or the brand's), using Instagram's own embed: the post stays on Instagram and disappears here if it's taken down there. We don't copy screenshots, stills, red-carpet, agency or paparazzi photos.</p>
  <p>If you own a photo shown here and want it removed, tell us and we'll take it down.</p>
  <h2 id="disclosure">How the site makes money</h2>
  <p>Some links are affiliate links. If you buy something after clicking one, we may earn a commission at no extra cost to you.${AMAZON_LINE} Commissions never decide what we list: a piece is listed because a source identified it, whether or not it can be bought.</p>
  <h2>Independence</h2>
  <p>${esc(SITE)} is independent. It isn't affiliated with, endorsed or sponsored by any actor, studio, network, costume designer or brand named here. Names are used only to identify the shows, the characters and the clothes.</p>
  <p>Our <a href="${u('/privacy/')}">privacy page</a> covers analytics, ads and the cookies retailers set.</p>
  <h2>Corrections</h2>
  <p>Spotted a wrong identification, or know the costume designer's own word on a piece?${config.contact_email ? ` Email <a href="mailto:${esc(config.contact_email)}">${esc(config.contact_email)}</a>.` : ' Corrections are always welcome.'}</p>
</section>`,
  });

  // ---------- methods ----------
  page({
    path: '/methods/',
    title: 'Methods: How Each Piece Is Checked',
    ads: false,
    description: fitDesc(`The rules ${SITE} follows before a piece goes live: which sources count, the quote behind each piece, and how links and photos are checked.`, []),
    crumbs: [{ name: 'Methods', path: '/methods/' }],
    body: `<section class="wrap page-head prose">
  <h1>Methods</h1>
  <p class="lede">The rules every piece passes before it's listed. A script checks most of them on every update, and a piece that fails is fixed or taken down.</p>
  <h2>Which sources count</h2>
  <p>Costume designers and stylists in interviews; the brand's own posts, product pages and press releases; studio and network press material; and established fashion and entertainment outlets. We don't use outfit-ID sites, gossip sites or fan blogs, and we don't identify clothes from photos ourselves. When a story we cite was republished by Yahoo, AOL or MSN, we name the outlet that wrote it.</p>
  <h2>The quote behind every piece</h2>
  <p>Each piece shows the sentence from its source that names it, under “How we know”, with a link to the source. That sentence has to name the brand, the model and the kind of garment we list. Wording that hedges (“appeared to be wearing”, “a similar style”) doesn't count, and neither does a name that appears only in a shopping box or product carousel, because outlets fill those with lookalikes.</p>
  <h2>Exact links only</h2>
  <p>We link a store only when the source names the exact piece. If a source says “a Khaite python belt” without naming the model, we list a python belt by Khaite, with no store link. Store links go to US pages, and prices are in US dollars, as quoted by the source or listed by the store we link, with the month.</p>
  <h2>What the labels mean</h2>
  <dl class="legend-list">${Object.entries(STATUS).map(([k, st]) => `<div><dt><span class="badge b-${k}">${st.label}</span></dt><dd>${esc(st.long)}</dd></div>`).join('')}</dl>
  <h2>Dates and link checks</h2>
  <p>“Sourced” is the day we took the quote from the source. “Link checked” is the day a script, or a person in a browser, last opened the store page. We check whether the page still sells the piece, and in the right color. Some stores block automated checks, and we don't try to get around that; those links show a check date only once a person has opened them.</p>
  <p>When a piece sells out, it stays on the page marked “Sold out”, with searches on resale sites and a link to the brand's store. When a store page disappears, a second store selling the same piece takes its place.</p>
  <h2>Photos</h2>
  <p>Product photos are the store's or brand's own photo of the piece we link to. Photos of people are free-licensed photos from Wikimedia Commons, credited to the photographer, or Instagram posts shown with Instagram's own embed. We don't embed posts whose picture belongs to a magazine or a photo agency. For a public appearance, the post has to name the event, or a source has to tie it to the event. Nothing here shows anyone's private life: no family, children, pregnancy, vacations or homes.</p>
  <h2>Amazon</h2>
  <p>For the piece itself, Amazon is linked only when the page is the exact product, in the color worn, sold by the brand or its official Amazon storefront. A search page is never used. A similar item on Amazon may be offered as a close match: it is labeled "Get the look", sits under the piece it resembles, and is never presented as the piece worn.</p>
  <h2>Mistakes</h2>
  <p>Fixes are listed on the <a href="${u('/corrections/')}">corrections page</a>.${config.contact_email ? ` To report one, email <a href="mailto:${esc(config.contact_email)}">${esc(config.contact_email)}</a>.` : ''}</p>
</section>`,
  });

  // ---------- corrections ----------
  {
    const log = fs.existsSync(path.join(ROOT, 'data/corrections.json')) ? readJSON('data/corrections.json').entries || [] : [];
    page({
      path: '/corrections/',
      title: 'Corrections',
      ads: false,
      description: fitDesc(`Every correction ${SITE} has made to its outfit identifications, store links and photos, with the date and what changed.`, ['Newest first.', 'Tell us if you spot a mistake.']),
      crumbs: [{ name: 'Corrections', path: '/corrections/' }],
      lastmod: log.length ? log[0].date : null,
      body: `<section class="wrap page-head prose">
  <h1>Corrections</h1>
  <p class="lede">When we get something wrong, we fix it and say so here.${config.contact_email ? ` Spotted a mistake? Email <a href="mailto:${esc(config.contact_email)}">${esc(config.contact_email)}</a>.` : ''} Our rules are on the <a href="${u('/methods/')}">methods page</a>.</p>
  ${log.map((e) => `<h2 id="c-${esc(e.date)}">${esc(fmtDate(e.date))}: ${esc(e.title)}</h2>
  <ul>${(e.items || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('\n') || '<p>No corrections yet.</p>'}
</section>`,
    });
  }

  // ---------- privacy ----------
  {
    const updated = config.privacy_updated || new Date().toLocaleDateString('en-CA');
    page({
      path: '/privacy/',
      title: 'Privacy',
      description: fitDesc(`What ${SITE} collects, the cookies set by analytics, ads and the retailers we link to, and your choices.`, ['Plain language, no sign-up needed.', 'Opt-out links included.']),
      crumbs: [{ name: 'Privacy', path: '/privacy/' }],
      ads: false,
      body: `<section class="wrap page-head prose">
  <h1>Privacy</h1>
  <p class="meta-line">Last updated ${esc(fmtDate(updated))}</p>
  <p class="lede">${esc(SITE)} has no accounts, sign-ups or comment forms, so we never ask for your name or email. This page explains what other services can learn when you visit.</p>
  <h2>Analytics</h2>
  ${GA_ON ? `<p>We use Google Analytics to count visits and see which pages are read. It sets cookies and sends Google details such as the pages you view, your approximate location and your browser type. See <a href="https://policies.google.com/technologies/partner-sites" ${EXT}>how Google uses data from sites that use its services</a>, or install <a href="https://tools.google.com/dlpage/gaoptout" ${EXT}>Google's opt-out add-on</a>.</p>` : '<p>We don\'t run any analytics at the moment.</p>'}
  <h2>Advertising</h2>
  ${adsHead ? `<p>Ads on this site are served by ${esc(ADS.network_name || 'an advertising partner')} and the companies it works with. They may use cookies and similar technologies to show ads based on your visits to this and other sites, and to measure how ads perform.${ADS.privacy_url ? ` See <a href="${esc(ADS.privacy_url)}" ${EXT}>${esc(ADS.network_name || 'their')} privacy policy</a> for your choices.` : ''} You can also manage interest-based ads at <a href="https://optout.aboutads.info/" ${EXT}>aboutads.info</a> and <a href="https://www.youronlinechoices.eu/" ${EXT}>youronlinechoices.eu</a>.</p>` : '<p>We don\'t show ads at the moment. If that changes, this section will name the ad partner and explain your choices.</p>'}
  <h2>Shopping links</h2>
  <p>When you follow a link to Amazon or another store, that store (and the affiliate network that tracks the referral${(config.affiliate || {}).skimlinks_id ? ', such as Skimlinks' : (config.affiliate || {}).sovrn_key ? ', such as Sovrn' : ''}) sets cookies so it can credit us if you buy something. Their own privacy policies apply once you leave this site. See <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ" ${EXT}>Amazon's privacy notice</a>.</p>
  <h2>Instagram posts</h2>
  <p>Some outfits are shown with an embedded Instagram post. It loads from Instagram (Meta) only when you scroll to it, and Instagram may then set cookies and collect data as described in <a href="https://privacycenter.instagram.com/policy" ${EXT}>Instagram's privacy policy</a>.</p>
  <h2>Hosting</h2>
  <p>The site is hosted on GitHub Pages, which keeps standard server logs, including visitors' IP addresses, for security. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" ${EXT}>GitHub's privacy statement</a>.</p>
  <h2>Your choices</h2>
  <p>You can block or delete cookies in your browser settings; the site works without them.${config.contact_email ? ` Questions: <a href="mailto:${esc(config.contact_email)}">${esc(config.contact_email)}</a>.` : ''}</p>
</section>`,
    });
  }

  // ---------- search ----------
  // The page holds the filter controls; app.js fills in results from search-index.json.
  {
    const byName = (a, b) => (a.title || a.name).localeCompare(b.title || b.name);
    const opt = (v, label) => `<option value="${esc(v)}">${esc(label)}</option>`;
    const catOptions = CAT_GROUPS.map(([k, label, cats]) => {
      const present = cats.filter((c) => allItems.some((i) => i.category === c));
      if (!present.length) return '';
      return `<optgroup label="${esc(label)}">${present.length > 1 ? opt(`g:${k}`, `All ${label.toLowerCase()}`) : ''}${present.map((c) => opt(c, CATS[c])).join('')}</optgroup>`;
    }).join('');
    const showList = titles.filter((t) => !t.film).sort(byName);
    const filmList = titles.filter((t) => t.film).sort(byName);
    page({
      path: '/search/',
      title: 'Search Outfits',
      description: `Search ${SITE} by person, show, film, episode, piece, color or pattern.`,
      noindex: true,
      body: `<section class="wrap page-head search-head">
  <h1>Search outfits</h1>
  <form class="search-form" id="search-form" action="${u('/search/')}" method="get" role="search">
    <label class="sr" for="q">Search</label>
    <input id="q" name="q" type="search" placeholder="Try “Joanne”, “Reformation” or “trench coat”" autocomplete="off">
    <div class="facets">
      <label class="facet"><span>Who</span><select id="f-person" name="person"><option value="">Anyone</option>${liveCelebs.slice().sort(byName).map((c) => opt(c.slug, c.name)).join('')}</select></label>
      <label class="facet"><span>Show or movie</span><select id="f-where" name="where"><option value="">Anywhere</option>${showList.length ? `<optgroup label="TV shows">${showList.map((t) => opt(t.slug, t.title)).join('')}</optgroup>` : ''}${filmList.length ? `<optgroup label="Movies">${filmList.map((t) => opt(t.slug, t.title)).join('')}</optgroup>` : ''}${appearances.length ? `<optgroup label="Off screen">${opt('appearances', 'Public appearances')}</optgroup>` : ''}</select></label>
      <label class="facet" id="f-ep-wrap" hidden><span>Episode</span><select id="f-ep" name="ep"><option value="">Every episode</option></select></label>
      <label class="facet"><span>Piece</span><select id="f-cat" name="cat"><option value="">Any piece</option>${catOptions}</select></label>
      <label class="facet"><span>Pattern</span><select id="f-pattern" name="pattern"><option value="">Any pattern</option>${Object.entries(PATTERNS).filter(([k]) => allItems.some((i) => i.pattern === k)).map(([k, label]) => opt(k, label)).join('')}</select></label>
    </div>
    <div class="facet-colors" role="group" aria-label="Color">
      <span class="facet-label">Color</span>
      ${familyCounts().map(([k, f]) => `<button type="button" class="chip" data-color="${k}" aria-pressed="false">${famSwatch(k)}${esc(f.label)}</button>`).join('')}
    </div>
  </form>
  <p class="meta-line search-status"><span id="search-status" aria-live="polite"></span> <button type="button" class="linkish" id="f-clear" hidden>Clear all</button></p>
</section>
<section class="wrap block search-out">
  <ol class="results" id="results"></ol>
  <ul class="items items-grid" id="item-results"></ul>
  <p class="more-row"><button type="button" class="btn ghost" id="more" hidden>Show more</button></p>
</section>`,
    });
  }

  // ---------- 404 ----------
  page({
    path: '/404.html',
    title: 'Page not found',
    description: 'That page does not exist.',
    noindex: true,
    body: `<section class="wrap page-head"><h1>Not found</h1><p class="lede">That page isn't here. Try <a href="${u('/celebrities/')}">celebrities</a> or <a href="${u('/shows/')}">shows</a>.</p></section>`,
  });

  // ---------- write ----------
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const pg of pages) {
    const file = pg.path.endsWith('.html') ? path.join(OUT, pg.path) : path.join(OUT, pg.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, pg.html);
  }
  fs.cpSync(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'), { recursive: true });

  // Search index, read by app.js. Items are arrays to keep the file small; see the field list below.
  const statusKeys = Object.keys(STATUS);
  const personIdx = new Map(liveCelebs.map((c, i) => [c, i]));
  const titleIdx = new Map(titles.map((t, i) => [t, i]));
  const appIdx = new Map(appearances.map((a, i) => [a, i]));
  const eps = [];
  const epIdx = new Map();
  for (const t of titles) {
    if (t.film) continue;
    for (const l of t.looks.slice().sort((a, b) => (a.season ?? 99) - (b.season ?? 99) || (a.episode ?? 99) - (b.episode ?? 99))) {
      if (l.season == null || l.episode == null) continue;
      const k = `${t.slug}|${l.season}|${l.episode}`;
      if (!epIdx.has(k)) { epIdx.set(k, eps.length); eps.push({ t: titleIdx.get(t), s: l.season, e: l.episode, n: l.episode_title || '', u: u(l.url) }); }
    }
  }
  const searchIndex = {
    status: statusKeys.map((k) => STATUS[k].label), statusKeys,
    cats: CATS, groups: Object.fromEntries(CAT_GROUPS.map(([k, , cats]) => [k, cats])),
    fams: Object.fromEntries(Object.entries(FAMILIES).map(([k, f]) => [k, f.label])), pats: PATTERNS,
    people: liveCelebs.map((c) => ({ n: c.name, s: c.slug, u: u(c.url), d: cap(celebSources(c)), k: [...new Set(c.looks.map((l) => l.character))].join(' ') })),
    titles: titles.map((t) => ({ n: t.title, s: t.slug, f: t.film ? 1 : 0, u: u(t.url), net: t.network || '', d: [t.kindLabel, t.network, t.years, plural(t.items.length, 'piece')].filter(Boolean).join(' · '), k: t.characters.map((ch) => `${ch.name} ${ch.celeb.name}`).join(' ') + ' ' + t.designers.join(' ') })),
    eps,
    apps: appearances.map((a) => ({ p: personIdx.get(a.celeb), n: a.event, u: u(a.url), d: [KINDS[a.kind] || a.kind, fmtDate(a.date), a.place].filter(Boolean).join(' · ') })),
    brands: allBrands.filter((b) => b.page).map((b) => ({ n: b.name, u: u(b.url), d: plural(b.items.length, 'piece') })),
    // [person, where ("t3" title or "a5" appearance), episode index or -1, category, color families,
    //  pattern, brand, name, color, look url, photo url, swatch "a|b|pattern", status, shoppable, character]
    items: allItems.map((it) => {
      const l = it.look;
      const app = l.kind === 'appearance';
      const sw = swatchOf(it.color);
      return [personIdx.get(l.celeb) ?? -1, app ? `a${appIdx.get(l)}` : `t${titleIdx.get(l.title)}`,
        !app && l.season != null && l.episode != null ? epIdx.get(`${l.title.slug}|${l.season}|${l.episode}`) : -1,
        it.category, it.families.join(' '), it.pattern, it.brandName, it.name || '', it.color || '', u(l.url),
        it.img ? u('/assets/' + it.img.image) : '', [sw.a, sw.b || '', sw.pattern || ''].join('|'), statusKeys.indexOf(it.status), it.shop ? 1 : 0, app ? '' : l.character || ''];
    }),
  };
  fs.writeFileSync(path.join(OUT, 'search-index.json'), JSON.stringify(searchIndex));

  // Local review page (reports/, not deployed): every item with its source and store link, for checking.
  {
    const rows = allItems.map((it) => `<tr class="s-${it.status}">
<td>${it.img ? `<img src="../src/assets/${esc(it.img.image)}" alt="" style="width:56px">` : ''}</td>
<td><strong>${esc(it.look.kind === 'appearance' ? it.look.event : it.look.title.title)}</strong><br><small>${it.look.kind === 'appearance' ? `${esc(it.look.celeb.name)} · ${esc(fmtDate(it.look.date))}` : `${esc(it.look.character)} · ${esc(it.look.celeb?.name || '?')}${it.look.season != null ? ` · S${it.look.season}E${it.look.episode ?? '?'}` : ''}`}</small><br><small>${esc(it.look.scene || '')}</small></td>
<td>${esc(CATS[it.category])}: <strong>${esc(it.brandName)}</strong> ${esc(it.name || '')}<br><small>${esc(it.color || '')} · ${esc(it.price || 'no price')}</small></td>
<td>${it.status}</td>
<td><a href="${esc(it.source)}" target="_blank" rel="noopener">${esc(it.source_note || hostOf(it.source))}</a><br><small>${esc(hostOf(it.source))}</small></td>
<td>${it.product_url ? `<a href="${esc(it.product_url)}" target="_blank" rel="noopener">${esc(hostOf(it.product_url))}</a>` : '—'}</td>
<td><a href="${esc(it.amazon)}" target="_blank" rel="noopener">${esc(similarQuery(it))}</a></td>
</tr>`).join('');
    fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'reports/data-review.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Data review: ${allItems.length} items</title>
<style>body{font:13px/1.4 system-ui,sans-serif;margin:20px;color:#1b1714}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top;text-align:left}small{color:#666}.sw{display:block;width:28px;height:36px;background:var(--a);border:1px solid #ccc}.sw.two{background:linear-gradient(135deg,var(--a) 50%,var(--b) 50%)}tr.s-identified{background:#fffaf0}tr.s-custom{background:#f6f3fb}</style></head><body>
<h1>${allItems.length} items</h1><p>${Object.keys(STATUS).map((k) => `${allItems.filter((i) => i.status === k).length} ${k}`).join(' · ')}. Links here carry no affiliate tag on the source column; the Amazon column uses the configured tag.</p>
<table><thead><tr><th></th><th>Title / look</th><th>Item</th><th>Status</th><th>Source</th><th>Store</th><th>Amazon search</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
  }

  fs.writeFileSync(path.join(ROOT, 'reports/share-cards.json'), JSON.stringify(shareCards, null, 1));
  const missingCards = shareCards.filter((c) => !fs.existsSync(path.join(ROOT, 'src/assets/og', `${c.key}.jpg`))).length;
  if (missingCards) warnings.push(`${missingCards} share card(s) not rendered yet: run node scripts/render-share-cards.js, then build again`);

  // Former URLs from before unlinked pieces were hidden. A stub is written only when that
  // path is not a real page again, and its target is always a page this build still emits.
  {
    const storePath = path.join(ROOT, 'data/redirects.json');
    const store = fs.existsSync(storePath) ? JSON.parse(fs.readFileSync(storePath, 'utf8')) : { former: [] };
    const former = store.former || [];
    const livePaths = new Set(pages.map((pg) => (pg.path.endsWith('.html') || pg.path.endsWith('/') ? pg.path : `${pg.path}/`)));
    const rawTitles = readDir('data/titles').map((t) => ({
      slug: t.slug, film: t.type === 'film',
      looks: (t.looks || []).map((l) => ({
        celeb: l.celeb, character: l.character, season: l.season, episode: l.episode,
        items: (l.items || []).map((it) => ({ brand: it.brand, name: it.name, listed: it.listed !== false && isHttp(it.source) })),
      })),
    }));
    const titleBySlug = Object.fromEntries(rawTitles.map((t) => [t.slug, t]));
    const counts = (looks, pred) => {
      const by = new Map();
      for (const l of looks) {
        if (!l.celeb || (pred && !pred(l))) continue;
        const kept = l.items.filter((it) => it.listed).length;
        const row = by.get(l.celeb) || { slug: l.celeb, n: 0, all: 0 };
        row.n += kept;
        row.all += l.items.length;
        by.set(l.celeb, row);
      }
      return [...by.values()];
    };
    const bestCeleb = (rows) => {
      const ranked = [...rows].sort((a, b) => b.n - a.n || b.all - a.all || a.slug.localeCompare(b.slug));
      for (const r of ranked) {
        const p = `/celebrities/${r.slug}/`;
        if (livePaths.has(p)) return p;
      }
      return null;
    };
    const titlePath = (t) => {
      if (!t) return null;
      const p = `/${t.film ? 'movies' : 'shows'}/${t.slug}/`;
      return livePaths.has(p) ? p : null;
    };
    const indexOr = (p) => (livePaths.has(p) ? p : '/');
    const celebHome = (slug) => {
      const related = rawTitles
        .map((t) => ({ t, rows: counts(t.looks, (l) => l.celeb === slug) }))
        .filter((x) => x.rows.length)
        .sort((a, b) => b.rows[0].n - a.rows[0].n || b.rows[0].all - a.rows[0].all);
      for (const r of related) {
        const p = titlePath(r.t);
        if (p) return p;
      }
      return indexOr('/celebrities/');
    };
    const castTarget = (t) => bestCeleb(counts(t.looks)) || indexOr(t.film ? '/movies/' : '/shows/');
    const pieceHits = [];
    const addPiece = (celeb, brand, name) => {
      const slug = slugify(`${brand || ''} ${name || ''}`);
      if (slug) pieceHits.push({ slug, celeb });
    };
    for (const t of rawTitles) for (const l of t.looks) for (const it of l.items) addPiece(l.celeb, it.brand, it.name);
    for (const f of readDir('data/appearances')) for (const a of f.appearances || []) for (const it of a.items || []) addPiece(f.celeb, it.brand, it.name);
    const tourCelebs = new Map();
    for (const f of readDir('data/appearances')) for (const a of f.appearances || []) {
      if (!a.tour) continue;
      const k = slugify(a.tour);
      if (!tourCelebs.has(k)) tourCelebs.set(k, new Map());
      const m = tourCelebs.get(k);
      m.set(f.celeb, (m.get(f.celeb) || 0) + (a.items || []).filter((it) => it.listed !== false).length);
    }
    const targetFor = (urlPath) => {
      let m = urlPath.match(/^\/celebrities\/([^/]+)\/$/);
      if (m) return celebHome(m[1]);
      m = urlPath.match(/^\/celebrities\/([^/]+)\/([^/]+)\/$/);
      if (m) return livePaths.has(`/celebrities/${m[1]}/`) ? `/celebrities/${m[1]}/` : celebHome(m[1]);
      m = urlPath.match(/^\/shows\/([^/]+)\/s(\d+)e(\d+)\/$/);
      if (m) {
        const t = titleBySlug[m[1]];
        const show = titlePath(t);
        if (show) return show;
        const rows = t ? counts(t.looks, (l) => String(l.season) === m[2] && String(l.episode) === m[3]) : [];
        return bestCeleb(rows) || indexOr('/shows/');
      }
      m = urlPath.match(/^\/(shows|movies)\/([^/]+)\/([^/]+)\/$/);
      if (m) {
        const t = titleBySlug[m[2]];
        const parent = titlePath(t);
        if (parent) return parent;
        const rows = t ? counts(t.looks, (l) => slugify(l.character || '') === m[3]) : [];
        return bestCeleb(rows) || indexOr(m[1] === 'movies' ? '/movies/' : '/shows/');
      }
      m = urlPath.match(/^\/(shows|movies)\/([^/]+)\/$/);
      if (m) return titleBySlug[m[2]] ? castTarget(titleBySlug[m[2]]) : indexOr(m[1] === 'movies' ? '/movies/' : '/shows/');
      m = urlPath.match(/^\/brands\/([^/]+)\/$/);
      if (m) {
        const b = brands.get(m[1]);
        const rows = b ? [...b.items.reduce((map, it) => {
          const slug = it.look && it.look.celeb && it.look.celeb.slug;
          if (!slug) return map;
          const row = map.get(slug) || { slug, n: 1, all: 1 };
          if (map.has(slug)) { row.n++; row.all++; }
          map.set(slug, row);
          return map;
        }, new Map()).values()] : [];
        return bestCeleb(rows) || indexOr('/brands/');
      }
      m = urlPath.match(/^\/pieces\/([^/]+)\/$/);
      if (m) {
        const hits = pieceHits.filter((h) => h.slug === m[1]);
        const rows = [...hits.reduce((map, h) => {
          const row = map.get(h.celeb) || { slug: h.celeb, n: 0, all: 0 };
          row.n++; row.all++;
          map.set(h.celeb, row);
          return map;
        }, new Map()).values()];
        return bestCeleb(rows) || indexOr('/brands/');
      }
      m = urlPath.match(/^\/press-tours\/([^/]+)\/$/);
      if (m) {
        const titled = titlePath(titleBySlug[m[1]]);
        if (titled) return titled;
        const people = tourCelebs.get(m[1]);
        const rows = people ? [...people.entries()].map(([slug, n]) => ({ slug, n, all: n })) : [];
        return bestCeleb(rows) || indexOr('/press-tours/');
      }
      return '/';
    };
    const redirects = [];
    for (const from of former) {
      if (livePaths.has(from)) continue;
      let to = targetFor(from);
      const seen = new Set([from]);
      while (to && !livePaths.has(to) && !seen.has(to)) { seen.add(to); to = targetFor(to); }
      if (!to || !livePaths.has(to)) to = '/';
      redirects.push({ from, to });
    }
    const desc = 'This page has moved. The outfits that were here now live on another page.';
    for (const { from, to } of redirects) {
      const dest = abs(to);
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page moved</title>
<meta name="description" content="${esc(desc)}">
<meta http-equiv="refresh" content="0; url=${esc(dest)}">
<link rel="canonical" href="${esc(dest)}">
<meta name="robots" content="noindex">
</head>
<body>
<p>This page has moved. <a href="${esc(dest)}">Continue to the new page</a>.</p>
</body>
</html>
`;
      const file = path.join(OUT, from, 'index.html');
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
    }
    store.redirects = redirects;
    fs.writeFileSync(storePath, `${JSON.stringify(store, null, 2)}\n`);
    console.log(`Redirects: ${redirects.length} former URL(s) now point at a live page.`);
  }

  const today = new Date().toLocaleDateString('en-CA');
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((pg) => !pg.noindex).map((pg) => `  <url><loc>${esc(abs(pg.path))}</loc><lastmod>${pg.lastmod || lastmodOf(allItems)}</lastmod></url>`).join('\n')}
</urlset>
`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
  if (config.cname) fs.writeFileSync(path.join(OUT, 'CNAME'), config.cname + '\n');
  // Awin site verification. Exact bytes, no trailing newline.
  fs.writeFileSync(path.join(OUT, '7bff87a1810670112128d2805bef948f.html'), 'Validation content="7bff87a1810670112128d2805bef948f"');
  if ((ADS.ads_txt || '').trim()) fs.writeFileSync(path.join(OUT, 'ads.txt'), ADS.ads_txt.trim() + '\n');
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

  // A product thumbnail is a photograph or it is absent. A swatch or pattern in that spot fails the build.
  {
    const problems = [];
    const walk = (dir) => {
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) walk(p);
        else if (ent.name.endsWith('.html')) {
          const html = fs.readFileSync(p, 'utf8');
          const rel = path.relative(OUT, p);
          if (/class="swatches"/.test(html) || /<span class="sw[\s"]/.test(html) || /<span class="chip[\s"]/.test(html)) {
            problems.push(`${rel} still has a color or pattern thumbnail`);
          }
          const bare = html.split('<li class="item').slice(1);
          for (const chunk of bare) {
            if (chunk.startsWith(' has-img')) continue;
            const head = chunk.slice(0, chunk.indexOf('item-body'));
            if (/<span class="(sw|chip|dot)[\s"]/.test(head) || /p-stripe|p-check|p-dot|p-print|p-animal/.test(head)) {
              problems.push(`${rel} shows a swatch where a product photo is missing`);
            }
          }
        }
      }
    };
    walk(OUT);
    const appJs = fs.readFileSync(path.join(ROOT, 'src/assets/app.js'), 'utf8');
    if (/media = o\.img \?[\s\S]{0,240}swatchHtml\(o\.sw\)/.test(appJs)) problems.push('search results still draw a swatch when a product has no photo');
    const pinJs = fs.readFileSync(path.join(ROOT, 'scripts/render-share-cards.js'), 'utf8');
    const pinFn = pinJs.slice(pinJs.indexOf('function pin('), pinJs.indexOf('function chromeBin'));
    if (/swatchStyle|ph fallback|<span class="sw[\s"]/.test(pinFn)) problems.push('Pinterest pins still draw a swatch or a solid placeholder');
    if (problems.length) {
      console.error(`Build stopped: a thumbnail would not be a product photo.\n  ${problems.slice(0, 20).join('\n  ')}${problems.length > 20 ? `\n  … ${problems.length - 20} more` : ''}`);
      process.exit(1);
    }
  }

  // ---------- report ----------
  if (unknownColors.size) warnings.push(`colors with no swatch match (add to data/colors.json): ${[...unknownColors].join(', ')}`);
  if (!TAG) warnings.push('no Amazon tag set: Amazon links carry no tracking ID');
  const byStatus = Object.keys(STATUS).map((k) => `${allItems.filter((i) => i.status === k).length} ${k}`).join(', ');
  console.log(`Built ${pages.length} pages to dist/ — ${liveCelebs.length} celebrities, ${shows.length} shows, ${films.length} films, ${appearances.length} appearances, ${allItems.length} items (${byStatus}), ${allBrands.length} brands (${allBrands.filter((b) => b.page).length} with pages).`);
  const shoppable = allItems.filter((i) => i.shop && !i.color_sold_out);
  console.log(`Product photos: ${shoppable.filter((i) => i.img).length} of ${shoppable.length} shoppable items${shoppable.some((i) => !i.img) ? ' (run node scripts/fetch-product-images.js for the rest)' : ''}`);
  console.log(`Base path: "${BASE}"  Site URL: ${SITE_URL}  Amazon tag: ${TAG || '(none)'}`);
  console.log(`Store links: ${Object.entries(linker.stats).map(([k, n]) => `${n} ${k === 'none' ? 'untracked' : `via ${k}`}`).join(', ') || 'none'}${linker.catchAll ? '' : ' (no catch-all network set)'}`);
  if (warnings.length) console.log(`\nWarnings:\n  ${warnings.join('\n  ')}`);
  return { pages: pages.length, items: allItems.length, warnings };
}

module.exports = { build };
if (require.main === module) build();
