# Simone Ashley: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 5 appearances and 15 pieces, all 15 "identified". 5 pieces have a product_url, and 1 of those also has an alt_url. 2 more pieces have a candidate_url only.

`node scripts/check-research.js` reports 0 errors and 1 warning: the Tod's T Timeless bag at Cannes 2026 has no color, because no source states the bag's color.

Every source_quote was checked by script against the text of the saved page it came from. The only differences were spaces at link edges and Unicode composition ("prêt-à-porter" on Yahoo uses combining accents).

Overall: her stylist, Rebecca Corbin-Murray, leans on archive, runway and custom pieces. Hello!, W and Marie Claire, which cover her most, nearly always name only the label ("a Jimmy Choo pump", "a leather Balenciaga bag", "Hermès SS25"). Under the name and variant rules, most of the 20 "likely" appearances from step 1 have nothing that can be linked. The pieces that could be linked came from Footwear News and Harper's Bazaar (both via Yahoo), Marie Claire's Cannes 2026 shoe story, Bustle and a Hello! earrings story.

## Appearances recorded

| Date | Appearance | Linked piece | Link status |
|---|---|---|---|
| 2026-05-13 | Cannes 2026, arrival at Hôtel Martinez | Toteme Slingback Satin Mary Janes, black ($620) | live (on final sale at $372 on 2026-12-13, some sizes out) |
| 2026-04-29 | The Devil Wears Prada 2 press day, New York | Antonio Marras Caragol Bag, black ($980) | live |
| 2024-06-12 | Bridgerton S3 part 2 screening, London | Christian Louboutin Rosalie sandals ($845) | unchecked_blocked (net-a-porter.com 403) |
| 2024-05-25 | Cannes 2024 closing ceremony | Jimmy Choo Romy pumps, black suede | unchecked_blocked (us.jimmychoo.com 403) |
| 2024-05-13 | Good Morning America (Bridgerton S3 press) | Missoma Ripple Oversized Stud Earrings, gold ($193) | live |

### 2026-05-13, Cannes 2026 arrival (Hôtel Martinez)
- **Marie Claire (Meguire Hennes, 2026-05-13)** gives the date ("on May 13, Simone Ashley checked into the Hôtel Martinez") and names "Toteme's $620 Satin Slingback Mary Janes".
  - The article's product card links toteme.com/en-us/products/slingback-satin-mary-janes-black. I opened it: "Slingback satin mary janes black", compare-at $620 (matches the text), now $372 final sale, in stock in some sizes.
  - The page sells only black. Hello! says "black shoes".
- **Toteme dress:** the text says "little white dress … scoop-neck mini's knit viscose was crinkled". The product card is the Toteme "Crinkled knit tank dress white" ($336 now, in stock). The text doesn't name that product, so it is a candidate_url only.
- **Toteme trench:** "$2,400 Toteme trench coat", satin, stark white.
  - The product card links FWRD's "Toteme Draped Satin Trench Coat in Off White".
  - Search results show two Toteme satin trenches: the draped one, and a belted double-breasted satin trench in Off-White at $2,400 (The Cool Hour, Endource).
  - It is unclear which one she wore, so there is no link and no candidate.
- **Tod's bag:**
  - Hello! (Clare Pennington): "the gorgeous Tod's'S T Timeless bag" (sic).
  - Marie Claire: "$2,825 top-handle purse" from Tod's, with an extra strap.
  - The price in the JSON comes from Marie Claire.
  - Marie Claire's product card links tods.com/us-en/Handbag-in-Leather-Mini/p/XBWTIMJ0100WKAB999/, kept as candidate_url. tods.com returned 403, so I couldn't confirm the size, color or that this is the T Timeless. **Please check in a browser.**
- The festival opened 12 May; Marie Claire says she arrived on "day two".

### 2026-04-29, DWP2 press day, New York (Gauchere look)
- **Harper's Bazaar (Joel Calfee, 2026-04-30)** via Yahoo, provider "harper_s_bazaar_391", found directly in search. The caption reads "Simone Ashley steps out in New York City on April 29", during "a series of engagements in New York City" promoting DWP2.
- Pieces:
  - Gauchere FW26 RTW look 22, a patchwork halter top.
  - Leather pants with no brand (not recorded).
  - "a black Caragol bag from Antonio Marras".
  - "inky pumps from Gianvito Rossi", no model.
- **Caragol link:**
  - I opened us.antoniomarras.com/products/c-women-caragol-bag, which I reached from the brand's own Caragol journal and collection pages.
  - "Caragol Bag": $980 USD, colors Black, Ivory, Bordeaux, Brown, Peach and Teal.
  - The Black variant 44866567602230 (SKU MBOR324 NE000) is in stock. A search snippet independently tied SKU MBOR324-NE000-UN to the black Caragol.
- **Doubt:** the same collection also sells a "Caragol Bag with Shoulder Strap" and embroidered or sequined black Caragols. HB says only "black Caragol bag", which matches the plain product's name. A photo check would settle it.
- **Second look that day, not recorded:** Nomia Spring 2026 set, lilac feather Jimmy Choo sandals and a black Vestirsi bag. No piece has a model name.

### 2024-06-12, Bridgerton season 3 part 2 screening, London
- **Bustle (Shelby Ying Hyde, 2024-06-13)** says "On Wednesday", which is 12 June. Pieces:
  - Del Core FW24 blush ensemble (Marie Claire, 2024-06-13, also credits Del Core).
  - "Louboutin's iconic Rosalie sandals ($845) in an almost identical shade".
  - Suzanne Kalan $24,775 platinum diamond drop earrings and a $23,500 platinum diamond band. These have no model names, so they are not linked.
- **Rosalie link:** the words "Louboutin's iconic Rosalie sandals" are themselves a link in Bustle's text, to https://www.net-a-porter.com/product/36856120585577434. I used that link as the product_url, following the precedent of using a source's own text link (it carries the variant).
  - net-a-porter.com returned 403, so it is unchecked_blocked.
  - Search shows the sibling Rosalie 100 leather sandals (…577329) on NAP, but not this ID. The page may be gone, since the shoe is from 2024.
  - **Please check in a browser.** If the page is dead, set product_url to null. The color "Blush" comes from Bustle's "almost identical shade" to the blush look.

### 2024-05-25, Cannes 2024 closing ceremony
- **Footwear News (Mikelle Street, 2024-05-25)** via Yahoo, provider "footwear_news_642", found directly in search.
  - "On Saturday, she wore a ruched black Stella McCartney dress with a long train matched with black suede Jimmy Choo shoes … The pumps are Jimmy Choo's Romy style."
  - "a stiletto heel of just over three inches".
  - Chaumet necklace and earrings, no model names (mentioned in the summary only).
- **Variant:** the Romy comes in 60, 85 and 100 mm. FN's "just over three inches" matches the Romy 85 (85 mm, 3.3 in), so I linked us.jimmychoo.com …/romy-85/black-suede-pointed-pumps-ROMY85SUE010003.html. I saw it in search results and the snippet said "$795 Sale Price".
  - us.jimmychoo.com returned 403, so it is unchecked_blocked with no price.
  - Alt: Mytheresa US Romy 85 suede pumps black (p00186384), seen in search. Mytheresa answered our script with an empty bot-check shell, so I did not request it again.
  - **If you read the heel height as not stated, move the link to candidate_url.**

### 2024-05-13, Good Morning America (Bridgerton season 3)
- **Marie Claire (India Roby, 2024-05-14):** "a trompe l'oeil Jacquemus shirt from the Spring/Summer 2024 collection", plus an embossed leather skirt, cherry red slingbacks and "the same Missoma earrings". The skirt and shoes have no brand, so they are not recorded.
- **Earrings:** Hello! (Lauren Ramsay, 2024-07-25): Simone "stepped out on Good Morning America in May this year wearing a fiery red look from Jacquemus' Spring 2024 collection, given an added touch of elegant glamour with the 'Ripple Oversized Stud Earrings'". Missoma is named in the sentence before.
  - Hello! calls them "staple gold earrings … At only £115".
  - I opened us.missoma.com/products/ripple-oversized-stud-earrings-gold-plated: "Ripple Oversized Stud Earrings - 18k Gold Plated", $193, InStock, SKU WR-G-E8-NS.
  - **Doubt:** a Missoma blog snippet lists the gold at £125 and the silver at £115. Hello!'s text says gold, and that is what I linked.
- No alt_url: Bloomingdale's listing is the UAE site; Level Shoes is on stores_not_usd; Rent the Runway is rental.
- Marie Claire's arrival look (butter-yellow Hermès FW24, "chunky Missoma earrings") is not recorded. Only Marie Claire's "the same Missoma earrings" ties them to the Ripple pair, and no single source names Ripple for that look.

## Appearances left out, and why (step-1 list, newest first)

- **2026-11-23 Only Murders in London premiere:** archival Gucci SS03 and archival shoes. FN (Yahoo) "Archival 2003 Gucci Slingbacks" seen in search only.
- **2026-11-18 Vogue India Forces of Fashion:** vintage Galliano.
- **2026-07-04 Wimbledon (Ralph Lauren):**
  - Marie Claire lists only garment types: "lightweight jacket, Bermuda shorts, Oxford shoes, and crossbody bag". Its product cards (Landry Lambskin Shirt, The Ralph Mini Leather Crossbody) are widgets.
  - W's caption says only "In Ralph Lauren". Who What Wear names no brand.
  - Nothing can be linked.
- **2026-05 Cannes 2026 Karma screening:** archival McQueen AW05 and Chaumet, no models.
- **2026-05-04 Met Gala:** custom Stella McCartney. Hello! names Aquazzura heels, an Atelier Biser clutch and De Beers London jewellery; W names Stuart Weitzman heels and De Beers. No models, and the two sources conflict on the shoe brand.
- **2026-04-27 DWP2 screening, New York:** vintage Balenciaga SS03 dress, "black, patent leather pumps and a black Le City bag" (W). The Le City is sold in several sizes (at least mini and small, and W mentions a larger one she carried earlier) and in plain or embellished versions. No size is stated, so nothing can be linked.
- **2026-04 DWP2 BBC Broadcasting House:** Who What Wear names an N°21 crew-neck jumper, a pink taffeta bubble skirt and mocha suede pumps, with no model names. Its shop links are lookalikes.
- **2026-04-22 and 2026-04-20 DWP2 premieres:**
  - London: vintage Mugler.
  - New York: custom Prada. FN (Yahoo, 2026-04-20) describes the shoes only as "metallic slingback pumps from the Italian luxury brand", with no model.
- **2026-04-17 DWP2 press day, New York (FN via Yahoo, "black and white shoe run"):**
  - The Yahoo copy is cut off after two looks.
  - Look 1: "black Louboutin Miss Z sandals". The Miss Z comes in 80 and 100 mm, plus a 120 mm Queen; no height is stated. A product card names "Miss Z Leather Sandals in Black. Retail price as of writing: $1,045".
  - Look 2: "Puma Speedcat sneakers", with no colorway or version, and "a small black Balenciaga Le City bag". Several small black Le City versions exist.
  - Nothing can be linked without picking a variant. Candidate seen in search: us.christianlouboutin.com/us_en/miss-z-sandal-black-lin-black-3250170b439.html. Its heel height isn't confirmed.
  - The Dior Initials, Jimmy Choo Love and Fidan Novruzova Tall Iman pieces appear only in the part of the article I couldn't read, so they are not used.
- **2026-02-23 Burberry AW26:** a "brown leather trench coat with fringed sleeves" (Hello!). Marie Claire says guests wore the Spring 2026 collection. No model name. The AOL copies were not opened (they are TheFashionSpot, a known block).
- **2025-10-04 Balenciaga SS26:** "a leather Balenciaga bag", no model.
- **2025-06-23 F1 premiere:** Balmain FW25 runway and Skydiamond jewels, no models.
- **2025-05-24 and 2025-05-23 Cannes 2025:** a Prada gown with a Jessica McCormack necklace, and a Vivienne Westwood SS25 gown. No models.
- **2025-05-22 Cannes 2025, Hotel Martinez:**
  - Hello! names "Prada's Galleria leather bag in opaline blue … £3,300". Prada sells Opaline in at least small (1BA896) and medium (1BA457), and no US page showed up.
  - The three-piece nylon set has no brand. Not linkable.
- **2025-03-05 Picture This, NBC Studios:** archival McQueen. "Espresso-hued open-toe pumps from Jude" and Jennifer Fisher jewellery have no models.
- **2025-02-07 Calvin Klein FW25:** a CK dress and brown slingbacks, no models.
- **2025-02-05 Picture This press:**
  - Pieces: Coperni pre-fall 2025 belted check mini dress, Jimmy Choo knee-high boots and a Nour Hammour belted leather coat (£1,430). No models.
  - Coperni's "Multi Belt Dress" (coperni.com/products/copr214f1012-wool-brown) came up in search but is my own match, so it is not used.
  - The burgundy leather jacket (Hello! 813748) was an Instagram Story, not an event.
- **2024-12-02 Fashion Awards:** custom Prada.
- **2024-11-11 Night Before Christmas in Wonderland press day:** Hermès SS25 leather set, Jimmy Choo pointed pumps and Jennifer Fisher gold hoops, no models.
- **2024-10-01 Glamour WOTY:**
  - Hello! names the Jacquemus "'La Casa Suede Column Dress'" (£2,445).
  - Two searches found no Jacquemus product of that name, or any suede column dress, in any store. It is presumably sold out (a 2024 piece). Not recorded, since nothing is buyable.
  - The mocha heels have no brand.
- **2024-06-14 Monte-Carlo TV Festival:** 16Arlington SS24 runway dress and clear PVC heels, no brand or model.
- **2024-05 L'Oréal Lights on Women's Worth, Cannes:** Tove "slinky silk slip dress" (£2,495), no model name.
- **2024-05-24 Cannes 2024, Hotel Martinez (found in this step, FN via Yahoo):**
  - Pieces: Dolce & Gabbana animal-print dress, "Party Mules by Ilio Smeraldo" and "a black Prada Cleo bag".
  - No store listing for an Ilio Smeraldo Party mule was found.
  - The Cleo's size and material aren't stated. Not recorded.
- **2024-05-13 Bridgerton S3 world premiere:** Prada gown, and Anita Ko and Suzanne Kalan jewelry with no models.
- **2024-05-13, leaving GMA:** head-to-toe Prada (denim jacket, Bermuda shorts, oval sunglasses, loafers, mini bag), no models. The Saks and Bergdorf cards are widgets.

### Also checked and left out
- **Picture This press tour's last look (Hello! 2025-03-11):**
  - Pieces: Brandon Maxwell halter dress, a £530 leather tie scarf, Giaborghini "Keira" thong mule and Bonnie Clyde sunglasses.
  - The occasion comes only from stylist snaps on Instagram.
  - No Giaborghini Keira was found in any store.
- **Picture This NeueHouse screening and Barbican premiere (Hello!):** no brands.
- **Queer screening, Ham Yard Hotel (Oct 2024, Hello!):** a Loewe "Herbarium" print cardigan. No such product was found; it is a 2024 piece.
- **L'Oréal Paris show, 2026-09-28:** a La Galpa gown and Gianvito Rossi sandals appear only on TheFashionSpot (known block, not opened) and Reality Tea (not credible).
- **Belmond British Pullman "Celia" launch, 2026-05-09 (W):** vintage Donna Karan FW01.
- **Met Gala after-party (W):** "In Frank Darling jewelry", no piece.
- **Personal or off-duty, excluded:**
  - Rome trip (Acne Studios Satin Lace Dress, Givenchy Mini Antigona Cube).
  - Instagram BTS (Onar Studios jacket, Burberry Lola bag).
  - Zebra Miaou set.
  - Réalisation Par Esmé dress.
  - Diesel set at an NFL game.
  - Alaïa gingham dress on a night out.
  - Leopard dress on a South of France trip.
  - New York theatre outing (McQueen Curve bag).
  - Capri-pants street style.
  - Anything with a partner.

## Sources used
- marieclaire.com, wmagazine.com, hellomagazine.com, whowhatwear.com, bustle.com, tatlerasia.com, thezoereport.com, voguescandinavia.com. All opened with curl and the project User-Agent (HTTP 200).
- Yahoo copies found directly in search, with the provider checked in the page before reading:
  - Footwear News (`footwear_news_642`): "Goes Dark in All Black … Cannes Closing Ceremony" (2024-05-25); "Arrives at Cannes Hotel … Ilio Smeraldo Party Mules" (2024-05-24); "Black and White Shoe Run" (2026-04-18); "Head-to-toe Prada … World Premiere" (2026-04-20).
  - Harper's Bazaar (`harper_s_bazaar_391`): "Champions Two Under-the-Radar Female Designers" (2026-04-30).
  - LA Times (`la_times_articles_853`): DWP2 press-tour roundup; nothing usable.
  - A Yahoo story from provider `mandatory_995` (Mandatory, not allowlisted), "Green Silk & Lace During Milan Night Out", was not read past the provider check.
- Stores opened: toteme.com/en-us (200), us.antoniomarras.com (200), us.missoma.com (200).

## Blocks and refusals
- **net-a-porter.com:** 403 on the Bustle Rosalie link. Not retried.
- **tods.com:** 403. Not retried.
- **us.jimmychoo.com:** 403. Not retried.
- **mytheresa.com:** returned a bot-check shell page (no product). Not retried.
- **Known blocks, not tried:** wwd.com, footwearnews.com (their own site; only Yahoo copies found directly in search were used), instyle.com, thefashionspot.com (AOL and TFS results not opened), hollywoodreporter.com, fashionista.com, parade.com.
- **Banned, not opened:** tomandlorenzo.com results (Bridgerton S4, DWP2 GMA and London photo-call looks), and an X fan account (SimoneAshleySty) naming a Prada Medium Galleria and Studio Amelia heels at Cannes 2025.
- **Not allowlisted, not used:** realitytea.com, fashonation.com, talkingpretty.com, t2online.in, countryandtownhouse.com, easterneye.biz.

## stores_not_usd
No new store needs adding from this step. The GBP-only listings seen were Harrods, and missoma.com (UK) versus us.missoma.com (USD), which I used. Level Shoes is already on the list.

Temporary files are in /private/tmp/claude-501/s/275548468528/scratchpad/simone-ashley-off-screen/.
