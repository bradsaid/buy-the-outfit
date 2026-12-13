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

## Decisions for the operator
- **UK store links:** removed on Dec 12 at the operator's request (4 main links and 6 backups). The Chloé cardigan now links Mytheresa US. Sydney Sweeney's Nov 4, 2025 Good Morning America look and Zendaya's Shanghai press-day look have nothing left to buy, so they're off the site. Source articles from UK outlets are unaffected.
- **Amazon Associates tag:** not set yet, so Amazon links carry no tracking ID.
- **Affiliate networks:** none joined yet. Product feeds would also fill in most of the missing photos.
- **Domain:** the site still runs on github.io.
