#!/usr/bin/env node
// Renders share images for every show, film and celebrity page from reports/share-cards.json,
// which `node build.js` writes:
//   src/assets/og/<key>.jpg     1200x630, used as the page's og:image (Facebook, X, iMessage…)
//   src/assets/pins/<key>.jpg   1000x1500, a tall image for Pinterest, shown at the foot of the page
// Uses headless Chrome and `sips` on macOS. The images are committed with the site.
//
//   node build.js && node scripts/render-share-cards.js && node build.js
//   FORCE=1 node scripts/render-share-cards.js      # re-render everything
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LIST = path.join(ROOT, 'reports/share-cards.json');
const DONE = path.join(ROOT, 'reports/share-cards-rendered.json');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FORCE = process.env.FORCE === '1';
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

function pin(c) {
  const rows = c.rows.slice(0, 7);
  return `<style>
html, body, .card { width: 1000px; height: 1500px; }
.card { padding: 72px 72px 64px; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: baseline; }
.site { font-size: 34px; }
.eyebrow { font-size: 20px; margin-top: 64px; }
h1 { font-size: ${c.title.length > 22 ? 84 : 100}px; margin-top: 22px; }
.sub { font-size: 30px; line-height: 1.35; margin-top: 24px; }
.rows { margin-top: 48px; }
.rows li { gap: 26px; padding: ${rows.length > 6 ? 16 : 20}px 0; }
.rows li:last-child { border-bottom: 1px solid #e4dccf; }
.rows .sw { width: 84px; height: ${rows.length > 6 ? 84 : 96}px; }
.rows .b { font-size: 18px; }
.rows .n { font-size: 34px; line-height: 1.2; margin-top: 4px; }
.cta { margin-top: auto; display: flex; justify-content: space-between; align-items: center; background: #1b1714; color: #f7f3ec; padding: 26px 32px; }
.cta span { font-size: 22px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.cta .url { color: #e4dccf; font-size: 20px; }
</style><div class="card">
  <div class="top"><span class="site">${esc(config.site_name)}</span></div>
  <p class="eyebrow">${esc(c.eyebrow)}</p>
  <h1>${c.titleHtml || esc(c.title)}</h1>
  ${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}
  <ol class="rows">${rows.map((r) => `<li><span class="sw" style="${swatchStyle(r.sw)}"></span><span class="t"><span class="b">${esc(r.brand)}</span><span class="n">${esc(r.name)}</span></span></li>`).join('')}</ol>
  <div class="cta"><span>${esc(c.cta || 'Where to buy every piece')}</span>${host ? `<span class="url">${esc(host)}</span>` : ''}</div>
</div>`;
}

function main() {
  if (!fs.existsSync(LIST)) { console.log('reports/share-cards.json not found: run node build.js first.'); process.exit(1); }
  if (!fs.existsSync(CHROME)) { console.log(`Google Chrome not found at ${CHROME}.`); process.exit(1); }
  const cards = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  const done = !FORCE && fs.existsSync(DONE) ? JSON.parse(fs.readFileSync(DONE, 'utf8')) : {};
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'share-cards-'));
  let n = 0;
  for (const [kind, size] of Object.entries(SIZES)) {
    const outDir = path.join(ROOT, size.dir);
    fs.mkdirSync(outDir, { recursive: true });
    for (const c of cards) {
      const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${kind === 'og' ? og(c) : pin(c)}</body></html>`;
      const hash = crypto.createHash('md5').update(doc).digest('hex');
      const id = `${kind}:${c.key}`;
      const jpg = path.join(outDir, `${c.key}.jpg`);
      if (done[id] === hash && fs.existsSync(jpg)) continue;
      const page = path.join(tmp, `${kind}-${c.key}.html`), png = path.join(tmp, `${kind}-${c.key}.png`);
      fs.writeFileSync(page, doc);
      execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
        '--virtual-time-budget=2000', `--window-size=${size.w},${size.h}`, `--screenshot=${png}`, fileUrl(page)], { stdio: 'ignore' });
      execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', png, '--out', jpg], { stdio: 'ignore' });
      done[id] = hash;
      n++;
      if (n % 20 === 0) console.log(`  ${n} rendered…`);
    }
    // Remove images for pages that no longer exist.
    const keep = new Set(cards.map((c) => `${c.key}.jpg`));
    for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jpg') && !keep.has(f)) { fs.unlinkSync(path.join(outDir, f)); delete done[`${kind}:${f.replace(/\.jpg$/, '')}`]; }
  }
  fs.writeFileSync(DONE, JSON.stringify(done, null, 1));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`${n} image(s) rendered (${cards.length} pages × 2 sizes). Run node build.js to use them.`);
}

main();
