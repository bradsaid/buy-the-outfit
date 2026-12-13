# Michelle Pfeiffer: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Samantha McMillen)
- 6 on-screen titles: 0 high, 0 medium, 3 low (The Madison, Margo's Got Money Troubles, French Exit), 3 none (Oh. What. Fun., Mother!, The Wizard of Lies)
- 12 off-screen appearances, 8 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked them separately: allowed kinds, date format, every date 2024-01 or later, 1–3 articles per appearance, no banned or known-blocked domains. About 36 web searches (one of them refused, see below).

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Michelle_Pfeiffer, in my own words.
  - Breakthrough: Scarface (1983), as Elvira Hancock.
  - Awards: a BAFTA for Best Supporting Actress (Dangerous Liaisons) and the Golden Globe for Best Actress in a Drama (The Fabulous Baker Boys).
  - Nominations: three Oscars (Dangerous Liaisons, The Fabulous Baker Boys, Love Field) and three Primetime Emmys. The page names The Wizard of Lies and Margo's Got Money Troubles (supporting actress, plus Outstanding Comedy Series as a producer).
  - The page also covers her 2017 return and her run as Janet van Dyne since 2018.
- **Credits:** https://en.wikipedia.org/wiki/Michelle_Pfeiffer_filmography, for titles, years and roles. Series years are the page's "2026–present", written as "2026–".
- **Networks and studios:** all from infoboxes I read through the Wikipedia API (`action=query&prop=revisions&rvsection=0`), and for Dangerous Liaisons from its own article.
  - Where an infobox gives several distributors, I used the US one:
    - The Family: Relativity Media (EuropaCorp in France)
    - Dark Shadows: Warner Bros. Pictures
    - Hairspray: New Line Cinema
    - What Lies Beneath: DreamWorks Pictures (20th Century Fox handled international)
    - Love Field: Orion Pictures
    - French Exit: Sony Pictures Classics (Elevation in Canada)
  - Oh. What. Fun.: the infobox says "Amazon MGM Studios (via Prime Video)", written here as "Amazon MGM Studios / Prime Video".
  - French Exit: the year is 2020, as on the filmography (NYFF premiere Oct 2020; the infobox's first wide release is Feb 2021).
- **Left out of the credits:**
  - Voice roles: Sinbad, The Prince of Egypt, The Simpsons
  - Avengers: Endgame (a cameo with no role listed)
  - Appearances as herself: Muppets Tonight, Marvel Studios: Assembled
  - Pre-1983 TV and one-episode spots
  - To stay within 25: Where Is Kyra?, People Like Us, New Year's Eve, Chéri, I Could Never Be Your Woman, I Am Sam, The Deep End of the Ocean, A Midsummer Night's Dream, The Story of Us, A Thousand Acres, One Fine Day, Up Close & Personal, Wolf, Frankie and Johnny, The Russia House, Married to the Mob, Tequila Sunrise, Sweet Liberty, Into the Night, Ladyhawke, Grease 2 and others
- **Stylist: Samantha McMillen.**
  - Source: W, Aug 21, 2026: "Partnering with stylist Samantha McMillen—who also works with Fanning—Pfeiffer has lately been leaning into crystal embroidery…"
  - Pages I opened that also credit her:
    - Harper's Bazaar via AOL, Apr 7, 2026, SiriusXM look: "Also styled by McMillen, the actor slipped into nude Manolo Blahnik pumps."
    - Hello!, Mar 4, 2026, Saint Laurent FW26 show: credits McMillen for styling, Richard Marin for hair and Valli O'Reilly for makeup.
  - From search results only: a Hollywood Reporter 2022 cover credit ("Styling by Samantha McMillen"). Not opened (known bot paywall).
  - I found no other clothing stylist for 2024–2026.

## On-screen map

- **Titles skipped:** costume, period or superhero wardrobes. That covers Ant-Man and the Wasp: Quantumania, Ant-Man and the Wasp, Maleficent: Mistress of Evil, Murder on the Orient Express (1930s) and The First Lady (1970s Betty Ford).
- **The Madison (low):**
  - Costume designer: Emma Potter, from The Ankler, "Dressing Michelle Pfeiffer for Her Grief Journey on 'The Madison'" (June 5, 2026). The page shows a subscription prompt, but the full text loaded.
  - The only brand it names for Stacy: Filson, "which provided Preston's fleece-lined utility shacket that Stacy takes as her own".
  - Simms is named only as Montana research.
  - theankler.com is not in data/source-allowlist.json.
  - The Daily Beast ran a piece on her hair in the show (search result only), which names no clothes.
- **Margo's Got Money Troubles (low):**
  - Costume designer: Mirren Gordon-Crozier, from W, May 6, 2026. The designer says of one Shyanne look: "This is my favorite Shyanne look. It's Roberto Cavalli and the boots are Paris Texas."
  - TheWrap (Aug 12, 2026, Missy Schwartz) interviews the same designer but names no brands for Shyanne, only "pleather leggings and the knee-high boots and the fur vest". I left it out of `articles`; worth a second look in step 2.
  - A leatherjacketblack.com page lists "outfits" from the show. It's a replica-jacket shop, so I didn't use it.
- **Oh. What. Fun. (none):** no costume designer or on-screen piece found in two searches.
- **French Exit (low):**
  - Costume designer Jane Petrie. Source: the rogerebert.com review, seen only in search results ("the costume design from Jane Petrie"); the page itself returned 403.
  - A Vogue piece by Liam Hess on Petrie's French Exit costumes exists. I saw it only as a repost on a fan site (gorgeouspfeiffer.com), which I didn't use; one snippet mentions a Dolce & Gabbana piece.
  - I couldn't find the Vogue URL: the search tool refused vogue.com as a domain filter, and a plain search didn't return it. So `articles` is empty. If someone can find the Vogue URL, that's the lead.
- **Mother! (none):** costume designer Danny Glicker, from a latenighter.com profile seen only in search results ("Darren Aronofsky's The Whale and Mother!"). No wardrobe coverage found.
- **The Wizard of Lies (none):**
  - No costume designer found.
  - Architectural Digest's piece (via Yahoo) covers only production designer Laurence Bennett.

## Off-screen map: notes per appearance

Coverage of her looks is thin. Most outlets (Hello!, Woman & Home) describe the pieces but name only the brand, or no brand at all.

**Likely buyable:**
- **Tonight Show, 2026-08-20, New York (talk show):**
  - W gives the date and names Fforme's Lola top and Cori skirt (pre-spring 2027, raspberry velvet) and Jimmy Choo heels.
  - Woman & Home agrees on Fforme.
  - The pieces may not ship until early 2027.
  - "New York" is my inference from where the show tapes; neither article gives a place.
- **SiriusXM Front Row, Margo's cast, 2026-04:**
  - Harper's Bazaar via AOL (found directly in search): a Saint Laurent silk lavallière-collar top, high-waisted navy trousers and nude Manolo Blahnik pumps.
  - The AOL copy gives no date or place. The day (April 6) and "New York" come from a search-result summary only, so the date is recorded as the month.
- **Margo's Got Money Troubles SXSW premiere, 2026-03-12, Paramount Theater, Austin (premiere):**
  - The date and venue come from Austin CultureMap.
  - W: "a navy wool suit courtesy of Gabriela Hearst".
  - Hello! (Mar 13) describes the suit but names no brand.
- **The Madison New York premiere, 2026-03-09 (premiere):**
  - Woman & Home: a tan Saint Laurent belted jacket and an olive A-line skirt "by the same designer". Its text links Saint Laurent pieces at Net-a-Porter and Harrods; step 3 should check those are the exact pieces.
  - W also says Saint Laurent.
  - Hello! names no brand.
  - The date and the Jazz at Lincoln Center venue come from a photo caption quoted in search results; Hello! (Mar 10) says only "this week".
- **The Madison UK premiere, 2026-03-04 (premiere):**
  - Fox News: a black Oscar de la Renta midi dress embellished with pearls, and Gianvito Rossi black pumps.
  - Fox says "U.K. premiere". "London" (Leicester Square) comes from search results only.
  - Parade via AOL describes "a black dress covered in light-colored beads" and names no brand. Not cited, since Parade is a known block.
  - foxnews.com isn't in the allowlist.
- **Saint Laurent FW26 show, 2026-03-03, Paris (fashion show):**
  - Footwear News via Yahoo, found directly in search: "She wore the Saint Laurent Guermantes slingback pumps in oil green patent leather."
  - Hello!: head-to-toe Saint Laurent, a silk black suit with a slouchy blazer, a lace bra and olive pointed-toe heels.
  - Fox: gold bangles and a sheer shirt.
- **Oh. What. Fun. New York premiere, 2025-12-02 (premiere):**
  - W, plus Hello!'s Jan 28, 2026 piece, call it an oversized Saint Laurent suit.
  - Hello! (Dec 3, 2025) and Woman & Home describe the pieces without a brand: striped shirt, charcoal pleated wide-leg trousers, navy blazer, black belt with a gold buckle.
  - The date comes from a Getty caption quoted in search results and from Woman & Home. The Alice Tully Hall venue comes from search results only, so the place is just "New York".
  - Only the brand is named, so step 3 may find nothing to link.
- **TCM hand and footprint ceremony, 2025-04-25, TCL Chinese Theatre (event):**
  - The only identification is women.com (Static Media), which says she wore "hoop earrings by Briony Raymond, according to her Instagram post". It names no brand for the black suit.
  - One search result said "a sleek black suit from The Row", from an outlet I couldn't identify. Not used.
  - People (via AOL) and Hello! confirm the date and venue but name no pieces.
  - This one is weak: confirm against her own post or the brand.

**Unlikely buyable:**
- **Chanel Film Benefit at MoMA, 2026-11-12:** head-to-toe Chanel (Bustle; Hello! names no brand).
- **Emmys, 2026-09-14:**
  - Hello!: a black Saint Laurent silk gown with a sunburst brooch.
  - The jewelry and clutch are not branded.
  - The date and Peacock Theater come from search results.
- **Gotham TV Awards, 2026-06-01:** an ivory Chanel gown (Hello!).
- **EMA Awards Gala, 2024-01-27:**
  - The EMA's own blog: "an all-white 2019 Giorgio Armani suit". women.com also says a 2019 Giorgio Armani suit.
  - Color conflict: a search-result summary described a black suit.
  - It's an archive piece. green4ema.org and women.com are not in the allowlist.

**Left out (no brand or piece named in an article I opened):**
- Armani Privé SS26 couture show, Paris, 2026-01-27 (W and Hello! describe velvet trousers and an embellished blouse with no brand). A search snippet mentioned her own Instagram post crediting McMillen for a "black velvet Giorgio Armani top", which I didn't open.
- Late Show with Stephen Colbert, 2026-03-10 (Lainey Gossip: belted shirt dress).
- The Madison FYC event, 2026-05-30 (Hello!: floral midi dress).
- Apple TV press event in Santa Monica, Feb 2026 (Woman & Home: latte trousers).
- Margo's screening at the Aero Theatre, May 2026.
- Margo's awards screening at the West Hollywood EDITION, Nov 20 (Grazia: blazer and jeans, no brands).
- TODAY, 2026-04-10.
- Her Saint Laurent Summer 2025 campaign (not an appearance).

**Note on personal life:** several articles are framed around her attending with her husband. Nothing about that is recorded.

## Blocked or failed

- **rogerebert.com:** 403 on the French Exit review.
- **vogue.com:** the search tool refused it as an `allowed_domains` filter ("not accessible to our user agent"). I didn't try to fetch vogue.com.
- **AOL, 404 (dead pages, not blocks):**
  - "Michelle Pfeiffer Dazzles at Paris Fashion Week in Stunning Yves Saint Laurent Outfit"
  - "Michelle Pfeiffer, 67, Stuns at Giorgio Armani Show During Paris Fashion Week"
  - "Michelle Pfeiffer Shows Off Her Timeless Beauty in Chic Neutrals…"
- **Known blocks, not tried:** WWD, Footwear News, InStyle, Parade, Hollywood Reporter, Fashionista. The FN story was read through a Yahoo copy, and the Harper's Bazaar story through an AOL copy; both turned up directly in search.
- **Who What Wear:** two pages were cut short by the fetch tool, so I fetched them with curl and our own User-Agent. Neither mentions Pfeiffer.
- **Not used:** Tom & Lorenzo and Just Jared (banned) and fan sites (gorgeouspfeiffer.com, fictionhorizon.com, comicbasics.com, dallassinglemom.com). Most of them appeared in search results.
