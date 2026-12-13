# Scarlett Johansson: off-screen notes (step 3)

Researched 2026-12-13, newest first, from now back to 2024-01. Output: `off_screen.json` has 7 appearances and 18 pieces, all "identified". 8 pieces have a product_url, 1 of them also has an alt_url, and 2 more have only a candidate_url (the Moonshine necklace and the Tom Ford gown).

`node scripts/check-research.js` reports 0 errors and 1 warning: the Paris Texas Lidia slingback pumps (Fallon) have no color, because no source states one. I checked every source_quote by script against the text of the page it came from, and all 18 match word for word.

Overall: most of her red-carpet looks are custom or runway (Prada, Valentino, Vivienne Westwood, Givenchy, Saint Laurent, Balmain), and outlets usually write "in Prada" or "a Balmain dress" without naming a model. The pieces that can be linked come from in-text links (Who What Wear, Marie Claire, Harper's Bazaar, Woman & Home, People) and from Footwear News gallery captions that name models.

## Appearances recorded

| Date | Appearance | Linked pieces (product_url) | Link status |
|---|---|---|---|
| 2026-10-10 | Ray Gunn gala, BFI London Film Festival | Manolo Blahnik Leva, red (FWRD) | unchecked_blocked |
| 2026-09-25 | Paper Tiger premiere, NYFF opening night | Prada Re-Edition 2005 Re-Nylon and Saffiano Mini Bag, pink (Prada US) | unchecked_blocked |
| 2025-07-01 | Jurassic World Rebirth photo call, Seoul | Prada polka-dot silk chiffon shirt dress (Prada US) | unchecked_blocked |
| 2025-06-25 | SiriusXM's The Julia Cunningham Show (JWR press day) | Jessica McCormack Hex Diamond Ring (us.jessicamccormack.com) | unchecked_blocked |
| 2025-06-24 | The Tonight Show Starring Jimmy Fallon | Max Mara Veruska top (Net-a-Porter US) | unchecked_blocked |
| 2025-04-24 | Time100 Gala 2025 | Roberto Coin Navarra collar necklace; Roberto Coin hoops | sold_out at brand (in stock at Eiseman, alt_url); live |
| 2024-07-08 | Fly Me to the Moon premiere after-party | Patou halter-style satin minidress (Patou US) | unchecked_blocked |

### Per-appearance details and doubts

- **Ray Gunn gala (2026-10-10):**
  - Hola (Spain, Oct 11 2026) names "unas sandalias rojas Leva de Manolo Blahnik". InStyle (via Yahoo) describes cherry-red strappy criss-cross sandals but gives no brand.
  - Every Leva in search results is the Leva 105, so I read the name as naming one heel height. FWRD's "Leva 105 Sandal in Bright Red" (MNIF-WZ349, $995 in search) is the only red US listing I found. Net-a-Porter's red Leva appeared only on non-US pages. Manolo's own US Leva page (leva-67991, black) now returns 404.
  - FWRD reset the connection (HTTP/2 stream error) for both node fetch and curl with our UA, so it is unchecked_blocked. **A person should confirm the red and the stock in a browser.**
  - The name is "Leva" alone. A name like "Leva sandals" fails the checker's garment test, because the quote is in Spanish ("sandalias").
  - The Hermès dress (Resort 2027) has no model name in any source, so it is unlinked. InStyle via Yahoo is the source; Hola and Cinemablend agree.
  - **Not recorded:** the Cece Jewellery pendant. Hola names only the collection ("The Devil Is in the Details"), not a product, and its Spanish word "colgante" fails the garment check.
- **Paper Tiger, NYFF (2026-09-25):**
  - Who What Wear (Sep 26 2026) names the bag in its text and in its "On Scarlett Johansson" credit line. Both link prada.com/us/en/p/prada-re-edition-2005-re-nylon-and-saffiano-mini-bag/1N204P_R064_F0WZT. It also says "Scroll down to shop Johansson's exact bag" and gives $1390. Grazia US names the same bag and the same F0WZT link, and calls it pink.
  - prada.com reset the connection for our UA, so it is unchecked_blocked. The US F0WZT page didn't appear in search (only the CA, SA and ES ones did). **Check in a browser.**
  - The dress name: Reality Tea, myfacehunter and fashionsizzle (none on the allowlist) call it the Prada "Stretch Kid Mohair Dress". WWD (via Yahoo) only says a sleeveless onyx-gray Prada minidress. So the dress is recorded in WWD's words and unlinked.
  - The silver sandals have no brand in an allowed source.
- **Seoul photo call (2025-07-01):**
  - Marie Claire names the Prada polka-dot silk chiffon shirt dress at $6,000, styled by Kate Young. Its text ("On Prada's website") links prada.com/us/en/p/polka-dot-silk-chiffon-shirt-dress/P3P78G_17LD_F0002_S_OOO.
  - That US page appears in search results with no stock shown. It is an SS25 piece, so it may be sold out. unchecked_blocked.
  - Footwear News (Yahoo gallery) names "Prada's Saffiano patent leather slingback pumps in cherry red". Prada sells 1I901M_3A9S (75 mm) under the codes F0304, F0E06 and F0002 (F0002 is black), and I couldn't tell which code is red. So the pumps are unlinked. Marie Claire's Neiman Marcus product card (Vernice slingbacks) is a shop box, so I didn't use it.
- **SiriusXM / Julia Cunningham Show (2025-06-25):**
  - WWD (via Yahoo) and FN (via Yahoo) give the event, the Giuliva Heritage "Elvira" silk shirt and "Lena" skirt, and Paris Texas mules (FN: "Lidia mule in a cream color"). InStyle (via AOL) dates it June 25 and names a Jessica McCormack necklace and ring.
  - Woman & Home names the Hex Diamond Ring and the Moonshine Diamond Necklace and links the brand's pages. It doesn't name the show, but it describes the same Giuliva caramel silk blouse and skirt "while promoting Jurassic Park Rebirth with her co-stars in New York".
  - **Conflict:** InStyle says "matching pants". WWD, FN and Woman & Home all say skirt, so I recorded the Lena skirt.
  - **Hex ring:** us.jessicamccormack.com/products/hex-diamond-ring appeared in search with a USD price ($33,500 in the snippet). The store returned 429, so the price is left null and the link is unchecked_blocked.
  - **Moonshine necklace:** no US page appeared in search, only www.jessicamccormack.com/moonshine-diamond-necklace, whose currency I couldn't check (same store, 429). That page is in candidate_url.
  - **Giuliva Heritage:** prices in euros (Elvira silk shirt €865 in search) and returned 429. I found no US retailer for the Elvira or Lena, so neither is linked. giulivaheritage.com probably belongs in `stores_not_usd`. I didn't edit data/source-allowlist.json, because I couldn't confirm the shop never shows USD.
  - **Paris Texas Lidia mule:** sold in 70 and 105 heights, and I found no cream listing. Unlinked.
- **Tonight Show (2025-06-24):**
  - FN (via Yahoo) caption: "Max Mara's Fernet Embroidered Wool-Canvas Wide-Leg Pants and Max Mara Veruska Strapless Tie-Front Wool-Canvas Top", and "Paris Texas Lidia Slingback Pumps". WWD (via Yahoo, Jun 25 2025) gives the date (June 24) and black trousers.
  - The Veruska link is Net-a-Porter US (46376663162862317, "Color: Black" in search). NAP returned 403, so it is unchecked_blocked.
  - The source doesn't state the top's color, so the item has `"photo": false`.
  - The Fernet has no US page in search. Only the CA, GB, DO and OM Max Mara sites, 24S and an out-of-stock Selfridges US page turned up, with the color unclear, so it is unlinked.
  - The Lidia slingback comes in 70 and 105, and the color is unstated, so it is unlinked.
- **Time100 Gala (2025-04-24):**
  - Harper's Bazaar (via AOL) links Roberto Coin's Navarra Pavé Lock Collar With Chain Necklace and its Designer Gold Black Ceramic and Diamond (Accent) Hoop Earrings. Both old robertocoin.com/en-us URLs now return 404.
  - Both products are on us.robertocoin.com under the same names (opened):
    - Navarra 8883347AY14X: $21,370, OutOfStock, so link_status sold_out. Eiseman Jewels (Dallas, opened) lists the same SKU in stock at $16,500, so it is in alt_urls.
    - Hoops 8883596AYERX: $6,100, InStock.
  - The Tom Ford gown: HB's text links nordstrom.com/s/plunge-halter-gown/8154080. Nordstrom served a bot-check page, and search didn't confirm the page is Tom Ford or this gown, so it is in candidate_url only.
- **Fly Me to the Moon after-party (2024-07-08):**
  - People (via Yahoo Canada) links patou.com/en-us/products/halterneck-dress-bright-orange. Patou returned 429.
  - Mytheresa (non-US pages only) lists a Patou "Halterneck minidress" in Bright Orange in polyester, not satin. The page may be gone or sold out; **check in a browser**.

## Appearances left out, and why

- **2026-10-10 Paper Tiger gala, BFI:** custom Prada gown and Barron London jewelry (custom or one-off). Nothing to buy.
- **2025-09-24 Eleanor the Great screening (Cinema Society, Village East):**
  - InStyle (via AOL) and Harper's Bazaar (via Yahoo) name a white Chloé suit with no model name. They also name a David Webb "totem pendant", linked to davidwebb.com/products/totem-pendant-aquamarine-white-agate-tigers-eye.
  - The text gives the stones as aquamarine, brown moonstone and orange moonstone, which don't match the linked product. davidwebb.com returned 429, and Totem pieces are "price upon request".
  - Nothing buyable can be tied to the source.
- **2025-09-23 CBS Mornings / Eleanor the Great press, New York:**
  - InStyle and HB (via AOL) name no brands. Who What Wear credits "Dune London clutch; BaubleBar necklace" (no models). Another Who What Wear story (Sep 24) credits the "Dune London Encourage Woven Clutch With Cross Body Strap" ($150, dunelondon.com/us).
  - That US page now redirects to the clutch category, so it is **sold out or gone**.
  - Who What Wear also doesn't name the show; only the look matches. So nothing is recorded.
- **2025-09-22 The Late Show with Stephen Colbert:**
  - W and HB (via AOL) say a Balmain strapless midi dress and a Balmain belt, with no model names.
  - An "Anthem" belt name showed up only in search summaries of non-allowlisted sites (soapcentral, nerdspin). WWD's own Colbert story is on wwd.com (known block) and wasn't opened.
- **2025-09-08 TIFF premiere:** custom Valentino. **2025-09-07 Sony Pictures Classics TIFF dinner:** pinstripe suit, no brand in any source.
- **2025-07-01 Seoul premiere; 2025-06-29 Shanghai:** Prada gown; custom Prada and Chopard high jewelry.
- **2025-06-23 JWR New York premiere:**
  - Givenchy by Sarah Burton runway gown, then a Prada pink mini. David Yurman earrings are described but not named.
  - FN names "Prada Silver Metallic Platform Sandals", but I couldn't find a US Prada page with that name and a single heel height. Nothing linkable.
- **2025-06-18 JWR Berlin:** Balmain FW25 croc dress (Hola), with no model. Unbranded shoes.
- **2025-06-17 JWR London premiere:** custom Vivienne Westwood.
- **2025-06-16 JWR London photocall (Corinthia):**
  - Confirmed by Schiaparelli's own page: SS25 RTW black piqué viscose cardigan with jeweled buttons and a matching mini skirt. FN calls them "Schiaparelli Bijoux Buttons Miniskirt and a Schiaparelli Knitted Laced Cardigan" with "Balmain Velvet Ruby Mules".
  - The only store pages found are Harrods (GBP, in-store only). Schiaparelli's own shop "Bijoux Buttons Cardigan" ($3,900) is wool and silk, not the piqué viscose of the photocall piece.
  - InStyle (via AOL) names Nadine Aysoy "Le Cercle Floating Illusion Diamond Drop Earrings", linking the en-gb brand page. The only US listing is Market Highland Park (markethighlandpark.com/products/le-cercle-earrings-1-10ct-18k, 18k yellow gold, $8,315 in search), which returned 429, and the metal isn't stated by the source.
  - **Candidate for a person to check:** that Market Highland Park page. With nothing confirmed buyable, the look is left out.
- **2025-05-28 Phoenician Scheme NY premiere:** custom Saint Laurent.
- **2025-05-21 Eleanor the Great photocall, Cannes:** Prada pinstripe skirt suit and white heels (W, HB), no models.
- **2025-05-19/20 Cannes red carpet:** Prada gown and De Beers jewelry with no model names.
- **2025-03-02 Oscars:** archival Mugler and De Beers.
- **2025-02 SNL50:** a black Prada midi with a diamanté bodice (Woman & Home), no model.
- **2025-01-09 Thelma screening and conversation, 92NY (new find):**
  - FN (via Yahoo) names black patent Prada loafer pumps. Its text link goes to Mytheresa NL "Chocolate Flow patent leather loafer pumps" (not a US page).
  - Prada sells several patent loafer pumps with different heel heights, and I found no US page for this one. Not linkable.
- **2024-11-26 LIVE with Kelly and Mark:** "sandy-toned Prada Galleria Saffiano bag" (Hello!), with no size, and the Galleria comes in several. Not linkable.
- **2024-09-19 Transformers One London:**
  - Custom Saint Laurent gown. The Zoe Report names "lace-up Liza Sandals in black and complementary rhinestones", but no Saint Laurent "Liza" sandal turned up in search (only Liz 110 mules and sandals).
  - The Jessica McCormack pieces are described but not named.
- **2024-07-08 FMTTM NY premiere:** custom Prada gingham set. FN's Saks product card for "Prada Metallic Leather Sandals" is a shop box, so I didn't use it.
- **2024-07-10 FMTTM Berlin:** Erdem SS24 runway dress with unbranded sandals.
- **2024-07-11 FMTTM Madrid:** only "sandalias de pulsera plateadas de Prada", with no model.
- **2026 otherwise quiet:** no other working appearance with named pieces turned up. The March 2026 Outset video is a brand social post, covered only by Reality Tea. Prada show front-row results were all 2023.

## Sources used (all fetched with our User-Agent, HTTP 200)

- Hola (Spain) 20261011928421 (Ray Gunn and Paper Tiger, London)
- InStyle via Yahoo …195932320 (BFI)
- Cinemablend (BFI)
- Who What Wear: prada-bag-color-trend, fall-jacket-trend, black-and-brown-outfit, skirt-suit, scarlett-johansson-dress (2020, out of range)
- Grazia US (pink bag)
- WWD via Yahoo: …143321522 (NYFF), …161818045 (SiriusXM), …135853511 (Fallon); au.lifestyle.yahoo …172417023 (TF1 London)
- Footwear News via Yahoo: …193418106 (JWR press-tour shoe gallery), …002929712 (Thelma, 92NY), …142806240 (FMTTM NY), …183804628 (FMTTM Berlin)
- Marie Claire (Seoul)
- Woman & Home: warm-caramel-coord, prada-little-black-dress
- InStyle via AOL: …004533408 (JWR NY press day), …144428784 (Cinema Society), …174322911 (CBS), …161339095 (London photocall), …230017221 (Berlin)
- Harper's Bazaar via AOL: …170000172 (Time100), …143600967 (Colbert), …163400948 (CBS), …164600053 (Cannes, Kate Young)
- Harper's Bazaar via Yahoo …212300931 (Cinema Society)
- W: Colbert, JWR NY premiere, Cannes and Phoenician Scheme, FMTTM Berlin
- The Zoe Report: JWR NY premiere, Time100, TF1 London
- Hello!: JWR NY premiere, LIVE
- Hola: Berlin 2025, Madrid 2024
- Schiaparelli's own page (London photocall)
- People via Yahoo Canada …165305768 (FMTTM premiere and after-party)
- theFashionSpot via Yahoo …043000057 (Cinema Society; names nothing)

Every Yahoo, AOL and MSN copy was found directly, in the brief or in search, and none is a copy of a site that refused me this session.

## Store pages checked (our UA)

- **Opened, 200:**
  - us.robertocoin.com Navarra collar (OutOfStock) and Designer Gold hoops (InStock)
  - eisemanjewels.com Navarra (InStock)
- **Refused or blocked (not retried, not read another way):**
  - fwrd.com and prada.com: connection reset (HTTP/2 INTERNAL_ERROR) on node fetch and on one curl try
  - net-a-porter.com: 403
  - nordstrom.com: bot-check script page
  - 429: us.jessicamccormack.com, giulivaheritage.com, davidwebb.com, patou.com, markethighlandpark.com
- **Gone:**
  - manoloblahnik.com/us/leva-67991.html: 404
  - robertocoin.com/en-us/… (both old HB links): 404
  - dunelondon.com/us Encourage clutch: redirects to the category page

## Mistakes and blocks

- **Banned copy opened by mistake:** yahoo.com …122852067, "Scarlett Johansson Wore Chloé To The 'Eleanor the Great' New York Screening". It turned out to be a Red Carpet Fashion Awards copy (Yahoo brand profile "red-carpet-fashion-awards"). Nothing from it is used.
- **Known blocks, not tried:** wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com.
- **Not on the allowlist, seen in search, not used:** realitytea.com (and its Yahoo copies), shefinds, myfacehunter, fashionsizzle, comicbasics, fictionhorizon, yournextshoes, soapcentral, nerdspin, thecinemachina, leplusinteressant, archynewsy, mandatory.com, celebitchy, gofugyourself.
- **Banned sites:** shopyourtv.com appeared in one search result and was not opened.
- **No personal-life content.** Several sources mention her husband at premieres; none of that is recorded.
