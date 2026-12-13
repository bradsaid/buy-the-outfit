# Ella Rubin: on-screen notes (step 2)

Researched 2026-12-13. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url | With alt_urls |
|---|---|---|---|---|
| Sterling Point (Prime Video, 2026–) | 1 | 5 | 0 | 0 |

- **By status:** 4 confirmed (costume designer Marissa Schwartz), 1 identified (ELLE).
- **Checker:** `node scripts/check-research.js` reports 0 errors and 4 warnings:
  - "Nothing in this look can be bought." This is the one judgment call in the file. See "The Coach bag" below.
  - Three "no color" warnings: no source gives the color of the Coach bag, the Dries Van Noten coat or the Still Here jeans.
- **Allowlist:** no additions. Every source I used is already allowlisted: thesetset.com, bustle.com, and yahoo.com as a copy of ELLE.

## Why the result is so thin

Coverage of Sterling Point is high, but nearly all of it is the costume designer talking about brands, vintage and Chanel. None of the allowed sources names a current, non-Chanel model that Annie wears. The pieces with brands fall into four groups:

- **Chanel.** The SS23 lace dress, the blue suede Chanel 22 hobo bag (SS25), the two-tone flats, the oval sunglasses and the Première watch. Per your instruction, Chanel pieces get no link.
- **Brand named, model never named.** Still Here jeans, Frye boots, the Chloé cashmere sweater, the Sea NY embroidered shorts, the Hunter rain boots, the Ardene tank, the Flore Flore T-shirt and the Dries Van Noten coat.
- **Vintage or defunct.** The Roxy top, the 1992 Calvin Klein dress and the Le Chateau bodycon.
- **Custom or unsellable.** The handmade tennis skirt, the custom sauna swimsuit and the finale sweater, which came from another show's unused stock.

## The one look recorded: S1E1 "But I Just Took an Ambien", travel day

- **The pieces and their sources:**
  - **Dries Van Noten coat.** The Set Set (Adrienne Murr, 2026-08-05) quotes Schwartz: it's in the pilot, when Annie boards the plane.
  - **Still Here jeans and Ardene tank top.** Same article. Schwartz names them for episode one. The same article says the white tank for "this travel day" was a $10 mall-brand tank.
  - **Oversize blue button-up shirt (no brand).** Bustle (Dylan Kickham, 2026-09-01): Schwartz calls it Annie's "first major style statement", worn "throughout the pilot".
  - **Coach Brooklyn Bag.** ELLE (Lauren Gruber, 2026-08-14), which I read through its Yahoo Shopping copy (provider "Elle" in the page data; I found it directly in a search): "she would sling her Coach Brooklyn Bag … over her Tumi suitcase" as she arrives on the island.
- **Episode title:** "But I Just Took an Ambien" comes from the Sterling Point Wikipedia episode list. The Set Set says "pilot" and "episode one". Zoe Report says Annie heads to Muskoka in episode one, and Bustle says the button-up has to "live in almost the entirety of the first episode".
- **Tank color "White":** ELLE says "white camisole" at the arrival. The Set Set describes Schwartz's hunt for a "basic white tank" for the travel day, ending with a ten-dollar one.
- **Doubt: is the Dries coat the "trench coat" ELLE mentions?** The Set Set says Annie is "draped" in it on the plane. ELLE says she layers "a trench coat and preppy button-up" when she lands. It could be the same coat or two coats worn on the same travel day. I recorded the coat as Schwartz named it and don't call it a trench.

## The Coach bag: needs a human check

- ELLE's text names the "Coach Brooklyn Bag" and links it in the text to Nordstrom's **Brooklyn 28** Shoulder Bag (https://www.nordstrom.com/s/brooklyn-28-shoulder-bag/7962496).
- The text gives no size, and Coach sells the Brooklyn as the 23, 28, 34 and 39. I first used the link as the product_url, and the checker rejected it (name_not_in_source: the quote lacks "28").
  - So the piece is "Brooklyn Bag" with that link in **candidate_url**, and the look has nothing buyable.
- **To fix:** if a person can confirm from a still that it's the 28 (and the color), the link can move to product_url, and the look becomes buyable.
  - Note that in the same ELLE paragraph, "preppy button-up" and "white camisole" are linked to lookalikes (Gap via Amazon, Aritzia), so ELLE's text links aren't proof of the exact piece.
- **Link checks:**
  - Nordstrom served a JavaScript bot challenge to our script.
  - coach.com returned 403.
  - I didn't add alt_urls: Coach makes several Brooklyn 28 versions (pebble, woven, suede, natural grain), and I couldn't tell which one Nordstrom's page is.
- **Not used:** Seek and Streets of Toronto also call the bag a Coach Brooklyn, and Seek calls it brown. I didn't use either (see below).
- **Price:** none recorded. ELLE's $295 appears only in its product module.

## Sources used

- **The Nod (Priyanka Khanna, 2026-08-12), Schwartz interview.**
  - Gives the costume-designer credit.
  - Annie's pieces it names:
    - Still Here denim, Frye boots and a Chloé cashmere sweater.
    - Handmade yellow tennis skirt (episode 3).
    - Chanel SS23 black-and-white lace dress (episode 2), worn as a dress borrowed from Denise.
    - Chanel watch, ballet flats and sunglasses.
    - Blue suede Chanel 22 hobo bag.
    - Finale: brown wool sweater, Sea NY embroidered shorts and rain boots. The sweater came from another designer's unused stock.
- **The Zoe Report (Kelsey Stewart).**
  - The Chanel pieces:
    - SS23 white-and-black dress (episode 2).
    - Blue suede quilted bag from SS25.
    - Two-tone beige-and-black flats.
    - Black oval sunglasses.
  - "For her first standout all-white look in the series, Annie donned Chanel's Première gold-plated and black leather chain watch, sans other accessories." No episode is given.
- **Bustle (Dylan Kickham, 2026-09-01):** the Chanel gown on loan (episode 2), and the oversize blue button-up in the pilot.
- **Elite Daily (Dylan Kickham, 2026-08-27):** in episode 4, at the movies, Annie wears a vintage Roxy floral green top with Still Here NYC jeans.
- **Elite Daily (Rachel Chapman, 2026-09-16):** finale brown wool sweater, embroidered shorts and "mucky rain boots". Its product cards are lookalikes.
- **The Set Set:**
  - Adrienne Murr, 2026-08-05: the pilot looks above.
    - Episode 3: "a handmade vintage yellow tennis skirt and Flore Flore T-shirt with her signature Frye boots and blue suede Chanel bag".
    - Episode 6: a seagull graphic tee printed on a Hanes T-shirt, returned to the artist's family after the shoot.
  - Adrienne Murr, 2026-08-10: episode 3, a purple Le Chateau bodycon borrowed from her adoptive mother. Finale: her mom's vintage brown wool sweater.
- **ELLE via Yahoo Shopping (Lauren Gruber, 2026-08-14):**
  - Arrival look (the Coach bag).
  - The Chanel SS23 dress.
  - The clubbing montage: blue tube top, low-rise jeans, black satin ballet flats and dark sunglasses. No brands are given, and its links go to lookalikes.
  - Finale: "embroidered shorts with a heathered cable-knit sweater and Hunter rain boots".
- **W (interview with Rubin):** arrival in "an all-white ensemble". It also names a 1992 Calvin Klein dress, a cashmere Chloé sweater, Brandy Melville and Nike. No scenes are given.
- **Marie Claire (2026-09-11):** "the Première Watch she wears in the show", linked in its text to chanel.com/us H6951, "Première Édition Originale".
- **Who What Wear podcast page:** the episode 4 sauna swimsuit was made by the costume department. The page names no pieces.
- **Opened, but nothing for Annie's on-screen pieces:**
  - Nylon's cover story.
  - Wikipedia (episode titles only).

## Pieces left out and why

- **Episode 2: Chanel SS23 lace dress.** Chanel, on loan. There's nothing buyable in the look.
- **Episode 3, tennis-skirt look:**
  - The skirt is handmade.
  - The Flore Flore tee and Frye boots have no model named.
  - The bag is Chanel.
  - The Set Set's "Shop Our Annie-inspired Arsenal of Basics" box links the Flore Flore Car T-shirt (white), but it's an inspired-by shop box, so it isn't an identification.
- **Episode 3 party:** the Le Chateau bodycon is a mother's vintage piece, and Le Chateau is defunct.
- **Episode 4 movie date:** the Roxy top is vintage, and the Still Here jeans have no model named.
- **Episode 4 sauna swimsuit:** custom (Who What Wear). I ignored the "Vitamin A" claim from Streets of Toronto.
- **Episode 6 seagull tee:** a one-off print that was returned after production.
- **Finale (episode 8, "I'm the Kid"):**
  - This is Schwartz's favorite look and her "compass".
  - The sweater is vintage stock.
  - The Sea NY embroidered shorts have no model named.
  - ELLE's "Hunter rain boots" has no model named. Its text link goes to Amazon, which I didn't open, and "Original Tall" appears only in ELLE's product module.
  - If a later source names the Sea NY or Hunter model, this look should be added.
- **The Chanel Première watch (first all-white look):**
  - Chanel, so no link per your instruction.
  - Marie Claire links chanel.com/us/watches/p/H6951/premiere-edition-originale-watch/, and The Set Set's shop box lists it at $5,900.
  - chanel.com returned 403 to our script, so I couldn't see whether Chanel sells this watch online in the US.
  - I didn't attach it to the travel-day look. Zoe says it was worn "sans other accessories", while ELLE has Annie carrying the Coach bag at the arrival, so it may be a different all-white look.
- **Clubbing montage (ELLE):** no brands are named.
- **Tumi suitcase (ELLE):** luggage, not clothing, and no model is named. Its link goes to an ELLE review of the 19 Degree Aluminum carry-on, not to a product.
- **Still Here "Cool" jeans:**
  - A Substack post (Kelly Williams) says the jeans are the Still Here Cool Jeans "with the fun drawstring", and The Set Set's inspired-by box links the Still Here Cool Low-Rise Jeans at Bergdorf.
  - Neither counts as an identification: one is a blog, the other a shop box.
  - Bergdorf returned 403, so I left out a candidate_url.

## Sites not used

- **Per your instruction:**
  - Streets of Toronto (shopping guide).
  - Red Carpet Fashion Awards (banned).
- **Banned or fan outfit-ID sites:**
  - ShopYourTV.
  - Seek (seek-shop.com), a shop-the-show store.
  - sterlingpoint.fandom.com.
- **Blogs and lookalike guides, not allowlisted:**
  - Fangirlish, Femestella, Fresh Pair of IIS and Haute & What Not.
  - The Everymom, Valley Girl Vibe and firstlook.fashion.
  - The Kelly Williams Substack.

## Blocked or not reachable

- **Refused our script (403):**
  - productionhub.com (its Schwartz interview)
  - theglobeandmail.com (its Schwartz interview)
  - coach.com
  - bergdorfgoodman.com
  - chanel.com
- **nordstrom.com:** served a JavaScript bot challenge. I didn't try to get past it.
- **The WebSearch domain filter refused** cosmopolitan.com and usmagazine.com. Unfiltered searches turned up no Sterling Point costume story from Vogue, Glamour, Harper's Bazaar, People, Cosmopolitan or Teen Vogue.
