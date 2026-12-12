# Anne Hathaway: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 14 appearances and 42 pieces (40 identified, 1 custom, 1 vintage). 21 pieces have a product_url, and 1 of those also has alt_urls. One piece (Simkhai Kelso Skirt) is marked `color_sold_out`.

`node scripts/check-research.js` reports 0 errors and 1 warning: the Bvlgari Tubogas Necklace (ref. 359948) appears twice, at The Late Show (Apr 15 2026) and at the Odyssey press tour kickoff (Jun 30 2026). I kept both on purpose. Marie Claire (Jun 30 2026) says the kickoff necklace is the same collar she wore with the JW Pei bag on Colbert, and W also names a Bulgari Tubogas necklace at the kickoff.

**How this was researched**

- Every article link in the brief was opened with curl. All of them loaded.
- More articles were found through the Marie Claire and Zoe Report Anne Hathaway tag pages and through links inside articles. Those cost no searches.
- About 38 web searches were used, mostly to confirm product pages that blocked direct loading (Bulgari, Krewe, Vivaia, Lein, Schiaparelli, JW Pei, Brunello Cucinelli).
- Rule followed throughout: a product_url is only a page I opened or saw in search results for the exact product, named or linked by the source's own text. Shop-widget and carousel links were not used as identifications.

## Sources used

- **Marie Claire** (Meguire Hennes, Amy Mackelden, Halie LeSavage). The most useful source: its text names products and links them.
  - DWP2 press tour roundup (Mar 31 2026, updated Apr 27): the Schiaparelli press conference look.
  - Longchamp (Apr 15 2026), JW Pei/Bulgari (Apr 16), pencil skirt (Apr 23), leopard coat (Apr 30).
  - Dior Cigale (Jun 30), heeled flip-flops (Jul 1), Blumarine (Jul 5), mesh Mary Janes (Jul 16), semi-sheer tee (Jul 28).
  - Red-and-blue (Aug 10), Lein (Aug 11), Aflalo (Aug 17), NYFW Bulgari bag (Sep 10), Alémais (Sep 16).
  - Earlier: Gap shirtdress (May 2024), Ralph Lauren (Apr 2025), Golden Heart Awards (Oct 2025), WWD Honors (Oct 2025).
- **The Zoe Report** (Aaron Royce and others): Odyssey roundup (Jul 7 2026, updated through mid-July), red jumpsuit (Jun 30 2026), End of Oak Street crop top (Aug 10 2026), Idea of You roundup (Apr 29 2024), SXSW rhinestone dress (Mar 18 2024).
- **W Magazine:**
  - Pregnancy-style roundup (Jul 9 2026, updated Sep 22): the best dated timeline of the Odyssey, Oak Street and Verity looks.
  - Red jumpsuit (Jun 30 2026), goddess dress (Jul 14), Verity velvet set, Mother Mary screening (Apr 14).
  - DWP2 roundups, Mexico City, Shanghai, Ralph Lauren, Rome, Versace, Moncler.
- **Who What Wear** (Jul 29 2026): the Aquazzura Botanica sandals.
- **Woman & Home** (Aug 14 2026): the Chloé cardigan and Valentino Devain.
- **Good Morning America** (Aug 10 2026): Erin Walsh's custom Prabal Gurung credit.
- **Footwear News via Yahoo** (Apr 30 2024): So Kate pumps on Kelly and Mark.
- **PureWow and The Daily Beast:** confirm the JW Pei Lucia was black.
- **Also read for context:**
  - ELLE India, HELLO!, Tatler Asia, Complex, L'Officiel and Nylon.
  - Grazia, t2 (Telegraph India) and Woman & Home (Balenciaga).
  - t2 names a "Cult Gaia Kadimah Knit Dress" for Verity. I found no other source or product page for it, so it isn't used.

## Product links: how each was confirmed

- **Opened directly (HTTP 200, product matches):**
  - La Ligne Colby Pant in Navy ($325, in stock).
  - La Ligne Jenny Mid-Rise Drawstring Jean. The only wash is Dexter medium blue, $225, so Marie Claire's "Jenny Jeans from La Ligne" can only mean this page.
  - Valentino Devain Small Shoulder Bag in Jacquard Lurex, Gold/green ($2,200, in stock).
  - Longchamp Le Roseau XS Handbag, Black, 10278HFP001 ($690, in stock).
  - Ounass page for Stella McCartney High Summer Hybrid T-shirt in Net (White, in stock, priced in OMR). This is the page Marie Claire linked. I found no US page for it, so there is no price.
  - Level Shoes US page for Aquazzura Botanica 105 Sandals in Pink (in stock, $1,125 there). The price in the JSON is Who What Wear's $1,220.
  - Shopbop Simkhai Kelso Skirt: in stock in Black only ($375).
- **Seen in search results (site blocked direct loading):**
  - Bulgari: Tubogas Necklace 359948 (en-us), Vimini Necklace CL860499 (en-us), Serpenti Tubogas Watch 104302 (en-int; no en-us page surfaced), Serpenti Cuore 1968 Top Handle 295311 (en-ie; no en-us page surfaced; light amethyst), Fiorever Ring 356916 (en-int, €15,000), Serpenti Viper Bracelet 357277 (en-ca). Bulgari jewelry is mostly "contact us" or by appointment.
  - Krewe Sasha in Maple: krewe.com shows $335 with a "Sold Out" label next to a "Pre-Order" option. Pre-order counts as buyable, but recheck this one.
  - Vivaia Emeline (Round-Toe Kitten-Heel Sandals) in Ruby Red, $129: some sizes in stock.
  - Brunello Cucinelli net knit blazer, Blue, ref. 261MDV762116: the Zoe Report linked the en-us page, which returned 403. I used the en-gb page from search (£8,350).
  - Schiaparelli Fringed Cowboy Shirt ($7,600), Fringed Pencil Skirt ($6,500) and Eye Bijou Belt ($6,600): all three are the pages Marie Claire linked. Shirt plus skirt adds up to Marie Claire's $14,100.
  - Chloé pointelle scalloped cotton cardigan, CH26AMC10850101, White, £875 on chloe.com en-gb. The alt_url is the Mytheresa US page for the item Woman & Home linked. That page loaded (200) but renders by script, so I couldn't read the product details on it.
- **Color sold out:** I couldn't find the turquoise Kelso anywhere. The style is still sold in Black at Shopbop, so it carries `color_sold_out: true`. The Zoe Report linked a 2024 Net-a-Porter page (403) named "Kelso layered ribbed mesh midi skirt". Shopbop's "Kelso Skirt" (plissé mesh, layered ruffle hem, photos uploaded March 2024) looks like the same style.

## Pieces recorded with product_url null (and why)

- **Lein Alexandra Top and Banks Trouser (Kimmel):** the brand's site lists both as sold out. The trouser page also says "made to order, 16–20 weeks", so it may be orderable. Lein (Shopify) returned 429 to me, so I couldn't check.
- **JW Pei Lucia, black, $99 (Colbert):** no plain black $99 Lucia page turned up. jwpei.com search showed Jet Black (quilted, $139), woven, faux suede and crystal versions, and none matches. jwpei.com returned 429.
- **Aquazzura Gia Sling 105 (Oak Street premiere):** the page the Zoe Report linked now returns 404, and no other store page surfaced.
- **Aquazzura Bellini Beauty 105, red (Odyssey kickoff):** sold out. FWRD says "no longer available".
- **Alaïa Le Coeur, red (kickoff):** W linked a Saks page (403). Net-a-Porter and Mytheresa listings exist, but I couldn't confirm which one is the same red, so I left it null.
- **Ashlyn top ($750) and jumpsuit:** Marie Claire's text gives no product name. Its shop widget shows "Bennett Crewneck" in red, but that is a widget, not an identification.
- **Bulgari Fiorever Earrings (SXSW):** the ref the Zoe Report linked (356911) didn't surface. Search shows only 357323.
- **Warp east-west bag, $350 (Mexico City press conference):** Marie Claire's text names brand and price but no model or color. Its widget shows the Tobla bag. I left it out of the JSON.
- **Gap Poplin Shirtdress by Zac Posen (Bulgari Rome, May 2024):** the page is live but every size is out of stock. Sold out.

## Appearances left out, and why

- **Verity press tour (Sep 2026):**
  - Sep 15: custom Alémais.
  - Sep 19: brown Cult Gaia knit set and a red Rabanne bag.
  - Other looks: a Cult Gaia knit dress with Roger Vivier mules, and a Carolina Herrera Spring 2027 red set (still runway).
  - None names a product I could find for sale. The Bulgari "Serpenti Duo" crystal bag isn't named consistently between sources.
- **Verity NY premiere** (Prabal Gurung atelier), **Odyssey premieres and photocalls** (custom Dior, Prada and Louis Vuitton), **DWP2 premieres in New York, London and Tokyo**, **Mother Mary premiere** (Lever Couture), **Oscars 2026**, **Met Galas 2025 and 2026**: all custom or couture, with no named buyable pieces.
- **Odyssey, Today show (Jul 16 2026):** the teal Alaïa jersey dress and Gianvito Rossi "Manhattan" sandals in mirrored gold. Neither has a product page in that color. Harrods lists the Manhattan only in silver, and the heel height is unknown.
  - Sources disagree on the show: W says Today, and Marie Claire says Good Morning America.
- **Odyssey London press, first day (Jul 2026):**
  - The Blumarine Resort 2027 dress is runway.
  - The Chanel heart bag was a one-off pre-owned Fashionphile listing (1907706). It didn't surface in search, and Fashionphile returned 429.
  - Other white CC in Love listings exist, but they are different items.
- **Odyssey Late Night with Seth Meyers (Jul 13), SiriusXM / Andy Cohen, Lela Rose look (Jul 1):** custom GapStudio and Cult Gaia pieces, or no product names.
- **DWP2 press tour:** Mexico City red carpet, Tokyo, Seoul, Shanghai and London BBC Radio (Apr 23).
  - These were Fall 2026 runway pieces with no product names: Stella McCartney, Sacai, Vaquera, Balenciaga and Susan Fang.
  - The Bulgari Serpenti sunglasses ($730) and Louboutin So Kate in maroon suede (Apr 23) are named, but no exact model or color is given.
- **Mother Mary NY screening (Apr 13 2026):** Lever Couture gown and unnamed accessories.
- **After the Tonight Show, Apr 29 2026:** the green leopard coat and Bulgari sunglasses, with no product pages.
- **2025:**
  - **Golden Heart Awards (Oct 20):** the Michael Kors cashmere tee page Marie Claire linked is gone. The Bulgari Tubogas watch, choker, earrings and ring are named only by line and price, so I didn't match refs myself.
  - **WWD Honors (Oct 28):** vintage Valentino, and Bulgari Divas' Dream earrings without a ref.
  - **Balenciaga SS26 show:** the band tee has no product name.
  - **Ralph Lauren show (Apr 17):** Spring 2025 runway look.
  - **Versace pre-Met party** and **Bulgari Shanghai (Jan 8):** no named buyable pieces.
- **2024:**
  - **Idea of You premiere:** custom Versace.
  - **Today show:** the Patou bag color isn't stated, and the Farfetch link returned 403.
  - **92NY screening:** the Jimmy Choo Rene Flowers 100 page isn't found, so it's likely discontinued.
  - **Tonight Show:** Fleur du Mal and Des Phemmes, with no links.
  - **Bulgari Rome:** the Gap dress is sold out.
  - **Versace FW24 show** and **Moncler Grenoble show:** runway looks.
- **Excluded as personal or off-duty:**
  - The pregnancy-announcement video (Jun 2026) and the Dior Cigale outing (Jun 29, "off-duty").
  - The Alaïa Fishnet Ballerinas outing (Jul 15, "off-duty").
  - Milan with family (Mar 2026), the Fabiana Filippi dinner (Jun 2024) and the Atlanta Hawks game (Mar 2024).
- **Excluded as on-screen:** DWP2 set photos (Valentino, Coach, Nili Lotan, Levi's). Those belong to the on-screen step.

## Doubts to check

- **Odyssey kickoff (Jun 30 2026):** Zoe says the Four Seasons Downtown and W says the Bowery Hotel, so place is just "New York". Both red looks are dated June 30 by Marie Claire and the Zoe Report.
- **"Leaving ABC Studios" look:**
  - Only the month is known. W's timeline puts it between the NY premiere (Jul 14) and the Today show (Jul 16).
  - The Zoe Report says beige thong-strapped mules, while Woman & Home says Vivaia kitten heels. Shoes are left out.
- **Odyssey NY street-style look (Brunello blazer, Colby pants):** the Zoe Report and W list it among press tour looks. The shoes and bag differ between sources (Alaïa flats vs thong sandals), so they're left out.
- **D23 place:** recorded as "California", as Marie Claire says. W mentions a separate D23 showcase look (J'Amemme top, white satin pants) that I didn't record.
- **Brand name "McQueen":** written as the sources (Marie Claire, W) write it. The product site is alexandermcqueen.com.
- **Bulgari links:** non-US regional pages where no en-us page surfaced (Serpenti Tubogas Watch, Serpenti Cuore 1968, Fiorever Ring, Serpenti Viper Bracelet).

## Sites that blocked me

- **403:** bulgari.com, net-a-porter.com, saksfifthavenue.com, farfetch.com, vivaia.com, shop.brunellocucinelli.com, us.jimmychoo.com, alexandermcqueen.com, ssense.com.
- **429:** krewe.com, leinstudio.com, schiaparelli.com, jwpei.com, warp-online.com, ashlynnewyork.com, simkhai.com, fashionphile.com.
- **Redirected (product gone):** Moda Operandi's Michael Kors tee and Prada's Bonnie linen bag page.
- No amazon.com pages were loaded.
