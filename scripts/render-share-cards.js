#!/usr/bin/env node
// Renders share images for every show, film, celebrity and look page from reports/share-cards.json,
// which `node build.js` writes:
//   src/assets/og/<key>.jpg     1200x630, used as the page's og:image (Facebook, X, iMessage…)
//   src/assets/pins/<key>.jpg   1000x1500, a tall image for Pinterest, shown at the foot of the page
// Pins use the product photo from src/assets/products/ for each listed piece that has one.
// Uses headless Chrome. JPEG conversion uses `sips` on macOS and ffmpeg elsewhere.
// The images are committed with the site.
//
//   node build.js && node scripts/render-share-cards.js && node build.js
//   FORCE=1 node scripts/render-share-cards.js      # re-render everything
//   KINDS=pin node scripts/render-share-cards.js    # re-render Pinterest images only
//   ONLY=look-some-key,celeb-some-slug              # re-render these keys
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync, spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LIST = path.join(ROOT, 'reports/share-cards.json');
const DONE = path.join(ROOT, 'reports/share-cards-rendered.json');
const MAC_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FORCE = process.env.FORCE === '1';
const ONLY = new Set((process.env.ONLY || '').split(',').map((s) => s.trim()).filter(Boolean));
const KIND_FILTER = new Set((process.env.KINDS || '').split(',').map((s) => s.trim()).filter(Boolean));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const host = (() => { try { return new URL(config.site_url).host; } catch { return ''; } })();
const SIZES = { og: { dir: 'src/assets/og', w: 1200, h: 630 }, pin: { dir: 'src/assets/pins', w: 1000, h: 1500 } };

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fileUrl = (p) => 'file://' + p.split(path.sep).map(encodeURIComponent).join('/');
const font = (family, style, file) => `@font-face { font-family: '${family}'; font-style: ${style}; font-weight: 400 700; src: url(${fileUrl(path.join(ROOT, 'src/assets/fonts', file))}) format('woff2'); }`;
const swatchStyle = (s) => s.pattern === 'stripe'
  ? `background: repeating-linear-gradient(0deg, ${s.a} 0 10px, ${s.b || '#fbfaf7'} 10px 20px)`
  : s.pattern === 'check'
    ? `background: repeating-linear-gradient(0deg, transparent 0 10px, rgba(0,0,0,.18) 10px 20px), repeating-linear-gradient(90deg, ${s.a} 0 10px, ${s.b || '#fbfaf7'} 10px 20px)`
    : s.b ? `background: linear-gradient(135deg, ${s.a} 50%, ${s.b} 50%)` : `background: ${s.a}`;

const BASE_CSS = `
${font('Bodoni Moda', 'normal', 'bodoni-moda-latin.woff2')}
${font('Bodoni Moda', 'italic', 'bodoni-moda-italic-latin.woff2')}
${font('Inter', 'normal', 'inter-latin.woff2')}
html, body { margin: 0; overflow: hidden; background: #f7f3ec; }
* { box-sizing: border-box; }
.card { position: relative; color: #1b1714; font-family: 'Inter', sans-serif; background: #f7f3ec; }
.eyebrow { font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #5f574f; margin: 0; }
h1 { font-family: 'Bodoni Moda', serif; font-weight: 500; line-height: 1.02; margin: 0; letter-spacing: -.01em; }
h1 em { font-style: italic; color: #8c1c2c; }
.sub { color: #5f574f; margin: 0; }
.site { font-family: 'Bodoni Moda', serif; font-style: italic; font-weight: 500; }
.url { font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: #5f574f; }
.rows { list-style: none; margin: 0; padding: 0; }
.rows li { display: flex; align-items: center; border-top: 1px solid #e4dccf; }
.rows .sw { flex: none; border: 1px solid rgba(0,0,0,.08); }
.rows .t { min-width: 0; }
.rows .b { display: block; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #1b1714; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rows .n { display: block; font-family: 'Bodoni Moda', serif; color: #1b1714; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
`;

function og(c) {
  return `<style>
html, body, .card { width: 1200px; height: 630px; }
.card { display: grid; grid-template-columns: 1fr 520px; }
.l { padding: 56px 56px 48px 64px; display: flex; flex-direction: column; }
.eyebrow { font-size: 19px; }
h1 { font-size: ${c.title.length > 22 ? 64 : c.title.length > 14 ? 76 : 88}px; margin-top: 22px; }
.sub { font-size: 26px; line-height: 1.35; margin-top: 22px; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: baseline; }
.site { font-size: 32px; }
.url { font-size: 17px; }
.r { background: #fffdf9; border-left: 1px solid #e4dccf; padding: 34px 40px; display: flex; flex-direction: column; justify-content: center; }
.r h2 { font-size: 15px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #8a8178; margin: 0 0 12px; }
.rows li { gap: 18px; padding: 12px 0; }
.rows li:last-child { border-bottom: 1px solid #e4dccf; }
.rows .sw { width: 46px; height: 58px; }
.rows .b { font-size: 14px; }
.rows .n { font-size: 25px; line-height: 1.25; margin-top: 3px; }
</style><div class="card"><div class="l">
  <p class="eyebrow">${esc(c.eyebrow)}</p>
  <h1>${c.titleHtml || esc(c.title)}</h1>
  ${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}
  <div class="foot"><span class="site">${esc(config.site_name)}</span><span class="url">${esc(host)}</span></div>
</div><div class="r"><h2>${esc(c.listHead)}</h2><ol class="rows">${c.rows.slice(0, 5).map((r) => `<li><span class="sw" style="${swatchStyle(r.sw)}"></span><span class="t"><span class="b">${esc(r.brand)}</span><span class="n">${esc(r.name)}</span></span></li>`).join('')}</ol></div></div>`;
}

// A product photo, contained (never cropped) on a light tile so the whole garment stays visible.
function photoSrc(rel) {
  if (!rel) return '';
  const abs = path.join(ROOT, 'src/assets', rel);
  return fs.existsSync(abs) ? fileUrl(abs) : '';
}
function pinFigure(r) {
  const src = photoSrc(r.img);
  if (!src) return '';
  // A close-match photo is captioned with the lookalike's own brand and name, and says what it stands in for.
  if (r.close) return `<figure><div class="ph"><img src="${esc(src)}" alt=""><span class="cm">Close match</span></div><figcaption><span class="b">${esc(r.close.brand)}</span><span class="n">${esc(r.close.name)}</span><span class="for">For ${esc([r.brand, r.name].filter(Boolean).join(" "))}</span></figcaption></figure>`;
  return `<figure><div class="ph"><img src="${esc(src)}" alt=""></div><figcaption><span class="b">${esc(r.brand)}</span><span class="n">${esc(r.name)}</span></figcaption></figure>`;
}
function pin(c) {
  // Only pieces with a real product photo. A name with no photo is text, never a colored square.
  const source = (c.pinRows && c.pinRows.length ? c.pinRows : c.rows) || [];
  const rows = source.slice(0, 6).map((r) => ({ ...r, img: photoSrc(r.img) ? r.img : null }));
  const drawn = rows.filter((r) => r.img);
  const photos = drawn.length > 0;
  const n = drawn.length;
  const titleSize = c.title.length > 28 ? 64 : c.title.length > 18 ? 76 : 88;
  const cols = !photos ? 1 : n <= 1 ? 1 : 2;
  const rowCount = Math.max(1, Math.ceil(n / cols));
  const textRows = rows.filter((r) => !r.img).slice(0, 5);
  const body = photos
    ? `<div class="grid n${n}" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr)); grid-template-rows: repeat(${rowCount}, minmax(0, 1fr))">${drawn.map((r) => pinFigure(r)).join('')}</div>`
    : `<ol class="rows">${textRows.map((r) => `<li><span class="t"><span class="b">${esc(r.brand)}</span><span class="n">${esc(r.name)}</span></span></li>`).join('')}</ol>`;
  return `<style>
html, body, .card { width: 1000px; height: 1500px; }
.card { padding: 64px 68px 56px; display: flex; flex-direction: column; overflow: hidden; }
.top { display: flex; justify-content: space-between; align-items: baseline; }
.site { font-size: 32px; }
.eyebrow { font-size: 18px; margin-top: 40px; }
h1 { font-size: ${titleSize}px; margin-top: 14px; }
.sub { font-size: 26px; line-height: 1.3; margin-top: 16px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.count { font-size: 15px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #8a8178; margin: 28px 0 0; }
.grid { flex: 1; margin-top: 22px; display: grid; gap: 18px 20px; min-height: 0; }
.grid figure { display: flex; flex-direction: column; height: 100%; min-height: 0; min-width: 0; margin: 0; }
.grid.n1 figure { width: 78%; margin: 0 auto; }
.grid .ph { flex: 1 1 auto; min-height: 0; background: #fffdf9; border: 1px solid #e4dccf; position: relative; overflow: hidden; }
.grid .ph img { position: absolute; inset: 8px; width: calc(100% - 16px); height: calc(100% - 16px); object-fit: contain; object-position: center; }
.grid figcaption { flex: none; padding-top: 8px; }
.grid .cm { position: absolute; left: 0; top: 0; background: #1b1714; color: #f6f1ea; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; padding: 6px 10px; }
.grid .for { display: block; font-size: 15px; color: #6b635b; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.grid figure:has(.cm) .n { -webkit-line-clamp: 1; }
.grid .b { display: block; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: ${n > 4 ? 14 : 16}px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.grid .n { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-family: 'Bodoni Moda', serif; font-size: ${n > 4 ? 24 : 28}px; line-height: 1.15; margin-top: 2px; }
.rows { list-style: none; margin: 36px 0 0; padding: 0; }
.rows li { display: flex; align-items: center; gap: 26px; padding: 18px 0; border-top: 1px solid #e4dccf; }
.rows li:last-child { border-bottom: 1px solid #e4dccf; }
.rows .ph { width: 84px; height: 96px; flex: none; background: #fffdf9; border: 1px solid #e4dccf; }
.rows .t { min-width: 0; }
.rows .b { display: block; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rows .n { display: block; font-family: 'Bodoni Moda', serif; font-size: 32px; line-height: 1.2; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cta { margin-top: auto; display: flex; justify-content: space-between; align-items: center; background: #1b1714; color: #f7f3ec; padding: 26px 32px; }
.cta span { font-size: 22px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.cta .url { color: #e4dccf; font-size: 20px; }
</style><div class="card">
  <div class="top"><span class="site">${esc(config.site_name)}</span></div>
  <p class="eyebrow">${esc(c.eyebrow)}</p>
  <h1>${c.titleHtml || esc(c.title)}</h1>
  ${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}
  ${c.listHead ? `<p class="count">${esc(c.listHead)}</p>` : ''}
  ${body}
  <div class="cta"><span>${esc(c.cta || (drawn.length && drawn.every((r) => r.close) ? 'Get the look' : 'Where to buy every piece'))}</span>${host ? `<span class="url">${esc(host)}</span>` : ''}</div>
</div>`;
}

function chromeBin() {
  if (process.env.CHROME && fs.existsSync(process.env.CHROME)) return process.env.CHROME;
  if (fs.existsSync(MAC_CHROME)) return MAC_CHROME;
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try {
      const found = execFileSync('bash', ['-lc', `command -v ${name}`], { encoding: 'utf8' }).trim();
      if (found) return found;
    } catch { /* try the next name */ }
  }
  return null;
}

// Headless Chrome writes the PNG and, on some builds, does not exit. Wait until the file
// stops growing, then stop the process.
function screenshot(bin, htmlFile, png, w, h) {
  return new Promise((resolve, reject) => {
    try { fs.unlinkSync(png); } catch { /* no previous shot */ }
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-pin-'));
    const child = spawn(bin, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
      '--no-first-run', '--disable-extensions', '--hide-scrollbars', '--allow-file-access-from-files',
      '--force-device-scale-factor=1', `--user-data-dir=${profile}`,
      '--virtual-time-budget=2500', `--window-size=${w},${h}`, `--screenshot=${png}`, fileUrl(htmlFile),
    ], { stdio: 'ignore' });
    let settled = false;
    const finish = (err) => {
      if (settled) return;
      settled = true;
      clearInterval(poll);
      try { child.kill('SIGKILL'); } catch { /* already gone */ }
      // Chrome can still be releasing the profile directory as it dies.
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* leftover temp dir is harmless */ }
      if (err) reject(err); else resolve();
    };
    const start = Date.now();
    let last = -1, stable = 0;
    const poll = setInterval(() => {
      let size = 0;
      try { size = fs.statSync(png).size; } catch { size = 0; }
      if (size > 2000 && size === last) {
        stable += 1;
        if (stable >= 3) finish();
      } else stable = 0;
      last = size;
      if (Date.now() - start > 20000) finish(new Error(`screenshot timed out for ${path.basename(htmlFile)}`));
    }, 100);
    child.on('error', finish);
    child.on('exit', () => {
      setTimeout(() => {
        try { if (fs.statSync(png).size > 2000) finish(); } catch { /* poll handles a late write */ }
      }, 150);
    });
  });
}

function toJpeg(png, jpg, w, h) {
  try {
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-z', String(h), String(w), png, '--out', jpg], { stdio: 'ignore' });
    return;
  } catch { /* linux and other hosts use ffmpeg */ }
  execFileSync('ffmpeg', ['-y', '-i', png, '-vf', `scale=${w}:${h}`, '-q:v', '3', jpg], { stdio: 'ignore' });
}

// A pin for a page that no longer exists is removed, unless some other file still names it.
function referencedPins(names) {
  const keep = new Set();
  if (!names.length) return keep;
  const pattern = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  let out = '';
  try {
    out = execFileSync('rg', ['-l', '-g', '!src/assets/pins/**', '-g', '!src/assets/og/**', '-g', '!dist/**', '-g', '!reports/**', '-g', '!node_modules/**', pattern], { cwd: ROOT, encoding: 'utf8' });
  } catch (err) {
    if (err.status === 1) return keep;
    throw err;
  }
  const blob = out.split('\n').filter(Boolean).map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  for (const name of names) if (blob.includes(name)) keep.add(name);
  return keep;
}

async function main() {
  if (!fs.existsSync(LIST)) { console.log('reports/share-cards.json not found: run node build.js first.'); process.exit(1); }
  const bin = chromeBin();
  if (!bin) { console.log('Google Chrome not found. Set CHROME to the binary, or install Chrome.'); process.exit(1); }
  const cards = JSON.parse(fs.readFileSync(LIST, 'utf8')).filter((c) => !ONLY.size || ONLY.has(c.key));
  const done = !FORCE && fs.existsSync(DONE) ? JSON.parse(fs.readFileSync(DONE, 'utf8')) : {};
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'share-cards-'));
  const jobs = [];
  for (const [kind, size] of Object.entries(SIZES)) {
    if (KIND_FILTER.size && !KIND_FILTER.has(kind)) continue;
    const outDir = path.join(ROOT, size.dir);
    fs.mkdirSync(outDir, { recursive: true });
    for (const c of cards) {
      const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${kind === 'og' ? og(c) : pin(c)}</body></html>`;
      const hash = crypto.createHash('md5').update(doc).digest('hex');
      const id = `${kind}:${c.key}`;
      const jpg = path.join(outDir, `${c.key}.jpg`);
      if (done[id] === hash && fs.existsSync(jpg)) continue;
      jobs.push({ kind, size, c, doc, hash, id, jpg, outDir });
    }
  }
  let n = 0;
  let failed = 0;
  const pool = 3;
  let next = 0;
  async function worker() {
    while (next < jobs.length) {
      const job = jobs[next++];
      const page = path.join(tmp, `${job.kind}-${job.c.key}.html`);
      const png = path.join(tmp, `${job.kind}-${job.c.key}.png`);
      fs.writeFileSync(page, job.doc);
      try {
        await screenshot(bin, page, png, job.size.w, job.size.h);
        toJpeg(png, job.jpg, job.size.w, job.size.h);
        done[job.id] = job.hash;
        n++;
        if (n % 20 === 0) {
          fs.writeFileSync(DONE, JSON.stringify(done, null, 1));
          console.log(`  ${n} rendered…`);
        }
      } catch (err) {
        failed++;
        console.error(`  failed ${job.id}: ${err.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(pool, jobs.length) }, () => worker()));
  // Pins for pages that are gone come out, unless another file still names that image.
  // ONLY limits what is redrawn; it does not decide which leftover files to remove.
  if (!ONLY.size) {
    for (const [kind, size] of Object.entries(SIZES)) {
      if (KIND_FILTER.size && !KIND_FILTER.has(kind)) continue;
      const outDir = path.join(ROOT, size.dir);
      const keep = new Set(JSON.parse(fs.readFileSync(LIST, 'utf8')).map((c) => `${c.key}.jpg`));
      const extra = fs.readdirSync(outDir).filter((f) => f.endsWith('.jpg') && !keep.has(f));
      const held = kind === 'pin' ? referencedPins(extra) : new Set();
      for (const f of extra) {
        if (held.has(f)) { console.log(`  kept ${f}: still referenced`); continue; }
        fs.unlinkSync(path.join(outDir, f));
        delete done[`${kind}:${f.replace(/\.jpg$/, '')}`];
      }
      if (extra.length) console.log(`Removed ${extra.length - held.size} ${kind} image(s) for pages that are gone${held.size ? `; kept ${held.size}` : ''}.`);
    }
  }
  fs.mkdirSync(path.dirname(DONE), { recursive: true });
  fs.writeFileSync(DONE, JSON.stringify(done, null, 1));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`${n} image(s) rendered${failed ? `, ${failed} failed` : ''}. Run node build.js to use them.`);
  if (failed) process.exit(1);
}

main();
