#!/usr/bin/env node
// One-off (Dec 12, 2026): "tour" on each appearance whose event name itself names the film, show
// or book it promotes (premiere, press day, photocall, fan event, or a talk show labelled with the
// tour). Nothing is inferred from dates or bookings. The build makes a press-tour page once a
// project has 3 or more looks. Safe to rerun.
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../../data/appearances');
const PROJECTS = [
  [/^The Odyssey press/, 'The Odyssey'],
  [/Emily in Paris/, 'Emily in Paris'],
  [/The Devil Wears Prada 2/, 'The Devil Wears Prada 2'],
  [/A Big Bold Beautiful Journey/, 'A Big Bold Beautiful Journey'],
  [/Spider-Man: Brand New Day/, 'Spider-Man: Brand New Day'],
  [/Nobody Wants This/, 'Nobody Wants This'],
  [/The End of Oak Street/, 'The End of Oak Street'],
  [/Thunderbolts\*/, 'Thunderbolts*'],
  [/Echo Valley/, 'Echo Valley'],
  [/^Wednesday season 2/, 'Wednesday'],
  [/Emilia Pérez/, 'Emilia Pérez'],
  [/^Only Murders in the Building/, 'Only Murders in the Building'],
  [/^Beetlejuice Beetlejuice/, 'Beetlejuice Beetlejuice'],
  [/^Challengers press/, 'Challengers'],
  [/^Christy press/, 'Christy'],
  [/^The Housemaid press/, 'The Housemaid'],
  [/^Immaculate press/, 'Immaculate'],
  [/^The Fear of 13 press/, 'The Fear of 13'],
  [/^His & Hers screening/, 'His & Hers'],
  [/^Dune: Part Three/, 'Dune: Part Three'],
  [/^Wicked /, 'Wicked'],
  [/^Focker In-Law/, 'Focker In-Law'],
  [/^Ballerina /, 'Ballerina'],
  [/^Mother Mary press/, 'Mother Mary'],
  [/^The Idea of You/, 'The Idea of You'],
  [/^The Morning Show/, 'The Morning Show'],
  [/^Enola Holmes 3/, 'Enola Holmes 3'],
  [/^The Bride! /, 'The Bride!'],
  [/^The Gallerist premiere/, 'The Gallerist'],
];
let n = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const file = path.join(dir, f);
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const a of Array.isArray(d) ? d : d.appearances) {
    const hit = PROJECTS.find(([re]) => re.test(a.event));
    if (hit) { a.tour = hit[1]; n++; } else delete a.tour;
  }
  fs.writeFileSync(file, `${JSON.stringify(d, null, 2)}\n`);
}
console.log(`${n} appearances tagged.`);
