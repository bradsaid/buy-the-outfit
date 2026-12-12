# Meryl Streep: off-screen notes (step 3)

Researched 2026-12-12, covering Dec 2026 back to Jan 2024. Stylist: Micaela Erlanger.

off_screen.json has 7 appearances and 31 pieces:
- 25 identified, 3 confirmed (Schiaparelli's own press page), 3 custom (J.Crew sweater, Dolce & Gabbana suit, Olympia Le-Tan clutch)
- 8 pieces have a product_url; none has alt_urls
- Only 2 product_urls were opened and found live: the Bared Mino boots and the Lilysilk Amalfi shirt. A third, DeMellier's Hudson, was opened on the UK store and its US page was seen in search results. The other 5 are the article's own text links on sites that blocked me (see "Product links that need a browser check").

`node scripts/check-research.js` reports 0 errors and 5 warnings, all for pieces whose color no source gives.

I used 35 of the 45 allowed web searches.

## Sources used
- **W Magazine**:
  - press-tour roundup (Apr 23 2026)
  - Late Show leopard coat piece (Apr 2 2026)
  - Mexico City piece (Mar 31 2026)
  - NY premiere piece
- **Who What Wear**:
  - press-tour roundup (updated Apr 14 2026)
  - Erlanger interview (May 1 2026). It names only the Shanghai Saint Laurent look, a runway piece.
- **Woman & Home** text links:
  - Celine Luggage (Apr 22 2026)
  - DeMellier Hudson (Apr 2 2026)
  - Sole Bliss Riviera (Apr 7 2026)
  - I ignored their "Exact match" and Shop-the-Look cards.
- **Sports Illustrated Lifestyle** (Apr 21 2026). It text-links the Bared Mino boots and ties them to the Monday SiriusXM Front Row recording.
- **JCK** (Apr 21 2026). Its text links the kWIT Mood Orb ring, ties it to the Late Show (the cerulean sweater appearance) and quotes the designer. It is also the source for the Tokyo Fred Leighton hoops.
- **ET Star Sightings** (Apr 30 2026): DeMellier Hudson on arrival and Mejuri "silver Brioche Hoops" on the Late Show.
- **People**, read through the AOL syndication because people.com refused me:
  - Mexico City (Mar 31 2026): red ALDO Amilie text link and the Emmanuelle Khanh sunglasses. Original URL: https://people.com/anne-hathaway-and-meryl-streep-press-for-devil-wears-prada-2-11937861
  - Cannes 2024, through Yahoo
- **Harper's Bazaar**, read through AOL because harpersbazaar.com refused me:
  - Tokyo (Apr 6 2026): Chanel square sunglasses text link
  - Mexico City press conference: Fope hoops
- **Town & Country**, through Yahoo (May 15 2024). It text-links the Lilysilk Amalfi Stripe Silk Shirt, the Gigi Burris fedora (Nordstrom) and Prada PR 26ZS (GlassesUSA).
- **Schiaparelli press page**: Mexico City premiere dress, tooth earrings and Mini Face bag (Ready-to-Wear Fall-Winter 2025/26).
- **Checked but not used for items:**
  - The Zoe Report (NY premiere and Erlanger "Pro Tips"; its TJ Maxx picks are Erlanger's suggestions, not worn)
  - Marie Claire: the page text cut off after the header, so I couldn't read the J.Crew, Erlanger premiere or after-party articles
  - Town & Country Mexico City (via AOL)
  - Hello! (AFI 2024)
  - Footwear News Cannes 2024 (via Yahoo; it names no brand)
  - ABC7 lookbook (names only the Seoul custom Celine)
  - Grazia US (clogs)

## Product links that need a browser check
These are the article's own text links. The sites refused me, so I couldn't confirm that the pages are live, in stock or in the right color.
- **Celine Luggage in supple shiny lambskin, black.** Woman & Home linked the en-gb page; celine.com returned 403.
  - I didn't build an en-us URL.
  - A bag site lists style code L100E3GW2 as a medium Luggage, 36 x 22 x 16 cm.
- **Chanel Square Sunglasses, A71742X02016S222853OOCCI, "square-sunglasses-black".** The link comes from Harper's Bazaar; chanel.com returned 403.
  - Search found only the A71742 **black tweed** version (X08101), on non-US Chanel sites.
  - This reference may no longer be sold. If the page is gone, set product_url to null; the Tokyo look then has nothing to buy.
- **kWIT Mood Orb ring.** JCK linked it; kwitjewelry.com returned 429.
  - The Mood Orb comes in several stones (aquamarine, white onyx, chalcedony, prehnite), so I set "photo": false.
  - **Price conflict:** JCK's caption says $7,995. Another JCK article says $3,600, and a search snippet credits Muse x Muse with $4,500 (sale). I used JCK's $7,995 because it is the caption for this ring.
- **ALDO Amilie, red.** People linked https://www.aldoshoes.com/products/amilie-medium-red; aldoshoes.com returned 429.
  - Search showed the Amilie only in light/butter yellow (ALDO, DSW, and a sold-out Nordstrom page).
  - Treat the red page as unconfirmed.
- **Sole Bliss Riviera, black suede.** Woman & Home linked solebliss.com (UK store); solebliss.com returned 429.
  - Search showed Riviera in Royal Blue Suede, Nude/Sand Patent and White Satin, but not black suede.
  - A US store (us.solebliss.com) exists. I didn't open it because the main site had refused me.
  - Woman & Home's £199 price may come from its shopping card, so I left price null.
- **DeMellier The Hudson, Black Small Grain.**
  - The brand page loaded once on the UK/GBP store (£585). It said "Unfortunately this product is currently out of stock" while still showing Add to cart.
  - On a second request it returned 429.
  - I took the US page URL and the $785 price from search results.
  - If it's sold out everywhere, set product_url to null.

## Sold out / not buyable (pieces kept with product_url null)
- **Mejuri "silver Brioche Hoops" (Late Show).** Mejuri's US page lists only the "Dôme Brioche Hoops" in 18k gold vermeil ($178), marked Sold Out. There is no silver version.
- **Gigi Burris Jeanne Straw Fedora (Cannes 2024).** The Nordstrom page Town & Country linked says "no longer available"; its photo alt text says NATURAL/SAGE.
  - Woman & Home's "Exact match" card instead links a black Jeanne on gigiburris.com, but cards don't count.
  - Color left null because of the conflict.
- **Prada PR 26ZS Shiny Black (Cannes 2024).** The GlassesUSA page Town & Country linked says "This color is out of stock".
  - Other stores list a PR 26ZS black (16K08Z), but I can't tell whether it's the same color code, so no link.
  - Woman & Home's card links a different Prada model (SPRA09). Cards don't count.
- **Lilysilk Amalfi Stripe Silk Shirt.** Live. The page title is "Amalfi Stripe Silk Shirt" even though the URL slug says "the-scarlet-shirt". Its only color is Blue-White-Pinstripes. The price is $179, on sale for $125 (Dec 2026).

## Appearances left out
- **NY premiere red carpet, 2026-04-20.**
  - Givenchy by Sarah Burton fall 2026 runway cape dress.
  - Stuart Weitzman boots: the model ("Power Bootie") is named only by Your Next Shoes, Tom & Lorenzo and pulse.bot, which are excluded.
  - David Yurman jewelry is unspecified.
  - Nothing buyable.
- **NY premiere arrival "decoy", 2026-04-20.** Gucci animal-print fur coat, Gucci sunglasses, FOPE earrings and a red purse. No product names.
- **Hudson Square red-and-white look, 2026-04-20. Left out under the rule against untied street looks, but it is the strongest borderline case.**
  - Pieces and sources:
    - Nour Hammour red leather trench (Woman & Home links a Farfetch croco-embossed coat)
    - Lilysilk striped shirt
    - DISSH Romy Cream Barrel Leg Tailored Pant ($181, SI text link; dissh.com returned 429)
    - Mejuri Stevie Hoops ($348, SI text link)
    - Jimmy Choo red heels
    - Mulberry Small Amberley top handle bag in black (Woman & Home text link)
  - Why it's out: SI says she was "spotted" in Hudson Square on the same day as SiriusXM and the premiere. Woman & Home says "while out in NYC" during promotion. Neither says she was going to an interview or event.
- **Dolce & Gabbana maroon patent trench outing, 2026-04 (Gabriela Hearst dress, Manu Atelier bag).** W calls it an NYC outing. Hello! calls a similar look a "stroll" (about Apr 17). Not tied to the tour, and no product names.
- **Beatrice Valenzuela clogs and green polka-dot duster (Grazia, Woman & Home).** "Spotted in New York", not tied to the tour.
- **Good Morning America, Apr 20 or 27 2026.** The outfit (black pinstripe Dolce & Gabbana suit) is identified only by WornOnTV (banned) and Tom & Lorenzo.
- **Seoul (Apr 8):** custom Prada suit (press conference) and custom Celine (red carpet).
- **Shanghai (Apr 10):**
  - Saint Laurent runway look. Erlanger says spring 2025; W and Who What Wear say F/W 25.
  - Cindy Chao high-jewelry brooch.
- **London:**
  - **Premiere (Apr 22/23):** custom Prada coat and custom Judith Leiber clutch.
  - **A Night With Runway:** Richard Quinn fall 2023 coat (archive) and Sauer "Opus" earrings. No Sauer product of that name turned up in search.
  - **V&A photocall (Apr 24):** Armani Privé, credited only by Just Jared and pulse.bot.
- **Late Show arrival and Mexico City extras without product names:**
  - Gianvito Rossi "Sofia Sling" (Your Next Shoes only, excluded)
  - Lapima "Manuela" (eyewear-retailer blog only)
  - Emmanuelle Khanh model names (retailer blogs only)
  - The JCK "Fope Essentials 18k yellow gold hoops" from an unnamed "March 31 appearance in New York City"
  - ET's Frank Darling Pear Gumdrop Earrings "in Tokyo", with no appearance named
- **2024:**
  - Emmys (custom Alexander McQueen)
  - Only Murders S4 premiere: Stella McCartney dress per People/Yahoo, no product name. Sources disagree on the color (black-and-white print vs blue).
  - AFI gala: Monique Lhuillier Fall 2023 gown, "$5.5k" per Hello!, no product name or link
  - Cannes opening ceremony (custom Dior couture)
  - SAG (bespoke Prada)
  - Golden Globes (custom Valentino)
- **2025 and May–Dec 2026:** no off-screen appearances with identified pieces found. The Sep 2025 Milan D&G show was filmed in character, so it belongs on screen.

## Doubtful points
- **SiriusXM look.** W and SI tie a black Celine look with four belts and Bared boots to the SiriusXM recording on Monday Apr 20.
  - Woman & Home (Apr 22, "earlier this week", "spotted in New York" on the tour) describes the matching outfit: Celine belts, studded heeled boots and the Celine Luggage bag. It doesn't name SiriusXM.
  - I put the bag under SiriusXM because the belts and boots match. If that is too loose, move the bag to its own "2026-04 press tour, New York" entry, or drop it.
- **Late Show date.** Photo captions (W, Woman & Home) say Apr 1 2026; some outlets give Apr 2 as the air date.
  - The arrival and on-air looks are split because she changed from the leopard coat into the cerulean sweater.
  - W credits the arrival shoes only as "sling backs". Gianvito Rossi comes from Who What Wear and Woman & Home.
- **Mexico City.**
  - W calls the Schiaparelli look a "Mexico Fashion Week event"; Schiaparelli, People and Woman & Home say premiere.
  - People calls the evening piece a "belted coat"; Schiaparelli says shirt dress. I followed the brand.
- **Tokyo.**
  - The collection is "Pre-Fall 2026" per Bazaar and "Spring 2026" per Marie Claire; both mean the Métiers d'Art show.
  - Bazaar calls it a fan event; Marie Claire calls it the premiere.
  - The date comes from JCK ("On April 6 in Tokyo") and Bazaar's AOL timestamp.
- **Fred Leighton hoops.** Fred Leighton is largely an estate/antique jeweler. The pieces could count as vintage, but JCK doesn't say so, so they're marked identified.

## Sites that blocked or failed (not retried another way)
- **WebFetch refused:** people.com, harpersbazaar.com (read via AOL/Yahoo syndications instead)
- **403:** chanel.com, celine.com
- **429:**
  - aldoshoes.com, solebliss.com, kwitjewelry.com, dissh.com
  - demellierlondon.com, on the second request
- **No usable content:**
  - dsw.com (page shell only)
  - marieclaire.com article bodies (cut off after the header)
- **404:** aol.com/meryl-streep-borrows-andy-sachs-144129724.html
- **Excluded as non-sources:**
  - Your Next Shoes, Tom & Lorenzo, pulse.bot, Just Jared, WornOnTV, Fashion Police NG
  - RealityTea (and its AOL reposts, such as the "floral Chanel shirt" Mexico story)
  - Pretavoir and NZ Optics (eyewear-retailer blogs)
  - vogue.ph (blocked in step 1, not used)

**Review (Dec 12, 2026):** dropped the Celine Luggage bag from SiriusXM. Woman & Home's article doesn't name the event, and placing it there because the belts and boots match is matching by eye. The link was also a UK page.
