#!/usr/bin/env node
// One-off: fixes from the Grok site review (Dec 12, 2026), each rechecked against its source page
// with the honest User-Agent before it was written here. Every fix must match exactly one piece.
//   node scripts/fixes/2026-12-12-grok-review.js
// Already applied on Dec 12, 2026 and kept as a record: a second run stops at the first fix, because
// the pieces it looks for have been renamed or removed.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '../..');
const ON = '2026-12-12';
const files = new Map();
const load = (f) => {
  if (!files.has(f)) files.set(f, JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8')));
  return files.get(f);
};
const looksOf = (f) => {
  const d = load(f);
  if (f.startsWith('titles/')) return d.looks;
  return Array.isArray(d) ? d : d.appearances;
};
function find(f, brand, name) {
  const hits = [];
  for (const l of looksOf(f)) (l.items || []).forEach((it, i) => {
    if (brand.test(it.brand || '') && name.test(it.name || '')) hits.push({ look: l, it, i });
  });
  if (hits.length !== 1) throw new Error(`${f} ${brand} ${name}: ${hits.length} matches`);
  return hits[0];
}
const unlink = (it) => { it.product_url = null; it.alt_urls = []; delete it.color_sold_out; delete it.product_url_from; };
const fix = (f, brand, name, patch) => { const { it } = find(f, brand, name); patch(it); it.checked_on = ON; it.checked_by = 'human'; };
const drop = (f, brand, name) => { const { look, i } = find(f, brand, name); look.items.splice(i, 1); };

// --- Euphoria S3: RUSSH's text says only "a Frankie's Bikinis set"; the style names and the Rosewater
// print are in its shop links (Australian Revolve). Revolve US refuses scripts; Frankies' US store has no
// Cola top in Rosewater. One piece, unlinked, no episode (RUSSH doesn't give one).
drop('titles/euphoria.json', /^Frankies/, /^Ghaia Bikini Bottom$/);
fix('titles/euphoria.json', /^Frankies/, /^Cola Bikini Top$/, (it) => {
  unlink(it); it.name = 'Bikini set'; it.color = null; it.price = null; it.photo = false;
  it.source_quote = "This time, it's a Frankie's Bikinis set, and vintage Dior sunglasses.";
  it.source_note = 'RUSSH (Kirsty Thatcher), May 27, 2026, Cassie section. The Cola top and Ghaia bottom in Rosewater Print are named only in its shop links, which go to Revolve Australia.';
});
// Euphoria S2E3: Who What Wear names the Whistles boot only in a product box ("Shop Cassie's exact boots").
drop('titles/euphoria.json', /^Whistles$/, /Dahlia/);

// --- Sadie Sink: Prada's US site has no page for the pump (the Canadian page was linked).
fix('appearances/sadie-sink.json', /^Prada$/, /Patent Leather Slingback/, (it) => {
  unlink(it); it.link_status = 'sold_out';
  it.source_quote = "Prada patent leather slingback pumps in red, which are sold out on the brand's website but retailed for $1,200.";
});

// --- Millie Bobby Brown: Manière De Voir's own pages are in GBP; Nordstrom (US) carries the same name.
// Nordstrom answers scripts with a bot check, so it is marked for a browser check.
fix('appearances/millie-bobby-brown.json', /^Mani/, /Martine/, (it) => {
  it.product_url = 'https://www.nordstrom.com/s/martine-pointelle-knit-bardot-jumpsuit-with-belt/8880641';
  it.alt_urls = []; it.link_status = 'unchecked_blocked'; it.checked_by = 'human';
  it.source_quote = 'For her talk show visit, Brown chose a black pointelle catsuit from Manière De Voir, which featured a chunky leather belt';
});
// Footwear News hedges ("appeared to be wearing").
drop('appearances/millie-bobby-brown.json', /^Schutz$/, /Roslyn/);

// --- Reese Witherspoon
fix('appearances/reese-witherspoon.json', /^DeMellier$/, /Midi New York/, (it) => {
  unlink(it); it.name = 'Midi New York'; it.color = null; it.photo = false;
  it.source_quote = "clutching a $595 DeMellier London tote bag ... The label's Midi New York bag was designed with triangular folds on each side";
  it.source_note = 'AOL Shopping (Korin Miller), Sep 18, 2025, an AOL original. The text gives no color; only its link points to the black version.';
});
fix('appearances/reese-witherspoon.json', /^Victoria Beckham$/, /Eve Midi/, (it) => {
  unlink(it); it.name = 'Eve midi dress'; it.link_status = 'sold_out';
  it.source_quote = 'Reese stunned in the Eve midi dress by Victoria Beckham for her final day on tour. Opting for the rich, fig colourway of this woollen midi';
  it.source_note = "Woman & Home, Nov 2025. Victoria Beckham's fig page now redirects to the black dress, which is gone too.";
});

// --- Lily Collins, Emily in Paris
fix('titles/emily-in-paris.json', /^Possery$/, /Sabadell/, (it) => {
  unlink(it); it.name = 'Sabadell Waxy leather jacket'; it.color = 'Yellow'; it.price = null; it.photo = false; it.status = 'identified';
  it.source_quote = 'Lily Collins, a.k.a. Emily Cooper, rocks the Sabadell Waxy leather jacket by Parisian brand Possery.';
  it.source_note = "FashionUnited (Julia Garel), Aug 23, 2024. W Magazine (June 5, 2024) places 'a yellow wax jacket from Possery' in the all-yellow look. Possery's own shop prices in euros.";
});
fix('titles/emily-in-paris.json', /^Ozias$/, /Panther/, (it) => {
  unlink(it); it.name = 'Fur-lined shoulder bag'; it.price = null; it.photo = false;
  it.source = 'https://www.wmagazine.com/culture/emily-in-paris-season-4-fashion-style-where-to-find';
  it.source_quote = 'Emily wears a Miu Miu red leather jacket, floral black and white tie, checked shirt from Ralph Lauren spring 2014, and a fur-lined shoulder bag from Ozias.';
  it.source_note = "W Magazine (Carolyn Twersky Winkler), June 5, 2024. Marie Claire UK (Aug 2024) calls it 'a black Ozias handbag'. RUSSH links The Panther, but its text says only 'Ozias bag', and Ozias's shop is in euros.";
});
fix('titles/emily-in-paris.json', /^Vassilis Zoulias$/, /Vertigo/, (it) => {
  unlink(it); it.name = 'Cape'; it.color = null; it.price = null; it.photo = false;
  it.source_quote = 'Emily wears a detailed outfit full of patterns and color — a Marie Katrantzou dress, Vassilis Zoulias cape, brown Scorpios boots and a checkered hat from Shein';
  it.source_note = "Variety (Wyatte Grantham-Philips), Feb 19, 2022. Bustle (Dec 2021) calls it a 'Vassilis Zoulias jacket'. Variety's link goes to the brand's Vertigo short jacket, but the text says cape.";
});

// --- Emily Blunt: Hello! names 'DiorPacific cat-eye sunglasses' but links the B4I and then describes the B1U.
fix('titles/the-devil-wears-prada-2.json', /^Dior$/, /DiorPacific B4I/, (it) => {
  unlink(it); it.name = 'DiorPacific sunglasses'; it.photo = false;
  it.source_note = "Hello! (Leanne Bayley), Nov 2025, names DiorPacific sunglasses in this scene; it links the B4I but describes the B1U, so the model is unclear. Harper's Bazaar (Jul 2025) describes black oval shades.";
});

// --- Anne Hathaway
fix('appearances/anne-hathaway.json', /^Simkhai$/, /Kelso/, (it) => {
  unlink(it); it.name = 'Mesh midi skirt'; it.photo = false;
  it.source_quote = 'Hathaway opted for a particularly summer-ready turquoise set from Simkhai. The A-lister paired a semi-sheer ribbed tank top with a matching mesh midi skirt adorned with sculptural ruffles at the hem.';
});
fix('appearances/anne-hathaway.json', /^Simkhai$/, /Oakley/, (it) => {
  unlink(it); it.name = 'Semi-sheer ribbed tank top'; it.photo = false;
  it.source_quote = 'The A-lister paired a semi-sheer ribbed tank top with a matching mesh midi skirt';
});
fix('appearances/anne-hathaway.json', /^Aquazzura$/, /Botanica/, (it) => {
  it.name = 'Botanica Heeled Sandals';
  it.source_quote = 'And her Aquazzura Botanica Heeled Sandals ($1220) couldn\'t be cuter.';
  it.source_note = "Who What Wear (Erin Fitzpatrick), Jul 29, 2026. The color is from Marie Claire's text: 'Aquazzura designed her peony pink pair, which featured 3-D fruit and ladybug appliqués'.";
});
fix('appearances/anne-hathaway.json', /^Stella McCartney$/, /High Summer Hybrid/, (it) => {
  unlink(it); it.name = 'T-shirt'; it.photo = false;
  it.source_quote = 'Erin Walsh, dressed Hathaway in a skirt set from Stella McCartney, starting with an unconventional summer tee.';
  it.source_note = "Marie Claire, Jul 2026. Its link went to a store in Oman, and the text doesn't name the style.";
});
fix('appearances/anne-hathaway.json', /^Bulgari$/, /Serpenti Cuore 1968/, (it) => { unlink(it); });
fix('appearances/anne-hathaway.json', /^Bulgari$/, /Serpenti Tubogas Watch/, (it) => { unlink(it); });
fix('appearances/anne-hathaway.json', /^Bulgari$/, /Serpenti Viper Bracelet/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/en-ca|en-int/.test(u)); });
fix('appearances/anne-hathaway.json', /^Bulgari$/, /Fiorever Ring/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/en-ca|en-int/.test(u)); it.price = null; });
fix('titles/the-devil-wears-prada-2.json', /^Gabriela Hearst$/, /Niki/, (it) => { unlink(it); it.price = null; });

// --- Margot Robbie
fix('appearances/margot-robbie.json', /^Khaite$/, /Clive/, (it) => {
  it.name = 'Clive boots';
  it.source_quote = "Robbie upped the edge of her dress by pairing it with Khaite's Clive boots, a pointed-toe style";
});
fix('appearances/margot-robbie.json', /^Khaite$/, /Loulou/, (it) => {
  unlink(it); it.name = 'Loulou sandals'; it.color = null; it.photo = false;
  it.source_quote = "She completed the outfit with Khaite's brown Loulou strappy sandals.";
  it.source_note = "Who What Wear, Sep 2025, says brown; Coveteur says black strappy heeled sandals for the same look, so the color is left open and the piece is not linked.";
});

// --- Meryl Streep: INSTORE's text for this look says white gold; the yellow gold is the camel-coat scene.
fix('titles/the-devil-wears-prada-2.json', /^Briony Raymond$/, /^Slim Sloan Diamond Ring$/, (it) => {
  it.color = 'White gold'; it.photo = false;
  it.source_quote = 'With a purple shirt, leather skirt and camel coat, Streep wears ... a Briony Raymond white gold Slim Sloan Diamond Ring.';
});

// --- Jessie Buckley: text says dark wash, the link was the black rigid version.
fix('appearances/jessie-buckley.json', /^Proenza Schouler$/, /Fontana/, (it) => {
  unlink(it); it.name = 'Fontana jean'; it.color = 'Dark wash'; it.price = null; it.photo = false;
  it.source_quote = 'the Fontana jean by Proenza Schouler, her dark wash denim beautifully contrasted the rich teal of her knitwear';
  it.source_note = 'Woman & Home (Charlie Elizabeth Culverhouse), Mar 2026. Its link goes to the Black Rigid version, which conflicts with the dark wash in its text.';
});

// --- Ariana Grande: the credit line links this exact pump; no color in the text.
fix('appearances/ariana-grande.json', /^Valentino/, /Bowow/, (it) => {
  it.name = 'Bowow Pumps'; it.color = null; it.photo = false;
  it.source_quote = 'On Ariana Grande: Valentino Bowow Pumps ($1050)';
});

// --- Lily Collins, Paley Museum: text says the mules echo the dress's darker accents; we linked silver.
fix('appearances/lily-collins.json', /^Gianvito Rossi$/, /Sofia/, (it) => {
  unlink(it); it.name = 'Sofia mules'; it.color = null; it.price = null; it.photo = false;
  it.source_quote = 'Sheer black tights and Gianvito Rossi Sofia mules grounded the dress, echoing its darker accents';
});
fix('appearances/lily-collins.json', /^Souliers Martinez$/, /Flamenca/, (it) => { unlink(it); it.price = null; });
fix('appearances/lily-collins.json', /^Ilkyaz Ozel$/, /Antoinette/, (it) => { unlink(it); it.price = null; });
for (const n of [/Aristea/, /Jale/, /Tesoro/]) fix('titles/emily-in-paris.json', /^Ottoman Hands$/, n, (it) => { unlink(it); it.price = null; });

// --- Tessa Thompson: FWRD shows it sold out ($394); the text says multicolor.
fix('titles/his-and-hers.json', /^&Daughter$/, /Argyle Slouch/, (it) => {
  it.color = 'Multicolor'; it.photo = false; it.link_status = 'sold_out';
  it.source_quote = "Anna stays elevated in vibrant knits, like a vintage red-and-blue striped Ralph Lauren Polo sweater and a multicolor argyle crewneck by &Daughter";
});

// --- Sydney Sweeney: Bustle's text gives black for both Arcadie bags. GMA: use the Saks page Bustle links.
fix('appearances/sydney-sweeney.json', /^Miu Miu$/, /Arcadie Leather Top-Handle/, (it) => {
  it.product_url = 'https://www.saksfifthavenue.com/product/miu-miu-arcadie-leather-top-handle-bag-0400023025622.html';
  it.alt_urls = ['https://www.selfridges.com/US/en/product/miu-miu-arcadie-leather-top-handle-bag_R04536720/'];
  it.source_quote = 'For her latest outing, she chose the Arcadie in smooth black leather. It could be yours — for the small, small price of $3,050.';
});
fix('appearances/sydney-sweeney.json', /^Miu Miu$/, /^Arcadie matelassé nappa leather bag$/, (it) => {
  it.source_quote = "She completed her look by carrying Miu Miu's viral Arcadie bag in a black leather finish with gold hardware, which retails for $3,200.";
});
fix('appearances/sydney-sweeney.json', /^Miu Miu$/, /Miu Regard sunglasses/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/levelshoes\.com/.test(u)); });
fix('titles/the-housemaid.json', /^Homebodii$/, /Sian Robe/, (it) => { unlink(it); it.price = null; });

// --- Ana de Armas: Marie Claire's text says only '$98 satin bra from Fleur du Mal'.
fix('appearances/ana-de-armas.json', /^Fleur du Mal$/, /Luxe Triangle/, (it) => {
  unlink(it); it.name = 'Satin bra'; it.color = null; it.price = '$98 (May 2025)'; it.photo = false;
  it.source_quote = 'She wore an ivory lace jacket from Celine, layered over a $98 satin bra from Fleur du Mal.';
  it.source_note = 'Marie Claire, May 2025. The style name (Luxe Triangle Bra) is only in its link.';
});

// --- Ella Bright: the Neelam name is only in Marie Claire's product box.
fix('appearances/ella-bright.json', /^Emilia Wickstead$/, /Neelam/, (it) => {
  unlink(it); it.name = 'Moiré dress'; it.color = 'Lemon yellow'; it.photo = false;
  it.source_quote = "Croysdill sourced Emilia Wickstead ... for a fitted, four-figure style sculpted from silky-smooth moiré fabric.";
  it.source_note = "Marie Claire US (Meguire Hennes), May 22, 2026 ('Ella Bright Is an It Girl to Watch in the Lemon Yellow Color Trend'). The Neelam Dress is named only in its product box.";
});

// --- Kristen Bell: euro prices beside US pages.
fix('titles/nobody-wants-this.json', /^& ?Daughter$/, /Ada Crewneck/, (it) => { it.price = null; });
fix('titles/nobody-wants-this.json', /^Sézane$/, /Farrow/, (it) => { it.price = null; });
for (const n of [/Eiza/, /Rebecca/]) fix('titles/nobody-wants-this.json', /^Violante Nessi$/, n, (it) => { unlink(it); it.price = null; });

// --- Jenna Ortega: Simone Jewels prices in Singapore dollars.
fix('appearances/jenna-ortega.json', /^Simone/, /Tomo/, (it) => { unlink(it); it.price = null; });

// --- Backup links on other countries' stores.
fix('appearances/zendaya.json', /^Cartier$/, /Clash de Cartier Ring/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/en-lu/.test(u)); });
fix('appearances/inde-navarrette.json', /Tiffany/, /Wings Wide Ring/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/international\.tiffany/.test(u)); });
fix('appearances/inde-navarrette.json', /adidas/i, /Vista Wind/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/unisportstore/.test(u)); });
fix('appearances/millie-bobby-brown.json', /^Tiger Mist$/, /Octavia/, (it) => { it.alt_urls = (it.alt_urls || []).filter((u) => !/tigermist\.com/.test(u)); });


// --- Instagram embeds: publication accounts carry agency, studio or
// photographer images; the other two were tied to their looks by eye, not by caption or source.
{
  const REJECT = {
    DVs3JDMDH2w: 'publication account (@voguefrance)',
    DWiBGn0lJAH: 'publication account (@whowhatwear); photos credited to the studio',
    DgYw4l8BWtR: 'publication account (@instylemagazine)',
    DOeQozljCVA: 'publication account (@britishvogue)',
    'De-bioQI1yw': 'publication account (@thesetsetofficial); show footage',
    DMYRV53pNPn: "caption ('#dwp2') doesn't tie it to this scene; matched by eye",
    'DAg2BCaT-az': 'general BTS carousel opening on a studio still; matched by eye',
  };
  const pp = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/people-photos.json'), 'utf8'));
  const codeOf = (u) => (String(u || '').match(/\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/) || [])[1];
  let n = 0;
  for (const dir of ['titles', 'appearances']) for (const f of fs.readdirSync(path.join(ROOT, 'data', dir)).filter((x) => x.endsWith('.json'))) {
    const file = `${dir}/${f}`;
    for (const l of looksOf(file)) if (REJECT[codeOf(l.instagram)]) { delete l.instagram; n++; }
  }
  for (const [u, v] of Object.entries(pp.instagram)) if (REJECT[codeOf(u)]) { v.ok = false; v.rejected = REJECT[codeOf(u)]; v.rejected_on = ON; }
  fs.writeFileSync(path.join(ROOT, 'data/people-photos.json'), JSON.stringify(pp, null, 2) + '\n');
  console.log(`Removed ${n} embeds from looks; marked ${Object.keys(REJECT).length} rejected.`);
}
for (const [f, d] of files) fs.writeFileSync(path.join(ROOT, 'data', f), JSON.stringify(d, null, 2) + '\n');
console.log(`Wrote ${files.size} files.`);
