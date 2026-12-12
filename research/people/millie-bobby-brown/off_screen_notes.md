# Millie Bobby Brown: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 4 appearances and 8 pieces (all 8 identified). 6 pieces have a product_url, and 3 of those also have alt_urls.

`node scripts/check-research.js` reports 0 errors and 1 warning: "no color" on the Epona Valley head scarf (Enola Holmes 3 after-party). I left it on purpose. Marie Claire names the brand but gives no color. E! Online calls it "a floral head scarf" but doesn't name the brand, so I didn't combine the two.

**How this was researched**

- Every article link in the brief was opened directly with curl. All of them loaded, including RealityTea, which I used only as a pointer.
- About 50 web searches, mostly to confirm product pages on stores that blocked fetching.
- Rule followed throughout: a product_url is only a page I opened or saw in search results for that exact product. Shop-widget links were never used as identifications.

## Sources used

- **WWD / Footwear News**, the most useful. Its tag pages (wwd.com/tag/millie-bobby-brown/, pages 1 and 2) list dated write-ups for nearly every appearance.
  - Thong wedge sandals, Jul 10 2026: Play-Doh launch, Schutz and Donde Esteban.
  - Paris Texas mules, May 14 2026: Netflix Upfront.
  - Manière de Voir, Dec 8 2025: Fallon.
  - Also: Bronx and Banco (Nov 10 2025), Galia Lahav (Jun 2026), Electric State London sandals (Mar 4 2025), Dolce & Gabbana Madrid (Feb 27 2025), Versace on Today (Mar 11 2025), Fallon/Rabanne (Mar 12 2025), Drew Barrymore (Mar 13 2025), SAG (Feb 23 2025), Brits, Cult Gaia on Fallon (Mar 1 2024), Princess Polly (Miami Open), Mills for Walmart.
- **Marie Claire** (Meguire Hennes): Enola Holmes 3 after-party (Jun 2026), Stranger Things FYC (Nov 2025), Ashi Studio London (Nov 2025), leopard London look (Mar 2025), Moon Boots (Dec 2025), Banana Republic travel look.
- **Harper's Bazaar**, Dec 9 2025: the Manière De Voir catsuit, linked in the article text to the brand page.
- **E! Online**, Jun 26 2026: after-party shoes (Studio Amelia Wishbone 90 Heel in beige).
- **HELLO! Fashion:** Stay Plush party (Tiger Mist), Macy's/Delsey, Fallon catsuit, after-parties, Damsel, LV show.
- **Also read:** ¡HOLA! USA, The Zoe Report, Bustle, Sports Illustrated Lifestyle, ELLE via AOL, Parade via AOL, Cinemablend, Sky TG24, Who What Wear, Fox News.

## Product links: how each was confirmed

- **Schutz Roslyn wedge sandals, Sugar White (Play-Doh).**
  - FN names them, with the hedge "appeared to be wearing", and gives $138 at Saks.
  - The Shopbop page opened: "Roslyn Jelly Wedges - Sugar White", $138, InStock.
  - The Schutz page (schutz-shoes.com/products/roslyn-sandal-s26-heel-height-low-s2249600180009) returned 429. A search summary says it was sold out, so I didn't use it.
- **Donde Esteban Flores Silk Chiffon Long Dress (Play-Doh): product_url null.**
  - No brand page found: dondeesteban.com redirects to a parked "/lander" page.
  - Revolve has a "Flores Silk Chiffon Long Halter Dress", but that is a different cut (halter). Thingtesting lists the "Flores Silk Chiffon Long Dress" at $537, but that isn't a store.
- **Mirror Palais Amantes Long Sleeve Top and Amantes Lady Length Skirt, Caramelo (after-party).**
  - Marie Claire's text names "the matching Amantes set from Mirror Palais": an "almost sold-out long-sleeve" and a "knee-length skirt".
  - mirrorpalais.com returned 429. Both product pages appeared in search, titled "Amantes Long Sleeve Top in Caramelo" and "Amantes Lady Length Skirt in Caramelo". The skirt's URL slug is anemone-skirt-in-caramel.
  - **Doubts:**
    - The color is my reading. The text says "nude-tinted" and E! says "sheer brown", and Caramelo is the only colorway I saw.
    - A search summary said the top's page shows preorder, with sizes unavailable. Check that both are still purchasable.
    - The top's brand-page price was $595 per a search summary, and MC's widget shows $416/$556. I left price null because I couldn't open the page.
- **Studio Amelia Wishbone 90 Heel, Beige (after-party).**
  - Named by E! Online.
  - The Revolve page (SAML-WZ28, "Studio Amelia Wishbone 90 Heel in Beige") appeared in search with in-stock schema. Revolve timed out for me.
  - The alt is Kith STF403CFS-BGE, beige and shown on sale in search (429 for me).
  - Level Shoes (F403CFS-BGE) opened but was OutOfStock, so I left it out.
- **Manière De Voir Martine Pointelle Knit Bardot Jumpsuit with Belt, Black (Fallon, Dec 7 2025).**
  - Harper's Bazaar links the brand page in its text. manieredevoir.com returned 429, but the page appeared in search under the same title.
  - The Nordstrom alt (8880641) loaded, but only as a script shell, so I couldn't confirm the color shown.
  - The US brand page also exists: us.manieredevoir.com/products/pointelle-knit-bardot-jumpsuit-with-belt-black.
  - Price left null. Search summaries gave £170 / $240, but I didn't see them on a page I opened.
- **Tiger Mist Octavia Dress, Cherry Red (Stay Plush, Nov 11 2025).**
  - HELLO! names "Tiger Mist's Octavia Mini Dress" in crimson.
  - On tigermist.com the red version is titled "OCTAVIA DRESS - RED : CHERRY RED". Other colors are titled "Octavia Mini Dress".
  - tigermist.com returned 429, and the page was seen in search. The ASOS US listing is the alt, also seen in search.
  - **Doubt:** a search summary said most sizes were out of stock. Pacsun has several Octavia listings, but all returned 403.
- **Date:** HELLO! (published Nov 12 2025) says the party was "on Tuesday", so I recorded Nov 11 2025.

## Sites that blocked me

- **429:** mirrorpalais.com, georgeshobeika.com, manieredevoir.com, tigermist.com, schutz-shoes.com, kith.com, florencebymills.com.
- **403:** thefashionspot.com, bloomingdales.com, therealreal.com, pacsun.com, ssense.com, eponavalley.com.
- **Timed out:** revolve.com. bronxandbanco.com returned 522.
- **Other:** Mytheresa returned only a script shell with no product data.

## Appearances left out, and why

- **Netflix Upfront 2026, May 13 2026: buyable only if the pages check out.** WWD/Footwear News names everything:
  - Georges Hobeika spring 2026 "Structured Sweetheart Corset" and "Pleated Column Short Skirt".
  - Paris Texas Lidia mules in "a patent leather light cream shade", which FN says retail for $745.
  - **Why it's out:**
    - georgeshobeika.com returned 429. Neither product turned up in searches of that site. RealityTea links .../products/structured-sweetheart-corste and .../products/pleated-column-short-skirt. Worth a manual check.
    - Paris Texas sells no Lidia in a color named "cream" that I could find, only beige/Almond and white. I didn't want to pick the color variant myself.
- **Stranger Things FYC event, Nov 8 2025: left out (likely sold out).**
  - Marie Claire names the Bronx and Banco Liora gown ($920, Nov 2025), and Revolve page BROR-WD886 exists ("Bronx Banco Liora Gown in Black").
  - A search summary says that page shows the gown as sold out, and I couldn't open Revolve or the brand site.
  - If it has been restocked, add it: https://www.revolve.com/bronx-banco-liora-gown-in-black/dp/BROR-WD886/
- **The Electric State London screening, Mar 4 2025: product unconfirmed.**
  - FN names Paris Texas Lidia patent mules in Rouge Noir ($545), worn with a Wiederhoeft fall 2024 gown.
  - Rouge Noir shows up only on the Lidia 70 at Mytheresa/SSENSE, and Moda Operandi shows it sold out. FN doesn't give the heel height, and I couldn't open any page to check stock.
- **The Tonight Show, Jun 2026 (Enola Holmes 3 promotion, TZR Jun 26 2026): nothing buyable.**
  - The dress is a vintage Roberto Cavalli blouse; TZR links a TheRealReal listing, which returned 403.
  - The Zoe Report's text says "Aquazzura's Love Me sandals", but its link goes to Bloomingdale's "aquazzura-womens-love-struck-sandals". No "Love Me" model turned up in search, so the shoe is unresolved.
- **Enola Holmes 3 world premiere, Jun 25 2026:** custom Galia Lahav gown. Nothing buyable named.
- **Florence by Mills x Delsey at Macy's Herald Square, Dec 2025: sold out / not found.** HELLO! names the Florence by Mills Softie Flex Bodysuit and Total Softie Wide Leg Jean. No store page turned up, and the brand site returned 429. The Florence by Mills fashion line seems to have been replaced by Mills for Walmart (Jan 2026).
- **Stranger Things S5 after-party, Nov 6 2025:** ELLE (via AOL) and Marie Claire say burgundy Mirror Palais corset and micro skirt, but no product names.
- **Stranger Things S5 premiere (custom Rodarte, Nov 6 2025) and London screening (Ashi Studio couture with custom Aldo pumps, Nov 13 2025):** custom.
- **Joy Awards 2026:** Tamara Ralph fall 2025 gown and Chopard earrings, with no model named.
- **Electric State tour, Feb–Mar 2025:**
  - The LA premiere and Brits were Annie's Ibiza one-offs, the Madrid premiere was a 1998 Armani, the NYC fan screening was Tamara Ralph couture, and SAG was Louis Vuitton (custom per WWD).
  - **Madrid press conference:** a Dolce & Gabbana spring 2021 suit. The boots are credited to "Asos" by WWD but to Simmi London by FN, so they're unresolved.
  - **Today show:** Versace resort 2025 suit.
  - **Fallon:** Rabanne SS23, borrowed.
  - **Drew Barrymore:** no brand named.
  - **Leopard London press look:** no brands named.
- **Damsel tour, 2024:**
  - **Fallon, Feb 29 2024 (WWD):** the Cult Gaia Carletta dress turned up nowhere in search, and the Steve Madden pumps aren't named.
  - **Photo call:** Kelsey Randall x Swayed Stature corset.
  - **Premiere:** custom Louis Vuitton.
- **Louis Vuitton FW24 show:** runway Louis Vuitton, with no product names.
- **Who What Wear, May 17 2026:** Arakii peplum trench, Jimmy Choo pumps and stovepipe jeans in New York. The occasion isn't stated and no product is named, so it isn't clearly a working appearance.
- **Personal outings, left out under the no-private-life rule:** the Miami Open (with family), date nights, and travel looks.

## Other doubts

- **Play-Doh:** FN hedges on the Schutz sandals ("appeared to be wearing"). ¡HOLA! says "minimalist nude thong sandals" and doesn't name a brand.
- **Fallon, Dec 2025:** Harper's Bazaar notes she wore the jumpsuit's straps pulled up, not off the shoulder. The product is the same.
- **Stylists:**
  - WWD and Sports Illustrated credit Ryan Young for the Nov–Dec 2025 looks.
  - Marie Claire, WWD and FN name Summer Lahti for the summer 2026 Enola Holmes 3 looks. She's not in the brief's stylist list, and step 1 had flagged her as unconfirmed; these sources confirm her.

**Review (Dec 12, 2026):** the skirt's link was dropped: Marie Claire's text names the Amantes set, but its shop button for the "Amantes Lady Length Skirt" points at an "anemone-skirt" page. The Revolve link for the Studio Amelia heel had a placeholder in its address; replaced with Revolve's own page for it ("Wishbone 90 Heel in Beige"), and the unverified Kith link dropped. Summer Lahti added as stylist: Marie Claire's text names her for the Enola Holmes 3 premiere.
