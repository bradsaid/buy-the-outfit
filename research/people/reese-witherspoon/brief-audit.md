Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Reese Witherspoon (slug "reese-witherspoon").

For every piece below, open its source page and decide:
- **keep**: the source names this piece (brand and product, or brand and an unmistakable description) for this character in this scene or episode, the color is the one the source gives or shows, and the store link is one the article itself links in its text, or the same product in the same color at another store.
- **unlink**: the identification holds, but the store link doesn't: it came from a "shop the look" widget, a carousel or an "exact match" card rather than the article's text; it's a different color or variant from the one worn; it's a "similar" pick; or the page is gone (404), redirects to a search page, or is sold out in that color everywhere you can see. Keep the piece, drop the link.
- **drop**: the source doesn't support the piece. It doesn't name it, names it for a different scene or character, offers it only as a "get the look" or "similar" pick, or its own photo contradicts its text. Also drop pieces whose only source is a fan ID site, an aggregator or a shopping blog (WornOnTV, Spotern, CelebMafia, Just Jared and the like).
- **fix**: the identification holds but a field is wrong (color, name, status, a better store link the article itself gives, a US page for the same product). Say exactly what to change.

If the source page won't open for you (403, 429, paywall, bot check), say **unchecked** and why. Don't reach it another way. A Yahoo, AOL or MSN copy of the same article published by the outlet itself is fine to read.

Status words: "confirmed" means the costume designer, the brand, the person or the production said so; "identified" means a credible fashion outlet named it; "custom" means made for the role; "vintage" means no longer sold new.

Rules for every outfit item:

Sources
- Good sources: costume designer or stylist interviews, the brand's own post or press release, studio or network press (Netflix Tudum, HBO, Apple TV), the person themself, and established fashion or entertainment outlets (Vogue, ELLE, Harper's Bazaar, InStyle, Who What Wear, Glamour, Marie Claire, People, Us Weekly, E! News, WWD, Hollywood Reporter, Variety, PopSugar, Today, Page Six Style, Footwear News).
- Never use fan outfit-ID sites as a source, and don't copy their data: WornOnTV, Spotern, ShopYourTV, TheTake, Pinterest, Reddit, Instagram fan accounts. If an item is only identified there, skip it.
- Record who made the identification in source_note, e.g. "Stylist Law Roach to Vogue, May 2026" or "People, identified, March 2026".

Status
- confirmed: the costume designer, stylist, brand, studio or the person said it.
- identified: a reputable publication identified it.
- custom: made for the production or for the person (not sold). Record it only to complete a look that has buyable pieces.
- vintage: vintage or no longer made.

Where to buy (this matters most)
- The site promotes pieces people can buy, each shown with a product photo. A look is worth recording only if at least one of its pieces can be bought now; other pieces in that look can be recorded with product_url null.
- product_url: a live product page for the exact piece (same product name and color), on the brand's site or a major store. A product_url is only for a piece a source names, or links to, as that product; never match a described piece to a product yourself. Only URLs you opened or saw in search results for that exact product. Never a search page, a category page or a "similar" pick.
- Links in "Shop the Look", "Get the look" or product-carousel boxes are not identifications: magazines fill them with lookalikes. Use a link only when the article's own text names that product as the one worn. If the text says "an Alaïa set" and the box links an Alaïa bodysuit, the bodysuit is not the piece.
- alt_urls: up to 2 more stores selling the same exact piece, so we can link to whichever store's page we can check. Large stores are best: Nordstrom, Net-a-Porter, Mr Porter, FWRD, Revolve, Shopbop, Saks, Bergdorf Goodman, Neiman Marcus, Ssense, Bloomingdale's, Mytheresa, Farfetch.
- Don't load amazon.com pages, and never use Amazon as product_url.
- Sold out everywhere? Record product_url null and say "sold out" in your notes file, not in the item.
- Still sold, but not in the color worn? Give the product page anyway and add "color_sold_out": true to the item, so the site links the style without showing a photo in the wrong color.
- One store page sells several colors or metals, and the same piece is worn in two of them (or you can't tell which the page's photo shows)? Add "photo": false to the item: the site keeps the link and shows no photo.

Fields
- category, one of: coat, jacket, blazer, suit, vest, sweater, cardigan, sweatshirt, shirt, polo, tee, top, pants, jeans, shorts, dress, skirt, jumpsuit, set, swimwear, shoes, boots, sneakers, bag, necklace, earrings, ring, bracelet, watch, jewelry, sunglasses, glasses, hat, belt, scarf, tie, gloves, tights, other.
- brand: the maker as the brand writes it ("Khaite", "Saint Laurent"). null for custom pieces with no maker named; never "Unknown".
- name: the product name as the brand sells it ("The Davin Sweater"). If the source gives only a description, use a short plain description in the source's own words ("Strapless silk midi dress"); don't add a material, shape or detail the source doesn't give.
- color: the brand's color name if known ("Zest"), else a plain color ("Butter yellow"). Include a pattern word when there is one (striped, plaid, floral, polka dot, leopard).
- price: only as stated in the source text or on the brand's own page, with the month: "$1,280 (Oct 2025)". Never from a shopping widget or carousel in an article, because those often show a similar piece.
- Keep name, color, scene and summary clean: no research notes or hedges like "(episode not specified)" or "possibly". Put doubts in the notes file.

Never invent anything: no brand, product name, price, date, episode or URL you didn't see. If unsure, leave it out or null.
Don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it. A block applies to every tool you have: don't open the same site through a second fetch tool, a different User-Agent or a cached copy after it has refused you.
If you fetch a page yourself (curl or a script) because your fetch tool cut it short, send our own User-Agent, never a browser's:
  curl -sL -A "$(node -p "require('/Users/bradsaid/Desktop/projects/buy-the-outfit/scripts/ua.js')")" <url>
If a site refuses that, the site has refused us: note it and move on.
No personal-life content: no relationships, family, health or home life, and nothing from private moments (paparazzi shots of the person at home, with family or with a partner). Public appearances only: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, and street style while working (on the way to a show taping or an event).

Pieces to check (the id is what you copy into your answer):
Big Little Lies S1E1, as Madeline Mackenzie: Kindergarten orientation on the first day of school
- id "big-little-lies#0.0": Dolce & Gabbana | Floral dress | color not given | status identified | store none
  source https://www.wmagazine.com/story/big-little-lies-mommy-style-costume-designer-alix-friedberg
  note: W Magazine (Mar 2017), interview with costume designer Alix Friedberg: 'Madeline shows up in a floral Dolce & Gabbana dress and heels.' Brand named by the writer.

Big Little Lies S1E7, as Madeline Mackenzie: Audrey Hepburn trivia night, dressed as Holly Golightly from Breakfast at Tiffany's
- id "big-little-lies#1.0": Céline | Men's-style white shirt worn as a dress, reworked from a Céline piece | color White | status custom | store none
  source https://www.cinemablend.com/television/2475368/reese-witherspoons-5-best-fashion-moments-on-big-little-lies
  note: Costume designer Alix Friedberg to Entertainment Weekly (Dec 2017), as reported by CinemaBlend: 'the shirt was a reworked Céline piece.'
- id "big-little-lies#1.1": null | Sleep mask, bought on Etsy and trimmed by the costume team | color not given | status custom | store none
  source https://www.cinemablend.com/television/2475368/reese-witherspoons-5-best-fashion-moments-on-big-little-lies
  note: Friedberg to EW via CinemaBlend: bought on Etsy and enhanced with trim and eyelashes.
- id "big-little-lies#1.2": null | Tassel earrings, made for the show | color Pink | status custom | store none
  source https://www.cinemablend.com/television/2475368/reese-witherspoons-5-best-fashion-moments-on-big-little-lies
  note: Friedberg to EW via CinemaBlend: the tassel earrings were custom-made. CinemaBlend describes them as pink.

Big Little Lies S2E4, as Madeline Mackenzie: At the '70s disco-themed birthday party
- id "big-little-lies#2.0": null | Vintage pants | color Hot pink | status vintage | store none
  source https://www.bustle.com/p/how-the-big-little-lies-fashion-in-season-2-reflects-the-inner-turmoil-of-the-monterey-five-according-to-the-shows-costume-designer-18162122
  note: Friedberg to Bustle (Jul 2019): 'The hot pink pants Witherspoon wears are vintage'; her pink track jacket came from an unnamed teen fashion retailer.

Legally Blonde, as Elle Woods: Arriving at a costume party in a pink bunny costume
- id "legally-blonde#0.0": Trashy Lingerie | Pink satin bunny costume, built for the film | color Pink | status custom | store none
  source https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume
  note: Costume designer Sophie de Rakoff to Bustle (Oct 2023): fitted in the back room of Trashy Lingerie on La Cienega, 'because they built [the outfit] for me.'

Legally Blonde, as Elle Woods: Her handbags throughout the film, with a scarf tied to the bag
- id "legally-blonde#1.0": Bottega Veneta | Handbags | color not given | status vintage | store none
  source https://www.vogue.com/article/legally-blonde-20th-anniversary-costume-design
  note: De Rakoff to Vogue (Jul 2021): 'There were little things that I did, like the Bottega bags and the scarf that was tied on the bag.' 2001 styles; models not named.

Legally Blonde, as Elle Woods: Signature accessories throughout the film
- id "legally-blonde#2.0": Tiffany & Co. | Silver heart charm necklace | color Silver | status identified | store none
  source https://www.vogue.com/article/legally-blonde-20th-anniversary-costume-design
  note: Vogue (Jul 2021): 'we know Elle to have worn that silver Tiffany's heart charm necklace and a Birkin.' Exact model not named.
- id "legally-blonde#2.1": Hermès | Birkin | color not given | status identified | store none
  source https://www.vogue.com/article/legally-blonde-20th-anniversary-costume-design
  note: Vogue (Jul 2021), same passage. Color and size not stated.

The Morning Show S3E1, as Bradley Jackson: Season 3 opener in a 'performative' pale-blue two-piece
- id "the-morning-show#9.0": David Koma | Two-piece set | color Light blue | status confirmed | store none
  source https://www.wmagazine.com/culture/the-morning-show-costume-designers-interview-jennifer-aniston-reese-witherspoon
  note: Costume designer Sophie de Rakoff to W Magazine (Oct 2023): episode one found Bradley in a 'performative' light-blue two-piece set from David Koma.

The Morning Show S3, as Bradley Jackson: Anchoring the evening news in a monochrome burgundy suit
- id "the-morning-show#10.0": Lafayette 148 New York | Custom suit (wide-leg trouser, fitted jacket) | color Burgundy | status custom | store none
  source https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume
  note: De Rakoff to Bustle (Oct 2023): 'a custom-made suit from Lafayette 148… burgundy on burgundy on burgundy.' Made with creative director Emily Smith; W Magazine also mentions it.

The Morning Show S3E9, as Bradley Jackson: Anchoring in a custom navy suit
- id "the-morning-show#11.0": Lafayette 148 New York | Custom navy suit | color Navy | status custom | store none
  source https://www.thezoereport.com/culture/the-morning-show-womens-suiting
  note: The Zoe Report (Dec 2023), with de Rakoff quoted: Lafayette 148 collaborated on Bradley's navy suit for season 3, episode 9.

The Morning Show S3, as Bradley Jackson: Anchoring in a camel jacket
- id "the-morning-show#12.0": Lafayette 148 New York | Custom camel jacket | color Camel | status custom | store none
  source https://www.wmagazine.com/culture/the-morning-show-costume-designers-interview-jennifer-aniston-reese-witherspoon
  note: W Magazine (Oct 2023): the Lafayette 148 pieces made with de Rakoff include 'a burgundy suit and a camel jacket'.

The Morning Show S3, as Bradley Jackson: Off duty in leather jeans and pumps
- id "the-morning-show#13.0": FRAME | Leather jeans | color not given | status confirmed | store none
  source https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
  note: De Rakoff to Harper's Bazaar (Sept 2023): 'this season we put her in these Frame leather jeans with pumps.'

The Morning Show S2, as Bradley Jackson: A deliberately ultra-feminine pink-and-black print dress
- id "the-morning-show#14.0": Diane von Furstenberg | Print dress | color Pink and black | status confirmed | store none
  source https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume
  note: De Rakoff to Bustle (Oct 2023): a 'Diane von Furstenberg pink and black print dress', one of the rare times Bradley wears pink. Episode not given.

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/reese-witherspoon/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/reese-witherspoon/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
