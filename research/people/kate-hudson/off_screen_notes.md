# Kate Hudson: off-screen notes (step 3)

Researched 2026-12-13. Output: `off_screen.json`, with 8 appearances and 19 pieces (all "identified"), 7 with a product_url. `node scripts/check-research.js` reports 0 errors and 6 warnings (5 pieces with no colour because the source gives none, and one appearance with nothing linkable).

I worked the step-1 map newest first, starting with the best-covered 2026 Running Point season 2 press, then the Song Sung Blue run and older press. Most of her 2025–2026 looks are custom couture or are named only by runway season, so they can't be linked under the name rule. The linkable pieces are mostly shoes and jewellery that a source named, or that its text linked.

## Appearances recorded

1. **2026-04-23, TIME100 Gala 2026 (Jazz at Lincoln Center).** InStyle via AOL names a "Khaite Blake clutch" and "Khaite Empire earrings". The gown is from Khaite's fall 2026 runway and no product is named.
   - **Blake Clutch:** linked to Khaite's own page for the black version ($3,200, in stock). The source doesn't give the clutch's colour, so the item has `photo: false` and no colour. The Mytheresa US alt was seen in search only.
   - **Empire earrings:** Khaite sells several Empire styles (gold-plated hoops, Small Empire ear cuffs, Snake Chain), so they're unlinked. Net-a-Porter's Empire hoops are the `candidate_url`.
   - The Zoe Report's caption, "In Khaite fall 2026 ready-to-wear", agrees. Grazia US names nothing.
2. **2026-04-21, SiriusXM (Running Point S2 press).** InStyle via Yahoo: "teal linen and silk bolero, $12,000".
   - theFashionSpot via Yahoo (Samridhi Goel, the outlet's own feed and not the Reality Tea copy) names the "Armani Embroidered Linen & Silk Bolero" and "Jude Fame Croc-Effect Leather Pumps" in navy.
   - WWD via Yahoo Shopping also names the bolero and "Jude pumps".
   - **Bolero:** I found Armani's US page (Embroidered linen and silk bolero, GW003000AF24546ZZ017, $12,000, in stock) by opening Armani's US women's clothing page. I didn't build the URL.
   - **Jude pumps:** unlinked. The only croc Fame I found in a US store is Mytheresa's brown Fame 105, and the source says navy.
3. **2026-04-15, Running Point season 2 premiere.** Hello!: "Look 31 from the Brandon Maxwell fall 2026 collection" (unlinked).
   - theFashionSpot via Yahoo (Mehak Walia, the outlet's own feed) names the Hoorsenbuhs Brute Phantom Ring and Classic Tri-Link Ring.
   - The source names no metal for either ring. The Brute Phantom comes in sterling silver and 18K gold, and Tri-Link comes in several models and metals, so neither is linked. A.K. Rikk's sterling Brute Phantom is a candidate.
   - Nothing here is linked, so the look stays off the site until a person confirms a metal.
4. **2026-02-10, Oscar Nominees Luncheon (Beverly Hilton).** InStyle via Yahoo UK links "$87,000" in its own text to davidwebb.com's Pistil Ring (amber, marquise diamonds, 18K gold and platinum, $87,000, in stock). WWD via Yahoo also names the David Webb cocktail ring.
   - The Lanvin pre-fall 2026 dress (from WWD) has no product name, so it's unlinked.
5. **2025-12-17, arriving at Late Night with Seth Meyers (30 Rock).** The Zoe Report's text links "$298 croc-embossed chocolate-brown knee boots" to Schutz's Maryana Leather Boot in Dark Chocolate.
   - The page is live, but every size is **sold out** (`link_status: sold_out`).
   - I left out the fur coat (no brand, and the Zoe Report says only that it "appears to be" part of her rotation) and the suede bag (no brand).
6. **2025-03-03, Late Night with Seth Meyers.** Footwear News via Yahoo names the Cleo sandal in mirror-effect metallic silver, "$1,280", and its text links René Caovilla's US page.
   - That page is the Cleo Metallic Silver Sandal 105, now $1,380 and in stock. The price recorded is the source's March 2025 figure.
   - WWD via Yahoo CA (Julia Teti) gives the Roberto Cavalli sequin minidress and the Hearts On Fire Inside/Out earrings (collection only). Both are unlinked. Stylist: Marc Eram.
7. **2025-02-25, arriving at Good Morning America.** Footwear News via Yahoo names the "Bared Cacique boot" and links Bared's US page; it is now $509 and in stock, and the recorded price is FN's "$489".
   - Marie Claire (Feb 25 2025) says "black leather knee-high boots from Bared Footwear" in its text, but one of its photo captions says "black Khaite boots". The Yahoo copy's URL slug also says "khaite". Two texts name Bared, so I kept Bared. A person may want to compare photos.
   - The Etro baroque-print set (Marie Claire text) is unlinked. Marie Claire's Farfetch shirt and skirt appear only in product cards.
   - The LilySilk satin trench comes from a Marie Claire caption. LilySilk's Oversized Long Coat appears only in a product card, so it is the `candidate_url`.
8. **2024-09-12, Shell world premiere, TIFF.** Woman & Home (Jan 2025): "yellow gold and pavé diamond Tiffany & Co. Elsa Peretti scorpion necklace".
   - Search results show Tiffany's US Scorpion Necklace page (…-74356281) as 18k yellow gold with pavé diamonds, a detachable scorpion and 6.57 ct.
   - tiffany.com answered our script with **403**, so the link is `unchecked_blocked`. A person should confirm in a browser that it is the pavé necklace (the search snippet gave product number 74356273 while the URL ends 74356281).
   - The Vivienne Westwood gown is only in the summary: the source calls it a "creation", not a garment type, and a step-1 snippet says it was custom.

## Appearances left out, and why

- **NBC100 (2026-12-10):** W names a Balmain velvet leopard gown by Antonin Tron. No product is named, and the Resort 2027 and Louboutin Loubi Queen IDs are only on Reality Tea and MyFaceHunter, which I didn't use.
- **Marty, Life Is Short premiere (2026-05-06):** the Tod's SS26 suede halter dress and Beladora jewellery are named by collection or brand only (InStyle via Yahoo), so nothing can be linked.
- **Tonight Show (2026-04-23):** the Sportmax pre-fall 2026 ID is only on the AOL copy credited "Evolve Editors" via Reality Tea, so it's not used. InStyle via AOL names no brand.
- **Song Sung Blue Paris premiere (2025-11-23):** Anita Ko diamond fan earrings and the D&G dress are named only on the Reality Tea / "Evolve Editors" copy of theFashionSpot. Its D&G link is to the runway "original design", which it says differs from hers, so I used neither.
  - People via Yahoo CA (Sophie Lopez interview) and Hello! name the satin Dolce & Gabbana dress only by brand.
- **Gotham Awards (2025-12-01):** the Adam Neeley Echo Pearl Earrings and Avalon Pearl Ring are confirmed by the brand's own page. They are high-jewellery pieces with no shop page (a jewellery magazine lists an Avalon ring at $59,000 with no store). The Ralph Lauren gown has no product name. Nothing is buyable.
- **Critics' Choice 2026, CDG Awards 2026, AFI Fest 2025, Running Point premiere 2025 gown:** Stella McCartney SS26, Valentino SS26 "Fireflies", Roksanda SS26 and Roberto Cavalli are all named only by runway or collection.
  - **Running Point premiere 2025 shoes:** the Jimmy Choo "Max" platforms (FN via Yahoo, "bronze satin") have no bronze-satin Max for sale (only Max 150 glitter or metallic versions), so the look has nothing buyable.
- **ICG Publicists Awards luncheon (2026-03-13), new from WWD via Yahoo:** Georges Chakra fall 2025 couture with "glossy black Louboutin Miss Z pumps". The Miss Z is sold in 60, 80 and 100 mm heels and the heel isn't stated, so it's a candidate only. Not recorded, because nothing can be linked.
- **Women in Film Oscar nominees celebration (2026-03-13):** a Max Mara fall 2026 runway variant (WWD), with no product name.
- **London, BBC Maida Vale (2025-02-20), Running Point press:** Marie Claire names a gray double-breasted Stella McCartney tweed coat, The Row zip ankle boots and a black Chanel double-flap bag. The models appear only in product cards (the Chanel card is Fashionphile resale), so nothing is linkable.
- **Stagecoach (2025-04-25):** Ulla Johnson FW25 sheer polka-dot dress (InStyle via AOL), with no product name.
- **Max Mara Resort 2025 show (2024-06-11):** the Max Mara dress has no name. I found no store page for Elisabeth Bell's turquoise "cloud" earrings.
- **Tonight Show (2024-05-02):** Roberto Cavalli SS24 runway dress (WWD via Yahoo).
- **Seth Meyers on-air look (2025-12-17):** Hello! names a white Stella McCartney crêpe jersey jumpsuit but no product.
- **Watch What Happens Live (Dec 2025):** Hello! names a Balmain dress but no product.
- **Song Sung Blue NYC panel (Nov 2025):** InStyle via AOL names a Moschino shawl and a Clare V white clutch, with no models.
- **WIF Max Mara Face of the Future (Nov 2025):** Hello! and InStyle say only "Max Mara".
- **Leaving Today (Jan 2024):** Who What Wear gives brands only (Marni coat, Gucci sweater, Etro bag).
- **Unlikely-buyable awards looks:** I checked these and none has a named, buyable piece:
  - Oscars 2026: custom Armani Privé, custom Garatti, and an "Akris clutch" with no model.
  - Academy Museum Galas 2025 and 2026: Chopard and Swarovski named by brand only.
  - Actor Awards 2026: custom Emily P. Wheeler, per Marie Claire.
  - BAFTAs, Golden Globes 2025 and 2026, Palm Springs, and Vanity Fair: custom gowns, couture, or brand-only names.
- **Excluded as personal or family:** a Colbert appearance with her brother (FN), and the Paris Marais street sighting (Who What Wear, no brands, similar-items shopping only).

## Sources used

- **Direct:** The Zoe Report, Marie Claire, Hello!, Woman & Home, Who What Wear, W, Bustle.
- **Yahoo/AOL copies found directly in search, with original_publisher recorded:** InStyle, WWD, Footwear News, theFashionSpot (only the outlet's own feed, bylines Samridhi Goel and Mehak Walia).
- **Brand and store pages opened:** khaite.com, armani.com (US), davidwebb.com, schutz-shoes.com, us.renecaovilla.com, baredfootwear.com (US), adamneeley.com.

## Blocks and refusals

- **tiffany.com:** 403 on the one product request. Not retried and not read another way.
- **aol.com:** twelve story URLs from search returned 404, among them the "champagne satin" Paris story, "$41,000 jewelry", two Paris Fashion Week zip-top stories, "midnight blue gown", the Armani Privé get-ready story, "micro shorts", "mismatched suit", "wintertime twist", "sheer white lace", "office siren" and a Max Mara knot-dress story. Not retried.
- **lifestyle.si.com:** 410 Gone on one story.
- **Reality Tea:** two pages listed in the brief (the AOL Sportmax story and the Yahoo Paris D&G story) turned out to be Reality Tea / "Evolve Editors" copies. Nothing from them is used.
- **Not requested at all:** WornOnTV, Spotern, CelebMafia, Just Jared, Daily Mail, Tom & Lorenzo, Red Carpet Fashion Awards, thefashionspot.com, wwd.com, instyle.com, people.com, Variety, Grazia UK, IMDb, Net-a-Porter, Mytheresa, YOOX, Hyperbole Accessories and Amazon.
  - Net-a-Porter and Mytheresa URLs appear only as an alt (Mytheresa) and a candidate (Net-a-Porter), both seen in search results.

## Doubts for a person to check

- **Khaite Blake clutch:** confirm the colour, probably black, then drop `photo: false`.
- **Tiffany Scorpion Necklace:** confirm the US page is the pavé yellow-gold version.
- **GMA 2025 boots:** Bared (FN text and Marie Claire text) or Khaite (one Marie Claire caption and the Yahoo URL slug).
- **Hoorsenbuhs rings:** the metal(s) worn.
- **Schutz Maryana:** sold out at Schutz. I found no other store with the same item code. Urban Outfitters lists a "Schutz Maryana Leather Knee High Croc Boot", but I didn't open it and can't tie it to the Dark Chocolate stiletto version.
