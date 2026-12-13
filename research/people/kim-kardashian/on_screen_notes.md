# Kim Kardashian: on-screen notes (step 2)

Researched 2026-12-13. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| All's Fair (S1: 14 looks, S2: 5 looks) | 19 | 32 | 0 |
| American Horror Story: Delicate, The Kardashians, Keeping Up with the Kardashians | 0 | 0 | 0 |

- **By status:** 4 confirmed, 15 identified, 11 vintage, 2 custom.
- **Links:** no piece has a product_url, so none has alt_urls. There are no candidate_urls either (see "Why nothing is linked").
- **Checker:** `node scripts/check-research.js` reports 0 errors and 37 warnings.
  - 19 warnings say "nothing in this look can be bought", one per look.
  - 18 say "no color", where no source gives one.
- **Code change:** to clear one error, I added a line to `BRAND_SPELLINGS` in `scripts/lib/names.js`: `'maison margiela': ['margiela', 'martin margiela', 'maison martin margiela']`.
  - Coveteur writes "Martin Margiela's", and the checker didn't match that to "Maison Margiela".
  - `--data` still reports 0 errors.

## Decision for the person importing this: every look fails the "buyable" rule

The brief says a look is worth recording only if at least one of its pieces can be bought now. None of these 19 looks has such a piece. The extra instruction for this title asked me to record the archival pieces with status "vintage" and no link, so I recorded every look an allowed source identifies. That way the sourcing isn't lost.

- If you follow the brief's rule strictly, drop all 19 looks before importing.
- If you import them, `build.js` will mark the looks as not indexable (`look.buyable` = 0).
- Nearly all of Allura's wardrobe is archival runway, vintage or custom:
  - Paula Bradley to TZR: "a lot of [Kim's] wardrobe is runway couture vintage."
  - Soki Mak to Coveteur: Gaultier and Donna Karan "went deep into the archives".

## Why nothing is linked (the near misses)

- **Swarovski Constella choker (yellow gown scene).** JCK names the "Constella choker by Swarovski", and Swarovski's own TikTok says "our Constella choker".
  - Swarovski sells several Constella chokers: crystal pearl or round cut, rhodium-plated or gold-tone. No source says which one she wore, so the never-pick-a-variant rule leaves it unlinked.
  - The Set Set's shop box links the Crystal pearl, Round cut, White, Rhodium plated choker (M5722471, $665). That is a shop-box pick, not an identification. Hello calls the piece a "ginormous Swarovski diamond choker", which doesn't sound like the pearl one, so I didn't record that link even as a candidate.
  - swarovski.com refuses our script (403 Access Denied).
  - A person could check Swarovski's TikTok (https://www.tiktok.com/@swarovski/video/7572534369642974486) or the Facebook video JCK links, to see which choker it is.
- **Pasquale Bruni Goddess Garden collier, Heart to Earth earrings and two Heart to Earth rings (pilot anniversary dinner).** The brand's creative director confirmed these to Only Natural Diamonds, but I couldn't link any of them.
  - **Collier:** the US site's Goddess Garden collection has 12 products (collier and choker combinations, earrings, bracelets). None is set with emeralds, and the necklace worn is emerald and diamond (per the article's caption).
  - **Earrings:** Heart to Earth earrings come in many SKUs (for example 16651B, 16553B, 16521B, 16607B and 16609B), and the source names none.
    - The Set Set's shop box links /products/16648b-heart-to-earth, which now returns 404 on us.pasqualebruni.com.
  - **Rings:** the source names no ring SKU either.
  - **Prices:** everything is "Price Upon Request" anyway.
- **Gucci G-string (S2).** TZR doesn't say which version Allura wears: the Tom Ford spring 1997 original, or Demna's crystal version from Primavera. No source gives a product name.
- **No model named.** The Set Set's shop box picks for these are not identifications:
  - Hugo Boss pinstriped suit (SI)
  - Ferragamo red pumps: the shop box picks Vidya X5 wedge pumps, which only WornOnTV also names
  - Balenciaga sunglasses: the shop box picks Mask Butterfly
  - Gucci knee-high boots
  - Fleur du Mal silk nightwear: the shop box picks the Fleur x Galia Lahav Bianca jacket and pant
  - Vivienne Westwood Orb jewelry
  - Valentino Garavani yellow silk chiffon dress
- **Hermès Birkins (red and cream):** Hermès doesn't sell the Birkin online.

## Sources used (all opened with the project User-Agent)

- **Page Six, via Yahoo** (https://www.yahoo.com/entertainment/tv/articles/kim-kardashian-shares-behind-scenes-163413993.html), Nov 7, 2025. It reports Kim's own TikTok breakdown of episode 1 and covers:
  - the JPG double-breasted flashback suit
  - the JPG couture spring 2004 dress and fall 2008 red croc trench coat
  - the custom Roberto Cavalli dress
  - the JPG spring 1997 pinstripe skirt suit
  - Yahoo's page data names Page Six as the provider.
- **Only Natural Diamonds, Meredith Lepore, Nov 14, 2025.** naturaldiamonds.com redirects to thediamondcollective.world, which is allowlisted.
  - The Pasquale Bruni pieces, with quotes from creative director Eugenia Bruni and costume designer Paula Bradley.
- **The Set Set, Nov 21, 2025.** Episode-numbered identifications:
  - E2 auction party: Galliano for Dior dress and blazer
  - E3 clinic: Westwood tiger stripe dress and Orb jewelry
  - E4 shopping: custom Dilara Findikoglu suit, Ferragamo pumps, Birkin
  - Valentino, Balenciaga and Swarovski in the yellow-gown scene
  - FW97 Galliano in the toilet cubicle
  - Fleur du Mal nightwear
- **JCK, Karen Dybis, Nov 17, 2025.** Swarovski Constella choker in the revenge scene at Milan's house.
- **Hello! Fashion, Lauren Ramsay, Nov 6, 2025.** The 1995 Chanel briefcase. It also supports the Valentino, Swarovski, Gaultier croc coat and Findikoglu looks.
- **SI Lifestyle, Allie Hayes, Dec 3, 2025.** Pieces from Kim's "All's Fair looks" Instagram carousel:
  - Mugler blazer and midi skirt
  - Cavalli animal print with Gucci knee-high boots and a cream Birkin
  - Hugo Boss pinstriped suit
- **Coveteur, Ella O'Keeffe, Dec 1, 2026.** Season 2:
  - McQueen SS2004 "Deliverance" patchwork day suit in episode 1
  - Galliano AW1996 and Margiela SS1994 "Retrospective" skirt suits during the season
- **The Zoe Report, Marie Lodi, Nov 4, 2026.** Season 2:
  - Tiziana Roma scorpion cape at the Scorpio Ball
  - Gucci G-string
  - Also the costume_source: Bradley credits Soki Mak with Allura's wardrobe.
- **Read for context; no piece cited from these:**
  - InStore (Nov 10, 2025): it confirms the episode 1 anniversary-dinner jewelry.
  - People via AOL ("thong suit"): it confirms the pinstripe suit is in episode 1 and is navy blue.
  - The New York Times via The Star:
    - The Galliano for Dior dress in the auction-house scene was restructured and is now Kim's.
    - SKIMS made custom pajamas for the private-jet scene.
  - TZR's costume-design interview (2025)
  - Hypebae's Soki Mak interview
  - Nylon's LA vintage-store guide
  - Wikipedia API: episode titles. S1: E1 "Pilot", E2 "When We Were Young", E3 "I Want Revenge", E4 "Everybody Dance Now". S2: E1 "The Scorpio Ball".

## Blocked or unavailable

- **voguehk.com:** 403 on the Soki Mak interview. Not retried.
- **swarovski.com:** 403 Access Denied. Not retried.
- **us.pasqualebruni.com/collections/earrings/products/16648b-heart-to-earth:** 404, page gone.
- **aol.com, 404:**
  - all four All's Fair auction stories that came up in search (153548713, 142032660, 143554053, 170448978)
  - "Ryan Murphy reacts" (021810861)
- **Not tried:**
  - scmp.com and news.artnet.com (403 in step 1)
  - instyle.com, wwd.com, footwearnews.com, parade.com and the Hollywood Reporter (known blocks)
- **pagesix.com:** not tried. I used the Yahoo copy I found directly in search.

## Left out

- **Donna Karan 1989 khaki suit (InStyle via AOL, Dec 2025).** It comes from an Instagram post promoting the season 1 finale, but the article doesn't say she wore it on screen.
  - The Donna Karan spring 1989 gray suit and the Dior FW1997 red jacquard set (AOL, "Dips Into the Archives for Her Holiday Wardrobe") are described as holiday looks.
- **SKIMS custom pajamas, private-jet scene (NYT via The Star):** custom only, with nothing buyable to complete.
- **Page Six:**
  - Cartier sunglasses (Kim: "These Cartier [sunglasses]…") and a white croc Birkin from her own collection: no scene given, no model.
  - Hermès partnered on Birkins for the cast; no specific piece named.
- **Tiffany Soleste ring in platinum (Only Natural Diamonds):** "everyday jewelry", with no scene. Soleste comes in many shapes and sizes.
- **Hello's "Side Fringes and Stockings" look** (John Galliano dress, lace-trimmed stockings, red heels): probably The Set Set's FW97 toilet-cubicle look, but neither says so, so I didn't add it twice.
- **Unbranded pieces:**
  - velvet opera gloves, red fishnet tights, lace-trimmed stockings
  - the "matching boots" with the croc coat
  - the "comfy clothes": cashmere pants and fur jacket
  - the thong-suit shirt and tie
- **Dior spring 2001 Japanese floral silk dress and coat:** from SCMP, which is blocked. I know it only from a search summary, so I didn't use it. It may be the auction-party Galliano Dior.
- **Boucheron, season 2 Scorpio Ball:** TZR says the cast wore Boucheron "except for Kardashian".
- **Not used as sources:** fan and outfit-ID sites (WornOnTV, Femestella), Pretavoir (an eyewear retailer's blog), AE World (not allowlisted; it reads as Swarovski promotion), and OK! Magazine via AOL (gossip outlet). I copied nothing from them.
- **American Horror Story: Delicate:** a new search again found no credible article naming a piece Siobhan wears.
- **The Kardashians and Keeping Up with the Kardashians:** not researched (private life, as in step 1).

## Doubtful points

- **Fleur du Mal look: episode left null.** The Set Set: "In the first episode we see her in … Roberto Cavalli … ; later, she wears Fleur du Mal silk nightwear." "Later" may or may not mean later in episode 1.
- **Colors taken from a second source:**
  - **Thong suit:** "Navy blue" comes from People via AOL ("navy blue pinstripe suit"), not from the Page Six quote.
  - **Dilara Findikoglu suit:** "White" comes from Hello ("a white corseted blazer"). Hello describes the same look (with Niecy Nash, red fishnets, a red Birkin) but gives no episode. The Set Set gives no color.
- **Roberto Cavalli dress: marked custom.** Kim says the label reads "Roberto Cavalli for Kim Kardashian" and the house lengthened the summer 2006 runway look. Only Natural Diamonds calls it a "2006 runway … dress".
- **Pasquale Bruni naming:**
  - **Earring name:** the text says "Heart to Earth earrings", but the photo caption says "Garden Goddess emerald and diamond earrings".
  - **InStore's wording:** "Goddess Garden statement necklace, diamond earrings and ring".
  - **Quote:** the sentence naming the pieces misspells the brand ("Pasqual Bruni"), so the quote joins it with the article's correctly spelled sentence.
- **Tiziana Roma cape: marked vintage.** TZR calls it "the actual Tiziana Roma cape" from 1969, but Bradley also had copies made ("The capes took about three weeks"). It's unclear whether Allura wears the original or a copy in the scene.
- **Marked identified, not vintage: Mugler, Cavalli animal print, Hugo Boss suit, Valentino gown, Westwood tiger dress.** SI's headline says "archival designer pieces", but no source calls these particular pieces vintage.
- **Brand choices:**
  - **"Dior" for the Galliano-era auction pieces:** the checker can't match "John Galliano for Dior" to The Set Set's wording.
  - **"Alexander McQueen" for the 2004 suit:** the label's name then.
  - **"Maison Margiela" for the 1994 suit:** see the code change above.
- **Small errors in sources:**
  - Hello spells "John Paul Gaultier".
  - A JCK caption calls the character "Allura Davis".
  - The Set Set gives the S1 finale as Dec 23 (Wikipedia: Dec 9, 2025).
  - Only Natural Diamonds gives the premiere as Nov 14 (it was Nov 4).
- **Episodes:** no allowed source gives an episode for the yellow-gown scene, the toilet-cubicle scene, the SI carousel looks or the Chanel briefcase.
