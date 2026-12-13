#!/usr/bin/env node
// One-off (Dec 12, 2026): Instagram embeds under the new gates in fetch-people-photos.js.
// Already applied and kept as a record.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '../..');
const PP = path.join(ROOT, 'data/people-photos.json');
const pp = JSON.parse(fs.readFileSync(PP, 'utf8'));
const ON = '2026-12-12';
const files = new Map();
const load = (f) => { if (!files.has(f)) files.set(f, JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'))); return files.get(f); };
function lookWith(f, code) {
  const d = load(f);
  const looks = f.startsWith('titles/') ? d.looks : (Array.isArray(d) ? d : d.appearances);
  const hits = looks.filter((l) => String(l.instagram || '').includes(code));
  if (hits.length !== 1) throw new Error(`${f} ${code}: ${hits.length}`);
  return hits[0];
}
const tie = (f, code, note) => { lookWith(f, code).instagram_tie = note; };
const reject = (f, code, why) => {
  delete lookWith(f, code).instagram;
  const k = `https://www.instagram.com/p/${code}/`;
  pp.instagram[k] = { ...(pp.instagram[k] || {}), ok: false, rejected: why, rejected_on: ON };
};

// Tied by a source article that embeds the post in its story on this appearance.
tie('appearances/anne-hathaway.json', 'DaQFY10Krg7', 'The Zoe Report and W Magazine embed this post in their Odyssey press-tour stories.');
tie('appearances/anne-hathaway.json', 'DXMDHPODUMH', "Marie Claire's story on this appearance embeds the post.");
tie('appearances/sydney-sweeney.json', 'DQXjymMkgCZ', 'The caption tags @savfilmfest, and Sports Illustrated Lifestyle embeds the post in its story on this appearance.');
// The picture is someone else's.
reject('appearances/anne-hathaway.json', 'Db11D6qjMdP', 'caption says "Photos via Getty": an agency picture');
reject('titles/the-drama.json', 'DWr3f1cifrw', 'caption says "Photos via @vogueweddings": a publication\'s picture');
// Nothing ties the post to this appearance: the caption doesn't name it and no source embeds it.
reject('appearances/jessie-buckley.json', 'DVcgmupjf9B', 'no caption or source tie to The Bride! New York premiere');
reject('appearances/margot-robbie.json', 'DT_-H2PEShX', 'no caption or source tie to Jimmy Kimmel Live!');
reject('appearances/sydney-sweeney.json', 'DTXGhb8D38L', "no caption or source tie to W Magazine's Best Performances Party");

for (const [f, d] of files) fs.writeFileSync(path.join(ROOT, 'data', f), `${JSON.stringify(d, null, 2)}\n`);
fs.writeFileSync(PP, `${JSON.stringify(pp, null, 2)}\n`);
console.log('done');
