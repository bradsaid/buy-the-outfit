# Meryl Streep: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| The Devil Wears Prada 2 | 5 | 15 | 7 |
| Only Murders in the Building | 0 | 0 | 0 |
| Big Little Lies (S2) | 0 | 0 | 0 |
| The Prom | skipped | | |

- **Totals:** 5 looks, 15 pieces.
- **By status:** 14 identified, 1 confirmed (kWIT ring, the brand's own page).
- **Links:** 7 pieces have a product_url. None has alt_urls: every linked piece is sold on the maker's own site or Moda Operandi, and I found no major US store carrying the same piece.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 1 warning. The warning is the missing color on the DeiMille heels; no source gives one.
- **Searches:** 29 web searches (limit 30).
- **Title slug:** reused `the-devil-wears-prada-2`, with Molly Rogers and the motionpictures.org costume source from `data/titles/the-devil-wears-prada-2.json`. Only Miranda's looks are added; no Andy or Emily pieces are repeated.

## Rules I applied

- A product_url only where the article's own text named the product, then only for a URL I opened or saw in search results for that exact product.
- Shop-the-look widgets, product cards and "exact match" cards were not used as identifications (see the Jimmy Choo and Gabriela Hearst notes below).
- A look was recorded only if at least one piece can be bought. Custom, couture and sold-out pieces appear only to complete a look that has a buyable piece.
- Prices only from article text (JCK). Widget prices ignored.
- Every DWP2 look except the two jewelry looks comes from 2025 set photos. I found nothing saying whether each scene made the final cut. The grey-suit look is the exception: the NYT places it in the trailer and Istituto Marangoni in the opening office scene.

## Sources used (DWP2)

- **INSTORE**, Beth Bernstein, Aug 16, 2025. Opened. Jewelry trade magazine. The main source for the Briony Raymond pieces in three looks (pale gray suit, camel coat, purple shirt). The IDs are the writer's own; Briony Raymond supplied product photos but is not quoted, and the photo embeds come from Just Jared and a publicist's account.
- **JCK**, Karen Dybis, Apr 21, 2026. Opened. Names the kWIT Mood Orb ring ($7,995, pink tourmaline) and the Renato Cipullo Goccio earrings ($10,950) as worn on screen. It also names a Slim Sloan diamond ring in 18k yellow gold ($12,650) and Jacob & Co. Infinia earrings (18k white gold, baguette rubies), with no scene for any of them.
- **JCK**, Karen Dybis, Aug 8, 2025. Opened. Confirms that kwitjewelry.com/…/new-ring is the Mood Orb ring.
- **W Magazine**, Matthew Velasco, "Every Look (and Label)", Jul 22, 2025, updated Oct 8, 2025 (URL `…devil-wears-prada-2-style-fashion-costumes-shop`). Opened.
  - July 23: Jimmy Choo glasses, cognac Gabriela Hearst skirt, lavender top, longline trench, caramel block heels and a pink Collina Strada rhinestone bottle.
  - Undated: Jacquemus scarlet Cubisto slingbacks, Briony Raymond jewels and a Sasuphi power coat.
  - Undated: tangerine Lanvin coat, unreleased Celine bag, Stuart Weitzman shoes and Jimmy Choo glasses.
  - Aug 1: tiered dress and Jacob & Co. earrings.
  - No Miranda product links appear in its body text, only in product cards.
- **Hello!**, Leanne Bayley, updated Nov 13, 2025. Opened. Lanvin pink blush trench (sold out), Sa Su Phi grey co-ord, and a Jimmy Choo text link (see below).
- **Grazia Malaysia (from Grazia UK)**, Hitanshi Kamdar, May 4, 2026. Opened.
  - Grey "Sasufi" suit; Sa Su Phi coat with a ribbed white blouse, navy trousers and ruby red Jacquemus heels.
  - Leather skirt look: Jimmy Choo sunglasses, plus a body-text link to Briony Raymond's Slim Sloan Diamond Ring.
- **The Star, reprinting The New York Times** (NYT Feb 26, 2026; The Star Mar 12, 2026). Opened. Covers the Sasuphi grey suit (trailer and office scene), the "signature Lauren blazer" that won Streep over, and a crisp beige Sasuphi coat.
- **The Star, reprinting the NYT**, May 7, 2026. Opened. Custom Balenciaga gown, Armani Privé couture overcoat in Milan, a "Lurex Oud" tie-neck blouse, and black cat-eye Prada glasses.
- **Istituto Marangoni maze35**, Agnese Pasquinelli, Jun 24, 2026. Opened. Opening office scene: grey Sa Su Phi jacket and skirt, DeiMille heels, Briony Raymond necklace. Also the Dries Van Noten fringed jacket in the boardroom, and a strass necklace at Irv's birthday party.
- **Fashionsnap** (Japanese), Mai Sugawara, May 1, 2026. Opened. Molly Rogers interview: Dries Van Noten tasseled jacket with a Libertine lavender blouse, Gabriela Hearst skirt and Gucci heels in the consultant meeting scene; CVS silver hoops.
- **Dazed**, Elliot Hoste, Jul 24, 2025 (first set look). Opened.
- **Dazed**, Isobel Van Dyke, Apr 29, 2026 (Rogers interview). Opened. Says Streep wore a lot of Sa Su Phi and that Miranda doesn't wear Prada.
- **Woman & Home US**, Caroline Parr, Jul 24, 2025. Opened.
- **ELLE via AOL**, Faran Krentcil, Mar 12, 2026 (trailer). Opened. See "Left out".
- **Also opened:**
  - Hello! "shoppers fought", Apr 30, 2026: CVS hoops, Armani Privé duster, Balenciaga gown
  - W easter eggs, May 1, 2026: Cartier Tank and the Balenciaga gown
  - Tatler Asia, May 7, 2026: crimson Valentino Rockstuds in the teaser
  - NBC New York/AP, Sep 27, 2025: D&G vinyl trench at the Milan show
  - motionpictures.org / The Credits, May 5, 2026
  - Harper's Bazaar India, Feb 3, 2026
  - Bustle, May 15, 2026 (tassel jacket)
  - EntertainmentNow, May 7, 2026
  - GMA, Jul 24, 2025
  - Vogue Scandinavia
  - Who What Wear "I Tracked Down Every Outfit" (cut off after look 4) and its red-heel piece (street style, not the film)

## Sites that blocked me or failed (not retried, not reached another way)

- **429:** schiaparelli.com, brionyraymond.com and kwitjewelry.com. The Briony Raymond and kWIT product URLs were confirmed through search results only.
- **403:** net-a-porter.com (product page), backstage.com (Rogers interview), endource.com. After NAP refused me, I didn't open the NAP Porter feature on Sasuphi; I used its search snippet only.
- **405:** smartbuyglasses.com.
- **Empty page:** glassesusa.com.
- **Body cut off:** Marie Claire US (Rockstud evolution piece), and Who What Wear US after look 4.

## Product links: what to re-check before publishing

- **Briony Raymond, all four pages:** the pages offer a choice of metals. The worn metal comes from INSTORE's text, so make sure the site shows the right metal.
  - **Slim Sloan Diamond Ring:** the search listing shows $12,650 in 18k yellow, white or rose gold.
    - **Metal conflict:** INSTORE says white gold in the purple-shirt look, but JCK says 18k yellow gold, with no scene.
    - **Second listing:** Grazia's link was a different handle (`/products/slim-sloan-diamond-ring-0082`), which I couldn't open. Search also shows a separate "Diamond Slim Sloan Ring" listing. I used the page titled exactly "Slim Sloan Diamond Ring".
  - **Jumbo Cobalt Necklace:** comes in several lengths. Snippets disagree on 14k vs 18k gold, so check that white gold is offered for the grey-suit look. If it isn't, set `color_sold_out`.
  - **Slim Sloan Ring:** snippets show $3,500 and $3,950. Price left out.
  - **Jumbo Sloan Dome Earrings:** search snippet shows $7,800. Price left out because I didn't open the page.
- **kWIT Mood Orb Ring:** the page has several stone options. Pink tourmaline is from JCK. Snippets show "from $4,995" and $7,995; JCK's text says $7,995. JCK's Aug 2025 piece gave $3,600 for the ring before the film.
- **Renato Cipullo Amethyst Goccio Earrings (Moda Operandi):** the name and the $10,950 price match JCK's text, but I couldn't check stock. Renato Cipullo's own site didn't turn up.
- **Jewelry-only looks:** the kWIT ring and Goccio earrings have no scene in any source. They are recorded as single-piece looks; merge them into a scene if one turns up.

## Pieces and looks left out, and why

**The Devil Wears Prada 2**
- **Jimmy Choo sunglasses: product_url left null.** The sources name two different models:
  - Hello!'s body text links the Jimmy Choo JC5030U in black at GlassesUSA (photo alt text: black with gold on the side).
  - W's product card (JC5031 at Sunglass Hut), Grazia's widget (Elina Black) and Woman & Home's "exact match" card (Elina, jimmychoo.com ELINA0JC5031) all point to the Elina JC5031. Woman & Home's text says "I'm pretty sure these are the exact sunglasses."
  - Hello! doesn't say which scene its photo is from.
  - The eyewear retailer blogs that name JC5030U aren't sources.
- **Gabriela Hearst skirt:** only W's product card names it ("Manuela Midi Skirt in Cognac Soft Leather"). Its text says only "a cognac Gabriela Hearst skirt", so there is no link.
- **Jacquemus Cubisto slingbacks:** W's text says "Cubisto sling backs", but Jacquemus sells both "Les Slingbacks Cubisto" and the higher "Cubisto H / Hautes" in red. W's card links the high pair. Picking one would be choosing the variant myself. Grazia calls them heels "adorned with bow detailing", which adds doubt.
- **Collina Strada bottle:** W's card links a *charcoal stripe* bottle, while the text says pink. No pink product is named.
- **Lanvin trench:** sold out (Hello!: "no longer available"; W: "no longer available online").
  - **Color:** Hello!'s text says "pink blush" and its photo alt says "peach". W says "tangerine", Dazed "peach" and INSTORE "camel" for the purple-shirt look.
  - **Same coat or two:** W gives the Lanvin coat its own undated entry, with an unreleased Celine bag and Stuart Weitzman shoes. That may be the same coat on another day.
- **Sa Su Phi pieces:** no source names the product.
  - The NYT says the "Lauren blazer" won Streep over, but not that the grey suit jacket is the Lauren.
  - A NAP Porter feature (snippet) says she wears the "Lauren" coat. Retailers list a Lauren belted blazer, a taupe wool-twill Lauren blazer and a camel Lauren trench, so I couldn't tie one to a scene and color.
- **Consultant/boardroom meeting look (no buyable piece):** Rogers to Fashionsnap names a Dries Van Noten tasseled jacket, Libertine lavender blouse, Gabriela Hearst skirt and Gucci heels. No products are named.
  - This may be the same day as the July 23 set look (lavender top plus GH skirt), but I didn't merge them.
  - ELLE links a deep purple 2024 Dries jacket on The RealReal (resale, one item), and doesn't clearly tie it to Miranda.
- **Trailer (ELLE, Mar 2026):**
  - **Schiaparelli spring 2026 striped blazer:** ELLE's text links schiaparelli.com product VE01382461982 for $7,500. The page returned 429 and no search showed it, so there is no link.
  - **Dries Van Noten diagonal-stripe jacket:** ELLE's text links NAP's "Striped jacquard blazer" (1647597358060446), 50% off. NAP returned 403. An Endource snippet confirms the code and a £396 sale price, but the color is unknown and it is probably sold out by now.
  - Neither look had a verifiable buyable piece.
- **Met Gala-style gala (Aug 1, 2025 set):**
  - Custom Balenciaga gown by Pierpaolo Piccioli, plus low Balenciaga shoes (Rogers to The Credits).
  - Jacob & Co. Infinia earrings (JCK). No product page turned up.
  - Nothing buyable.
- **Milan:**
  - Armani Privé SS25 couture overcoat with a "Lurex Oud" tie-neck blouse (couture)
  - Armani Privé look at the Last Supper scene
  - D&G vinyl trench at D&G's SS26 show
  - Nothing buyable.
- **Cartier Tank Française:** W confirms a Tank on Miranda, but the size and metal conflict. INSTORE says small steel; Marie Claire Taiwan says medium steel. Bella.tw (snippet) says small, and watch blogs give gold or WSTA0067.
- **Valentino Rockstud heels (teaser):** Tatler and Harper's Bazaar India say crimson or lacquered red Rockstuds, with no style named.
- **Other unnamed pieces:**
  - Prada black cat-eye glasses (NYT; no model)
  - Briony Raymond strass necklace at Irv's party (no product)
  - CVS silver hoops (drugstore; no product)
  - Celine bag (unreleased)
  - Stuart Weitzman shoes (no style)
  - Chanel messenger bags and Bottega Veneta Andiamo bags (Who What Wear: sourced via Fashionphile resale; no scene or style)

**Only Murders in the Building (Loretta):** one search. Every brand ID for Loretta (Sakkas shawl, Club Monaco, Ralph Lauren, Ted Baker) comes from WornOnTV, so all are excluded. AwardsDaily's Jun 2024 Covarrubias interview names no Loretta pieces. Variety's Loretta piece was skipped because of the known tollbit redirect.

**Big Little Lies S2 (Mary Louise):** one search.
- Bustle (Marie Lodi, Jul 3, 2019) quotes Friedberg: button-front shirts, sensible slacks, "Belgian loafers" and "old Hermès scarves".
- Harper's Bazaar Arabia (Sukriti Wahi, Jun 2019) names her Hermès scarf in episode 1.
- No styles are named and the scarves are old, so nothing is buyable.

**The Prom and the other titles:** skipped, as instructed.

## Excluded sources

- WornOnTV (OMITB)
- Just Jared (photo embeds inside INSTORE; not used as a source)
- Eyewear retailer blogs: fashioneyewear.com, pretavoir, bqwatches, chrono1010
- Suddenchic, a blog: only gives the Schiaparelli blazer as black-and-white striped
- yournextshoes.com
- pulse/aggregator snippets
