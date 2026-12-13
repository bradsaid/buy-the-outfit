#!/usr/bin/env node
// Facts for each show or film's structured data, from Wikipedia and Wikidata: the Wikipedia
// article (sameAs), its Wikidata item, and its production companies (Wikidata P272). The article
// is accepted only if Wikipedia's short description names the right kind (film or television
// series) and the title's first year. Writes the facts into data/titles/<slug>.json.
//
//   node scripts/fetch-title-facts.js           # titles without facts yet
//   FORCE=1 node scripts/fetch-title-facts.js   # all titles
'use strict';
const fs = require('fs');
const path = require('path');
const UA = require('./ua');
const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'data/titles');
const FORCE = process.env.FORCE === '1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
async function getJSON(url) {
  const wait = last + 3000 - Date.now();
  if (wait > 0) await sleep(wait);
  last = Date.now();
  const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
  if (r.status === 429) {
    // Asked to slow down: stop the run; the titles still missing facts are picked up next time.
    const e = new Error(`HTTP 429 (asked to slow down${r.headers.get('retry-after') ? `, retry after ${r.headers.get('retry-after')}s` : ''}): stopping`);
    e.stop = true;
    throw e;
  }
  if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
  return r.json();
}
const WP = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&';
const WD = 'https://www.wikidata.org/w/api.php?format=json&formatversion=2&';

async function findArticle(t) {
  const year = String(t.years || '').slice(0, 4);
  const kind = t.type === 'film' ? 'film' : 'television series';
  const res = await getJSON(`${WP}action=query&list=search&srlimit=6&srsearch=${encodeURIComponent(`${t.title} ${year} ${kind}`)}`);
  const titles = (res.query.search || []).map((x) => x.title).filter((x) => x.toLowerCase().startsWith(t.title.toLowerCase().replace(/[:!?]/g, '').slice(0, 12)) || x.toLowerCase().startsWith(t.title.toLowerCase()));
  if (!titles.length) return null;
  const info = await getJSON(`${WP}action=query&prop=description|pageprops&ppprop=wikibase_item&redirects=1&titles=${encodeURIComponent(titles.join('|'))}`);
  const kindRe = t.type === 'film' ? /\bfilm\b/i : /\b(television|tv|streaming|web) (series|show|drama|comedy|miniseries|sitcom)|\bseries\b|\bsitcom\b/i;
  for (const name of titles) {
    const pg = (info.query.pages || []).find((p) => p.title === name || (info.query.redirects || []).some((r) => r.from === name && r.to === p.title));
    if (!pg || !pg.description) continue;
    // A season, episode or list article is not the title itself.
    if (/^(season|episode|list)\b/i.test(pg.description) || /\bseason \d|\(season\b|^list of/i.test(pg.title)) continue;
    // Films must match the year; series descriptions often carry no year.
    if (kindRe.test(pg.description) && (!year || pg.description.includes(year) || (t.type !== 'film' && !/\b(19|20)\d\d\b/.test(pg.description)))) {
      return { wikipedia: `https://en.wikipedia.org/wiki/${encodeURIComponent(pg.title.replace(/ /g, '_'))}`, wikidata: pg.pageprops && pg.pageprops.wikibase_item, description: pg.description };
    }
  }
  return null;
}

async function productionCompanies(qid) {
  const e = await getJSON(`${WD}action=wbgetentities&props=claims&ids=${qid}`);
  const claims = ((e.entities[qid] || {}).claims || {}).P272 || [];
  const ids = claims.map((c) => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value.id).filter(Boolean);
  if (!ids.length) return [];
  const l = await getJSON(`${WD}action=wbgetentities&props=labels&languages=en&ids=${ids.slice(0, 20).join('|')}`);
  return ids.map((id) => ((l.entities[id] || {}).labels || {}).en).filter(Boolean).map((x) => x.value);
}

(async () => {
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json'))) {
    const file = path.join(DIR, f);
    const t = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (t.wikipedia && !FORCE) continue;
    try {
      const a = await findArticle(t);
      if (!a) { console.log(`--    ${t.title}: no Wikipedia article with a matching description`); continue; }
      const pcs = a.wikidata ? await productionCompanies(a.wikidata) : [];
      t.wikipedia = a.wikipedia;
      if (a.wikidata) t.wikidata = `https://www.wikidata.org/wiki/${a.wikidata}`;
      t.production_companies = pcs;
      const { looks, ...head } = t; // keep the facts above the looks
      fs.writeFileSync(file, `${JSON.stringify({ ...head, looks }, null, 2)}\n`);
      console.log(`ok    ${t.title}: ${a.description} | ${a.wikipedia} | ${pcs.join(', ') || '(no production company on Wikidata)'}`);
    } catch (e) { console.log(`FAIL  ${t.title}: ${e.message}`); if (e.stop) break; }
  }
})();
