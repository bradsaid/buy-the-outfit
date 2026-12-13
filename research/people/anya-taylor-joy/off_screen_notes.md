# Anya Taylor-Joy: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 5 appearances and 13 pieces.

- **By status:** 11 identified, 1 custom (Robert Wun gown), 1 vintage (Paco Rabanne chainmail dress).
- **Links:** 5 pieces have a product_url. 1 also has an alt_url (the Aquazzura sandal). 1 more link sits in candidate_url (Saks, Le Chapeau Bomba).
- **Link status:** none of the 5 is confirmed buyable by script. 4 are `unchecked_blocked` (Jimmy Choo, Celine, Jacquemus and Net-a-Porter all refused our User-Agent). 1 is `sold_out` (La Garçonne, page opened). **A person should open the 4 blocked pages in a browser.**
- **Checks:** `node scripts/check-research.js` reports 0 errors and 1 warning (the Oliver Peoples sunglasses have no color; no source gives one). I checked all 16 source_quote segments by script against the text of the page each came from, and all match word for word.

**Why so few appearances.** All 30 appearances in the step-1 map were rated "likely buyable", but almost every source names only a designer and a season ("from Balmain's pre-spring 2027 collection", "a gown from Ferragamo's Cruise 2027 collection"). No source names a model for most of these looks, and the name rule leaves runway pieces named only by collection unlinked. The appearances that could be linked came from three places:
- Footwear News (via Yahoo), which names shoe models.
- Harper's Bazaar (via Yahoo), which names the Jacquemus hat.
- In-text product links in W Magazine and Footwear News.

Many of the pieces that are named (Loewe, Khaite, Aquazzura, Mansur Gavriel) are 2024–25 pieces whose product pages are gone.

## Appearances recorded

| Date | Appearance | Linked piece (product_url) | Status |
|---|---|---|---|
| 2026-12-07 | Dune: Part Three Paris premiere | Jimmy Choo Moza Platform 120 (Jimmy Choo US) | unchecked_blocked, photo:false |
| 2025-02-04 | The Gorge press day (Celine Brompton set) | Celine Brompton jacket in wool cloth, Medium Grey (Celine US) | unchecked_blocked, photo:false |
| 2024-05-14 | Cannes 2024, Furiosa press day | Jacquemus gown (Jacquemus US, the page W links) | unchecked_blocked |
| 2024-05-13 | Cannes 2024 arrival, Hôtel Martinez | Jacquemus Le Chapeau Bomba (La Garçonne) | sold_out, photo:false |
| 2024-05-02 | Furiosa Australian premiere | Aquazzura So Nude Plexi 105 (Net-a-Porter US; FWRD as alt) | unchecked_blocked, photo:false |

### Per-appearance details and doubts

- **Dune: Part Three Paris premiere (2026-12-07):**
  - **Shoes, model name:** Footwear News (via Yahoo, provider "footwear_news_642") names "the Jimmy Choo Moza Platform Sandals". It says the premiere was at the Grand Rex "on Monday" (Dec 7) and credits Law Roach as stylist.
  - **Shoes, color conflict:** FN gives no color. Hola US (2026-12-10) says "matching red embellished shoes by Jimmy Choo". The US Moza pages in search are all "Moza Platform 120", in platinum brilliance fabric, black shiny nappa and ivory satin. I found no red one. The item's color is "Red" (from Hola) and it has `photo: false`. The link points to the ivory satin page only as the style page. **A person should check whether a red Moza exists and swap the link if so.**
  - **Store:** us.jimmychoo.com returned 403 (Access Denied). The $1,050 price appeared only in a search snippet, so price is null.
  - **Dress:** the custom Robert Wun gown is recorded as custom.
  - **Not recorded:** the Tiffany statement necklace, which has no model name.
- **The Gorge press day, Celine Brompton set (2025-02-04):**
  - **Source:** WWD (Julia Teti) via Yahoo Australia, found directly in search. It names "the Brompton jacket in wool cloth with a coordinated skirt", in gray wool with crisp white trim.
  - **Store:** the Celine US page (2V35W811R.09GM, MEDIUM GREY) showed in search as $3,800 and "out of stock online". celine.com returned 403, so I couldn't confirm that the page's grey jacket has the white trim. The item has `photo: false` and price null.
  - **Skirt:** unnamed, so unlinked. A "Trapeze mini skirt in wool cloth – Medium Grey" turned up only on Celine's UK site, and WWD doesn't name it.
- **Cannes 2024, Furiosa press day (2024-05-14):**
  - **Gown source:** W (Jamie Feldman, 2024-05-14). Its text links the gown to jacquemus.com/en_us/la-robe-longue-bocciolo-longue/241DR149-1609-100.html and says "$2,320, according to the fashion house's website". The name is the source's description, because the text never says "Bocciolo".
  - **Store:** jacquemus.com returned 403 with a "site under maintenance" page. This is a spring 2024 piece and may well be gone.
  - **Place conflict:** W says she was "spotted in Paris Tuesday". Marie Claire ("On Tuesday, May 14, she made her press rounds") and Bustle both place her in Cannes, so I used Cannes.
  - **Hat:** Marie Claire's "flat-brimmed style called Le Chapeau", unlinked.
  - **Shoes:** Bustle's "classic white Aquazzura heels", unlinked because no model is given.
- **Cannes 2024 arrival, Hôtel Martinez (2024-05-13):**
  - **Hat source:** Harper's Bazaar via Yahoo (provider "harper_s_bazaar_391"), found directly in search: "specifically, Jacquemus's Le Chapeau Bomba". Marie Claire calls it "Jacquemus's La Bomba straw hat" and gives the date (Monday, May 13).
  - **Hat store:** La Garçonne's page (opened): Le Chapeau Bomba, Beige, 100% straw, $437 USD, sold out. The source doesn't state a color, so the item has `photo: false`.
  - **Saks candidate:** HB's and Marie Claire's "Shop Now" product cards link saksfifthavenue.com/product/Jacquemus-Le-Chapeau-Bomba-0400018176097.html. Saks returned 403, so it is in candidate_url, not alt_urls.
  - **Other pieces, all unlinked:**
    - Atlein dress (Who What Wear text). Note that HB calls it a one-shoulder gown from "Altein"; WWW and Marie Claire say strapless.
    - Jimmy Choo heels (Bustle text; WWW credit line; HB says light brown).
    - Oliver Peoples sunglasses (WWW credit line). WWW's product box shows an "Oliver Peoples x Khaite 1998C", which is a shop widget, so I didn't use it.
- **Furiosa Australian premiere (2024-05-02):**
  - **Shoes:** FN via Yahoo names the "Aquazzura So Nude Plexi 105 Sandal", and the article's text links her "nude heels from Aquazzura" to Net-a-Porter US (so-nude-105-pvc-slingback-sandals/17411127375741678). FN's Furiosa shoe gallery calls them "silver metallic" and gives $695 (a store price), so price is left null.
  - **Shoe stores:**
    - Net-a-Porter returned 403.
    - Aquazzura's own US So Nude Plexi page now 301-redirects to the sandals category (gone).
    - FWRD's "So Nude Plexi 105 Sandal in Silver" (AAZZ-WZ329) showed as "no longer available / notify me" in search, and it reset the connection for our UA. It is in alt_urls. **This piece is probably sold out everywhere.**
  - **Dress:** vintage Paco Rabanne spring 1996 couture (W).

## Left out, and why

### Named pieces that can't be linked
- **Gone, sold out, or no US page:**
  - **The Gorge press day, McQueen look (2025-02-04).** Hello! names "Exaggerated Shoulder Shearling Coat in Beige" (£9,000). Only alexandermcqueen.com/en-gb (808041Q5AN48004) turned up; I found no US page. WWD's "honey suede" miniskirt has no model name. Nothing buyable, so I left it out.
    - Date doubt: Hello! 812063 says McQueen was worn "On Monday". WWD, W and Marie Claire put it on Tuesday, Feb 4.
  - **The Gorge press day, Loewe look (2025-02-04).** Hello! names Loewe's "Trapeze Jacket" in chocolate nappa. Loewe's US "Trapeze jacket in nappa lambskin" pages (S540Y34L35-1100 and -1120) now return 404. Search listed Grey, Black and "Brownie". **Sold out (pages gone).**
  - **The Gorge press day, Celine Verneuil set (2025-02-04).** WWD names "the Verneuil jacket in wool tweed". I found no US page; only a category mention and a cashmere-tweed en-int page turned up.
  - **Watch What Happens Live, Celine cape look (2025-02-04).** Marie Claire dates it to the WWHL taping. Celine cape and Louboutin pumps are named, but neither model is.
  - **Furiosa press day, Tribeca (2024-05-22).** W's text links the Khaite dress to khaite.com/products/eli-dress-in-chalk, which now returns 404. The fire-red Eli page is also 404. **Gone.**
  - **Furiosa Cannes premiere (2024-05-15) and Mexico City photocall (2024-05-06).**
    - Dresses: custom Dior (Cannes) and custom Balmain (Mexico City).
    - Shoes: FN names the Aquazzura "Olie Sandal 105" in white. I found only aquazzura.com/gb_en (GBP) and 24S pages; 24S returned 403. No US page.
  - **SNL 50 Homecoming Concert (2025-02-14), The Gorge LA premiere (2025-02-12) and Golden Globes 2025 (2025-01-05).** FN names Jimmy Choo "Minny" sandals (white satin, and champagne at the Globes). I found no Minny product page, and FN says the Minny comes in more than one heel height.
  - **SNL50 Anniversary Special after-party (photos dated 2025-02-17).** FN names the Mansur Gavriel "Glove ballet flats" (lined in red). mansurgavriel.com/products/glove-flat-black-flamma now redirects to the Dream Ballerina. Shopbop shows it sold out. **Gone.**
- **Variant not stated (candidate only, so not recorded):**
  - **Furiosa LA screening (2024-05-08) and CinemaCon (2024-04-09).**
    - FN names Christian Louboutin's Iriza ("about 4 inches", "$795 leather heels"). It says she wore "the same pair" at CinemaCon, where FN calls them black patent.
    - The Iriza is sold at 70, 85 and 100 mm, and FN's "about 4 inches" is an estimate.
    - Candidate: us.christianlouboutin.com/us_en/iriza-black-3130524bk01.html (Iriza 100, black patent; the site returned 403).
    - The Acne Studios dress (LA) and Ludovic de Saint Sernin dress (CinemaCon) are named by season only.
  - **The Late Show with Stephen Colbert (2024-05-22).**
    - Bustle names "a flashy silver bone cuff from Tiffany & Co.", and W calls it "Tiffany & Co. X Elsa Peretti".
    - The Elsa Peretti Bone Cuff comes in small, medium and large widths and in left- and right-wrist versions. Candidate: tiffany.com/jewelry/bracelets/ep-bone-sterling-silver-bracelets-1406652418.html (small; seen in search). tiffany.com returned 403.
    - The Mugler dress and the red suede Louboutin pumps have no model names.
  - **Tiffany Titan launch party, Plaza Athénée, Paris (2025-01-28).**
    - Marie Claire's text names the collection and describes a pearl choker, pearl drop earrings and a pearl ring.
    - The Tiffany Titan product links (necklace $25,000, earrings $12,000, ring $8,200) appear only in product blocks, so I didn't use them.
    - The Nina Ricci dress is named by season only.
    - The same article's late-night look (leaving a party with her husband) is personal and excluded.
- **Named by collection only, no product, so nothing buyable:**
  - **Lucky press tour, July 2026:**
    - SoHo: Balmain pre-spring 2027.
    - The View: Ferragamo Cruise 2027.
    - GMA: Tom Ford fall 2026 cutout trousers and "patent Tom Ford pointy-toe pumps".
    - LA premiere: Dior cruise 2027.
    - After-party: Wiederhoeft spring 2026. The "Blumen" name comes only from realitytea, which is not an allowed source.
    - London press day: Fforme spring 2026.
    - London photocall: Tom Ford spring 2026. Hello!'s "Tiffany Knot earrings, bracelet, and ring" and "Bird on a Rock" are collections, not models.
    - The Zoe Report's "Tiffany & Co. Bean necklace" covers several sizes and materials.
  - **The Super Mario Galaxy Movie press, March 2026:**
    - Press day: Balmain fall 2026 leopard fringe skirt. Bustle's in-text link went to Moda Operandi, but that page now redirects to the Balmain designer page, so it is gone.
    - Seth Meyers: Victoria Beckham pre-fall 2026 dress. The Giuseppe Zanotti "Audrinette" name comes only from yournextshoes and Tom & Lorenzo, neither of them usable.
    - Charlotte Simone coat: no model name.
    - Tokyo: Erdem top and jeans (no models), and the bespoke Jacquemus photocall set.
  - **Others:**
    - LVMH Prize cocktail (Dior fall 2026 coat).
    - Apple TV press day, Feb 2026: Khaite skirt. W's text doesn't name it; "Gres Skirt" appears only in W's "Shop Anya's Skirt" product card.
    - Dior Cruise 2027 show.
    - Marrakech closing: Tom Ford gown and sandals, no models.
    - Tiffany holiday event, Nov 2025: Max Mara wrap coat, Dilara Findikoglu SS26 dress, Bird on a Rock brooch with no stone or metal given.
    - Dior SS25 show.
    - Cannes photocall (Jil Sander fall 2024).
    - Sydney photocall (Rick Owens SS24).
  - **Dune: Part Three Paris photocall (2026-12-07):** Givenchy by Sarah Burton SS27, not yet in stores and no model named.
- **Personal, excluded:**
  - Margiela Tabi loafers story (FN): her birthday, April 2024.
  - Who What Wear's July 2026 "Lucky" tee and block-heel story: out with her husband.
  - Marie Claire's late-night Paris look (January 2025).
  - Marie Claire's "tourist outfits" story.

## Sources used

- **W Magazine** (wmagazine.com): many articles, all opened with our UA (HTTP 200).
- **Footwear News via Yahoo**, provider id `footwear_news_642`, each found directly in search:
  - yahoo.com …understated-shoes-anya-taylor-joy-222711163
  - sg.news.yahoo.com …anya-taylor-joy-pays-homage-154619342
  - Also read for notes:
    - …keeps-classic-173009934
    - sg.news.yahoo.com …goes-fiery-182301195
    - …look-anya-taylor-joy-most-213519589
    - …dons-luxe-171827509
    - sg.news.yahoo.com …channels-italian-181824011
    - …flatters-her-033513123
    - …serves-glamour-173213369
    - …flutters-gorge-180628215
    - …mixes-vintage-185851395
    - …shines-black-234717847
    - …puts-twist-220521640 (personal, not used)
- **WWD via Yahoo Australia** (au.lifestyle.yahoo.com …gorge-promo-144535578), found directly in search.
- **Harper's Bazaar via Yahoo** (yahoo.com/lifestyle …astronomically-large-163500410), provider id `harper_s_bazaar_391`, found directly in search.
- **Copies of blocked outlets.** FN and WWD are known blocks on their own sites (402). Our search tool can't index harpersbazaar.com. I never requested these stories on their own sites. Drop these copies if you'd rather not rely on them.
- **Marie Claire, Bustle, Who What Wear, Hello!, Nylon, The Zoe Report, Vogue Scandinavia, Hola US, AOL (Elle copy):** all opened, HTTP 200.

## Blocks and refusals (not retried, not read another way)

- **403:**
  - celine.com
  - jacquemus.com ("site under maintenance" page)
  - us.jimmychoo.com
  - tiffany.com
  - us.christianlouboutin.com ("under maintenance")
  - net-a-porter.com
  - saksfifthavenue.com
  - 24s.com
- **Connection reset / no response (HTTP 000):**
  - fwrd.com
  - aquazzura.com (bare host). The www host answered with a 301 to the sandals category, which shows the product is gone.
- **404 (product gone):**
  - loewe.com Trapeze jacket pages
  - khaite.com Eli dress pages
  - khaite.com: I did not open the Gres page.
- **Search tool refused:** harpersbazaar.com and people.com, as allowed_domains filters.
- **Banned or unusable sites seen in results, not opened:** Tom & Lorenzo, realitytea (including AOL copies), yournextshoes, creepycatalog, comicbasics, fictionhorizon, entertainmentnow, inkl, pulse.bot.

## Doubts to check by hand

1. **Moza:** the color of the Moza Platform sandals (Hola: red embellished) and which US color page to link.
2. **Celine:** whether Celine's Medium Grey Brompton page shows the white-trim jacket WWD describes, and whether it is still in stock.
3. **Jacquemus:** whether the Bocciolo page W linked still exists (likely gone).
4. **Le Chapeau Bomba:** whether Saks still sells it (candidate_url). If it does, move it to product_url and keep La Garçonne (sold out) as an alt.
5. **Aquazzura:** whether the Net-a-Porter and FWRD pages for the So Nude Plexi 105 still exist; probably sold out.
