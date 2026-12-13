#!/usr/bin/env node
// One-off (Dec 12, 2026): short_event names so every appearance page title fits in 60 characters.
// The page heading keeps the full event name. Safe to rerun.
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../../data/appearances');
const SHORT = {
  'inde-navarrette': { 'Street style after hosting Saturday Night Live': 'SNL street style' },
  'selena-gomez': { 'Arriving at the 2026 Fast Company Innovation Festival': 'Fast Company Innovation Festival 2026' },
  zendaya: { 'Spider-Man: Brand New Day Shanghai press day, first look': 'Brand New Day Shanghai press day', 'Spider-Man: Brand New Day Shanghai press day, second look': 'Brand New Day Shanghai press day' },
  'millie-bobby-brown': { 'Enola Holmes 3 world premiere after-party': 'Enola Holmes 3 premiere after-party' },
  'meryl-streep': { 'The Late Show with Stephen Colbert': 'The Late Show', 'The Late Show with Stephen Colbert, arrival': 'The Late Show', 'The Devil Wears Prada 2 Mexico City press conference': 'Devil Wears Prada 2 press conference' },
  'anne-hathaway': { 'The Devil Wears Prada 2 Mexico City press conference': 'Devil Wears Prada 2 press conference' },
};
for (const [celeb, map] of Object.entries(SHORT)) {
  const file = path.join(dir, `${celeb}.json`);
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [event, short] of Object.entries(map)) {
    const a = (Array.isArray(d) ? d : d.appearances).find((x) => x.event === event);
    if (!a) throw new Error(`${celeb}: no appearance "${event}"`);
    a.short_event = short;
  }
  fs.writeFileSync(file, `${JSON.stringify(d, null, 2)}\n`);
}
console.log('done');
