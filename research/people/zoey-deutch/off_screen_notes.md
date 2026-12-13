# Zoey Deutch: off-screen notes (step 3)

Researched 2026-12-12. Output: `off_screen.json`, with 3 appearances and 5 pieces, all "identified". All 5 have a product_url; 1 (the Hunting Season clutch) also has an alt_url. 3 of the 5 links could not be checked by script (`unchecked_blocked`).

`node scripts/check-research.js research/people/zoey-deutch/off_screen.json` reports no issues (0 errors, 0 warnings).

No allowlist changes.

Coverage of her off-screen clothes is thin. Most 2025–2026 looks are couture or custom red-carpet gowns (Prada, Chanel, Valentino, Zac Posen), and most of the named day looks come only from banned or non-allowlisted sites (Tom & Lorenzo, RealityTea, YourNextShoes, CelebMafia mirrors).

## Sources used
- **NYLON**, "Pregaming The Zimmermann Show With Zoey Deutch" (7 Oct 2026): https://www.nylon.com/fashion/zoey-deutch-zimmermann-paris-fashion-week-ss27-pregame-diary
- **The Zoe Report**, Zimmermann SS27 front row (5 Oct 2026). Used only for the date ("Monday, Oct. 5") and the venue (Le Carreau du Temple): https://www.thezoereport.com/culture/zimmermann-spring-summer-2027-front-row
- **Who What Wear**, long pendant necklace trend (12 Jun 2026), credit line "On Zoey Deutch: …": https://www.whowhatwear.com/fashion/celebrity-style/long-pendant-necklace-trend-zoey-deutch
- **Marie Claire**, "Prada's Bonnie Bag Blends Two It Girl-Beloved Trends Into One Must-Have" (17 Apr 2026): https://www.marieclaire.com/fashion/celebrity-style/prada-bonnie-bag-2026/
- **Marie Claire**, Bella Hadid at Prada Fall 2026. Used only for the show date (February 26, 2026): https://www.marieclaire.com/fashion/celebrity-style/bella-hadid-prada-fashion-show-fall-2026-photos/
- **Brand and store pages opened with our User-Agent:**
  - zimmermann.com (Cloud 91 Medium Clutch Black: $850, in stock)
  - hunting-season.com (product .js: Black variant $795, available)
  - shopbop.com (Opera Clutch in Satin: Black only, $795, InStock)

## Notes on each piece
- **Zimmermann Cloud 91 Medium Clutch (Zimmermann SS27 show).**
  - NYLON's text says "a patchwork-patterned Cloud 91 clutch" and links it to zimmermann.com/us/…/cloud-91-medium-clutch-black.html. The brand isn't in that sentence, so `brand_in_link` carries it.
  - The clutch also comes in caramel. I followed the article's own link to the black one.
  - Color "Black patchwork": the brand calls the color Black, its page lists a "Patchwork design", and NYLON says "patchwork-patterned".
  - Price is from the brand page today.
  - No alt_url: the only Cloud 91 Medium on Shopbop is the Denim colorway (out of stock). Farfetch black was mentioned only in a search summary, so I didn't use it.
- **Dries Van Noten Drazero Dress, Black (Tribeca).**
  - The product_url is the article's own credit-line link (FWRD). FWRD drops our script's connection, so it is `unchecked_blocked`.
  - driesvannoten.com/en-us/products/261-011075-3305 redirects to the women's collection, so there is no US brand page.
  - Selfridges lists a different piece, the "Drazero Embellished" maxi, so I didn't use it as an alt.
- **Hunting Season Opera Clutch in Satin (Tribeca).**
  - The credit line gives no color. Its link goes to Shopbop's page, which sells only Black, so I recorded Black.
  - The product_url is the brand page with the Black variant. The brand also sells Dark Brown, Emerald, Navy and Champagne.
  - Please confirm against a photo if you want certainty.
- **Tiffany & Co. Elsa Peretti Bean Design Necklace of Rock Crystal (Tribeca).**
  - The product_url is the article's own link. tiffany.com returned 403 to our script, so it is `unchecked_blocked`.
  - "Rock crystal and sterling silver" comes from the article's name plus the URL slug (ep-bean-sterling-silver-rock-crystal-quartz). Please check the metal on the page.
- **Prada Bonnie Medium Leather Handbag, Aviation Blue (Prada Fall 2026 show).**
  - The text says she "carried the same medium silhouette, except in cool-toned blue with yellow gold hardware. The 'Aviation Blue' shade…". The quote joins the article's H1 ("Prada's Bonnie Bag …") to that paragraph, because the paragraph never says "bag".
  - The product_url is the one Marie Claire places right under her photo (…/1BA426_2CYR_F05GU_V_MOO). That card's image shows a blue Bonnie with gold hardware, which matches the text.
  - prada.com refused our script, so I could not confirm that colour code F05GU is named "Aviation Blue". It is `unchecked_blocked`. **Please check the colour name in a browser.**
  - Price: the article says the medium model is $3,450, a figure given for Sarah Pidgeon's black one. Please confirm the blue is the same price.
  - Mytheresa US has a "Prada Bonnie Medium leather shoulder bag" in "blue" (p01178392), but it answered our script with a bot-check stub and doesn't give Prada's colour name, so it isn't an alt.
- **Tribeca date (2026-06-10):**
  - Who What Wear says only that she was photographed "while headed to the premiere … during the Tribeca Film Festival" (article published 12 June).
  - The June 10 date comes from two Playlist search snippets ("will screen at the 2026 Tribeca Festival on June 10"). theplaylist.net returned 403 to us.
  - Tribeca's own page (opened) confirms the New York Premiere within June 3–12 but gives no day.

## Appearances left out, and why
**Nothing named can be bought:**
- **2026-10-17 Academy Museum Gala:** Prada gown (Zoe Report).
  - "Prada white gold snake pavé and diamond rings" appear only on comicbasics/fictionhorizon (not allowed).
- **2026-06-28 Minions & Monsters LA premiere:** Prada gown (CinemaBlend).
- **June 2026 Gail Daughtry LA premiere** ("on Tuesday", per a HELLO! US story published 25 June): HELLO! describes a black one-shoulder gown with no brand.
- **2026-06-11 Voicemails for Isabelle press day, NYC:**
  - Marie Claire names High Sport (grape cardigan, tomato-red trousers) and Gianvito Rossi heeled flip-flops, with no model names.
  - Candidate only (my match, not a source's): La Garçonne's High Sport "Jack Cardigan" in Grape, https://lagarconne.com/products/ss26hs008-high-sport-jack-cardigan
- **2026-05-26 Longchamp x Jeremy Scott party, SoHo:**
  - Bustle says she carried "an east-west-style Le Pliage Xtra M". Longchamp sells several Xtra M shapes (tote, shoulder bag, handbag, backpack), so I couldn't pick one.
  - Purepeople says the bag was black, and W confirms the date.
  - Candidate only: Le Pliage Xtra M shoulder bag, black leather (ref. 10370987001; only UK/CA pages were seen).
- **2026-02-15 Spirit Awards:** "Valentino S/S 26 dress" (Who What Wear), a runway piece with no product.
- **2026-01-11 Golden Globes:** Prada gown. W and HELLO! name only "Boucheron jewelry", with no pieces.
- **2026-01 Sundance:** Proenza Schouler cinnamon-brown knit dress (Zoe Report), with no style name.
- **2025-12-01 Gotham Awards:** yellow feathered Prada gown (Bustle).
- **2025-10-18 Academy Museum Gala:**
  - Zac Posen gown and a "Kwiat signature graduating round diamond riviera necklace in platinum, with over 30 carats" (thediamondcollective.world). That is high jewelry with no product page.
- **Couture or custom:**
  - 2025-05 Cannes photocall: custom Chanel.
  - 2025-03 Louvre dinner: Giambattista Valli couture.
  - 2025-03 Vanity Fair party: Tamara Ralph Couture, plus Marco Bicego jewelry with no pieces named.

**No date or event:**
- **Who What Wear, Jude the Label roundup (Jan 2026):** "On Zoey Deutch: Jude Fame Pumps ($630)", linked to thejude.com/products/fame-pump-in-brown-croc-embossed-leather. The photo (TheStewartofNY/GC Images) has no date or occasion, so I couldn't tie it to a public appearance.
- **Harper's Bazaar Malaysia, "Zoey Deutch's Best Looks in 2026" (8 Sep 2026):**
  - It names Longchamp Le Foulonné ballerina flats and a Looong shoulder bag (denim look), and Longchamp AW26 poplin shirt, crepe trousers and a Le Smart large tote in mocha.
  - The photos are by Edward Berthelot, a street-style photographer. The article gives no event or date.
- **Venice, early September 2026:**
  - The same HB Malaysia article names a Miu Miu white eyelet mini dress and the Miu Miu "Wander bag". Vogue Scandinavia's Venice 2026 gallery captions her "Zooey Deutch in Miu Miu".
  - The dress has no style name, and "Wander bag" covers several products, sizes and colours, so there is nothing to link.
- **Who What Wear (Jun 2026):** says she was "spotted this week" in NYC in jeans and flip-flops with a Prada Bonnie. Casual, not tied to work, and no size or colour given.

**Other:**
- **Spring 2025 Longchamp Le Roseau garden-party dinner:**
  - Only Hollywood Reporter search snippets name pieces: khaki leather safari jacket, top, skirt and black Roseau ballerina flats.
  - THR is behind a bot paywall, and the AOL copy of ELLE's story is a 404.
- **Chloé FW25 (ELLE via AOL, Mar 2025):** a behind-the-scenes diary that names no pieces.
- **Banana Republic x La Ligne (Sep 2026):** an ad campaign, not a public appearance.
- **Sites I left alone:** Tom & Lorenzo, RealityTea and CelebMafia mirrors (banned or gossip), and YourNextShoes (shoe blog). Leads seen only there: Today show (Almada slip dress, Gianvito Rossi Ribbon sandals), Empire State Building, Anniversary premiere (Courrèges), The Threesome premiere (Loewe), Governors Awards (Thom Browne), SCAD 2025 (Valentino suit).

## Sites that blocked us
- **Connection reset or failed:** fwrd.com, prada.com.
- **403:**
  - tiffany.com
  - fashionmagazine.com (two Zoey Deutch style stories)
  - hauteliving.com (Tiffany South Coast Plaza)
  - theplaylist.net
- **Bot-check stub:** mytheresa.com.
- **404 (removed AOL copies):**
  - ELLE's Longchamp dinner story
  - NYFF 2025 looks
  - Deauville/Chanel 2025 party
  - the "Luscious in Leopard Print" story
- **Not tried, as instructed:** wwd.com, footwearnews.com, hollywoodreporter.com, fashionista.com, altpress.com. A Yahoo copy of a Footwear News PFW shoe story came up in a general search; it doesn't mention her.
- **Refused by the search tool's domain filter:** thecut.com, cosmopolitan.com, townandcountrymag.com and vanityfair.com in this step. Step 1 also lists vogue.com, elle.com, glamour.com, harpersbazaar.com, instyle.com, people.com and usmagazine.com, which I didn't try.
