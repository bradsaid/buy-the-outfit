// Shared by check-research.js and quote-sources.js: how a piece's brand and name are matched
// against the words its source actually uses.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '../..');

const norm = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/&amp;/g, '&').replace(/[’'`]/g, '').replace(/[‐-―]/g, '-').replace(/\s+/g, ' ').trim();

// Other ways sources write a brand.
const BRAND_SPELLINGS = {
  bulgari: ['bvlgari'], 'by malene birger': ['malene birger', 'marlene birger'], 'la doublej': ['le double j', 'la double j'],
  'sa su phi': ['sasuphi'], 'saint laurent': ['ysl', 'yves saint laurent'], mcqueen: ['alexander mcqueen'],
  'alexander mcqueen': ['mcqueen'], 'valentino garavani': ['valentino', 'rockstud'], 'marc jacobs': ['jacobs'], 'alice + olivia': ['alice & olivia', 'alice and olivia'], 'tiffany & co.': ['tiffany'], 'mary katrantzou': ['marie katrantzou'],
  'maison skorpios': ['scorpios', 'skorpios'], '&daughter': ['& daughter', 'and daughter', 'daughter'], 'manolo blahnik': ['manolo'],
  'christian louboutin': ['louboutin'], hermes: ['birkin'], aritzia: ['aritiza'], 'acne studios': ['acne'], 'tiffany & co': ['tiffany'], 'jean paul gaultier': ['gaultier', 'jpg'], 'peter & james atelier': ['peter and james', 'peter & james'], 'louis vuitton': ['lv'], 'dolce & gabbana': ['dolce&gabbana', 'd&g'],
  'l.l.bean': ['l.l. bean', 'll bean', 'l l bean'],
  'maison margiela': ['margiela', 'martin margiela', 'maison martin margiela'],
};
const brandAlts = (brand) => {
  if (!brand) return [];
  const full = norm(brand);
  const b = full.replace(/\s+(new york|paris|london|milano)$/, '').trim();
  const base = [full, b, b.replace(/-/g, ' '), b.replace(/[^a-z0-9 &]/g, ''), b.replace(/ & /g, ' and '), b.replace(/[^a-z0-9]+/g, ' ').trim(), b.replace(/\s+/g, '')];
  if (b.split(' ').length > 1 && b.split(' ')[0].length > 4) base.push(b.split(' ')[0]);
  return [...new Set([...base, ...(BRAND_SPELLINGS[b] || [])].filter((x) => x && x.length > 1))];
};
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Whole words only: "COS" must not match "Costumes".
const hasBrand = (text, brand) => {
  const t = norm(text).replace(/-/g, ' ');
  return brandAlts(brand).some((b) => new RegExp(`(^|[^a-z0-9])${escRe(b)}s?($|[^a-z0-9])`).test(t));
};

// Words that describe any piece: garment, material, cut, size. A name's other words (model names,
// collection names, numbers) are what a source has to say for us to use them.
const GENERIC = new Set(`
a an and the of in with by for on from to x de du la le les en et
dress gown minidress mini midi maxi skirt top tank tee t-shirt tshirt shirt blouse bodysuit corset bustier bra bralette camisole cami
jacket coat trench blazer cape vest waistcoat suit set co-ord coord two-piece jumpsuit romper playsuit overalls
sweater jumper cardigan crewneck turtleneck polo sweatshirt hoodie pullover knit knitwear
pants trousers jeans jean shorts leggings tights socks stockings
shoes shoe boots boot booties bootie pumps pump heels heel sandals sandal mules mule slides slingbacks slingback flats flat loafers loafer sneakers sneaker trainers clogs wedges wedge mary jane janes ballerina ballerinas ballet
bag bags handbag tote clutch purse pouch backpack crossbody shoulder top-handle handle hobo bucket satchel wallet minaudiere
necklace choker pendant chain earrings earring hoops hoop studs stud drops drop ring rings band bracelet bangle cuff watch brooch pin anklet jewelry jewellery
sunglasses glasses shades frames eyewear hat cap beanie beret headband scarf belt gloves tie bow
leather suede silk satin cotton wool cashmere denim lace mesh tulle chiffon organza velvet crepe tweed linen jersey nappa calfskin lambskin kidskin patent metallic sequin sequined sequins crystal crystals pearl pearls diamond diamonds gold silver platinum rose white yellow sterling 18k 14k karat faux fur shearling raffia canvas nylon fabric rib ribbed rigid stretch sheer embroidered embellished printed print pattern striped stripe stripes plaid check checked floral polka dot dots
long short cropped crop oversized slim skinny straight wide leg high low rise waist waisted waistband pleated wrap belted tiered ruffled ruffle fringed fringe draped strapless sleeveless halter v-neck neck collar collared button buttoned zip double single breasted fitted relaxed classic small medium large model size piece style
pointed toe square round almond heeled platform strappy ankle knee knee-high thigh slouch slouchy mid-calf
custom vintage made bespoke archive uniform costume outfit look re-creation recreation
miniskirt miniskirts maxiskirt swimsuit swimsuits bikini one-piece trouser velour patchwork pencil beaded mermaid folded ruched scoop trim trimmed scalloped textured studded smooth twill gathered knotted logo metal resin bead beads frogging upcycled quilted matelasse woven perforated distressed washed waxed coated padded puffer bomber biker moto trench parka blouson anorak shacket gilet tunic kaftan caftan slip dungarees culottes joggers sweatpants track tracksuit
button-down button-up collared off-the-shoulder one-shoulder long-sleeve short-sleeve sleeved sleeve sleeves single-breasted double-breasted cut-out cutout cut-outs bubble-hem hem hemline mock turtle crew boat scoop square sweetheart plunging plunge deep keyhole backless open-back low-back
cat-eye aviator oval rectangular butterfly
spring summer fall autumn winter resort pre-fall cruise collection runway season ss fw aw
denier sheer opaque seamed seam back
`.split(/\s+/).filter(Boolean));

let colorWords = null;
const COLOR_WORDS = () => {
  if (colorWords) return colorWords;
  colorWords = new Set();
  try {
    const c = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/colors.json'), 'utf8'));
    for (const k of Object.keys(c.colors || {})) for (const w of norm(k).split(/[ -]/)) colorWords.add(w);
    for (const f of Object.values(c.families || {})) for (const w of f.words || []) for (const x of norm(w).split(/[ -]/)) colorWords.add(x);
  } catch (e) { /* no colors file: only GENERIC applies */ }
  return colorWords;
};

// The words of a name a source must contain: not generic, not a color, not part of the brand.
const stem = (w) => w.replace(/(es|s)$/, '');
// Text in parentheses is a clarification ("(barrel-leg jeans)", "(bought secondhand)"), not the name.
const bareName = (name) => norm(name).replace(/\([^)]*\)/g, ' ').replace(/,.*$/, (m) => (/\b(look|runway|spring|fall|winter|resort|collection|model)\b/.test(m) ? m : ' '));
const isGenericWord = (w, colors) => GENERIC.has(w) || GENERIC.has(stem(w)) || colors.has(w) || w.split('-').every((p) => !p || GENERIC.has(p) || GENERIC.has(stem(p)) || colors.has(p) || /^\d+$/.test(p));
function distinctiveWords(name, brand) {
  const b = new Set(brandAlts(brand).flatMap((x) => x.split(/[^a-z0-9]+/)));
  const colors = COLOR_WORDS();
  return [...new Set(bareName(name).replace(/[()",.:;!?/+]/g, ' ').split(/\s+/)
    .map((w) => w.replace(/^[-']+|[-']+$/g, ''))
    // Numbers are left out here; missingWords checks them on their own.
    .filter((w) => w && w !== '&' && !isGenericWord(w, colors) && !b.has(w) && !/\d/.test(w)))];
}
// Which of a name's distinctive words the text lacks. Numbers (heel heights, carats) count too.
function missingWords(text, name, brand) {
  const t = ` ${norm(text).replace(/[^a-z0-9&]+/g, ' ')} `;
  const nums = (bareName(name).match(/\b\d+(?:\.\d+)?(?:mm|ct)?\b/g) || []).filter((n) => !/^(14|18|24)k?$/.test(n));
  const numsFound = nums.filter((n) => !t.includes(` ${n.replace(/(mm|ct)$/, '')} `) && !t.includes(` ${n} `) && !` ${norm(text)} `.includes(n.replace(/(mm|ct)$/, '')));
  const words = distinctiveWords(name, brand);
  return [...new Set([...numsFound, ...words.filter((w) => {
    const parts = w.split(/[^a-z0-9&]+/).filter(Boolean);
    return !parts.every((p) => t.includes(` ${p} `) || t.includes(` ${stem(p)} `) || t.includes(` ${p}s `) || t.includes(` ${p}es `) || t.includes(` ${p}ed `));
  })])];
}

// Wording that hedges an identification.
const HEDGED = /\b(appear(?:s|ed)? to (?:be|have)|seem(?:s|ed)? to|looks? like|look(?:s|ed)? to be|what (?:look|looks|looked|appear|appears|appeared) to be|possibly|probably|likely|perhaps|we think|we believe|believed to|rumou?red|reportedly|may (?:be|have)|might (?:be|have))\b/i;
const COMPARED = /\b(similar|similarly|lookalike|dupe|inspired by|reminiscent|a nod to|like the)\b/i;

// Kinds of garment. A quote that names garments, but none of the piece's kind, is about another piece.
const GARMENT_GROUPS = [
  'dress gown minidress frock',
  'skirt miniskirt maxiskirt midiskirt',
  'pants trousers trouser jeans jean denim shorts leggings culottes joggers sweatpants',
  'jacket coat blazer vest trench trenchcoat cape parka anorak bomber overcoat shacket gilet waistcoat peacoat',
  'sweater jumper cardigan knit crewneck turtleneck pullover sweatshirt hoodie',
  'top tank tee t-shirt shirt blouse bodysuit camisole cami corset corseted bustier bra bralette polo button-down',
  'shoes boots booties bootie pumps heels sandals mules slides slingbacks flats loafers sneakers trainers clogs wedges janes ballerinas stilettos zapatos',
  'bag handbag tote clutch purse pouch backpack crossbody satchel minaudiere baguette hobo',
  'necklace choker pendant chain earrings hoops studs ring band bracelet bangle cuff brooch watch jewelry jewellery jewels nameplate charm',
  'sunglasses glasses shades frames eyewear',
  'hat cap beanie beret fedora',
  'jumpsuit romper playsuit catsuit overalls',
  'suit set co-ord',
  'belt', 'scarf', 'tights stockings', 'socks', 'robe', 'swimsuit bikini swimwear',
].map((g) => new Set(g.split(' ').flatMap((w) => [w, stem(w), w.replace(/s$/, '')])));
const garmentGroups = (text) => {
  const t = norm(text).replace(/\btop[- ]handle\b/g, 'bag').replace(/\bsling[- ]backs?\b/g, 'slingbacks').replace(/\bbathing suit\b/g, 'swimsuit').replace(/[^a-z0-9 -]+/g, ' ');
  const words = new Set(t.split(/\s+/).flatMap((w) => [w, ...w.split('-')]).flatMap((w) => [w, stem(w), w.replace(/s$/, '')]));
  return GARMENT_GROUPS.map((g, i) => ([...g].some((x) => words.has(x)) ? i : -1)).filter((i) => i >= 0);
};
// The quote doesn't say the piece's kind of garment ("Courtesy of Coach" for a pair of trousers,
// or a sentence about a coat for a jacket's sibling piece).
function garmentMismatch(quote, name) {
  const want = garmentGroups(bareName(name));
  if (!want.length) return false;
  const got = garmentGroups(quote);
  return !want.some((g) => got.includes(g));
}
// For a piece with no brand, the quote must use the name's own words.
function nameWordsFound(quote, name) {
  const q = ` ${norm(quote).replace(/[^a-z0-9]+/g, ' ')} `;
  const words = bareName(name).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !['the', 'and', 'with', 'for'].includes(w));
  const found = words.filter((w) => q.includes(` ${w} `) || q.includes(` ${stem(w)} `) || q.includes(` ${w}s `));
  return found.length >= Math.min(2, words.length);
}

// A quote is hedged when the hedge sits just before the piece is named ("appeared to be wearing the
// Roslyn wedge sandals"), not when it's about something else in the same sentence.
function hedgedQuote(text, brand, name) {
  const t = norm(text);
  const own = bareName(name).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 3);
  const marks = [...brandAlts(brand), ...distinctiveWords(name, brand), ...(brand ? [] : own)].map((w) => t.indexOf(w)).filter((i) => i >= 0);
  if (!marks.length) return HEDGED.test(t);
  const at = Math.min(...marks);
  return HEDGED.test(t.slice(Math.max(0, at - 40), at + 1)) || COMPARED.test(t.slice(at, at + 45));
}

// How many of the name's own words (generic ones included) the text lacks: used to prefer the
// sentence that describes the piece best.
function ownWordsMissing(text, name) {
  const q = ` ${norm(text).replace(/[^a-z0-9]+/g, ' ')} `;
  const words = bareName(name).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !['the', 'and', 'with', 'for'].includes(w));
  return words.filter((w) => !(q.includes(` ${w} `) || q.includes(` ${stem(w)} `) || q.includes(` ${w}s `))).length;
}

module.exports = { ownWordsMissing, norm, brandAlts, hasBrand, distinctiveWords, missingWords, hedgedQuote, garmentMismatch, nameWordsFound, HEDGED, BRAND_SPELLINGS };
