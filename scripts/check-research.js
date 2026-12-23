#!/usr/bin/env node
// Checks research JSON (profile.json, on_screen.json, off_screen.json) before it is imported, and
// lists everything that needs a human look: missing sources, banned sources, research notes left
// in fields, made-up-looking values, looks with nothing to buy. Nothing is changed.
//
//   node scripts/check-research.js research/people/<slug>/*.json
//   node scripts/check-research.js --data [slug]      # every piece already on the site
//   node scripts/check-research.js --data --warnings  # also list the warnings
//
// Exit code 1 if anything is an ERROR (fix before importing); WARN lines are judgment calls.
// Hard errors, by code:
//   no_source_quote             the piece has no source_quote: the source's own sentence that names it
//   name_not_in_source          the quote lacks the brand, a model word of the name, or the kind of garment
//   hedged_source               the source hedges ("appeared to be wearing", "a similar ...")
//   only_in_shop_widget         the piece is named only in a shop box or product card (source_where)
//   currency_not_usd            a price not in US dollars, or a store page for another country
//   source_domain_not_allowlisted  the source isn't in data/source-allowlist.json or the brand's own site
//   syndicated_without_publisher   a Yahoo/AOL/MSN copy without original_publisher
// Fields:
//   brand_in_link: when the text names the piece without the brand but links it to the brand's store,
//     set brand_in_link to that link; it counts as the brand.
//   name_in_link: when the text names the brand and links those words to the product's own page, set
//     name_in_link to that link as it appears in the source; its address supplies the model words.
//   amazon_seller: who sells the piece on its Amazon page (the brand or its official storefront), as a person read it there.
//     Needed for any Amazon product_url or alt_url unless the source itself links that Amazon page (name_in_link).
//   candidate_url: a link we found but can't yet tie to the source's words. Not shown on the site.
'use strict';
const fs = require('fs');
const path = require('path');
const { norm, hasBrand, brandAlts, missingWords, hedgedQuote, garmentMismatch, nameWordsFound } = require('./lib/names');
const ROOT = path.join(__dirname, '..');
const ALLOW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/source-allowlist.json'), 'utf8'));
const REJECTED = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/rejected-stores.json'), 'utf8'));
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; } };
const inList = (host, list) => list.some((d) => host === d || host.endsWith(`.${d}`));
const rejectedStore = (u) => {
  const host = hostOf(u);
  return (REJECTED.stores || []).find((s) => host === s.domain || host.endsWith(`.${s.domain}`)) || null;
};
const LINK_STATUS = new Set(['live', 'sold_out_color', 'sold_out', 'dead', 'unchecked_blocked']);
const CHECKED_BY = new Set(['script', 'feed', 'human']);
// Store pages for another country: a locale in the path or host, or a shop that only charges in another currency.
const FOREIGN_PATH = /(^|\/)(?:en[-_])?(gb|uk|au|ca|ie|int|lu|nz|ae|sg|hk|fr|de|it|es|nl|ch|be|at|dk|se|eu|jp|kr|cn|mx|br)(\/|$)/i;
const FOREIGN_HOST = /\.(co\.uk|uk|com\.au|au|ca|fr|de|it|es|ie|nz|ae|sg|hk|ch|nl|be|at|dk|se|eu|jp|kr|cn|mx|br)$|^(uk|au|ca|gb|eu|int|international|oman|saudi|kuwait|qatar|uae|nz|sg)\./i;
function foreignStore(u) {
  let x; try { x = new URL(u); } catch (e) { return false; }
  const host = x.hostname.replace(/^www\./, '').toLowerCase();
  if (host.startsWith('us.')) return false;
  if (ALLOW.stores_not_usd.some((d) => host === d || host.endsWith(`.${d}`))) return true;
  return FOREIGN_HOST.test(host) || FOREIGN_PATH.test(x.pathname.split('/').slice(0, 3).join('/'));
}
const brandSite = (host, brand) => {
  if (!brand) return false;
  const b = norm(brand).replace(/[^a-z0-9]/g, '');
  const first = norm(brand).split(/[^a-z0-9]+/)[0];
  const h = host.replace(/[^a-z0-9]/g, '');
  return (b.length > 2 && h.includes(b)) || (first.length > 4 && h.includes(first));
};

const CATS = new Set('coat jacket blazer suit vest sweater cardigan sweatshirt shirt polo tee top pants jeans shorts dress skirt jumpsuit set uniform robe costume swimwear lingerie shoes boots sneakers bag necklace earrings ring bracelet watch jewelry sunglasses glasses hat belt scarf tie gloves socks tights accessory other'.split(' '));
const STATUS = new Set(['confirmed', 'identified', 'custom', 'vintage']);
const KINDS = new Set(['red carpet', 'premiere', 'press tour', 'award show', 'talk show', 'event', 'fashion show', 'street style', 'photo call', 'social post']);
const BANNED = /wornontv|spotern|shopyourtv|thetake|pinterest\.|reddit\.com|instagram\.com\/(?!p\/)|amazon\.|amzn\./i;
// An exact Amazon product page is allowed as a shop link. A search, a short link, or any other Amazon URL is not.
const AMAZON_DP = /^https?:\/\/(?:www\.)?amazon\.com\/(?:[^/?#]+\/)?(?:dp|gp\/product|gp\/aw\/d)\/[A-Z0-9]{10}(?:[/?#]|$)/i;
const badShop = (u) => /amazon\.|amzn\./i.test(u) ? !AMAZON_DP.test(u) : BANNED.test(u);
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
  if (isHttp(it.product_url) && badShop(it.product_url)) add('ERROR', w, `product_url is a banned site or not an exact Amazon product page`);
  if (isHttp(it.product_url) && rejectedStore(it.product_url)) add('ERROR', w, `rejected_store: product_url points to ${rejectedStore(it.product_url).name} (${it.product_url})`);
  if (isHttp(it.product_url) && /[?&](q|query|search|s)=|\/search\b|\/s\?/i.test(it.product_url)) add('ERROR', w, 'product_url is a search page');
  if (it.status === 'custom' && it.product_url) add('WARN', w, 'custom piece with a product_url');
  for (const a of it.alt_urls || []) if (!isHttp(a) || badShop(a)) add('ERROR', w, `bad alt_url: ${a}`);
  for (const a of it.alt_urls || []) if (isHttp(a) && rejectedStore(a)) add('ERROR', w, `rejected_store: alt_url points to ${rejectedStore(a).name} (${a})`);
  if (it.price && !/\(\w{3,9} \d{4}\)|\d{4}\)/.test(it.price)) add('WARN', w, `price has no date: "${it.price}"`);
  if (!it.source_note) add('WARN', w, 'no source_note saying who identified it');
  // --- hard gates (Dec 2026 review)
  const host = hostOf(it.source);
  if (isHttp(it.source)) {
    if (inList(host, ALLOW.banned)) add('ERROR', w, `source_domain_not_allowlisted: ${host} is banned`);
    else if (inList(host, ALLOW.syndicators)) {
      if (!it.original_publisher) add('ERROR', w, `syndicated_without_publisher: ${host} copy; record original_publisher`);
      // A copy of a banned outlet is still that outlet: compare the publisher's name with the banned domains.
      else {
        const pub = String(it.original_publisher).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
        const hit = ALLOW.banned.find((d) => pub && d.split('.')[0].replace(/[^a-z0-9]/g, '') === pub);
        if (hit) add('ERROR', w, `source_domain_not_allowlisted: ${host} copy of ${it.original_publisher} (${hit} is banned)`);
      }
    }
    else if (!inList(host, ALLOW.publications) && !inList(host, ALLOW.official) && !brandSite(host, it.brand)) add('ERROR', w, `source_domain_not_allowlisted: ${host} (add it to data/source-allowlist.json if it writes its own identifications)`);
  }
  const q = it.source_quote;
  if (!q) add('ERROR', w, 'no_source_quote: add the sentence from the source that names it (node scripts/quote-sources.js --write fills most)');
  else {
    // name_in_link: the text says "mules from X" and those words link to the product's own page; the
    // model words may then come from that link's address. Only a link read in the source itself.
    const linkWords = isHttp(it.name_in_link) ? ' ' + decodeURIComponent(new URL(it.name_in_link).pathname).replace(/[^A-Za-z0-9]+/g, ' ') : '';
    const miss = missingWords(q + linkWords, it.name, it.brand);
    // brand_in_link: the text says "this dress" and links it to the brand's own store; record that link.
    const linkBrand = isHttp(it.brand_in_link) && it.brand && brandAlts(it.brand).some((b) => hostOf(it.brand_in_link).replace(/[^a-z]/g, '').includes(b.replace(/[^a-z]/g, '')));
    if (it.brand_in_link && !linkBrand) add('ERROR', w, `brand_in_link ${it.brand_in_link} isn't on the ${it.brand} site`);
    const brandOk = it.brand ? hasBrand(q, it.brand) || linkBrand : nameWordsFound(q, it.name);
    if (!brandOk || miss.length || garmentMismatch(q, it.name)) add('ERROR', w, `name_not_in_source: the quote lacks ${[!brandOk && (it.brand ? 'the brand' : 'the name'), miss.length && `"${miss.join('", "')}"`, garmentMismatch(q, it.name) && 'the kind of garment'].filter(Boolean).join(', ')}. Use the source's words, or unlink`);
    if (hedgedQuote(q, it.brand, it.name) && !it.hedge_ok) add('ERROR', w, `hedged_source: "${q.slice(0, 120)}" (if the wording isn't really a hedge, set hedge_ok to the reason)`);
  }
  if (it.source_where === 'shop_widget') add('ERROR', w, 'only_in_shop_widget: named only in a shop box or product card');
  if (it.source_where && !/^(text|caption|credit_line|heading|shop_widget|brand|costume_designer)$/.test(it.source_where)) add('ERROR', w, `source_where "${it.source_where}" is not text, caption, credit_line, heading, brand, costume_designer or shop_widget`);
  if (it.price && !/^(US)?\$\s?\d/.test(String(it.price).trim())) add('ERROR', w, `currency_not_usd: price "${it.price}"`);
  for (const u of [it.product_url, ...(it.alt_urls || [])]) if (isHttp(u) && foreignStore(u)) add('ERROR', w, `currency_not_usd: store page for another country (${u})`);
  // Amazon: only the exact product, sold by the brand or its official storefront. Either the source itself links
  // that Amazon page (name_in_link) or amazon_seller records who sells it, as read on the page by a person.
  for (const a of [it.product_url, ...(it.alt_urls || [])]) if (isHttp(a) && /amazon\./i.test(a) && !it.amazon_seller && !(isHttp(it.name_in_link) && /amazon\./i.test(it.name_in_link))) add('ERROR', w, `amazon_unverified: ${a} has no amazon_seller and is not the source's own link`);
  if (isHttp(it.product_url) && /amazon\./i.test(it.product_url) && it.price) add('ERROR', w, 'amazon_price: no price on a piece whose shop link is Amazon (Amazon\'s program terms)');
  // An Amazon close match (owner, Dec 23, 2026): a product page, opened by a person, with no price or photo copied by hand.
  if (it.close_match && isHttp(it.close_match.product_url) && /amazon\.|amzn\./i.test(it.close_match.product_url)) {
    const acm = it.close_match;
    if (!/^https:\/\/www\.amazon\.com\/(?:[^/?#]+\/)?dp\/[A-Z0-9]{10}(?:[/?#]|$)/.test(acm.product_url)) add('ERROR', w, `amazon_close_match: not an amazon.com /dp/ product page (${acm.product_url})`);
    if (acm.checked_by !== 'human' || !/^\d{4}-\d{2}-\d{2}$/.test(acm.checked_on || '')) add('ERROR', w, 'amazon_close_match: needs checked_by "human" and checked_on (a person opened the page and saw it in stock)');
    if (acm.price || acm.image_source) add('ERROR', w, 'amazon_close_match: no price and no image_source on an Amazon close match');
  }
  if (it.close_match != null) {
    const cm = it.close_match;
    if (!cm || typeof cm !== 'object' || Array.isArray(cm)) add('ERROR', w, 'close_match must be an object');
    else {
      if (!isHttp(cm.product_url) || badShop(cm.product_url)) add('ERROR', w, `close_match.product_url isn't a usable URL: ${cm.product_url}`);
      else if (rejectedStore(cm.product_url)) add('ERROR', w, `rejected_store: close_match.product_url points to ${rejectedStore(cm.product_url).name} (${cm.product_url})`);
      else if (foreignStore(cm.product_url)) add('ERROR', w, `currency_not_usd: close_match store page for another country (${cm.product_url})`);
      if (cm.price && !/^(US)?\$\s?\d/.test(String(cm.price).trim())) add('ERROR', w, `currency_not_usd: close_match price "${cm.price}"`);
      if (it.product_url) add('WARN', w, 'close_match is ignored when the piece already has an exact product_url');
    }
  }
  if (it.candidate_url != null && (!isHttp(it.candidate_url) || BANNED.test(it.candidate_url))) add('ERROR', w, `candidate_url isn't a usable URL: ${it.candidate_url}`);
  if (it.candidate_url && it.candidate_url === it.product_url) add('WARN', w, 'candidate_url is the same as product_url (drop candidate_url once the link is confirmed)');
  if (it.link_status && !LINK_STATUS.has(it.link_status)) add('ERROR', w, `link_status "${it.link_status}" is not one of ${[...LINK_STATUS].join(', ')}`);
  if (it.checked_by && !CHECKED_BY.has(it.checked_by)) add('ERROR', w, `checked_by "${it.checked_by}" is not script, feed or human`);
  if (it.source_quote && !it.sourced_on) add('WARN', w, 'no sourced_on (the day the quote was taken from the source)');
  if (it.sourced_on && !/^\d{4}-\d{2}-\d{2}$/.test(it.sourced_on)) add('ERROR', w, `sourced_on "${it.sourced_on}" isn't YYYY-MM-DD`);
  if (it.checked_on && !/^\d{4}-\d{2}-\d{2}$/.test(it.checked_on)) add('ERROR', w, `checked_on "${it.checked_on}" isn't YYYY-MM-DD`);
  if (!it.color) add('WARN', w, 'no color');
  const key = `${String(it.brand).toLowerCase()}|${String(it.name).toLowerCase()}|${String(it.color).toLowerCase()}`;
  if (seen.has(key)) add('WARN', w, `same piece already listed in ${seen.get(key)}`);
  else seen.set(key, where);
}

// --data: check every piece already on the site, file by file.
const args = process.argv.slice(2);
const DATA = args.includes('--data');
const SHOW_WARN = args.includes('--warnings') || !DATA;
const onlySlug = DATA ? args.find((a) => !a.startsWith('--')) : null;
if (DATA) {
  for (const f of fs.readdirSync(path.join(ROOT, 'data/celebs')).filter((x) => x.endsWith('.json'))) {
    const c = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/celebs', f), 'utf8'));
    if (onlySlug && c.slug !== onlySlug) continue;
    const bioWords = String(c.bio || '').trim().split(/\s+/).filter(Boolean).length;
    if (!c.bio || bioWords < 25) add('ERROR', `celebs/${f}`, `bio is ${bioWords} words; write two or three sentences`);
    const bioForLife = String(c.bio || '').replace(/\b(The Lost Daughter|Favorite Daughter|The Blackcoat's Daughter|Cherry Baby|Baby Guess|Girlfriends|The Good Wife)\b/gi, ' ');
    if (c.bio && /\b(married|divorc|husband|wife|boyfriend|girlfriend|dating|engaged|pregnan|daughter|son\b|children|bab(?:y|ies)\b|diagnos|rehab)\w*/i.test(bioForLife)) add('ERROR', `celebs/${f}`, 'bio mentions personal life');
  }
  for (const dir of ['titles', 'appearances']) for (const f of fs.readdirSync(path.join(ROOT, 'data', dir)).filter((x) => x.endsWith('.json'))) {
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', dir, f), 'utf8'));
    const seen = new Map();
    if (dir === 'titles') {
      for (const [i, l] of (d.looks || []).entries()) {
        if (onlySlug && l.celeb !== onlySlug) continue;
        const w = `${dir}/${f} › ${l.celeb} ${l.season != null ? `S${l.season}E${l.episode ?? '?'}` : ''} (look ${i + 1})`.replace(/\s+/g, ' ');
        for (const it of l.items || []) checkItem(it, w, seen);
      }
    } else {
      const celeb = d.celeb || f.replace('.json', '');
      if (onlySlug && celeb !== onlySlug) continue;
      for (const a of Array.isArray(d) ? d : d.appearances || []) {
        const w = `${dir}/${f} › ${a.date} ${a.event}`;
        for (const it of a.items || []) checkItem(it, w, seen);
      }
    }
  }
}
for (const file of DATA ? [] : args) {
  let r;
  try { r = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { add('ERROR', file, `not valid JSON: ${e.message}`); continue; }
  const f = file.split('/').slice(-2).join('/');
  const seen = new Map();

  for (const c of r.celebs || []) {
    if (!c.slug || !c.name) add('ERROR', f, 'person without slug or name');
    const bioWords = String(c.bio || '').trim().split(/\s+/).filter(Boolean).length;
    if (!c.bio || bioWords < 25) add('ERROR', `${f} › ${c.name}`, `bio is ${bioWords} words; write two or three sentences`);
    if (!isHttp(c.bio_source)) add('ERROR', `${f} › ${c.name}`, 'bio has no source');
    // Film titles, TV titles and brand names that contain a personal-life word.
    const bioForLife = String(c.bio || '').replace(/\b(The Lost Daughter|Favorite Daughter|The Blackcoat's Daughter|Cherry Baby|Baby Guess|Girlfriends|The Good Wife)\b/gi, ' ');
    if (c.bio && /\b(married|divorc|husband|wife|boyfriend|girlfriend|dating|engaged|pregnan|daughter|son\b|children|bab(?:y|ies)\b|diagnos|rehab)\w*/i.test(bioForLife)) add('ERROR', `${f} › ${c.name}`, 'bio mentions personal life');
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

// Permanent guard: rejected affiliate stores must not remain as shop links in live data.
for (const dir of ['titles', 'appearances']) {
  const folder = path.join(ROOT, 'data', dir);
  if (!fs.existsSync(folder)) continue;
  for (const f of fs.readdirSync(folder).filter((x) => x.endsWith('.json'))) {
    const d = JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8'));
    const groups = dir === 'titles' ? d.looks || [] : (Array.isArray(d) ? d : d.appearances || []);
    for (const [i, g] of groups.entries()) {
      for (const it of g.items || []) {
        const w = `${dir}/${f} › item ${i + 1}`;
        for (const [field, url] of [['product_url', it.product_url], ['close_match.product_url', it.close_match && it.close_match.product_url], ...(it.alt_urls || []).map((u) => ['alt_url', u])]) {
          const hit = isHttp(url) && rejectedStore(url);
          if (hit) add('ERROR', w, `rejected_store: ${field} points to ${hit.name} (${url})`);
        }
      }
    }
  }
}

const errors = issues.filter((x) => x.startsWith('ERROR')).length;
const shown = SHOW_WARN ? issues : issues.filter((x) => x.startsWith('ERROR'));
console.log(shown.length ? shown.join('\n') : 'No issues.');
if (DATA) {
  const by = {};
  for (const x of issues.filter((y) => y.startsWith('ERROR'))) { const code = (x.match(/: ([a-z_]+):/) || [, 'other'])[1]; by[code] = (by[code] || 0) + 1; }
  console.log(`\nErrors by code: ${Object.entries(by).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'}`);
}
console.log(`\n${errors} error(s), ${issues.length - errors} warning(s).`);
process.exit(errors ? 1 : 0);
