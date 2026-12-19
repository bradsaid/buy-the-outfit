#!/usr/bin/env node
// Photos of the people, from sources we're allowed to show:
//
//   1. Portraits: the lead photo of each person's Wikipedia article (data/celebs/<slug>.json
//      bio_source), or the Commons file named in its "portrait" field (false for none). Wikipedia only uses free
//      photos of living people; the license is still checked here.
//   2. Outfit photos from Wikimedia Commons: a look or appearance whose "photo" field names a
//      Commons file page (https://commons.wikimedia.org/wiki/File:...).
//   3. Instagram posts: a look or appearance whose "instagram" field names a post. The site shows
//      it with Instagram's own embed (nothing is copied). This script checks each post through its
//      public embed page and records the account and caption, so a deleted or wrong post is caught.
//      The post's picture is saved to reports/instagram/ for review only; it is never published.
//
// Commons files are kept only if their license allows reuse with credit (CC BY, CC BY-SA, CC0,
// public domain). Each is shrunk and saved to src/assets/people/, with its photographer, license
// and file page recorded in data/people-photos.json, so the page can credit it.
//
//   node scripts/fetch-people-photos.js            # new files and unchecked posts
//   RECHECK=1 node scripts/fetch-people-photos.js  # also re-check every Instagram post
//   FORCE=1 node scripts/fetch-people-photos.js    # refetch everything
//   node scripts/fetch-people-photos.js --check <post URL or code>...   # look at candidate posts only
//
// Gates (Dec 2026 review):
//   - Private life: a Commons photo whose title or description mentions pregnancy, children,
//     family, a wedding, a hospital, a beach or a vacation is refused; so is an Instagram post for a
//     public appearance whose caption does (shows and films are fiction, so there it's a warning).
//   - Magazines: a Commons photo credited to a magazine or outlet (often a magazine's YouTube video)
//     needs the look's "photo_license_proof": a link showing the outlet released it under that license.
//   - Accounts: each embedded account is classified in data/instagram-accounts.json (person, stylist,
//     glam, brand, show, publication). Publication posts are refused; unlisted accounts are flagged.
//   - Event tie: an appearance's post must name the event in its caption or be posted within 3 days
//     of the appearance date; otherwise it's refused unless the appearance gives "instagram_tie",
//     a sentence saying how we know the post shows that appearance.
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const STORE = path.join(ROOT, 'data/people-photos.json');
const OUT_DIR = path.join(ROOT, 'src/assets/people');
const REVIEW_DIR = path.join(ROOT, 'reports/instagram');
const FORCE = process.env.FORCE === '1';
// Captions that credit a photo agency: the picture is the agency's, not the posting account's.
const AGENCY = /\b(getty|backgrid|splash news|shutterstock|gc images|mega agency|bauer-griffin|the image direct|xny\/star max|star max|aeon|wireimage|filmmagic|rex features|ap photo|reuters|afp|pa images|abaca|sipa)\b/i;
const RECHECK = FORCE || process.env.RECHECK === '1';
const UA = require('./ua');
const today = new Date().toLocaleDateString('en-CA');
const PRIVATE = /\b(pregnant|pregnancy|baby bump|maternity|newborn|her (son|daughter|kids|children|husband|baby)|his (son|daughter|kids|children|wife|baby)|children|family (trip|vacation|holiday|day)|wedding (day|ceremony|reception)|hospital|beach|vacation|honeymoon)\b/i;
const OUTLET = /\b(vogue|elle|harper'?s bazaar|instyle|glamour|marie claire|w magazine|vanity fair|gq|esquire|people magazine|variety|hollywood reporter|who what wear|cosmopolitan|town & country|tatler|grazia|hola!?|e! news|entertainment tonight|access hollywood|extra tv)\b/i;
const PUB_CREDIT = /\b(photos?|ph|images?|📸)\s*(via|by|:)?\s*@?(vogue\w*|elle\w*|harpersbazaar\w*|instyle\w*|wmag\w*|vanityfair\w*|glamour\w*|whowhatwear|people|variety|hollywoodreporter)\b/i;
const ACCOUNTS = fs.existsSync(path.join(ROOT, 'data/instagram-accounts.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data/instagram-accounts.json'), 'utf8')).kinds : {};
const FREE = /^(CC BY(-SA)? \d(\.\d)?( [A-Za-z-]+)?|CC0( 1\.0)?|Public domain|PD.*)$/i;

const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const write = (p, d) => fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&#(x?)([0-9a-f]+);/gi, (m, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const store = fs.existsSync(STORE) ? read(STORE) : {};
store.commons = store.commons || {};
store.portraits = store.portraits || {};
store.instagram = store.instagram || {};
store.failed = store.failed || {};
fs.mkdirSync(OUT_DIR, { recursive: true });

// One request at a time per host, with a pause between.
const lastHit = {};
async function get(url, ua, accept = 'text/html,application/json') {
  const host = new URL(url).host;
  const wait = (lastHit[host] || 0) + 1500 - Date.now();
  if (wait > 0) await sleep(wait);
  lastHit[host] = Date.now();
  return fetch(url, { headers: { 'user-agent': ua, accept }, redirect: 'follow', signal: AbortSignal.timeout(30000) });
}

// ---------- what the data asks for ----------
// Scoped runs preserve cached entries for people outside this run.
const ONLY = (process.argv.find((a) => a.startsWith('--person=')) || '').slice('--person='.length);
const want = { portraits: [], commons: new Map(), instagram: new Map() };
for (const f of fs.readdirSync(path.join(ROOT, 'data/celebs')).filter((x) => x.endsWith('.json'))) {
  if (ONLY && f !== `${ONLY}.json`) continue;
  const c = read(path.join(ROOT, 'data/celebs', f));
  want.portraits.push(c);
}
function collect(look, label, appearance) {
  if (look.photo) want.commons.set(look.photo, { label, proof: look.photo_license_proof || null });
  if (look.instagram) want.instagram.set(normPost(look.instagram), { label, appearance, event: look.event || '', date: look.date || null, tie: look.instagram_tie || null });
}
function normPost(u) {
  const m = String(u).match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/p/${m[2]}/` : u;
}
for (const f of fs.readdirSync(path.join(ROOT, 'data/titles')).filter((x) => x.endsWith('.json'))) {
  const t = read(path.join(ROOT, 'data/titles', f));
  for (const l of t.looks || []) if (!ONLY || l.celeb === ONLY) collect(l, `${t.title}: ${l.character}`, false);
}
const appDir = path.join(ROOT, 'data/appearances');
if (fs.existsSync(appDir)) for (const f of fs.readdirSync(appDir).filter((x) => x.endsWith('.json'))) {
  if (ONLY && f !== `${ONLY}.json`) continue;
  const d = read(path.join(appDir, f));
  for (const a of (Array.isArray(d) ? d : d.appearances) || []) collect(a, `${d.celeb}: ${a.event}`, true);
}

// ---------- Wikimedia Commons ----------
const fileTitle = (u) => {
  const m = decodeURIComponent(String(u)).match(/File:(.+)$/);
  return m ? `File:${m[1].replace(/_/g, ' ')}` : null;
};
const filePage = (title) => `https://commons.wikimedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`;

async function leadImage(wikiUrl) {
  const m = String(wikiUrl || '').match(/^https:\/\/(\w+)\.wikipedia\.org\/wiki\/(.+)$/);
  if (!m) return null;
  const api = `https://${m[1]}.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=name&format=json&formatversion=2&titles=${m[2]}`;
  const r = await get(api, UA);
  if (!r.ok) throw new Error(`Wikipedia API HTTP ${r.status}`);
  const page = ((await r.json()).query || {}).pages?.[0];
  return page && page.pageimage ? `File:${page.pageimage.replace(/_/g, ' ')}` : null;
}

async function fetchCommons(title, width) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=${width}&format=json&formatversion=2&titles=${encodeURIComponent(title)}`;
  const r = await get(api, UA);
  if (!r.ok) throw new Error(`Commons API HTTP ${r.status}`);
  const page = ((await r.json()).query || {}).pages?.[0];
  if (!page || page.missing || !page.imageinfo) throw new Error('not a file on Wikimedia Commons (a photo kept only on Wikipedia may not be free)');
  const ii = page.imageinfo[0];
  const meta = (k) => strip((ii.extmetadata[k] || {}).value);
  const license = meta('LicenseShortName');
  const priv = `${title} ${meta('ImageDescription')} ${meta('ObjectName')}`.match(PRIVATE);
  if (priv) throw new Error(`the photo's title or description says "${priv[0]}": private life, not a public appearance`);
  if (!FREE.test(license)) throw new Error(`license "${license}" doesn't allow reuse`);
  const img = await get(ii.thumburl || ii.url, UA, 'image/jpeg,image/png,image/*');
  if (!img.ok) throw new Error(`photo HTTP ${img.status}`);
  const buf = Buffer.from(await img.arrayBuffer());
  // Our copy's file name leaves out personal-life words a Commons title may carry.
  const id = `${slugify(title.replace(/^File:/, '').replace(/\.\w+$/, '').replace(/\b(pregnant|pregnancy|baby bump|maternity)\b/gi, '')).slice(0, 60)}-${crypto.createHash('sha1').update(title).digest('hex').slice(0, 6)}`;
  const tmp = path.join(os.tmpdir(), `${id}.img`);
  fs.writeFileSync(tmp, buf);
  const file = `${id}.jpg`;
  const out = path.join(OUT_DIR, file);
  // macOS uses sips. This Linux host has no sips, so shrink with ffmpeg instead.
  try {
    execFileSync('sips', ['-Z', String(width), '-s', 'format', 'jpeg', '-s', 'formatOptions', '84', tmp, '--out', out], { stdio: 'ignore' });
  } catch {
    execFileSync('ffmpeg', ['-y', '-i', tmp, '-vf', `scale='min(${width},iw)':'min(${width},ih)':force_original_aspect_ratio=decrease`, '-q:v', '3', out], { stdio: 'ignore' });
  }
  fs.rmSync(tmp, { force: true });
  let w, h;
  try {
    const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', out], { encoding: 'utf8' });
    w = +dims.match(/pixelWidth: (\d+)/)[1];
    h = +dims.match(/pixelHeight: (\d+)/)[1];
  } catch {
    const probe = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', out], { encoding: 'utf8' }).trim().split(',');
    w = +probe[0];
    h = +probe[1];
  }
  return {
    image: `people/${file}`, w, h, title, file_page: ii.descriptionurl || filePage(title),
    artist: meta('Artist') || 'Unknown photographer', license, license_url: meta('LicenseUrl') || null,
    // Some free-licensed sources (government Flickr accounts, for one) add a note that limits use to news
    // or forbids cropping; that doesn't fit a commercial site, so flag it.
    use_note: /only for publication|news organi[sz]ations|for public purposes|non-?commercial use|editorial use only|strictly prohibited|partial reproduction/i.test(meta('ImageDescription')) || undefined,
    // Credited to a magazine or outlet (or taken from its video): needs proof it released it under this license.
    outlet: (`${meta('Artist')} ${meta('Credit')}`.match(OUTLET) || [])[0] || undefined,
    description: meta('ImageDescription').slice(0, 300), date: meta('DateTimeOriginal').slice(0, 10) || null,
    restrictions: meta('Restrictions') || null, fetched: today,
  };
}

async function commons(title, width, label, proof = null) {
  const key = filePage(title);
  const outletCheck = () => {
    const c = store.commons[key];
    // Records fetched before these gates: check them from what was stored.
    if (c && c.outlet === undefined) c.outlet = (String(c.artist).match(OUTLET) || [])[0] || undefined;
    const priv = c && `${c.title} ${c.description}`.match(PRIVATE);
    if (priv) {
      store.failed[key] = { reason: `the photo's title or description says "${priv[0]}": private life`, label, tried: today };
      console.log(`FAIL  ${label}  ${title}: ${store.failed[key].reason}`);
      fs.rmSync(path.join(ROOT, 'src/assets', c.image), { force: true });
      delete store.commons[key];
      return null;
    }
    if (c && c.outlet && !proof) {
      store.failed[key] = { reason: `credited to ${c.outlet}: add photo_license_proof (a link showing ${c.outlet} released it under ${c.license})`, label, tried: today };
      console.log(`FAIL  ${label}  ${title}: ${store.failed[key].reason}`);
      fs.rmSync(path.join(ROOT, 'src/assets', c.image), { force: true });
      delete store.commons[key];
      return null;
    }
    if (c && proof) c.license_proof = proof;
    return key;
  };
  if (store.commons[key] && !FORCE) return outletCheck();
  try {
    store.commons[key] = await fetchCommons(title, width);
    delete store.failed[key];
    console.log(`ok    ${label}  ${title}  (${store.commons[key].license}, ${store.commons[key].artist})`);
    // A professional event photo "released" into the public domain by a personal account is often an agency picture.
    if (/cc0|public domain/i.test(store.commons[key].license)) console.log('  WARN  public-domain claim on a recent photo: check it is the uploader\'s own work before using it ("portrait": false turns it off)');
    if (store.commons[key].use_note) console.log('  WARN  the file\'s description limits how it may be used (news only, no cropping or the like): pick another photo with "portrait": "File:..."');
    return outletCheck();
  } catch (e) {
    store.failed[key] = { reason: e.message, label, tried: today };
    console.log(`FAIL  ${label}  ${title}: ${e.message}`);
    return null;
  }
}

// ---------- Instagram ----------
async function checkPost(url, label) {
  const code = url.match(/\/p\/([^/]+)\//)[1];
  const r = await get(`https://www.instagram.com/p/${code}/embed/captioned/`, UA);
  const out = { checked: today, ok: false };
  if (!r.ok) { out.reason = `embed page HTTP ${r.status}`; return out; }
  const html = await r.text();
  const user = (html.match(/class="UsernameText"[^>]*>([^<]+)</) || [])[1];
  if (!user) { out.reason = 'no post on the embed page (deleted, private, or embedding turned off)'; return out; }
  const capStart = html.indexOf('class="Caption"');
  const caption = capStart >= 0 ? strip(html.slice(capStart, capStart + 4000).replace(/^[^>]*>/, '').split(/<div class="CaptionComments|View all [\d,]+ comments|Add a comment|<script/)[0]) : '';
  out.ok = true;
  out.account = user.trim();
  out.caption = caption.replace(new RegExp(`^${out.account}\\s*`), '').slice(0, 400);
  const when = (html.match(/datetime="(\d{4}-\d{2}-\d{2})/) || html.match(/"taken_at_timestamp"\s*:\s*(\d{9,})/) || [])[1];
  if (when) out.posted = /^\d+$/.test(when) ? new Date(+when * 1000).toISOString().slice(0, 10) : when;
  // The post's picture, for checking the outfit by eye. Never published.
  const img = (html.match(/class="EmbeddedMediaImage"[^>]*src="([^"]+)"/) || [])[1];
  if (img) {
    try {
      const ir = await get(img.replace(/&amp;/g, '&'), UA, 'image/*');
      if (ir.ok) { fs.mkdirSync(REVIEW_DIR, { recursive: true }); fs.writeFileSync(path.join(REVIEW_DIR, `${code}.jpg`), Buffer.from(await ir.arrayBuffer())); out.review = `reports/instagram/${code}.jpg`; }
    } catch { /* review copy is optional */ }
  }
  return out;
}

(async () => {
  const ci = process.argv.indexOf('--check');
  if (ci > 0) {
    for (const arg of process.argv.slice(ci + 1)) {
      const u = normPost(/^https?:/.test(arg) ? arg : `https://www.instagram.com/p/${arg}/`);
      const p = await checkPost(u, arg);
      console.log(`${u}\n  ${p.ok ? `@${p.account}: ${p.caption}` : `FAIL ${p.reason}`}${p.review ? `\n  picture: ${p.review}` : ''}`);
      if (p.ok && AGENCY.test(p.caption)) console.log('  WARN  the caption credits a photo agency: an agency picture, not the account\'s own; don\'t use it');
    }
    return;
  }
  for (const c of want.portraits) {
    // "portrait": false turns the portrait off, e.g. when the Wikipedia photo's free license looks doubtful.
    if (c.portrait === false) { if (store.portraits[c.slug]) console.log(`--    portrait ${c.slug}: turned off in the data`); delete store.portraits[c.slug]; continue; }
    let title = c.portrait ? fileTitle(c.portrait) : null;
    // Already have one (and no different file was asked for): don't ask Wikipedia again.
    const have = store.portraits[c.slug];
    if (have && !FORCE && !RECHECK && (!title || have === filePage(title)) && store.commons[have]) continue;
    try { if (!title) title = await leadImage(c.bio_source); } catch (e) { console.log(`FAIL  portrait ${c.slug}: ${e.message}`); continue; }
    if (!title) { console.log(`--    portrait ${c.slug}: no lead photo on the Wikipedia article`); delete store.portraits[c.slug]; continue; }
    const key = await commons(title, 600, `portrait ${c.slug}`, c.portrait_license_proof || null);
    if (key) store.portraits[c.slug] = key; else delete store.portraits[c.slug];
  }
  for (const [u, { label, proof }] of want.commons) {
    const title = fileTitle(u);
    if (!title) { console.log(`FAIL  ${label}: "${u}" isn't a Commons file page`); continue; }
    await commons(title, 720, label, proof);
  }
  for (const [u, { label }] of want.instagram) {
    // A post a person rejected stays rejected until the record is deleted by hand.
    if (store.instagram[u] && (store.instagram[u].rejected || !RECHECK)) continue;
    try {
      store.instagram[u] = await checkPost(u, label);
    } catch (e) { store.instagram[u] = { checked: today, ok: false, reason: e.message }; }
    const p = store.instagram[u];
    console.log(p.ok ? `ok    ${label}  @${p.account}: ${p.caption.slice(0, 90)}` : `FAIL  ${label}  ${u}: ${p.reason}`);
  }
  // Gates on every post the data names, checked or not this run.
  const EVENT_STOP = new Set(['the', 'and', 'for', 'with', 'from', 'season', 'premiere', 'awards', 'award', 'show', 'tour', 'press', 'party', 'event', 'night', 'world', 'arriving', 'appearances', 'look', 'first', 'day', 'film', 'festival']);
  for (const [u, w] of want.instagram) {
    const p = store.instagram[u];
    if (!p || p.rejected) continue;
    p.account_kind = ACCOUNTS[p.account] || 'unclassified';
    const flag = (msg) => console.log(`  WARN  ${w.label} @${p.account}: ${msg}`);
    // p.gate: refused by a gate on an earlier run, though the post itself loaded; check it again.
    if (p.gate) { p.ok = true; delete p.gate; delete p.reason; }
    if (!p.ok) continue;
    const refuse = (why) => { p.ok = false; p.gate = true; p.reason = why; flag(why); };
    if (p.account_kind === 'publication') { refuse('posted by a publication: the picture is the outlet\'s'); continue; }
    if (p.account_kind === 'unclassified') flag('account not in data/instagram-accounts.json: add who runs it');
    if (AGENCY.test(p.caption || '')) flag('the caption credits a photo agency');
    if (PUB_CREDIT.test(p.caption || '')) flag(`the caption credits a publication for the photo ("${(p.caption.match(PUB_CREDIT) || [])[0]}")`);
    const priv = (p.caption || '').match(PRIVATE);
    if (priv && w.appearance) { refuse(`the caption says "${priv[0]}": private life`); continue; }
    if (priv) flag(`the caption says "${priv[0]}" (a show or film, so allowed; check it)`);
    if (!w.appearance) continue;
    const words = slugify(w.event).split('-').filter((x) => x.length > 3 && !EVENT_STOP.has(x) && !/^\d+$/.test(x));
    const cap = slugify(p.caption || '');
    const byCaption = words.some((x) => cap.includes(x));
    const byDate = p.posted && w.date && Math.abs(Date.parse(p.posted) - Date.parse(w.date)) <= 3 * 864e5;
    p.tie = byCaption ? 'caption' : byDate ? 'date' : w.tie ? 'note' : null;
    if (!p.tie) refuse('caption doesn\'t name the event and the post date isn\'t within 3 days of it (add instagram_tie to the appearance if you know it shows this appearance)');
  }
  // Forget what the data no longer names, and delete its file.
  if (!ONLY) {
    const keep = new Set([...Object.values(store.portraits), ...[...want.commons.keys()].map((u) => { const t = fileTitle(u); return t && filePage(t); })]);
    for (const [k, v] of Object.entries(store.commons)) if (!keep.has(k)) { fs.rmSync(path.join(ROOT, 'src/assets', v.image), { force: true }); delete store.commons[k]; }
    for (const k of Object.keys(store.instagram)) if (!want.instagram.has(k) && !store.instagram[k].rejected) delete store.instagram[k];
  }
  write(STORE, store);
  const okPosts = Object.values(store.instagram).filter((p) => p.ok).length;
  console.log(`\n${Object.keys(store.portraits).length} portraits, ${Object.keys(store.commons).length - Object.keys(store.portraits).length} outfit photos from Commons, ${okPosts} of ${Object.keys(store.instagram).length} Instagram posts live.`);
})();
