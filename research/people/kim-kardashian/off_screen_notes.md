# Kim Kardashian: off-screen notes (step 3)

Researched 2026-12-13. Output: `off_screen.json`.

| Appearance | Pieces | With product_url |
|---|---|---|
| 2026-10-24 All's Fair season 2 world premiere, Rome Film Festival | 3 | 1 |
| 2025-10-15 Call Her Daddy | 1 | 1 |

- **By status:** 2 identified, 2 vintage.
- **Links:** 2 pieces have a product_url. 1 of them (the Louboutin pump) also has alt_urls.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 0 warnings.

Kim's public looks from 2024 to now are almost all archival, couture or custom. Only two appearances have a piece that a source names as a product we can link. Everything else is listed under "Left out" below, so nobody has to repeat the search.

## Sources used (all opened with the project User-Agent)

- **Footwear News, via Yahoo** (Jaden Thompson, Oct 26 2026): the Christian Louboutin "La Pigalle" pumps at the Rome premiere. Yahoo's page data names Footwear News as the provider. Step 1 found this copy directly.
- **The Zoe Report** (Gabriella Onessimo, Oct 26 2026): the archival Saint Laurent couture gown and matching wrap at the Rome premiere.
- **Marie Claire** (Meguire Hennes, Oct 15 2025): the SKIMS Fits Everybody Cami in Onyx on Call Her Daddy. The text names the cami and links to that exact product page on skims.com.
- **skims.com:** the cami page opened for our script: $48, in stock (Dec 13 2026).

I also read the following and found no buyable piece in them (see "Left out"): Marie Claire, W, Bustle, Hello!, Hola, Coveteur, SI Lifestyle, Cinemablend, The Daily Beast, Hypebae, and the InStyle, People, Harper's Bazaar and Elle copies on AOL and Yahoo.

## Doubts for the person importing this

- **La Pigalle heel height.**
  - Footwear News names "La Pigalle" in black patent but doesn't give a heel height.
  - Every listing I found for La Pigalle is 120 mm: Louboutin's own APAC page (3260753B439, black patent calf), Neiman Marcus, and Nordstrom.
  - The classic "Pigalle" is a different model, sold in 85 mm and 100 mm. Its names carry the height ("Pigalle 85", "Pigalle 100"); "La Pigalle" doesn't.
  - So I treated La Pigalle as having one height and linked it. If a second La Pigalle height exists, move the link to candidate_url.
- **La Pigalle page not checked.**
  - Nordstrom serves our script a JavaScript bot check. Neiman Marcus returns 403. Christian Louboutin's US site returns 403.
  - The item is therefore `unchecked_blocked`. Both URLs come from search results titled for this exact product: "Christian Louboutin La Pigalle Pointed Toe Patent Leather Pump (Women)" and "Christian Louboutin 120mm La Pigalle Patent Leather Pumps".
  - I set `"photo": false` because I couldn't see which colour the store photo shows.
  - Price is null. Search snippets show $1,095, but the brief allows prices only from the source or the brand's own page.
- **Yahoo's copy of the Footwear News story is cut short.** The text stops at "a classic pointed-toe". The quote uses only the sentences shown.
- **The Rome gown's season.** TZR and W say Saint Laurent Fall 1998 couture. Footwear News and InStyle say Yves Saint Laurent fall 1986 haute couture. I followed TZR, the cited source, and recorded the gown and wrap as vintage with no link.
- **SKIMS cami, possible second store.** Nordstrom has "Fits Everybody Camisole (Regular & Plus)" (https://www.nordstrom.com/s/fits-everybody-camisole-regular-plus/8393598). It is probably the same cami, but the name differs slightly and Nordstrom blocks our script, so I didn't add it as an alt_url.
- **Call Her Daddy place:** null. The taping location isn't stated; the date is the episode's release date.

## Sites that blocked us or failed

- **christianlouboutin.com** (US site): 403.
- **neimanmarcus.com:** 403.
- **nordstrom.com:** JavaScript bot challenge. Not worked around.
- **pagesix.com:** the search tool refuses this domain, so I treated it as blocked and didn't try it any other way.
  - Search snippets say Page Six named Kim's Vanity Fair 2026 heels as Pleaser "Flamingo-808" in gold mirror, $79.95.
  - InStyle (via AOL) says Kim reposted a video by @ideservenewshoes breaking down the shoes. The model name may come from that shoe-ID account, so it may not be Page Six's own identification.
- **aol.com:** these copies returned 404, so none is cited:
  - the Page Six VF 2026 heels copy (kim-kardashian-vanity-fair-oscars-132733615)
  - several VF 2026 contact-lens stories
  - the NikeSKIMS London and Paris pop-up stories (sheer-top-205400961, sheer-pink-top and related)
  - the Balenciaga "Molded Wet Dress" Kering story
  - "Dior keyhole" press-tour story
- **ludovicdesaintsernin.com:** opens for our script but prices only in EUR, and no Mermaid Bi leather dress is listed.
- I didn't try wwd.com, footwearnews.com, instyle.com or parade.com (known blocks). I used only copies of their stories that I found directly.

## Left out, and why

### The nine appearances step 1 marked likely buyable (seven left out)
- **SKIMS London flagship party (2026-09-18):** custom.
  - Marie Claire quotes Ludovic de Saint Sernin's own post: a custom version of the Mermaid Cleavage Dress made "especially for Kim".
  - Hello! calls it the "Mermaid Bi Dress", but the brand's own word is custom.
  - The lace-up gladiator heels are unnamed.
- **Gucci Cruise 2027 (2026-05-16):**
  - Marie Claire names only "the fashion house's trademark space age-inspired sunglasses" and a fur collar. No sunglasses model is named.
- **Vanity Fair Oscar Party 2026 (2026-03-15):**
  - **Gown:** the gold Gucci gown comes from Demna's Fall 2026 runway (Coveteur, Elle via AOL, Daily Beast), but no source names a product.
  - **Shoes:** Hello! and InStyle (via AOL) say "clear-and-gold Pleaser shoes" / "gold pleaser heels", $80, but neither names the model. The Flamingo-808 name sits behind the Page Six block (see above).
  - **Earrings:** The Daily Beast credits diamond ear cuffs to Ofira Jewels, with no model named.
  - A person could confirm the Pleaser model in a browser. If it is the Flamingo-808 and Page Six names it itself, add pagesix.com to the allowlist and this look becomes buyable.
- **Tonight Show 2025 (2025-09-24):**
  - InStyle (via AOL) names a "black liquid latex dress from Vex Clothing", a Chrome Hearts choker and "Pleaser peep-toe platforms", with no model names. Vex sells many latex dresses.
- **NikeSKIMS library performance (2025-09-24):**
  - Marie Claire and Bustle describe a black bra top and "pantaboots" from the "Shine" edit, but name no product. Marie Claire hedges the second look ("appear to be", "presumably").
  - Bustle thinks the launch-dinner catsuit was custom.
- **SKIMS LA pop-up at Mel's Drive-In (2025-04-01):**
  - Bustle describes beige high-cut briefs, a bandeau bra and briefs set, the "iconic shapewear bodysuit" and a limited-edition "SKIMS <3 LA" shirt, but names no product.
  - The Apr 6 pop-up visit was with her children, so it is left out as private.
- **Tonight Show 2024, Beats launch (2024-08-14):**
  - WWD (via Yahoo AU) names a white cutout Grace Ling dress and "high-heeled PVC mules by Paris Texas", with no model names. Bustle names no brands.
  - The after-show Miu Miu spring 2024 bandana top is out of season.

### Other appearances (couture, archival or custom, or nothing named)
- **All's Fair S2 press, 2026:**
  - GMA: Paco Rabanne spring 1989 couture.
  - NY premiere: Ashi Studio corset dress.
  - NY press day: Dolce & Gabbana fall 1997.
  - Mexico City premiere: Schiaparelli couture.
  - Rome photocall: Galia Lahav fall 2027 couture bridal.
  - Jimmy Kimmel (Oct 15 2026): a black peplum dress, with no brand in any allowed source.
- **Academy Museum Gala 2026:** 1950s Balenciaga. **Lucas Museum opening:** YSL fall 2004 vintage, Oscar Heyman jewellery (no model named).
- **Met Gala 2026 / 2025 / 2024:** all custom (Allen Jones-inspired bodysuit; Chrome Hearts; Margiela couture). The nude Christian Louboutin pumps in 2026 have no model named.
- **Met Gala 2025 after-party:** custom Dilara Findikoglu.
- **All's Fair S1 premieres and press, 2025:**
  - Premieres: LA (Schiaparelli couture), Paris (Dior 2000 vintage), London (Findikoglu, "inspired by" spring 2026 runway), NY (Saint Laurent fall 2003 vintage), Rio (custom Conner Ives).
  - Press: GMA and NY press days (vintage Galliano and Dior, Dominique Sirop 1999 couture).
  - Graham Norton: nude latex minidress, no brand.
- **Academy Museum Gala 2025:** Margiela couture. **DVF Awards 2025:** Margiela couture. **Balenciaga couture runway 2025:** custom.
- **SNL50 (2025-02-16):** gunmetal beaded gown with no brand; Lorraine Schwartz ring.
- **SKIMS holiday parties:**
  - Dec 2024: Ludovic de Saint Sernin dress, no product named; the brand sells only in EUR.
  - Dec 2025: black velvet dress, no brand named.
- **"Kimsmas" SKIMS TikTok Live (Dec 3 2025):** SI Lifestyle describes three white SKIMS holiday looks but names no product.
- **SKIMS NYC flagship opening (2024-12-12):** Chrome Hearts leather set; Chrome Hearts doesn't sell it online.
- **Kering Caring for Women dinner 2024:** Balenciaga Summer 2024 "molded wet dress"; the collection is past and the source page is a 404.
- **LACMA 2024:** Gucci, plus Princess Diana's Attallah cross.
- **Academy Museum Gala 2024:** vintage Mugler. **Balenciaga FW24 show:** gown, out of season.
- **NikeSKIMS pop-ups:** London Feb 2026 (sheer top and leather coat, no brand; source 404) and Shanghai Sep 2026 (bronze catsuit, no product named).
- **Khloé in Wonder Land podcast (2026-01-21):** Bustle names no brands.
- **Paris, Sep 16 2026 (on her way to a shoot at Louboutin's office):**
  - Hola's identification is hedged: the gown "has been identified as" a custom Rick Owens, and she "reportedly" layered a Rick Owens jacket.
  - The Louboutin "snakeskin pumps" have no model named.
- **Private, left out under this person's instructions:**
  - Calabasas Miu Miu outing (Sep 2024)
  - Vas J. Morgan holiday party (vintage Gucci)
  - Rome trip after her 46th birthday (custom Christian Cowan, Erdem SS27, vintage Louboutin)
  - birthday parties
  - Céline Dion concert in Paris (Rick Owens SS26)
  - Lewis Hamilton outings and F1 races
  - Christmas Eve
  - the Apr 6 2025 SKIMS drive-in visit with her children

### Out of range
- The Swarovski x SKIMS flagship party (Nov 7 2023) and the Victoria Beckham SS24 show (Sep 2023) are before 2024-01.
