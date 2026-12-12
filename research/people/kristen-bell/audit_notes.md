# Kristen Bell audit notes (2026-12-12)

34 pieces: 16 keep, 14 fix, 4 unlink, 0 drop, 0 unchecked. No web searches were used.

## What I read

WebFetch cut short or only summarised most of these pages, so I fetched every source again with curl and our User-Agent. All returned 200. I judged where each link sits from the HTML: inside paragraph or caption text, or inside a product card or carousel.

- Marie Claire, Hanna Lustig, 8 Oct 2024: nobody-wants-this-outfits (season 1). Used for pieces 0.x, 1.0, 2.x, 4.x, 5.x, 6.x and 7.0.
- Marie Claire, Meguire Hennes, 24 Oct 2025: season 2 outfits. Used for 10.0, 12.0 and 17.0.
- Marie Claire, Meguire Hennes, 26 Sep 2025: Mansur Gavriel bag. Used for 15.0.
- Marie Claire, Meguire Hennes, 22 Oct 2026: season 3 outfits. Used for 18.0, 19.0 and 20.0.
- The Contending, Joey Moser, 18 Jun 2025: Kline interview. Used for 1.1.
- PureWow, Jael Rucker, 29 Oct 2025. Used for 1.2 and 16.0.
- Hello!, Carla Challis, published 22 Oct 2026 and updated 6 Nov 2026. It has no product widgets; every link sits in the paragraph text. Used for 2.x, 3.0, 8.0, 13.0, 20.0 and 21.0–24.1.
- The Gloss, Sarah Macken, 30 Oct 2025 (modified 1 Oct 2026). Its "Product, price; site" lines are part of the article text. Used for 9.0, 13.0, 14.0 and 23.0.
- The Zoe Report, Morgan Evans, 6 Nov 2025. Its product cards are introduced as "pieces inspired by" the looks, so none of them is an identification. Used for 11.0 and 15.0.
- Who What Wear, Marina Avraam, 21 Oct 2025 (updated 29 Oct 2025). It sits on whowhatwear.com with a "US Edition" header but £ prices; our notes call it "Who What Wear UK". Used for 9.0, 10.0, 13.0 and 14.0.
- Netflix Tudum, 29 Apr 2025. I read it only to check the chinchilla coat's status. It says "a vintage chinchilla fur coat".
- Image checks: I viewed three Marie Claire stills. Their embedded Netflix press captions name the episodes: the Esber top is ep 107, the A.L.C. and sailor-pants look is ep 108, and the Bally polo is ep 204.

## What blocked me

No source page blocked me. Store pages, each opened once with our User-Agent:

- **Live:**
  - Favorite Daughter vest ($188) and pant ($228), both in navy pinstripe.
  - Jennifer Meyer nameplate necklace ($1,950, in stock).
  - SPANX BoostUp Medium Impact Sports Bra (no Deep Cove; see 24.0).
- **Gone:**
  - jessekamm.world sailor-pants-olive returns 404.
  - and-daughter.com Ada crewneck cardigan returns 404.
  - mansurgavriel.com gaia-shoulder-bag-flamma redirects to the New Arrivals collection.
- **Refused us, so these links are unchecked:**
  - 403 from Saks, Reformation, Anthropologie, Net-a-Porter, Farfetch (3 pages), Sézane and Bloomingdale's.
  - Mytheresa served a bot page.
  - Abercrombie returned a 501 "Error" page.
  - FWRD and Revolve didn't respond at all.

  After a refusal I opened nothing else on that site.

## Do by hand: apply-audit.js won't do these

- **24.0:** set `"color_sold_out": true`. The SPANX page sells only Vivid White, Very Black and SPANX Red. Without the flag the site would show a bra in the wrong color.
- **20.0:** change `source` to the Hello! URL and rewrite source_note. Marie Claire S3 only pairs the still with a Farfetch product card, so it doesn't identify the sweater; Hello!'s text does.
- **5.0:** after the unlink, also set `price` to null. The "$395 (Oct 2024)" came from Marie Claire's product card.
- **source_note updates:**
  - 10.0: the Davin ID and link come from Who What Wear's text. Marie Claire's FWRD "Zest" link was a product card.
  - 13.0: the US link and the $640 price come from Hello!.
  - 9.0: delete "The Zoe Report also identifies". Its text only says "a bright green cardigan", and its card is a La Ligne "inspired by" pick.

## Looks left with no buyable piece

The rules say a look is worth recording only if one piece can be bought now. After these verdicts, 12 of the 25 looks have no store link at all:

- 3: Siedres rugby polo
- 4: Esber top and Aje jeans
- 5: Jesse Kamm pants and A.L.C. knit
- 6: Alex Perry dress and Saint Laurent jacket
- 7: Reformation polka-dot dress
- 8: Maje tweed jacket
- 9: & Daughter cardigan
- 11: Reformation Nell turtleneck
- 12: Bally polo
- 15: Mansur Gavriel Gaia
- 17: New Arrivals dress
- 18: Prada skirt

These should come off the site unless a link is found. I didn't research new pieces. Links I saw in article text that might rescue some of them:

- **Look 3:** Hello!'s text links the Converse Chuck Taylor All Star Lift platform high-tops worn in this look (converse.com 560846F).
- **Look 6:** Hello!'s text says the "turquoise" Alex Perry style "is now available in a royal blue". It links Net-a-Porter (Bahrain store, strapless-crepe-midi-dress/46376663162882202) and Revolve (APEF-WD240, "ocean blue"). Linked with color_sold_out, that would follow the rules, but I couldn't open either site.
- **Look 15:** Who What Wear's caption links a Revolve "Gaia shoulder bag in Black Flamma" as Bell's bag. That color name doesn't match Marie Claire's "Flamma", and Revolve didn't respond.

Many other links are live in principle but unchecked because the store refused us: 0.1, 0.2, 1.0, 1.2, 10.0, 13.0, 14.0, 19.0–23.0 and 24.1. Run scripts/check-links.js on them.

## Prices

The rules say prices come only from source text or the brand's own page. Several recorded prices came from shopping cards instead: 0.1, 0.2, 2.1, 5.0, 10.0, 13.0, 14.0 and 20.0. I nulled them, or replaced them where a source's text or the brand page gives one.

- 14.0: The Gloss's text gives "€280 (Oct 2025)" if a euro price is wanted.
- 16.0: PureWow's "$1,550 (Oct 2025)" is allowed, but the brand page now says $1,950.
- 23.0: "€230 (Oct 2025, The Gloss)" is a Gloss price for a different color (natural-heritage, EU store) in season 2. It isn't from Hello!, and our link is the US glossy-chocolate page.

## Errors a reader would notice on our pages

- **Look 5:** the episode is null, but Marie Claire's still is Netflix-captioned "episode 108", so it should be season 1, episode 8.
- **Look 15:** the scene joins two sources.
  - Marie Claire IDs the Gaia in Flamma from the trailer ("Joanne cozies up to Noah").
  - The Zoe Report puts a "cherry red Mansur Gavriel slim shoulder bag" at Abby Kaplan's home, with an "all-beige-and-black" outfit.
  - The Gloss says the red bag is carried "throughout season two".

  The scene text and its source should line up.
- **Look 19:** Marie Claire says "later in the season". Episode 4 rests on a podcast I didn't hear.
  - Hello! names a different coat ("but it's the Milly Coat", linking a Milly leopard coat at Saks), so the outlets conflict. We follow Marie Claire's text link to Arma.
- **Episode titles:** none of the sources give episode titles. I couldn't verify these: "Pilot", "My Friend Joanne", "The Ick", "WAGS", "Bat Mitzvah Crashers", "Leave It At the Tree", "The Unethical Therapist", "Valentine's Day" and "Brian's Wedding". The press captions confirm the episode numbers for looks 4 (S1E7) and 12 (S2E4). Hello!'s "the episode where she gets the short-lived ick" fits look 3.
- **Look 23:** Hello! puts the Farrow bag in season 3, and The Gloss in season 2. It's probably the same bag worn again; not wrong, but the season-2 mention in source_note should say so.
- **0.0:** Kline says "faux chinchilla", while Tudum says "chinchilla fur". The name follows the designer, which is right.
- **12.0 and 5.1:** these colors came from "a later Marie Claire piece" I didn't read. The stills back "Green stripe" for 5.1, but not "Red and yellow" for 12.0: the polo is yellow with olive stripes and a red placket. 12.0 is fixed.
- **0.1:** "Hello! also credits A&F" is true, but Hello! links a different A&F product: the Long-Sleeve Sheer Jersey Foldover Top, 56290390, $40.
- **1.0:** Hello! calls the Layla "satin" and links the black Layla Silk Skirt. Marie Claire's "Layla Skirt in Poinsettia Red" is the better ID.

## Mistakes on the source pages (theirs, not ours)

- **Hello!:**
  - Spelling: "Joanna's Blue Skintight Dress", "Joanna vibes", "Dhalia", "Alfalo" (Aflalo), "Altuzurra" (Altuzarra), "Lucy Brand" (Lucky Brand), "Bambie" belt and "Petite Moments" (Petit Moments).
  - Its "The Favorite Pant, $188" link points to the vest page.
- **Marie Claire S1:**
  - One caption says the suit is worn to meet "Netflix executives", while Kline in the same article says Spotify.
  - A product card reads "Jesse Kam".
  - The Adina Reyter card links a different necklace, the Groovy Italian Chain Initial Necklace at $3,496.
- **Marie Claire S3:** "invites Joanne to a wedding that says he's supposed to officiate" is garbled.
- **Who What Wear:** "buttery version Khaite version", and a photo credit reading "NEFLIX".
