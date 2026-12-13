# Notes for the full site review (Dec 12, 2026)

The 21 people on the site are complete. This file says what's on the site, how each piece was checked, and what we already know is open, so a review can spend its time on what we haven't caught.

Live site: https://bradsaid.github.io/buy-the-outfit/
Repo: https://github.com/bradsaid/buy-the-outfit
Research log, one line per step and person: [PROCESS.md](PROCESS.md)
Sourcing rules every researcher followed: [briefs/_rules.md](briefs/_rules.md)

## What's on the site

| | |
|---|---|
| People | 21: Sydney Sweeney, Zendaya, Anne Hathaway, Inde Navarrette, Millie Bobby Brown, Ella Bright, Sadie Sink, Emily Blunt, Tessa Thompson, Jessie Buckley, Ariana Grande, Margot Robbie, Meryl Streep, Florence Pugh, Kristen Bell, Lily Collins, Selena Gomez, Jennifer Aniston, Reese Witherspoon, Jenna Ortega, Ana de Armas |
| Pages | 246 |
| Pieces | 608, of which 235 link to a store |
| Product photos | 106 of the 235 links |
| Outfit images | 52 Instagram embeds from credible accounts, 2 free-licensed Commons photos |
| Portraits | 20 Commons photos with credit; Ella Bright has none |

The other 29 people in `data/roster.json` haven't been started.

## How each piece was checked

- **A source for every piece.** Each piece names its source page and who made the identification. `node scripts/verify-sources.js <slug>` re-opens each source and checks that it names the brand.
- **Store links come from the source's own text.** Links in "shop the look" boxes and product cards were not used, and neither were their prices.
- **The color linked is the color worn.** A store page that sells several colors keeps its link with no photo (`"photo": false`). A style still sold, but not in the color worn, is marked `color_sold_out`.
- **A source ties each public-appearance piece to that event.** Nothing was placed at an event because it looked the same, and two sources were never joined on a look alone.
- **Sources we don't accept:** aggregators, fan ID sites and fashion blogs (CelebMafia, Just Jared, Daily Mail, WornOnTV, Spotern, Tom and Lorenzo and the like). A sweep today found two pieces resting on a blog, and they were removed.
- **Honest requests only.** All requests carry our own User-Agent, and no site's bot protection was bypassed. A site that refused us wasn't retried with another tool or through a copy.
- **No private life.** Only work appearances are covered.

## Known open items

### Pieces whose only source refuses us (left as they were, marked unchecked)
- **Jennifer Aniston, 8 pieces:** The Morning Show's Dior Bar jacket, Burberry trench, Valentino jumpsuit, Chopard L.U.C XPS, McQueen pantsuit and Saint Laurent turtleneck, and two Friends bridesmaid dresses. The sources are Hollywood Reporter, Harper's Bazaar and The Knot.
- **Reese Witherspoon, 2 pieces:** the Legally Blonde Birkin (source: Vogue) and the FRAME leather jeans (source: Harper's Bazaar).
- **Jenna Ortega, 1 piece:** the Beetlejuice Beetlejuice date dress (source: InStyle).

### Store links we can't open
These links came from the source's text or from search results, but the store refuses our requests, so we can't confirm stock or get a photo:
- 72 links were refused with "too many requests" (HTTP 429), mostly small Shopify shops.
- 23 were refused outright (HTTP 403): Net-a-Porter, Saks, Neiman Marcus, Celine, Louis Vuitton, YSL and others.

A person with a browser can check them; `node scripts/check-links.js --stores-only` lists them by site.

### Links that may be dead
| Person | Piece | What we see |
|---|---|---|
| Zendaya | Loewe Flamenco tote (Net-a-Porter) | 404 |
| Kristen Bell | Loewe Scarf sweater | 404, but Loewe answers every page with 404 |
| Zendaya | Ralph Lauren Pointed Leather Ballet Flat | 307 redirect |
| Anne Hathaway | Bulgari Fiorever Ring | 404, but Bulgari answered 403 earlier |
| Lily Collins | McQueen Country Check Waistcoat | 404 on GET and 403 on HEAD; the link came from search results |

### Doubts recorded in the research
- **Lily Collins, Ottoman Hands earrings:** they rest on the brand's own pages and a HELLO! article written "in partnership with an advertiser". We treat that as the brand's claim.
- **Lily Collins, Emily in Paris S5E10 gondola dress:** the costume designer says she designed the dress for the gondola finale. Our record credits a Mary Katrantzou floral dress, from her Tudum quote. These may be different scenes.
- **Kristen Bell, LE JEAN Martha denim shirt:** Hello! names it, while Grazia calls the same still "a cropped denim jacket" and names no brand.
- **Jennifer Aniston, Friends:** one bridesmaid dress may be from S7E24, not S7E23.
- **Selena Gomez, Fast Company festival look:** the event has only a month, and the look is hidden because nothing in it can be linked.

## After the Grok review (Dec 12, phase 1)

Every item Grok raised was rechecked against its source page before anything changed. The record is in `scripts/fixes/2026-12-12-grok-review.js`, with the quote each decision rests on.

- **Photo files:** 17 photo files had never been committed, so the live site lacked them. They're committed now, and the build stops if any photo the data lists is missing (`node scripts/check-assets.js` also catches files that exist but aren't committed).
- **Commons photo removed:** Anne Hathaway "pregnant at NYFW 2026" (private life).
- **Other countries' stores:** Grok found 7. A full sweep of all 136 store hosts found 13 more pages priced in EUR, GBP, NZD or SGD (Possery, Ozias, Vassilis Zoulias, Ottoman Hands ×3, Violante Nessi ×2, Souliers Martinez, Ilkyaz Ozel, Homebodii, Simone Jewels, Fashion Clinic), a store in Oman (Stella McCartney tee) and Bulgari's Irish and international pages. All of these are unlinked. Euro prices beside US links were cleared, and 7 foreign backup links were removed.
- **Names that were only in a link or shop box:** each piece now uses the name the article's text gives (e.g. "Satin bra", "Moiré dress", "Mesh midi skirt", "Cape", "Fur-lined shoulder bag") and is unlinked. The Whistles boot and the Frankies bikini names were only in shop boxes, so the boot was removed and the bikini became one unlinked "Bikini set".
- **Hedged:** the Schutz Roslyn wedges ("appeared to be wearing") were removed.
- **Colors:** each color is now the one the source text states, or blank.
  - **Where Grok was wrong:** the text supports Anne's Aquazzura (Marie Claire: "peony pink"), Meryl's Slim Sloan ring (INSTORE: "white gold" for this look; the yellow gold Grok saw is the camel-coat scene) and both of Sydney's Arcadie bags (Bustle: black). Those colors stay.
  - **Changed:** Jessie's jeans ("dark wash", while the link was black rigid) and Lily's Sofia mules (text implies dark, the link was silver) lost their links. The Khaite Loulou sources disagree (brown vs. black), so its color is blank and it is unlinked.
- **Sold out:** Sadie Sink's Prada pumps (no US page) and Reese's Victoria Beckham Eve dress (the fig page redirects to a dead black page) are marked `link_status: sold_out`, and the &Daughter argyle crewneck is sold out at FWRD.
- **Instagram embeds:** 7 removed. Five are from publication accounts (@voguefrance, @whowhatwear, @instylemagazine, @britishvogue, @thesetsetofficial). The other two were tied to their looks by eye: @annehathaway DMYRV53pNPn, and @negar_ali_kline's BTS carousel, which also opens on a studio still. @annehathaway DaQFY10Krg7 stays, because the source articles for that look embed it.
- **Pages:** 11 appearances now have nothing to buy and drop off the site until sold-out pieces are shown (phase 2/3).

### Needs a person with a browser
- **Euphoria S3, Frankies bikini set:** check whether revolve.com (US) sells FRBI-WX1282 and FRBI-WX1283. Revolve refuses scripts. Even then, the style names are only in RUSSH's shop links.
- **Millie Bobby Brown, Manière De Voir Martine jumpsuit:** now linked to Nordstrom US, which serves scripts a bot check. Confirm that the page loads and the item is in stock; us.manieredevoir.com refused us with 429.
- **Margot Robbie, Khaite Clive boots:** Grok reads them as a mid-calf slouch boot, while every source says ankle boot and the linked page is the ankle style. Check a photo against both Khaite styles.
- **Jessica McCormack Gypset hoops (Margot Robbie):** the store refused us, so we couldn't see which currency it charges in.

## After the Grok review (Dec 12, phase 2: rules and gates)

`node scripts/check-research.js --data` now fails a piece that has no source quote, a quote that doesn't name it, hedged wording, a name found only in a shop box, a non-US store or price, or a source outside `data/source-allowlist.json`. All 600 pieces pass.

- **Quotes:** 472 pieces were quoted by `scripts/quote-sources.js`. The other 113 were done by hand in `scripts/fixes/2026-12-12-quotes.js`, each with the sentence it rests on.
- **The strict name rule (your call):** when the text doesn't name the model we linked to ("a Khaite python belt", not "the Axel belt"), the piece takes the text's words and loses its link. That unlinked **34 links**. Each one is kept in `candidate_url`, so restoring any of them is a one-line change. To list them: `grep -rn candidate_url data/`. Relaxing the rule for pieces with a strong single match (Calzedonia tights, Toteme tank, Krewe Sasha) would bring a few back.
- **Syndicated copies (operator kept them, Dec 12):** a Yahoo, AOL or MSN copy found directly counts as a source, with `original_publisher` recorded (72 are). We don't look for a copy of a story whose own site refused us. This is in `docs/briefs/_rules.md`.
- **Removed (named only in shop lists):** Ottoman Hands Aristea and Tesoro earrings, Violante Nessi Eiza top and Rebecca skirt, Isabel Marant Lispa boots.
- **Sold-out pieces stay:** a greyed "Sold out" button, resale searches (The RealReal, Vestiaire, eBay) and "Shop <Brand>". Five pieces are sold out per their store's own product data: Messika Lucky Move necklace, &Daughter argyle crewneck, Reformation Layla skirt, Khaite Fritz top, Miu Miu corduroy backpack.
- **Pages:** every appearance with a sourced piece is back on the site. Pages with fewer than 3 sourced pieces (or none to buy) get `noindex` and stay out of the sitemap: 42 of 100 appearance pages.
- **Link checks:** `node scripts/check-links.js --stores-only --write` records `link_status` on each linked piece. It also catches redirects to another color or to a page with no product, and moves a working backup link up once the main link has failed on two different days. Pending a second check: the Loewe Scarf sweater and McQueen Country Check waistcoat (404) and the Vivaia Rita boots (redirect to the home page). 69 links are on sites that refuse scripts (`unchecked_blocked`); a browser check can set `checked_by: "human"`.
- **Photos and embeds:** `scripts/fetch-people-photos.js` now refuses Commons photos with private-life words, Commons photos credited to a magazine (unless the look gives `photo_license_proof`), and posts from publication accounts. A post for a public appearance must name the event in its caption, or the appearance must say how we know (`instagram_tie`). Accounts are classified in `data/instagram-accounts.json`.
  - 5 more embeds were removed: Prabal Gurung's ("Photos via Getty"), Jenny Yoo's ("Photos via @vogueweddings"), and three with no tie to their event (Jessie Buckley at The Bride! premiere, Margot Robbie on Kimmel, Sydney Sweeney at W's party).
  - 3 are kept because a source article embeds them for that appearance.

### Still needs a person
- **Unreadable sources, quoted from the page's own data instead:** Christie's lot 6385181 (No Time to Die), the Refinery29 pages (Malcolm & Marie, Challengers, Wednesday, Beetlejuice Beetlejuice, Emily in Paris S4) and Gabriel & Co.'s press page. The quotes match, but nobody has read these pages in a browser.
- **The 34 candidate links:** confirm by eye that each is the piece worn, then move it back to `product_url` and add a quote that names it, or leave it unlinked.
- **Store links the script can't check (69, `unchecked_blocked`):** the store refuses our User-Agent. A person opening each in a browser and setting `link_status`, `checked_on` and `checked_by: "human"` keeps it current for 30 days. 23 more links have never been checked; the next `node scripts/check-links.js --write` covers them.
- **One strike so far (the second check on another day decides):** Loewe Scarf sweater (404), McQueen Country Check Waistcoat (404), Vivaia Rita boots (redirects to the home page).
- **Obsession (2025 film):** no Wikipedia article matched, so its page has no sameAs or production companies.

## Decisions for the operator
- **UK store links:** removed on Dec 12 at the operator's request (4 main links and 6 backups). The Chloé cardigan now links Mytheresa US. Sydney Sweeney's Nov 4, 2025 Good Morning America look and Zendaya's Shanghai press-day look have nothing left to buy, so they're off the site. Source articles from UK outlets are unaffected.
- **Amazon Associates tag:** not set yet, so Amazon links carry no tracking ID.
- **Affiliate networks:** none joined yet. Product feeds would also fill in most of the missing photos.
- **Domain:** celeboutfitlist.com, bought Dec 12 and connected to Pages by Grok Bot (GA4 G-M4JM9X5XJV set in site.config.json). The site is named Celeb Outfit List to match (`site_name` in site.config.json).
