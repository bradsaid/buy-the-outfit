# Maya Hawke: on-screen notes (step 2)

Researched 2026-12-13. Scope: Do Revenge (Eleanor) only; Stranger Things skipped as instructed. Output: `on_screen.json`, 1 title, 1 look, 2 pieces (both "confirmed"), 1 with a product_url (live), 0 with alt_urls. `node scripts/check-research.js` reports no issues.

Do Revenge is a 2022 film dressed largely from small indie labels, one-offs and custom pieces, so almost nothing is still for sale. Only one look has a piece you can buy now.

## Sources used

- **Miracle Eye, Jane Overall in Marigold product page** (https://shopmiracleeye.com/products/jane-overall-in-marigold): "AS SEEN IN: Netflix film "Do Revenge" starring Maya Hawke of Stranger Things!" The brand names the exact product, so it is the source for the overalls. $225.00 USD, in stock (made to order), page opened with our User-Agent (200, no bot gate).
- **The Zoe Report** (Hayley Prokos, Oct 1 2022, updated Feb 2024; costume designer Alana Morshead interview): names the scene ("when they broke into the school farm") and credits Miracle Eye with the "floral overalls and hat ensemble". Source for the hat. Its shop-box links (Jane Overall, MUAVES Quick Dry Hair Wrap, 3 Women crop top, Chungawawa "Hippie" earrings, Intentionally Blank "Human Nature" hat) were not used as identifications.
- **E! News** article and photo gallery (Sept 2022): "Morshead's favorite outfit for Eleanor was a matching overall and hat look from Miracle Eye". Support only.
- **W Magazine** (costume_source for Alana Morshead) and **Who What Wear**: describe Eleanor's looks but name no buyable brands. The final party look (orange lamé suit, top made of pants zippers) is custom.
- **TheWrap** outfit ranking: used only to check scene wording (greenhouse at the school farm; it adds a "yellow crop top T-shirt underneath", no brand, so it isn't recorded).

## Doubts

- **Hat (Miracle Eye, "Floral hat"): no product_url.** No source names the hat model. `candidate_url` is Miracle Eye's "The Marigold Sun Hat" ($120, in stock), which the overall page shows under "Complete the look", but neither that page nor any article says it is the hat from the film. A person could confirm it against a film still.
- **Overalls color:** the brand calls the print "Marigold"; "floral" is The Zoe Report's word. Recorded as "Marigold floral print".
- The overall page offers a standard 30" length or a custom length; the link doesn't pick a size or length.

## Pieces left out, and why

- **Intentionally Blank "I Hate It Here" baseball cap** (The Zoe Report, pre-makeover). Intentionally Blank sells a cap with that slogan as the "ME RN Dad Cap" (https://intentionallyblank.us/products/me-rn, $36, 7 colors, in stock). The source doesn't use the product name, and the cap color isn't stated, so I didn't link it. I also can't tell if the current cap is the same one worn in 2021–22 or a newer version. With no buyable piece, the look isn't recorded. If a person confirms the match from a film still, this is the easiest second look to add (candidate: the URL above).
- **"Models Suck" T-shirt** (The Zoe Report: "came from Dover Street Market"; its text links https://shop-us.doverstreetmarket.com/products/idea-u-main-models-suck-t-shirt-wht-blk-models-suck-t-shirt-ss19). The page still exists: IDEA "Models Suck T-Shirt" in White/Black, $90 USD, every size sold out. The text names the store, not the maker (IDEA). Not recorded, because the tee is sold out and the source doesn't say it was worn with the cap, so no look had a buyable piece. Resale only.
- **MUAVES red satin head wrap** (makeover scene): the text only says "red satin head wrap". MUAVES sells many satin wraps and no source names the model. The shop box's "Quick Dry Hair Wrap" (sienna-sun) is a shop-box pick, not an identification.
- **dadybones fruit loop necklace** (in bed with Drea): no fruit loop necklace on dadybones.com now (necklace collection checked, all products). Gone.
- **Chungawawa earrings** (Max's pool party, surprise birthday party, final drive with Drea): no model named for any pair. Chungawawa is in France, prices are in euros, and its site says US shipping isn't available, so I added chungawawa.com to `stores_not_usd` in data/source-allowlist.json.
- **3 Women embroidered two-piece set** (closing-credits scene with Gabbi): made from vintage textiles; The Zoe Report's link is a "similar look" crop top. One-off, not buyable.
- **Admissions Party look** (orange lamé suit, orange-zipper top): custom (W, E!, Who What Wear).
- **Light-blue metallic "popular girl" jacket** (birthday party, per TheWrap): custom-made by The Mighty Company (E!). The Zoe Report's shop box links the stock "Kings Pullover" Morshead started from, which is not the piece worn.
- Pool party look (pink cover-up, white bucket hat, sunglasses; TheWrap) and boardwalk look (dark floral shirt, yellow shorts): no brands named anywhere.

## Blocks and unreadable pages

- fashionmagazine.com (FASHION Magazine, "do-revenge-makeover"): 403. Not tried again.
- Yahoo copies of Fashionista's costume story: ca.style.yahoo.com returned 404 (sg.news.yahoo.com also 404 in step 1). Fashionista itself not tried (known block). A search snippet from it said "marigold-print overalls and matching hat from ... Miracle Eye"; not used.
- money.yahoo.com copy of "The Story Behind Those Perfect 'Clueless'-Inspired Costumes" redirected to the Yahoo Finance homepage (gone). The Daily Beast original names nothing Eleanor wears (step 1).
- No store answered with a 429. Intentionally Blank, Miracle Eye, dadybones, MUAVES, 3 Women and Chungawawa pages all opened normally with our User-Agent; no products.json or other endpoints used.
- Not used: Spotern (banned; it lists the cap and earrings), cosplay/replica sellers, pdxmonthly.com (lookalikes), ABS-CBN, Classy Capital Mag (a PopSugar repost), Her Campus, BuzzFeed (hair only).
- Innovative Artists (innovative-production.com) reposts of W and AltPress Morshead interviews: no Eleanor brands. Netflix Tudum Do Revenge articles: no branded Eleanor pieces (one mentions her Converse in passing, with no model).
