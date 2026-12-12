# Zendaya: off-screen notes (step 3)

Researched 2026-12-11/12, newest first, back to 2024-01. Output: `off_screen.json`, with 7 appearances and 25 pieces (24 identified, 1 custom). 9 pieces have a product_url, and 2 of those also have alt_urls.

`node scripts/check-research.js` reports 0 errors and 1 warning: "no color" on the Le Silla stilettos (Berlin, Dec 6 2026). The warning is correct, and I left it on purpose: Marie Claire and W name the shoes but no source gives a color.

An earlier run also flagged black So Kate pumps as "same piece already listed" (Madrid premiere and the Louis Vuitton Fall 2026 show). For the LV show, the shoe name came from Marie Claire and the color from theFashionSpot, so no single source stated "black So Kate". I removed that item rather than combine two sources.

**How this was researched**

- Every article link in the brief was opened directly with curl. All of them loaded.
- About 30 web searches were used, mostly to confirm product pages that stores blocked.
- Rule followed throughout: a product_url is only a page I opened or saw in search results for the exact product. Several pages the sources linked were blocked, so in those cases I used a search-confirmed page for the same reference instead. Each case is listed below.

## Sources used

- **Marie Claire** (Meguire Hennes and others), the most useful source. Its articles name products and link them.
  - Dec 7 2026: Aniye Records, Berlin.
  - Jun 15 2026: Madrid, Stéfère earrings.
  - Jun 17 2026: Amsterdam, Tiffany earrings.
  - Mar 10 2026: LV Fall 2026 show, Cartier.
  - Also read for context: Dec 1, 2, 9, 10 2026; Jul 13, 16, 24 2026; Apr 2 2026; Mar 15, 26 2026; and others.
- **The Zoe Report** (Aaron Royce):
  - Spider-Man roundup, Jun 25 2026, updated through July. Source for the Shanghai Coach look, the Miss Z link, the Conner Ives look and the Khaite Miles link.
  - Odyssey roundup, Jul 8 2026.
- **W Magazine:** Berlin (Dec 7 2026), Dune 3 roundup (Dec 8), SiriusXM (Dec 1), Madrid (Jun 15), Spider-Man roundup (Jun 17), Tribeca/Khaite (Jul 1), Vetements (Jul 20), Kimmel (Mar 17), Tonight Show (Apr 2), Erdem (Apr 1), Paris (Mar 25/26), Tory Burch (Apr 24 2024).
- **Who What Wear** (Eliza Huber), Apr 25 2024: Tory Sport set, Kate 100 and Bulgari, each linked and priced in the text.
- **Also read:**
  - Bustle, Coveteur and Tom + Lorenzo (Dune 3 trailer launch credits).
  - Harper's Bazaar India, Tatler Asia, HELLO!, Complex, Dazed.
  - theFashionSpot, via AOL: confirms the silver Clash hoops and bracelet at the LV show.
  - Free Press Journal and ¡HOLA! (background only).

## Product links: how each was confirmed

- **Aniye Records Blazer Lizy and Lizy Pants, Desert.** Both brand pages opened: in stock, $572 and $451 (USD on the page, Dec 2026).
  - Marie Claire's text says $1,110 for the pair, and its shop widget showed $620/$490. I used the brand page prices.
- **Christian Louboutin Miss Z 120, Bianco (Shanghai).**
  - The Zoe Report linked Saks (403 to me).
  - The Louboutin US page for the Miss Z in Bianco patent (1250916W302) appeared in search. I couldn't open it (403), so there's no price.
- **Khaite Miles Loafer 35, black (Shanghai).**
  - The Zoe Report linked khaite.com/collections/flats/products/miles-loafer-35-in-black-leather, which returned 429.
  - Search showed no khaite.com black-leather page, only the suede and ostrich versions. It did show LuisaViaRoma 82I-40H016, a black-leather 35mm Miles loafer, which I used.
  - **Check:** that the LuisaViaRoma page is the Miles style and still in stock, and whether the Khaite page above is live.
- **Tiffany HardWear Large Link Earrings, white gold with pavé diamonds (Amsterdam).**
  - Marie Claire linked .../tiffany-hardwear-18k-white-gold-round-brilliant-diamonds-earrings-70353148.html (tiffany.com 403).
  - Search shows product number 70353148 on tiffany.com/.../tiffany-hardwear-link-earrings-70353156, which I used.
  - **Doubt:** that listing gives 1.18 ct. Marie Claire's $22,800 may belong to a heavier pavé version (product 72303822, 3.24 ct). Check that the price and variant match before promoting.
- **Stéfère Diamond Sapphire Long Line Earrings (Madrid).**
  - Marie Claire's in-text link. marissacollections.com returned 429, but the page appeared in search at $19,510, matching Marie Claire's text.
  - The Zoe Report calls them "Sapphire Web" earrings. That may be a nickname; check that it's the same pair.
- **Clash de Cartier Ring, Medium Model, white gold (LV show).**
  - Marie Claire linked cartier.com/en-us/.../clash-de-cartier-ring-medium-model-CRB4233000.html (cartier.com 403).
  - Search confirmed CRB4233000 on Cartier's Luxembourg site, which I used. The alt is Selfridges' medium 18ct white gold Clash ring, also from search.
  - The US link above is probably the better page for US shoppers if it opens.
- **Clash de Cartier Hoop Earrings, Small Model, white gold (LV show).**
  - Marie Claire linked cartier.com/en-us/.../clash-de-cartier-hoop-earrings-small-model--CRB8301534.html (403).
  - Search found Harrods UK listing model CRB8301534, small white gold, which I used.
- **Clash de Cartier Bracelet, Medium Model (LV show): product_url null.**
  - Marie Claire linked reference B6065717 (403).
  - Search found only resale listings for that reference, and no current Cartier or store page.
- **Cartier Love Unlimited Bracelet, yellow gold: product_url null.** Marie Claire says it is sold out online.
- **Christian Louboutin Kate 100 Leather Pumps, white (Challengers, 2024).**
  - Net-a-Porter page (the one Who What Wear linked) seen in search: still listed at $795, few sizes left.
  - Alt: Louboutin's own Kate 100 nappa Bianco page (3190048W222), seen in search.
- **Tory Sport Tech Piqué Chevron Polo and Side-Stripe Tennis Skirt, color 359: sold out.**
  - Both toryburch.com pages opened: every size is OutOfStock.
  - The skirt URL now redirects to a "Tech Piqué Tennis Skirt", also out of stock.
- **Bulgari Serpenti Viper bracelet (2024): product_url null.** Saks returned 403. Search showed only Bulgari regional pages, with no reference matching 3.04 ct white gold.

## Sites that blocked me

- **HTTP 403:** saksfifthavenue.com, cartier.com, tiffany.com, net-a-porter.com, christianlouboutin.com, coach.com, jacquemus.com.
- **HTTP 429:** khaite.com, fleurdumal.com, marissacollections.com, erdem.com, ermannoscervino.com, christiancowan.com, dipetsa.com, pamellaroland.com, matieresfecales.com.
- **Not found or unreachable:**
  - loewe.com: the 2024 "I Told Ya" tee page returns 404.
  - asava.co.th: no response.
  - AOL syndications: several returned 404.

## Appearances left out, and why

**No piece can be bought now, or no source names a buyable product**

- **SiriusXM, Nov 30 2026.** Issey Miyake Spring 2027 runway dress, not in stores yet. The Fope jewelry and Louboutin pumps aren't named products.
- **Jimmy Kimmel Live!, Dec 1 2026.** Custom Fear of God slip dress.
- **Dune: Part Three London press, Dec 9 2026.** Asava Fall 2026 shirt and trousers, with no product names. Marie Claire linked a Fleur du Mal "Molded Luxe Triangle Bra" in ivory, but fleurdumal.com returned 429 and search shows that bra only in tan. Add this look if the ivory page is live.
- **The Odyssey Today Show, Jul 13 2026.**
  - Marie Claire says the Jacquemus Spring 2027 dress "won't be available until early 2027".
  - Harper's Bazaar names "cream Tourni pumps", but Jacquemus sells several Tourni versions (snake-effect ivory, mesh, quilted beige) and no source says which.
  - The Fope earrings appear only in a shop widget.
- **The Odyssey, New York, Jul 1 2026.** Khaite Resort 2027 blouse and skirt, with no product names. W also says "blouse and shorts" in a later article.
- **The Drama, GMA and Tonight Show, Apr 1 2026.**
  - GMA: Erdem Fall 2026 jacket and dress made from scraps. Bustle says it "hasn't even hit stores".
  - Tonight Show: Marie Claire linked Zimmermann's Valiant Lingerie Gown on Moda Operandi. It is sold out and the trunkshow has expired; I found no other store selling it.
- **The Drama, Paris, Mar 24–25 2026.** Ermanno Scervino Fall 2026 slip and coat; Matières Fécales Spring 2026 dress; Francesco Scognamiglio couture. None has a product name. The Scognamiglio look includes the same Fleur du Mal bra, which is unconfirmed (see the London entry above).
- **The Drama, Las Vegas wedding-chapel promo, Mar 14 2026.**
  - The outfit is vintage Louis Vuitton Spring 2004.
  - Marie Claire names "So Kate Pumps in Safki", but I couldn't confirm "Safki" as a Louboutin color. Its shop widget links a beige So Kate 120 patent.
  - The Love Unlimited bracelet is sold out.
- **Dune: Part Three trailer launch, Mar 17 2026.** Elie Saab Pre-Fall 2026 leather jacket, skirt and boots, with no product names.
- **Jimmy Kimmel Live!, Mar 16 2026.** McQueen Fall 2026 gown and Moschino Fall 2026 suit, with no product names.
- **Spider-Man tour, other stops:**
  - New York photocall: Vetements Spring 2027 menswear, not in stores.
  - Berlin, Jun 22: custom Coach jersey, plus a plaid skirt with no product name.
  - Paris: vintage Mad Engine tee.
  - Rome: vintage Versace.
  - Madrid, second look: Ernesto Naranjo red dress.
- **The Odyssey, Tonight Show, Jul 15 2026.** Custom Jitrois dress. The Miss Z pumps and Tiffany earrings appear only in a shop widget, with no exact product.
- **Louis Vuitton shows:**
  - Spring 2026, Sep 30 2025: the silver coat isn't a named product.
  - Cruise 2027, May 20 2026: custom dress, plus runway pieces with no names.
  - Spring 2027, Oct 2026: a custom coat re-worn, and jeans with no name.
- **WNBA Finals Game 5, Oct 26 2026.** The On x Zendaya Studio Long-T sold out (Marie Claire, Dec 2026).
- **Challengers screening, Apr 22 2024.** Loewe "I Told Ya" tee: the loewe.com page is 404.
- **Challengers, Monte Carlo, Apr 13 2024.** Brunello Cucinelli Fall 2024 sweater and skirt, with no product names.
- **Dune: Part Two London photocall, Feb 14 2024.** Roksanda Fall 2024 suit, with no product names. The Bulgari pieces aren't named either.

**Red carpets with custom or archival gowns and no buyable named piece**

- Dune: Part Three world premiere, Dec 2 2026: custom Jean Paul Gaultier, unnamed Chopard pieces.
- Berlin, Paris and London Dune 3 premieres and photocalls: custom Givenchy, Mugler, Louis Vuitton and Schiaparelli, and archival McQueen. The McQueen Spring 2027 suit isn't in stores.
- Governors Awards 2026: archival Giles Deacon.
- Emmys, Sep 14 2026: custom Prada. The Mikimoto "Les Pétales Place Vendôme" earrings come in several variants, and no source says which one.
- Euphoria S3 premiere, Apr 7 2026: Ashi Studio couture. The source names only the Chopard L'Heure du Diamant collection, not a product.
- Golden Globes 2025: Bulgari high jewelry.
- Met Gala 2024: Margiela couture and vintage Givenchy.
- All the Odyssey and Spider-Man premieres: custom, couture or archival pieces.

**Left out as personal or off-duty**

Paparazzi street style not tied to work:

- Tribeca tank top and jeans after press, Jul 1 2026.
- Beverly Hills, Feb 18 2026.
- L.A. art gallery, Sep 17 2026.
- Paris shopping, Oct 8 2026.
- London, Aug 2025.
- Airport looks.

Also left out: The Row looks from A24's The Drama promo photoshoot, which isn't a public appearance. Marie Claire also said the loafers were unconfirmed.

## Doubts

- **Shanghai dates:** both looks are recorded as 2026-07. The Shanghai premiere was Jul 24 (W), but no source gives the day of either press look.
  - The Zoe Report says the Conner Ives suit came before the Coach look the same day. Those are my "first look" and "second look" labels.
- **Shanghai Coach look:** the sources disagree. The Zoe Report says black trousers and a beige leather tie; Tatler Asia says navy trousers and a slim grey tie. I followed The Zoe Report, which is also the source of the Miss Z link.
- **Madrid:** W's first article, Marie Claire and The Zoe Report call it the premiere red carpet. W's later roundup and the step 1 brief call it a photocall (the brief adds Four Seasons Hotel). I used "premiere".
- **Amsterdam skirt:** recorded as custom. Marie Claire says Roach cropped and cinched the runway skirt; The Zoe Report calls it customized.
- **Personal-life content:** Marie Claire's Cartier article frames the Clash ring as a possible wedding band. The JSON records only the jewelry, with no personal context.
