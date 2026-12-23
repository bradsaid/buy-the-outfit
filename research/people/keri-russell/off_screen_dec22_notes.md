# Keri Russell: off-screen notes, second pass (2026-12-22)

Output: `off_screen_dec22.json` has 2 appearances with 6 pieces, all "identified". **None has a product_url.** `node scripts/check-research.js` reports 0 errors (3 warnings: two "nothing in this appearance can be bought", one "no color").

Short version: I found one good new source (a Vogue story the first pass could not reach) and it names brands and two models, but no page I was able to open sells a piece a source names. Both recorded looks need a person with a browser before they are worth publishing. I did not pad the file to reach a count.

## Recorded

### 2026-10-13, The Diplomat screening at the SAG-AFTRA Foundation
- Source: Vogue, Hannah Jackson, "Keri Russell's Fall Tailoring Is a Who's Who of It Brands", 13 Oct 2026, https://www.vogue.com/article/keri-russell-fall-tailoring-it-brands-2026-10-13 (opened with our own User-Agent, 200; both quotes copied by script from the page text).
- Vogue says the look was "styled by Frank Fleming" and worn "to SAG-AFTRA Foundation for a Diplomat screening today". The photo credit is BACKGRID (taken on the way in to the event, so street style while working). The article does not give the city, so place is null.
- Pieces:
  - Phoebe Philo black knit crewneck sweater: no model named, no link.
  - Junya Watanabe (Comme des Garçons) gray mélange shorts: no model named, no link.
  - Saint Laurent gathered brown slingbacks: no model named, no link.
  - Ray-Ban Wayfarers: Vogue says "a pair of classic Ray-Ban Wayfarers". Ray-Ban sells several Wayfarers (Original Wayfarer Classic RB2140, New Wayfarer Classic, Wayfarer II and others) and the article names no colour or size, so I did not choose one. candidate_url is Ray-Ban's US page for the Original Wayfarer Classic in black, a URL seen in search results; ray-ban.com answered 403 to our script, so the page is unchecked. **A person should look at the photo and decide which Wayfarer and colour it is** before it becomes a product_url.
  - Louis Vuitton monogrammed Speedy Bandoulière: the size (20/25/30/35) is not stated, so no link. Search results showed these US pages, which I could not open (louisvuitton.com 403): `https://us.louisvuitton.com/eng-us/products/speedy-30-monogram-P00146702/M3B069` (Speedy Bandoulière 30) and `https://us.louisvuitton.com/eng-us/products/speedy-bandouliere-25-autres-toiles-monogram-nvprod7890058v/M2A038` (25; the URL says "autres toiles", so it may not be the classic Monogram canvas). A person would need to judge the size from the photo.

### 2026-09-13, Netflix pre-Emmys party, Los Angeles
- Source: Marie Claire, 14 Sep 2026 (opened, 200). The text links the words "Salm dress" to `https://khaite.com/products/salm-dress-in-black` (recorded in name_in_link). "Black" comes from that link's address and the photo; the sentence itself does not state the colour.
- The date is the day before the Emmys ("On the eve of television's big night"; the Emmys were Monday 14 Sep).
- **The Khaite page is gone** (404 today; also 404 for cream, ivory and white handles). Sold out or removed at the brand.
- Net-a-Porter lists the "KHAITE Salm frayed ruffled wool and silk-blend cady midi dress" in **cream** (search results showed its Japan, Norway and Korea pages; a search snippet gave $7,950 with some sizes sold out). The US address would be `https://www.net-a-porter.com/en-us/shop/product/khaite/clothing/midi-dresses/salm-frayed-ruffled-wool-and-silk-blend-cady-midi-dress/46376663163044417`, which I built from the other-country addresses; net-a-porter.com answered 403, so I have not seen it and did not put it in the JSON. If a person confirms that page in a browser, it could become the product_url with "color_sold_out": true (she wore black). I found no US store page for the black one (only an Editorialist aggregator listing).
- Not recorded: the "hardware-embellished clutch, also from the brand" (no model).

## Left out, and why
- **2026-10-12, The Diplomat season 4 special screening, Paris Theater, New York** (Vogue, same article): "a NSFW suit from Givenchy by Sarah Burton", an open blazer over a black ruched bandeau top and high-waisted trousers. No model names; nothing to buy.
- **2026-09-14, Emmys** (Vogue, https://www.vogue.com/article/keri-russell-matthew-rhys-emmys-2026-09-14): Khaite's first custom red carpet dress, confirmed by Russell and Catherine Holstein to Vogue. Custom, and no buyable piece in the look.
- **Oct 2025, R13 Crossover Jeans** (Marie Claire, Oct 2026: "Last year, while promoting The Diplomat, she wore a similar shape and shade when sporting the Crossover Jeans from R13"): no date, no event, no wash. The R13 page seen in search (`r13.com/products/crossover-jean-20`) now redirects to the home page. Not recorded.
- **Oct 2025 press day, capri look** (Marie Claire): Saint Laurent slingback pumps and Ray-Ban shades, no models; paparazzi photos outside a hotel.
- **2026-10-05 post-Paris Fashion Week party, 2025-10-14 premiere, 2025-10-06 Tonight Show, Golden Globes 2025/2026, SAG 2025, Actor Awards 2026, Emmys 2025**: re-read the Marie Claire articles today; no brand-and-model identification of anything buyable (same finding as the Dec 13 pass). Aquazzura shoes and Lagos jewelry at the 2025 Globes are named by brand only; I found no Lagos or Aquazzura source naming the pieces.
- **Jan 2026 airport look (New Balance)**: travel sighting, excluded by rule.
- **Oct 2026 Louis Vuitton show, Paris**: coverage is about her daughter (personal life); no piece named.
- **Nov/Dec 2026**: no coverage found of any appearance (searches for FYC events, Gotham Awards, galas and talk shows returned nothing with identifications). Marie Claire's tag page has nothing newer than the 9 Oct Barbour story.
- A Yahoo result, "Keri Russell Wows in a Vibrant Autumnal Look … 'Good Morning America'", turned out to be a Footwear News story from Oct 2021 (out of range).

## Sources opened
- vogue.com: tag page for Keri Russell, the two 2026 articles above (all 200 with our User-Agent). Vogue's tag page lists no other Keri Russell fashion story from 2025 or 2026.
- marieclaire.com: tag page and eight articles (Emmys 2026, Barbour, capri, season 3 premiere, SAG 2025, Globes 2026, Actor Awards 2026, Emmys 2025).
- Search or tag pages at whowhatwear.com, harpersbazaar.com, wmagazine.com, elle.com, thezoereport.com: nothing new with identifications (Elle has only red carpet couple galleries).
- khaite.com (404s), r13.com (redirect to home).

## Hosts that refused us (one request each, then no more)
- milled.com: 403 (I only wanted the Vogue address from it; I found that on Vogue's own tag page instead, not by going around the block).
- net-a-porter.com: 403.
- ray-ban.com: 403.
- louisvuitton.com: 403.
- people.com: 402.
- Not tried (known blocks or blocked on Dec 13): wwd.com, Footwear News, instyle.com, parade.com, Hollywood Reporter, Fashionista, thefashionspot.com, neimanmarcus.com, fwrd.com. No amazon.com page was opened. Red Carpet Fashion Awards and its Yahoo copies were not opened or used.

## Doubtful, for a person to look at before publishing
1. Both appearances have no shop link. By the brief's own rule a look is only worth listing if a piece can be bought, so **neither should be published as is**; they are here so a person can finish them.
2. Ray-Ban Wayfarer: which model and colour (see above). This is the cheapest piece and the most likely to become a real link.
3. Louis Vuitton Speedy Bandoulière: which size.
4. Khaite Salm: whether Net-a-Porter's US page exists and still has stock (cream only).
5. The SAG-AFTRA Foundation look was photographed by BACKGRID on the street. Vogue ties it to the screening, so I treated it as working street style, not private life; drop it if that is too close to the line.
6. Event naming: Vogue calls the Oct 12 Paris Theater event a "premiere" in the text and Getty's caption calls it a "Special Screening"; not recorded, but worth knowing if it is added later.
