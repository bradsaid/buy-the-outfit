# Hunter Schafer: on-screen notes (step 2)

Researched 2026-12-13. Output: `on_screen.json` with 1 title (Euphoria), 2 looks and 3 pieces, all Jules Vaughn in season 2. `node scripts/check-research.js` reports 0 errors and 1 warning ("no color" on the Marland Backus necklace; NYLON gives no colour, so it stays null).

**Why so few:** Jules is dressed almost entirely in one-off indie pieces (2019–2022), custom work, vintage, or runway/archive pieces (2026). Plenty of credible outlets name her pieces, but only two looks have a piece that can still be bought or ordered. Everything else is listed below with the reason it was left out.

**How this was researched:** all 8 starting articles opened with curl (our User-Agent), plus about 30 more pages and about 30 web searches. Every quote was copied from the page text.

## Data change

- Added `thepinknews.com` to `publications` in `data/source-allowlist.json`. PinkNews (UK LGBTQ+ news outlet) wrote its own identification of the DC shoes; it doesn't cite a fan account. Needed for the S2E3 sneakers.

## What was recorded

**S2E4 "You Who Cannot See, Think of Those Who Can": gas-station scene**
- Polite Worldwide **Utopia Hand-painted Shirt**: **confirmed** by the brand. Its own product page says "Seen on HBO EUPHORIA SEASON 2, EPISODE 4."
  - The page is live. All three sizes (M, L, XL) are sold out at $1,000, so `link_status` is `sold_out`.
  - The page says the piece is "between studio runs" and that you can ask the concierge to have one made. That's why the look still counts as buyable.
  - Also identified by Uproxx (Jan 31, 2022), NYLON (Jan 31, 2022), Complex (Feb 7, 2022) and RUSSH (Feb 15, 2022).
  - Colour: the brand names none. I described it from the product photo (cream shirt, hand-painted pastel sunset over mountains), which matches Uproxx's description.
- Marland Backus **beaded necklace**: NYLON, brand only, no link.
- The "black and pink sweatpants" NYLON mentions have no brand, so they aren't recorded.

**S2E3 "Ruminations: Big and Little Bullys"**
- DC Shoes **Court Graffik Shoes**: identified by PinkNews (Jonny Yates, Jan 31, 2022), which calls them "chunky black and pink trainers".
- Supporting sources:
  - Assistant costume designer **Angelina Vitto**, Sneaker Freaker interview (Feb 28, 2022): "She wears a pair of black DCs with hot pink stitching." Sneaker Freaker isn't on the allowlist, so it's credited in source_note only.
  - A search result for a DC Shoes press release on press.dxd.agency ("HUNTER SCHAFER WEARS DC SHOES ON EUPHORIA") said she wears the Court Graffik in S2E3 at $60. The domain no longer resolves (DNS failure in curl and WebFetch), so it couldn't be opened or quoted.
- Links:
  - **Product URL:** dcshoes.com Women's Court Graffik, Black/Hot Pink (BHP), $70. Live, with some sizes in stock.
  - **Alt URL:** Journeys, "Womens DC Court Graffik Skate Shoe - Black / Hot Pink", $49.98. Live, in stock.
- **`photo: false`, because the exact shade isn't confirmed:**
  - Black/Hot Pink is the only black-and-pink women's Court Graffik DC sells now. A "black-pink-black-pink" page now returns 404.
  - PinkNews's 2022 US link carried UPC 191282554319. That isn't in the GTIN range of the current BHP sizes (19128264xxxx).
  - Its UK link was described as "a light pink and black pair".
  - Vitto's "hot pink stitching" supports BHP, but no source names the colourway. A person should compare the shoe on screen with the BHP photo before turning the photo on.
- I didn't use the Zappos listing (Amazon-owned).

## Sources used (all opened directly)

- **Starting list:**
  - Coveteur (Marie Lodi, May 12, 2026; Ella O'Keeffe, May 21, 2026)
  - NYLON S3E3 recap (Kevin LeBlanc, Apr 27, 2026)
  - RUSSH S3 (May 27, 2026)
  - NYLON S2E2 (India Roby, Jan 18, 2022)
  - Uproxx Style Watch S2E1 (Jan 12, 2022), S2E3 (Jan 24, 2022; the URL says "episode-2") and S2E4 (Jan 31, 2022), all by Dane Rivera
- **Also opened:**
  - NYLON S2 recaps E1, E3–E7 (India Roby, Jan–Feb 2022). E8 returns 404.
  - NYLON Bivens interview (2022)
  - Uproxx S2E2 (no Jules), S2E7 (no Jules) and S2E8 finale (Feb 28, 2022)
  - RUSSH S2 roundup (Jasmine Pirovic, Feb 15, 2022)
  - Interview Magazine, Bivens to Mel Ottenberg (Jan 2022)
  - British Vogue, Bivens S2 interview (vogue.co.uk)
  - Variety (Anna Tingley, Jan 26, 2022), opened on variety.com and also its Yahoo copy
  - WWD via Yahoo ("Season Two Leans Into Fantastical Fashion"; it turned up directly in search, and WWD itself was not requested)
  - Complex S2 guide (Feb 7, 2022) and Complex 2019 Bivens interview
  - EW via Yahoo (Aug 5, 2019)
  - Refinery29: 2019 UK roundup, 2019 trench story, Dec 2019 Bivens interview, Jan 2021 Beepy Bella story
  - PopSugar (Sarah Wasilak, Jan 22, 2021)
  - Who What Wear: 2019, 2022 and 2026 roundups
  - W Magazine S3 recaps E1, E3–E7 (Claire Valentine, Apr–May 2026). E2 and E8 return 404.
  - Bustle "Fit Check" Bivens interview
  - CNN Style on the Euphoria Fashion book
  - Stylist UK (Aune, brand only)
  - The Zoe Report (Pamela Love dagger, which was Kat's)
  - Paper S3 recap
  - InStyle via Yahoo (ca.style.yahoo.com; turned up in search; nothing named)
  - Sneaker Freaker (Feb 28, 2022)
- **Episode titles:** Wikipedia "Euphoria season 2" (wikitext).

## Sites that blocked me or failed

- **vogue.com:** the search tool refuses the domain, so I didn't open it with any tool.
- **Never requested:** mrporter.com (refused this session), thefashionspot.com, wwd.com, instyle.com, fashionista.
- **Dead or missing pages:**
  - nihl.squarespace.com: "Website Expired".
  - orseundiris.com Gamine Skirt: 404.
  - beepybella.world "Jules" necklace: 404.
  - press.dxd.agency: DNS doesn't resolve.
  - Yahoo "Hunter Schafer Is a Superfan of This Cool Brooklyn-Based Label": 404.
  - The three Uproxx URLs I tried for E5, E6 and E8 redirected to /style/ (the finale was found at its real URL).

## Left out, and why

**Season 2, E1 (New Year's Eve): nothing buyable.**
- Bivens confirmed the pieces herself (Interview, British Vogue, Variety). Uproxx, NYLON, RUSSH, WWD and Who What Wear also identified them.
- **NIHL Sheer Beaded Halter:** the brand's Squarespace shop has expired. NIHL is Neil Grotzinger's label; Who What Wear calls it a "Neil Grotzinger top".
- **Orseund Iris Gamine Skirt, off-white:** product page 404, and not on the brand's site now. Variety's card said $350 and Who What Wear's said $825.
- **Maroske Peech lavender "Geotard":** Uproxx said Depop-only even in 2022; not found now.
- **Gloves, star choker and Tahitian pearl necklace:** the gloves were custom, Schafer made the star choker, and Bivens names no brand for the pearl necklace.

**Season 2, E2:**
- **At school:** Lazoschmidl graphic tee (no model), custom Chloé Marrata pearl necklace, unbranded platform white boots and bleached jeans.
- **Bowling:**
  - Perks and Mini oversized hockey shirt: Complex says it's hard to find, and no product is named.
  - Eytys black ankle boots: no model given.

**Season 2, E3:**
- **At school:** Maroske Peech leotard, printed vest and Runny Babbit bunny purse. Nothing current is findable.
- **With Elliot:**
  - Charlotte Knowles (KNWLS) SS20 "Yellow Halcyon" long sleeve: Uproxx linked a ModeSens aggregator page. KNWLS still sells Halcyon tops, but not this SS20 yellow print.
  - Black lace-up knee boots: no brand.
- **RUSSH:** "Jules in Claire Barrow" and "Jules in Perks And Mini", with no pieces named.

**Season 2, E5 and E6:** NYLON describes the outfits without brands.

**Season 2, E7:**
- **In the play audience:**
  - Gogo Graham ribbed tank dress: a one-off made from recycled materials. Bivens told NYLON it was a deliberate "Gogo moment"; Schafer brought it to a fitting (CNN).
  - Mondo Mondo necklace: no model named.
- **Bathroom scene:** Collina Strada bodysuit, No Sesso corset, Runny Babbit bunny bag and vintage plaid skirt. No models named for any of them.

**Season 2, E8:** Uproxx's Gogo Graham ID is credited to the Instagram fan account @hunterschaferscloset, so it's excluded. It's the same Gogo dress anyway.

**Jules special episode** ("F*ck Anyone Who's Not a Sea Blob", Jan 2021):
- **Beepy Bella "Jules" necklace (Refinery29):** the restock page is gone (404) and nothing current turned up in search, so it's treated as sold out.
- **PopSugar:** lists brands only (Tony Tafuro, Maroske Peech, Maria la Rosa, Merritt Meecham, Collina Strada, Beepy Bella, Iggy NYC, Rui Zhou, Baserange, Hyein Seo, Charlotte Knowles, The Great Eros, 85nyc, No Sesso).
  - The vintage Vivienne Westwood shrug is vintage.
  - The Dickies black shorts are borrowed from Rue, with no model named.
  - The By Lefty beads are custom.

**Season 1: nothing buyable.**
- Lou Dallas (winter formal; EW via Yahoo).
- Lavender REI long-sleeve, which was Schafer's own, under an Eckhaus Latta crushed-velvet tank (CNN, from Bivens's book).
- Vintage floral sweater.
- Finale organza trench, painted by Schafer herself (Refinery29).
- The Topshop mustard check skirt comes only from The Urban List (not allowlisted) and is sold out.
- Who What Wear's 2019 list has lookalike "shop the look" picks only.

**Season 3: nothing buyable.**
- **Balenciaga FW24 runway gown, the "bra dress"** (her first S3 appearance; Coveteur, RUSSH):
  - RUSSH says it isn't available.
  - The "shoe bag" with it comes only from S Magazine.
- **Acne Studios SS23 gathered satin and mesh gown** (S3E3 wedding; Coveteur, NYLON, W, RUSSH):
  - No live store page.
  - RUSSH's "Acne Studios Gathered Satin and Mesh Gown" is a linked product heading pointing to clothbase.com, an aggregator. That's a product card, not usable.
  - Coveteur's wording, "pale blue satin and mesh Acne Studios gown", lacks "Gathered".
- **Acne Studios SS24 cream knit runway look** (S3E4 painting scene; Coveteur): no product name.
- **LaQuan Smith FW24 cutout catsuit:** named only by theFashionSpot (known block) and its Yahoo and Reality Tea copies. Per the rules, I didn't use a copy of a site that refuses us.
- **Kiko Kostadinov pieces, vintage tees, and jewellery by D'heygere, Presley Oldham and Justine Clenquet** (Coveteur, Newman-Thomas):
  - Coveteur gives brands only.
  - The specific pieces come only from seek-shop.com (a copy shop), ShopYourTV (banned), X fan posts, Femestella and Bollywood Shaadis: D'heygere "Canister" earrings, Presley Oldham Orbit necklace ($300) and Justine Clenquet "Bel"/"Abel" earrings (two conflicting ShopYourTV pages).
  - None was used.
- **Bollywood Shaadis' Kiko Kostadinov orange-striped top (S3E2):** not a credible source.

## Doubtful, or worth a human look

- **DC colourway:** see above. Before showing a product photo, confirm on screen that it's Black/Hot Pink.
- **Polite shirt category:** recorded as "tee". The brand calls it a "Long sleeve shirt" and Uproxx an "oversized t-shirt".
- **Polite stock:** if the site gets a restock ("studio runs"), `link_status` can go to live.
- **Who What Wear's 2022 S2E3 entry:** says "Marland Backus necklace; Knwls top" for the Elliot scene. NYLON puts the Marland Backus necklace in E4 instead. I recorded it only in E4, where NYLON names it with the Polite shirt.
