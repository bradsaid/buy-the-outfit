#!/usr/bin/env node
// One-off (Dec 12, 2026): the pieces scripts/quote-sources.js couldn't quote on its own. Each quote
// below was copied from the piece's own source page (honest User-Agent, cached in reports/cache/).
//   node scripts/fixes/2026-12-12-quotes.js
// Rule applied: the piece takes the source's words. When the source doesn't name the model we link
// to, the piece is renamed to what the source says and unlinked; the old link is kept in
// candidate_url (not shown on the site) for a person to confirm. When the source names the model,
// the link stays.
// Already applied on Dec 12, 2026 and kept as a record: a second run stops at the first fix.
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
  // Same name twice (two events): the one this file fixes is the one without a quote yet.
  if (hits.length > 1 && hits.filter((h) => !h.it.source_quote).length === 1) return hits.find((h) => !h.it.source_quote);
  if (hits.length !== 1) throw new Error(`${f} ${brand} ${name}: ${hits.length} matches`);
  return hits[0];
}
const stamp = (it) => { it.checked_on = ON; it.checked_by = 'human'; };
// Keep the link: the source names the model.
const keep = (f, brand, name, patch) => { const { it } = find(f, brand, name); Object.assign(it, patch); stamp(it); };
// The source doesn't name the model: use its words, unlink, keep the old link for a person to check.
const words = (f, brand, name, patch) => {
  const { it } = find(f, brand, name);
  if (it.product_url) it.candidate_url = it.product_url;
  it.product_url = null; it.alt_urls = []; it.price = null;
  delete it.color_sold_out; delete it.product_url_from; delete it.link_status;
  Object.assign(it, patch); stamp(it);
};
// Named only in a shop box or a store's product list: not a source for the piece.
const drop = (f, brand, name) => { const { look, i } = find(f, brand, name); look.items.splice(i, 1); };

const T = (s) => `titles/${s}.json`;
const A = (s) => `appearances/${s}.json`;

// ---------- titles
words(T('anyone-but-you'), /^$/, /^Off-the-shoulder silk gown/, { name: 'Custom-made blue dress',
  source_quote: "If you've been obsessing over Sydney Sweeney's iconic blue dress, you might be disappointed to know that the dress was custom-made by the film's costume designer Amelia Gebler." });
words(T('beetlejuice-beetlejuice'), /^$/, /^Marie Curie costume gown$/, {
  source_quote: 'Nowhere is that more clear than when Astrid opts for a Marie Curie costume for Halloween. Atwood wanted the silver gown, featuring a high neck and full skirt, to have a “radiation vibe to” as a nod to the scientist’s most notable invention.' });
words(T('blonde'), /^$/, /^Fake jewelry$/, {
  source_quote: 'What brands did you use, or was the jewelry custom-made? … He had a collection of bits and pieces some belonging to Catherine Denueve—it was beautiful in quality and most importantly fake, so no armed guard!' });
words(T('challengers'), /^Adidas$/, /^Tennis dress$/, {
  source_quote: 'This is reflected in her meticulously put-together clothing choices as the then 18-year-old seamlessly goes from sporting a spotless white Adidas tennis dress for a junior championship match to a jacquard blue evening dress with black tulle detailing to celebrate her win.' });
words(T('challengers'), /^Loewe$/, /I Told Ya/, { name: "'I Told Ya' tee", source_where: 'heading',
  source_quote: 'Where to Buy Zendaya\'s Loewe "I Told Ya" Tee in \'Challengers\'' });
words(T('emily-in-paris'), /^$/, /^Feathered coat$/, { name: 'Feathered frock',
  source_quote: 'She had the feathered frock dyed the same colors as the dress Emily was wearing underneath — pink and red.' });
words(T('emily-in-paris'), /^Peter & James/, /^Butterfly backpack$/, {
  source_quote: 'Her red Peter and James Atelier butterfly backpack makes a symbolic statement behind her.' });
words(T('emily-in-paris'), /^Fendi$/, /^Baguette-style bag/, { name: 'Baguette (a replica made for the show)',
  source_quote: 'To show that her love for the Italian institution runs deep, Emily takes her beloved Fendi Baguette , an heirloom she inherited from her grandma, to a meeting with the brand. … When creator Darren Star asked costume designer Marylin Fitoussi to design the fake Baguette, she initially declined the request.' });
words(T('emily-in-paris'), /^Stine Goya$/, /^Polka-dot set/, { name: 'Custom XXL polka-dot print',
  source_quote: 'I called Stine Goya, who was unexpected because she’s not an Italian brand, but I also like to put a spotlight on Danish and Swedish designers. … So she did this XXL polka dot print custom-made for Lily, because I wanted to keep it romantic with the shape, but very powerful, and having a different scale of polka dots.' });
words(T('emily-in-paris'), /^Marine Serre$/, /^Sheer patterned/, { name: 'Sheer long-sleeved top, Fall/Winter 2024',
  source_quote: "Collins, 36, showcased her ensemble that was nothing short of a Parisian daydream, rocking a red sheer long-sleeved top with an intricate pattern and skirt with a striking bubble hem silhouette from Marine Serre's Fall/Winter 2024 collection." });
// Ottoman Hands: the Aristea page says only "As worn by Lily Collins on Netflix's Emily in Paris";
// Tesoro appears only in HELLO!'s shop list. Both were already unlinked (GBP store).
drop(T('emily-in-paris'), /^Ottoman Hands$/, /^Aristea/);
drop(T('emily-in-paris'), /^Ottoman Hands$/, /^Tesoro/);

words(T('euphoria'), /^House of CB$/, /^Ella mini dress/, { name: 'Dress',
  source_quote: 'OTTENBERG: Who makes Cassie’s dress? BIVENS: House of CB.' });
words(T('euphoria'), /^Frankies/, /^Gemma Wrap/, { name: 'Cutout one-piece',
  source_quote: 'In the viral pool scene from Season 2 of Euphoria , Sweeney donned a pink cutout one-piece from Frankies Bikinis.' });
words(T('euphoria'), /^Wiederhoeft$/, /^Custom wedding gown/, { name: 'Custom dress',
  source_quote: 'First, we have to talk about the dress. Who made it? That was a custom design between Jackson Wiederhoeft and me.' });
words(T('euphoria'), /^Converse$/, /^Sneakers$/, { name: 'Signature Converse',
  source_quote: 'At the wedding, Rue arrives with Jules in a men\'s 1950s suit paired with a vintage shirt and her signature Converse.' });
words(T('euphoria'), /^437$/, /Kenzie/, { name: 'Tie-front bikini',
  source_quote: 'In a poolside scene from episode 3 of Euphoria Season 2, Sweeney wore a pastel pink, tie-front bikini from 437.' });
words(T('euphoria'), /^$/, /inverted-pleat mini skirt/, { name: 'Matching floral inverted-pleat minidress',
  source_quote: 'While trying to impress her love interest, Cassie is confronted by her friends in the school bathroom who question her over-the-top Dolly Parton-inspired blue gingham and puff-sleeve wrap-top and matching floral, inverted-pleat minidress, which were designed in collaboration with and custom-built by …' });
words(T('euphoria'), /^Dior$/, /^Butterfly sunglasses$/, { name: 'Vintage sunglasses',
  source_quote: "This time, it's a Frankie's Bikinis set, and vintage Dior sunglasses." });
keep(T('euphoria'), /^Peels$/, /^Z Jacket$/, { name: 'Z Jacket with custom embroidery', source_where: 'heading',
  source_quote: 'Rue — Peels NYC Z Jacket With Custom Embroidery … Rue is almost always wearing some hard-to-find vintage piece, so we were surprised to see her wearing this custom embroidery jacket from Peels NYC from the label’s Fall-Winter 2021 season.' });
words(T('euphoria'), /^Saint Michael x/, /^Safari Jacket$/, { brand: 'Saint Michael', name: 'Jacket', color: 'Multicolor',
  source_quote: "When we get re-acquainted with her on a drug mule mission in outback Mexico, she's wearing this multicoloured jacket by Saint Michael." });

words(T('his-and-hers'), /^Khaite$/, /Axel Belt/, { name: 'Python belt',
  source_quote: 'Anna also cinches the waist of her Cos trenchcoat—nodding toward her detective skills—with a Khaite python belt .' });
words(T('his-and-hers'), /^Khaite$/, /^Benson/, { name: 'Jeans',
  source_quote: 'Anna’s dressed for battle in dark-wash Khaite jeans and foreboding reds: a wine-hued, ‘80s-referential, and belted and cinched leather jacket and persimmon Sandy Liang sweater.' });

words(T('malcolm-and-marie'), /^Wolford$/, /Back Seam Tights/, { name: 'Back-seam tights',
  source_quote: 'Halfway through the film, Zendaya trades her red carpet look — which delightfully includes a pair of Wolford tights with a back seam that get their own scene — for white underwear and a sheer tank top' });
words(T('malcolm-and-marie'), /^Aerie$/, /No BS Tank/, { name: 'Ribbed tank',
  source_quote: 'The style that they landed on is refreshingly attainable, a ribbed tank from Aerie .' });

// Christie's lot 6385181 describes all four pieces in one line.
const LOT = "Navy silk satin 'Alexandra' gown with plunging neckline, cross over strap and two front leg slits, Jimmy Choo 'Vivien' blue liquid velvet clutch bag with 'deco' crystal detail, Aquazzura silver strappy sandals and blue velvet ammunition garter designed and made by the costume department";
for (const [b, n] of [[/^Michael Lo Sordo$/, /^Alexandra gown$/], [/^Jimmy Choo$/, /^Vivien clutch/], [/^Aquazzura$/, /^Strappy sandals$/], [/^$/, /ammunition garter/]]) {
  words(T('no-time-to-die'), b, n, { source_quote: b.source === '^Michael Lo Sordo$' ? `A MICHAEL LO SORDO 'ALEXANDRA' GOWN, WORN BY ANA DE ARMAS AS PALOMA IN NO TIME TO DIE. ${LOT}` : LOT });
}

words(T('nobody-wants-this'), /^Abercrombie/, /Foldover Bodysuit/, { name: 'Off-the-shoulder bodysuit',
  source_quote: 'Underneath it, she wears an off-the-shoulder black bodysuit from Abercrombie & Fitch and black jeans with a Khaite Bambi belt for a high-low, mob-wife-coded look that does all the talking for her.' });
words(T('nobody-wants-this'), /^$/, /^Cropped fuzzy cardigan$/, { name: 'Cropped vintage cardigan',
  source_quote: 'That cardigan was something vintage that we found, and we customized it for Joanne by cropping it and re-cutting it to fit in that very cool kind of effortless slouchy way.' });
keep(T('nobody-wants-this'), /^Adina Reyter$/, /^Groovy/, { name: "Groovy Diamond Initial Charm Necklace ('J')",
  source_quote: 'Joanne has a penchant for luxury, as the exact initial necklace she wears is Adina Reyter’s Groovy Diamond initial charm necklace , which has a price tag of $1,598.' });
words(T('nobody-wants-this'), /^& Daughter$/, /^Ada Crewneck/, { name: 'Crewneck wool cardigan',
  source_quote: 'While supporting Noah, played by Adam Brody, at a basketball game, Joanne dons a green crewneck wool cardigan by luxe knitwear label & Daughter (the cardigan in question was altered for Kristen Bell).' });
words(T('nobody-wants-this'), /^Khaite$/, /^Davin/, { name: 'Sweater',
  source_quote: 'Fun fact: Joanne wore this Khaite sweater months before Emma Stone did.' });
words(T('nobody-wants-this'), /^Adina Reyter$/, /Rolo/, { name: 'Bracelet',
  source_quote: 'Kristen Bell wearing an Adina Reyter bracelet and a buttery Khaite knit.', source_where: 'caption' });
keep(T('nobody-wants-this'), /^Jennifer Meyer$/, /Nameplate/, { name: 'Engravable nameplate necklace',
  source_quote: "Meanwhile, the Jennifer Meyer engravable nameplate she's gifted from beau Noah comes in at a cool $1,550." });
words(T('nobody-wants-this'), /^Arma$/, /Mietta/, { name: 'Leopard-print coat',
  source_quote: "Joanne doesn't think much of it, rolling out of bed and straight into an oversized sweatsuit and a leopard-print coat from the Amsterdam-based brand Arma ." });
keep(T('nobody-wants-this'), /^SPANX$/, /Sports Bra/, { name: 'Medium Impact Sports Bra',
  source_quote: "Joanne wears the SPANX Medium Impact Sports Bra and matching SPANX Booty Boost 7/8 Leggings in the brand's deep cove blue." });
// Grazia UK names these only in its shop list ("Violante Nessi, Eiza Top").
drop(T('nobody-wants-this'), /^Violante Nessi$/, /^Eiza/);
drop(T('nobody-wants-this'), /^Violante Nessi$/, /^Rebecca/);

keep(T('obsession'), /^Princess Polly$/, /^Cielo/, { brand_in_link: 'https://us.princesspolly.com/products/cielo-mesh-halter-top-red-zebra',
  source_quote: 'This is the exact Cielo Mesh Halter Top Nikki wears in the scene, and it’ll set you back $49.' });

words(T('only-murders-in-the-building'), /^Jacquemus$/, /^Liamo/, { name: 'Cropped linen jacket',
  source_quote: 'Skeptical, the New Yorker armored up in her most professional “classic Mabel” version of a suit: a khaki Jacquemus cropped linen jacket and pleated Aritiza mini-skirt' });
words(T('only-murders-in-the-building'), /^Rixo$/, /^Milly/, { name: 'Patchwork coat', link_status: 'sold_out', source_where: 'heading',
  hedge_ok: '"similar" is about a different coat on sale now; the coat she wore is named as Rixo',
  source_quote: 'An Amazing Patchwork Coat We know Mabel loves a good fall coat, and this might be her best one yet. While the exact match from Rixo is sold out, the brand has a similar version for sale this season.' });
words(T('only-murders-in-the-building'), /^Alice \+ Olivia$/, /^Nevada/, { name: 'Two-tone coat',
  source_quote: 'Mabel wraps her vibrant top with a two-tone coat by Alice & Olivia , a clever spin on the classic trench.' });
words(T('only-murders-in-the-building'), /^Retrof/, /^Aura/, { name: 'Strapless metallic minidress',
  source_quote: 'She wears a strapless metallic minidress by Retrofête, which you can shop below.' });

keep(T('the-devil-wears-prada-2'), /^Coach$/, /^Empire Carryall/, { name: 'Empire 34 bag',
  source_quote: 'Presumably dressed for a funeral, Hathaway sported a pintucked maxi from Khaite, styled with tailored black coat, slingback heels and the Coach Empire Caryall 34 bag.' });
words(T('the-devil-wears-prada-2'), /^Gabriela Hearst$/, /^Niki/, { name: 'Patchwork dress',
  source_quote: 'By the looks of it, Andy was catching the Jitney to the Hamptons while wearing this rainbow of a Gabriela Hearst dress in a colorful patchwork pattern.' });
words(T('the-devil-wears-prada-2'), /^Fendi$/, /^Basket Forty8$/, { name: 'Mesh tote bag',
  source_quote: 'For luggage, she went with a navy suitcase, her “Runway” garment bag, and a plastic mesh tote bag from Fendi.' });
words(T('the-devil-wears-prada-2'), /^Jemma Wynne$/, /^Forme/, { name: 'Forme toggle necklace',
  source_quote: 'Piece of the Week: Jemma Wynne’s ‘Forme’ Necklace Anne Hathaway was seen wearing the toggle necklace three times while filming scenes for “The Devil Wears Prada 2.”' });
words(T('the-devil-wears-prada-2'), /^Gabriela Hearst$/, /^Coleridge/, { name: 'Vest',
  source_quote: 'Are you wearing the ... Paris Texas boots? With Gabriela Hearst’s burgundy vest?' });
words(T('the-devil-wears-prada-2'), /^Paris Texas$/, /^Stiletto Boot/, { name: 'Boots',
  source_quote: 'Are you wearing the ... Paris Texas boots?' });
words(T('the-devil-wears-prada-2'), /^Gabriela Hearst$/, /^Andres/, { name: 'Braided heels',
  source_quote: 'Sachs’s skirt, which she paired with braided Gabriela Hearst heels, is from Sacai.' });
words(T('the-devil-wears-prada-2'), /^Toteme$/, /ribbed stretch/, { name: 'Ribbed tank',
  source_quote: 'Her chunky sandals have been teamed with a Toteme ribbed tank and a cool-girl denim maxi skirt.' });
words(T('the-devil-wears-prada-2'), /^Agolde$/, /^Della/, { name: 'Longline denim skirt',
  source_quote: 'The first look at “Andy Sachs 2025,” as Hathaway put it, came from this relaxed outfit featuring a longline denim skirt from Agolde and a white tank top paired with an open black vest.' });
words(T('the-devil-wears-prada-2'), /^Coach$/, /^Striped knit/, { name: 'Custom striped knit',
  source_quote: 'The black and red striped knit is a custom-made piece by Coach, the sunglasses are Dior, and of course, her purse had to be Prada.' });

words(T('the-drama'), /^YMC$/, /^Deadbeat/, { name: 'Barrel-leg jeans',
  source_quote: 'Charlie, in a white oxford shirt, can’t hide his panic and apprehension, while Emma forces a smile in all-black: a boxy YMC sweater, barrel-leg YMC jeans, and her go-to Ralph Lauren flats.' });

const SOLENE = "Some of Sólene's most memorable ensembles include this stunning Dior trench , which she dons when visiting Hayes in New York for the first time, and this satin dress from Acne that she wears while ducking paparazzi at the peak of her and Hayes' romance.";
words(T('the-idea-of-you'), /^Dior$/, /^Trench Coat$/, { name: 'Trench coat', source_quote: SOLENE });
words(T('the-idea-of-you'), /^Acne Studios$/, /^Pleated halter dress$/, { name: 'Satin dress', source_quote: SOLENE });
words(T('the-idea-of-you'), /^Fendi$/, /^Sheer two-piece/, { name: 'Transparent two-piece',
  source_quote: "In her wardrobe, she has these really, easy pieces that she feels hot in, but when she decides to go to New York to visit Hayes at his hotel and she's in that two-piece Fendi transparent ensemble with the trench, she knows that she wants to look and be hot." });
words(T('the-idea-of-you'), /^Ala/, /^Strappy stilettos$/, { name: 'Sky-high shoes',
  source_quote: "There's this Fendi two-piece—that everybody thinks is a dress but is actually two pieces—that she wore under a Dior trench, and she wears it with these sky-high Alaïa shoes." });
// Named only as a product line under the article ("Isabel Marant Lispa Suede Boot").
drop(T('the-idea-of-you'), /^Isabel Marant$/, /^Lispa/);

words(T('the-white-lotus'), /^Frankies/, /^Cash Terry/, { name: 'Floral bathing suit with cutout',
  source_quote: "I saw a lot of chatter online about Olivia's floral bathing suit with the cutout and whether it was from Shein, where did you find that? “ Although I do love Shein for fast fashion, that is the original — it’s from Frankie’s Bikinis ." });

words(T('wednesday'), /^Ala/, /^Dress from the Fall 2021/, { name: 'Fall 2021 dress',
  source_quote: "While the dress may have been vintage on screen, it was actually an Alaïa fall 2021 dress sourced from the brand's shop in London." });
words(T('wednesday'), /^$/, /^Nevermore uniform with hand-printed/, { name: 'Nevermore uniform',
  source_quote: 'AF: Nevermore Academy is built around uniforms, yet every student still feels distinct.' });
words(T('wednesday'), /^$/, /^Gala look/, { name: 'Gala look with sheer eye mask',
  source_quote: 'For the gala, we wanted something very operatic and theatrical. … The idea of it was it was a masked ball. But because Wednesday is someone who steps outside the parameters, we just did the sheer eye mask on her.' });

// ---------- appearances
words(A('anne-hathaway'), /^Prabal Gurung$/, /^Custom halter top/, { name: 'Custom top with crimson silk',
  source_quote: "Her stylist, Erin Walsh, revealed on her Instagram story that Hathaway's look -- a celestial-blue top with vivid crimson silk -- was custom Atelier Prabal Gurung." });
words(A('anne-hathaway'), /^Aquazzura$/, /^Gia Sling/, { name: 'Pumps',
  source_quote: 'To finish dressing up the set, Walsh completed Hathaway’s look with bright pink Aquazzura pumps , plus a gold Serpenti bangle and diamond drop earrings from Bulgari.' });
words(A('anne-hathaway'), /^La Ligne$/, /^Colby/, { name: 'Trousers',
  source_quote: 'The actress layered her simple top and navy La Ligne trousers beneath an open-knit blue Brunello Cucinelli blazer woven with small sequins.' });
words(A('anne-hathaway'), /^Brunello/, /^Net knit blazer$/, { name: 'Open-knit blazer with sequins',
  source_quote: 'The actress layered her simple top and navy La Ligne trousers beneath an open-knit blue Brunello Cucinelli blazer woven with small sequins.' });
keep(A('anne-hathaway'), /^Valentino/, /^Devain/, { name: 'Devain handbag', photo: false,
  source_quote: 'An embroidered green version of Valentino’s Devain handbag smoothly finished her ensemble.' });
words(A('anne-hathaway'), /^Krewe$/, /^Sasha$/, { name: 'Cat-eye sunglasses',
  source_quote: 'Hathaway’s longtime stylist Erin Walsh — who also tapped the actress to write the foreword for her book The Art of Intentional Dressing — gave the Princess Diaries star’s ensemble a cool touch with cat-eye sunglasses from Krewe .' });
{
  // Two pieces share the name; tell them apart by source.
  const both = looksOf(A('anne-hathaway')).flatMap((l) => l.items || []).filter((it) => it.brand === 'Bulgari' && it.name === 'Bvlgari Tubogas Necklace');
  if (both.length !== 2) throw new Error(`Bulgari Tubogas: ${both.length}`);
  for (const it of both) {
    if (/dior-cigale/.test(it.source)) {
      it.candidate_url = it.product_url; it.product_url = null; it.alt_urls = []; it.price = null; delete it.link_status;
      it.name = 'Diamond necklace';
      it.source_quote = 'To finish, the mom-of-three frosted herself in a five-figure, diamond necklace from Bulgari.';
    } else if (/jw-pei/.test(it.source)) {
      it.name = 'Tubogas Necklace';
      it.source_quote = "As brand ambassador, she secured Bulgari's Tubogas Necklace, featuring vertical ribbing and diamond-encrusted Parentesi motifs.";
    } else throw new Error(`Bulgari Tubogas: unexpected source ${it.source}`);
    stamp(it);
  }
}
words(A('anne-hathaway'), /^Schiaparelli$/, /^Fringed Cowboy Shirt$/, { name: 'Button-down with fringe',
  source_quote: "Hathaway was all smiles in a five-figure outfit from Schiaparelli . Elongated fringe atop the button-down 's flat collar and cuffs added movement to her otherwise-sleek skirt set." });
// The pieces quote-sources filled from text that doesn't name the model.
words(A('anne-hathaway'), /^Vivaia$/, /Emeline/, { name: 'Kitten-heeled sandals' });

keep(A('emily-blunt'), /^Jimmy Choo$/, /^Azia/, { name: 'Azia sandals',
  source_quote: "Styled by Jessica Paster, the actress donned a pair of Jimmy Choo's Azia sandals ." });
words(A('florence-pugh'), /^Altuzarra$/, /^Polly Dress$/, { name: 'Tiered dress',
  source_quote: 'Then, Pugh switched into a black Altuzarra dress with a tiered skirt.' });
words(A('inde-navarrette'), /^Ala/, /^Double-slit gown$/, { name: 'Sculptural look',
  source_quote: 'Ayo Edebiri put a polished spin on the going-out top in Chanel, pairing tweed with sleek black trousers, while Navarrette opted for a sculptural, butter-yellow Alaïa look.' });
keep(A('inde-navarrette'), /^Marc Jacobs$/, /^Scene/, { name: 'Scene shoulder bag',
  source_quote: 'Of course, like other guests including Julia Fox and Jemima Kirke, Navarrette toted Jacobs’ newly released Scene bag . The actor’s shoulder bag iteration was crafted in wine-red leather with curved gold hardware, smoothly complementing her outfit’s red tones.' });

keep(A('jenna-ortega'), /^Pomellato$/, /^Nudo/, { name: 'Nudo bracelet',
  source_quote: 'Pomellato Nudo bracelet ($10,300) in 18k rose gold with 2 prasiolites and 38 white diamonds' });
// Gabriel & Co.'s own press page gives the style numbers, which are in the product links.
const GABRIEL = 'Actress Jenna Ortega had a press day for Wednesday Season 2 wearing Gabriel & Co. diamond earrings and a signet ring in 14K White Gold. (Style#: EG13653W45JJ, LR51795W45JJ)';
keep(A('jenna-ortega'), /^Gabriel/, /Three Bar Diamond Stud Earrings/, { name: 'Diamond earrings (style EG13653W45JJ)', source_where: 'brand', source_quote: GABRIEL });
keep(A('jenna-ortega'), /^Gabriel/, /Signet Ring/, { name: 'Signet ring (style LR51795W45JJ)', source_where: 'brand', source_quote: GABRIEL });
keep(A('jenna-ortega'), /^Le Silla$/, /^Uma/, { name: 'Uma slingback pumps',
  source_quote: "Ortega paired an Alexander McQueen Resort 2025 jacket with red leggings from Calzedonia and matching red Le Silla Uma slingback pumps, harkening back to Keaton's memorable burgundy suit worn during the original 1998 film's wedding scene." });

keep(A('kristen-bell'), /^Vivaia$/, /^2-in-1/, { name: "Rita knitted mid-heel boots",
  source_quote: "Her chocolate brown overcoat was perfectly complemented by a pair of knitted boots from Vivaia in the same shade. … The boots, named the 'Rita', are handily a mid-heel height (4.5cm / 1.77inches)" });

words(A('lily-collins'), /^Valentino/, /^Rockstud pumps$/, {
  source_quote: 'Below, charcoal pleated trousers and black Rockstud pumps keep the mood grounded.' });
words(A('lily-collins'), /^Carolina Herrera$/, /^Strapless rhinestone gown/, { name: 'Gown',
  source_quote: "Lily Collins arrived at the King's Trust Celebration in a gold Carolina Herrera gown." });
const YSL1 = 'On Lily Collins : Saint Laurent Laced Romper ($6500), Trench Coat ($4100), shoes, and bag';
const YSL2 = 'On Lily Collins : Saint Laurent Gio Belt ($675), Pencil Skirt ($1050), Cross-Back Bodysuit ($2200), and Lee Slingback Pumps ($1190)';
keep(A('lily-collins'), /^Saint Laurent$/, /^Laced Romper/, { name: 'Laced Romper', source_where: 'credit_line', source_quote: YSL1 });
words(A('lily-collins'), /^Saint Laurent$/, /^Trench Coat in/, { name: 'Trench Coat', source_where: 'credit_line', source_quote: YSL1 });
keep(A('lily-collins'), /^Saint Laurent$/, /^Gio Belt/, { name: 'Gio Belt', source_where: 'credit_line', source_quote: YSL2 });
words(A('lily-collins'), /^Saint Laurent$/, /^Cross-Back Bodysuit/, { name: 'Cross-Back Bodysuit', source_where: 'credit_line', source_quote: YSL2 });
keep(A('lily-collins'), /^Ala/, /^Ballet Flats in Laminated Fishnet$/, {
  source_quote: 'The actress and Calvin Klein campaign star wore Alaïa’s Ballet Flats in Laminated Fishnet — a metallic gold take on the brand’s signature see-through silhouette.' });

const ROW = 'The actress wowed in an all-black ensemble while at a gallery event in London last week, and opted for a fitted jacket and cropped-length trouser combination from The Row.';
words(A('margot-robbie'), /^The Row$/, /^Bastien/, { name: 'Fitted jacket', source_quote: ROW });
words(A('margot-robbie'), /^The Row$/, /^Kalyan/, { name: 'Cropped-length trousers', source_quote: ROW });
keep(A('margot-robbie'), /^Aquazzura$/, /^Love Struck/, { name: 'Love Struck Sandals',
  source_quote: 'Robbie wore the Aquazzura Love Struck Sandals, which are crafted from thin strips of metallic leather in shades of silver, accented with light-catching crystals that create a mirror effect on the heels.' });
keep(A('margot-robbie'), /^Christian Louboutin$/, /^Iriza/, { name: 'Iriza pumps',
  source_quote: 'The actress was able to recreate that moment with a pair of Christian Louboutin’s Iriza pumps on Thursday during a photo call for “A Big Bold Beautiful Journey” at the Corinthia hotel in London.' });

words(A('meryl-streep'), /^Bared/, /^Mino/, { name: 'Heeled boots with silver studs',
  source_quote: 'All eyes were on her footwear, as the Only Murders in the Building star wore an incredibly cool pair of heeled black boots with silver studs by Bared ($399).' });
words(A('meryl-streep'), /^J\.Crew$/, /^Custom cable-knit/, { name: 'Custom sweater',
  source_quote: 'On The Late Show With Stephen Colbert , Streep wore a custom J.Crew sweater in honor of her iconic cerulean monologue from the first film.' });
const SCHIAP = 'Actress Meryl Streep appears in Schiaparelli Ready-To-Wear Fall Winter 2025/26, designed by Daniel Roseberry, to “The Devil Wears Prada 2” Mexico Premiere.';
words(A('meryl-streep'), /^Schiaparelli$/, /^Tooth earrings$/, { name: 'Earrings in the shape of teeth', source_where: 'brand',
  source_quote: `${SCHIAP} … Small gold-plated brass earrings in the shape of teeth.` });
words(A('meryl-streep'), /^Schiaparelli$/, /^Mini Face bag$/, { source_where: 'brand',
  source_quote: `${SCHIAP} … Mini Face bag in black velvet embroidered with a palm tree motif in lamé thread and gold beaded fringe.` });
words(A('meryl-streep'), /^Gigi Burris$/, /^Jeanne/, { name: 'Wide-brimmed straw fedora',
  source_quote: "Ahead of receiving an honorary Palme d'Or at the 77th annual Cannes Film Festival, the star attended a photocall, donning a crisp white crepe pantsuit by Michael Kors Collection with a navy and white Lilysilk Amalfi Stripe Silk Shirt , and an eye-catching wide-brimmed straw fedora by Gigi Burris ." });
words(A('meryl-streep'), /^Prada$/, /^PR 26ZS$/, { name: 'Cat-eye sunglasses',
  source_quote: 'She offset the look with metallic silver Jimmy Choo pumps, glinting hoops by Zameer Kassam, and timeless cat-eye sunglasses by Prada —perfect for the Devil Wears Prada star.' });
words(A('meryl-streep'), /^FOPE$/, /^Gold hoop earrings$/, { name: 'Jewelry' });

keep(A('millie-bobby-brown'), /^Mirror Palais$/, /^Amantes Long Sleeve/, { name: 'Amantes long-sleeve',
  source_quote: 'She looked ready for a romantic, end-of-vacation dinner with her husband, Jake Bongiovi, in the matching Amantes set from Mirror Palais. Both separates were almost completely sheer, starting with an almost sold-out long-sleeve.' });
words(A('millie-bobby-brown'), /^Mirror Palais$/, /^Amantes Lady Length/, { name: 'Amantes knee-length skirt',
  source_quote: 'She looked ready for a romantic, end-of-vacation dinner with her husband, Jake Bongiovi, in the matching Amantes set from Mirror Palais. … Brown coupled her top with the knee-length skirt, which featured the same mesh-and-lace combination.' });

words(A('selena-gomez'), /^Jacquemus$/, /^La Mini Robe/, { name: 'Drapey-sleeve minidress',
  source_quote: 'Also designed by Jacquemus, she wore a black minidress with a drapey sleeve on one side and a much, much shorter suggestion of a sleeve on the other.' });
words(A('selena-gomez'), /^Black Suede Studio$/, /^Brea/, { name: 'Peep-toe mules',
  source_quote: 'She completed the look with peep-toe mules ($298) from Black Suede Studio.' });
words(A('selena-gomez'), /^BaubleBar$/, /^Jaskamal/, { name: 'Earrings',
  source_quote: 'Gomez paired her gown with a simple, middle-parted blow-out and a fresh white manicure, plus a few gold rings along her fingers and a $48 pair of BaubleBar earrings .' });
words(A('selena-gomez'), /^Tiffany/, /Victoria/, { name: 'Diamond drop earrings',
  source_quote: 'Tiffany & Co. rings, bracelets, and $53,000 diamond drop earrings complemented her seemingly simple dress.' });
words(A('selena-gomez'), /^Marli$/, /^Fifth Avenue/, { name: 'Diamond drop earrings',
  source_quote: 'She adorned herself with drop earrings (worth $9,500) and four diamond-clad rings, each sparklier than the rest. Her entire selection — all from Marli — totaled a cool $35,200.' });

const SYD = 'From there, the actress rounded out her look with see-through Calzedonia tights, silver jewels, and pumps by Aleví Milano.';
words(A('sydney-sweeney'), /^Calzedonia$/, /Denier Tights/, { name: 'See-through tights', source_quote: SYD });
words(A('sydney-sweeney'), /^Alev/, /^Ankle-strap pumps$/, { name: 'Pumps', source_quote: SYD });

words(A('tessa-thompson'), /^Christian Louboutin$/, /^Miss Z 100$/, { name: 'Black heels',
  source_quote: 'Among the A-list attendees was Tessa Thompson, who hit the red carpet in sleek black Christian Louboutin heels.' });
{ const { it } = find(A('tessa-thompson'), /^Christian Louboutin$/, /^Black heels$/);
  it.source_note = `${it.source_note || ''} Footwear News names the Miss Z only with "appeared to have opted for", so the piece is unlinked.`.trim(); }

keep(A('zendaya'), /^Christian Louboutin$/, /^Miss Z 120mm/, { name: 'Miss Z pumps',
  source_quote: 'The runway look’s beige leather tie brought a modern edge to the sartorial set, which Roach paired with Christian Louboutin’s white Miss Z pumps and diamond stud earrings.' });
words(A('zendaya'), /^Khaite$/, /^Miles Loafer/, { name: 'Miles loafers',
  source_quote: 'Khaite’s rounded Miles loafers gave the look an easygoing finish, and also marked a departure from Zendaya’s back-to-back stilettos.' });
words(A('zendaya'), /^Tiffany/, /HardWear/, { name: 'Pavé diamond earrings',
  source_quote: 'Instead, $22,800 pavé diamond earrings from Tiffany & Co. met the sparkle quota and then some.' });
words(A('zendaya'), /^St.f.re$/, /^Diamond Sapphire/, { name: 'Diamond and sapphire earrings',
  source_quote: 'Even her accessories felt decidedly method, especially $19,510 diamond and sapphire earrings from Stefere .' });

// Ana de Armas, Blonde: the Travilla dress, in the source's words.
words(T('blonde'), /^$/, /Travilla's white pleated dress/, { name: 'Re-creation of the white dress from The Seven Year Itch' });

for (const [f, d] of files) fs.writeFileSync(path.join(ROOT, 'data', f), `${JSON.stringify(d, null, 2)}\n`);
console.log(`Wrote ${files.size} files.`);
