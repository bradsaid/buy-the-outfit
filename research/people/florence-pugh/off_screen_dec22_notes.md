# Florence Pugh: off-screen notes, Dec 22, 2026 top-up

Researched 2026-12-22. Adds to the Dec 12 run (see `off_screen_notes.md`); nothing already on the site is repeated.

`off_screen_dec22.json` has 3 appearances and 7 pieces (all status "identified").
- 2 pieces have a product_url. Neither is a confirmed live, in-stock page (see "Doubts").
- 1 piece has a candidate_url only.
- Checker: 0 errors, 1 warning ("nothing in this appearance can be bought" on the Dec 14 premiere).

The web search budget ran out partway through, so the 2025 fashion-show and brand-event angle was not searched.

## What was recorded

1. **2026-12-14 Avengers: Doomsday world premiere, Intuit Dome, Inglewood.**
   - Andrea Wazen Loulou Platform 140, black satin, $1,075 (Footwear News via Yahoo, Dec 15, 2026).
   - Dolce & Gabbana bustier-style sleeveless midi dress, black (same article). No link: the source names no product.
   - Dolce & Gabbana fall 2022 couture ruffled robe (W Magazine, Dec 15, 2026). Not for sale.
2. **2026-12-08 Avengers: Doomsday U.K. photo call, Corinthia, London.**
   - Vivienne Westwood Elevated Ghillie Platform, cognac croc-embossed (Footwear News via Yahoo).
   - Vivienne Westwood skirt suit, tan (same article). No product name.
3. **2025-04-22 Thunderbolts\* European premiere, London.**
   - René Caovilla Juniper snake-wrap stiletto sandals, black, $1,520 (Footwear News via Yahoo, Apr 22, 2025). FN links "the exact pair" at Neiman Marcus.
   - Elie Saab fall 2024 couture black lace gown (same article). Not for sale.

Every source_quote was checked word for word against the page as downloaded with the site's own User-Agent.

## Doubts: check these before publishing

- **Andrea Wazen Loulou (Dec 14): no product_url.** andreawazen.com answered 429 on my first request, so I never saw a product page.
  - Search results show the brand selling a "Loulou Platform 140" in black satin at $1,075, which matches FN's price, but they don't make clear which URL that is.
  - The candidate_url (`/products/loulou-platform-14-black`) is titled "LOULOU CRYSTAL PLATFORM 140" in search results, and one snippet attaches $975 and "Pre-Order" to that title. It may be a different product.
  - A second page, `/products/loulou-platform-150-bespoke-black`, is titled "LOULOU PLATFORM 140" but described as 150 mm at $1,270.
  - A person needs to open the brand site and pick the 140 mm black satin page at $1,075. Until then this appearance has nothing to buy and could be held back.
  - us.levelshoes.com lists a Loulou 140 platform in black **mesh** ($1,175). Not the same piece; levelshoes.com is also on the stores_not_usd list.
- **René Caovilla Juniper (Apr 22, 2025): link not checked.** neimanmarcus.com answered 403. The product_url is FN's own link (also in name_in_link), marked `unchecked_blocked`. The article is 20 months old, so the page may be gone or sold out.
  - The brand's US site only showed a "Juniper Black and Gold Sandal 105" (suede with a gold upper, $1,610). That is not the black ridged-leather pair FN describes, so I did not use it.
  - FN's headline says "Celo Sandals" while its text and caption say Juniper.
- **Vivienne Westwood Elevated Ghillie (Dec 8): wrong color, and sold out.** The US brand page for the Elevated Ghillie Platform lists black only and says "Out of stock". It is recorded with `link_status: sold_out` and `color_sold_out: true`.
  - The brown croc version ("Elevated Ghillie Francis Brown") exists on the brand's other regional sites, but its US address returned 410 Gone.
  - Price left null: the $1,215 on the US page is for the black pair.
  - FN's Dec 2026 shoe roundup describes the same pair as "brown croc-embossed leather".
  - Strictly, nothing in this look can be bought new right now.
- **Dec 14 place.** FN says Inglewood, Calif.; W Magazine and FN's own roundup say Los Angeles.
- **Dec 14 robe category.** Recorded as "other" (a robe or cape worn over the dress).

## Leads left out of the JSON

- **2025-04-28 Thunderbolts\* Los Angeles premiere.** FN's Dec 2026 roundup (via Yahoo): "Pugh showcased Aquazzura's sparkling Ari sandals with a ruffly light green McQueen dress." No color is given, and Net-a-Porter sells the "Ari 105 metallic leather sandals" in more than one color, so no link can be chosen. Net-a-Porter US pages seen in search: `.../ari-105-metallic-leather-sandals/24772899113464017` and `.../23471478576006692` (not opened).
- **2026-12-09 Dune: Part Three U.K. premiere.** Same roundup: Robert Wun custom couture with Aquazzura's Aimée platform sandals, which weren't visible. No color stated, so the existing black Aimée link can't be reused.
- **2025-04-22 Thunderbolts\* tour look posted by stylist Rebecca Corbin-Murray.** FN: "custom look from David Koma's pre-fall 2025 collection and Gia Borghini's Florence boots", linked to an Italist page that now returns 404. The only other listing seen was Zalando Ireland (euros). Nothing to link.
- **2026-11-13 East of Eden FYC, Netflix Tudum Theater.** Marie Claire (via Yahoo): "black Vivienne Westwood Platform Sandals"; FN: "black Vivienne Westwood pumps"; FN's roundup: "black satin Vivienne Westwood platform pumps". No model name.
- **2026-10-06 Jaguar Type 01 launch, New York.** W Magazine: a Patrick McDowell slip with a waistcoat and Serpenti Bulgari jewels. No product names.
- **2026-02-17 Dracula opening night, London.** Bustle: Patou Fall 2026 velvet dress and Annoushka "silver tulip drop earrings and French hook earrings". No product names.
- **2025-06-26 Coach party.** Bustle's text says "a Tabby bag" at $495; only its product card names the Chain Tabby Shoulder Bag. Unchanged from Dec 12.
- **2025-04-22 Thunderbolts\* after-party.** Marie Claire: Dolce & Gabbana midi and a "$4,995" sheer trench, with no product name; the page body was cut off.

## Excluded on purpose

- **2026-07-20 New York sighting** (FN via Yahoo: P448 Monza Corduroy sneakers, $298, Joah Brown cami). A street sighting, so private life.
- Airport and travel pieces (Who What Wear "airport shoes", "travel shoes"; FN on vintage Chloé boots at the airport).
- Anything from Red Carpet Fashion Awards, yournextshoes, Tom & Lorenzo, Just Jared and similar.
- Business Insider's 2026 roundup (via Yahoo) was read for the event list only; it names brands, never products. It says she wore Aquazzura on The Tonight Show, which conflicts with WWD's "Vivienne Westwood Isabelle pumps" noted on Dec 12.

## Hosts that blocked me (no further requests sent)

- **andreawazen.com:** 429 on the first request.
- **neimanmarcus.com:** 403.
- **italist.com:** 404 on the one linked product page (a dead page, not a block).
- **viviennewestwood.com:** not blocked. One page redirected to the US home page and one returned 410 Gone.
- **Search tool:** refused elle.com, glamour.com, popsugar.com and townandcountrymag.com as domains; the search budget then ran out.
- Not tried, per the brief: wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com, amazon.com.

## Sources used

- Footwear News, read as republished on yahoo.com (4 articles: Dec 15, 2026 premiere; Dec 2026 photo call; Dec 2026 shoe roundup; Apr 22, 2025 premiere).
- W Magazine (Dec 15, 2026).
- Read, nothing usable: Marie Claire (3), Bustle (2), The Zoe Report, Hello!, W Magazine (2 more), Business Insider via Yahoo.
