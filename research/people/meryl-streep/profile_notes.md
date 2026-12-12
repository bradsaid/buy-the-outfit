# Meryl Streep: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist
- 9 on-screen titles: 0 high, 1 medium, 3 low, 5 none
- 20 off-screen appearances, 11 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately:
- kinds and date format
- every date is 2024-01 or later
- each appearance has 1–3 articles
- URL format
- no banned or excluded domains

I used 28 of the 40 allowed web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Meryl_Streep, written in my own words.
  - Breakthrough: The Deer Hunter (1978), her first Oscar nomination.
  - Oscar wins: Kramer vs. Kramer (supporting), Sophie's Choice and The Iron Lady (lead). The page gives 21 acting nominations, a record.
  - Other awards: 8 Golden Globes, 3 Primetime Emmys and 2 BAFTAs.
  - Honors: the Presidential Medal of Freedom (2014) and an honorary Palme d'Or.
- **Credits:** https://en.wikipedia.org/wiki/Meryl_Streep_on_screen_and_stage, for titles, years and roles.
  - **Series years** follow her own run, from that page's TV table:
    - Big Little Lies is "2019" because she was only in season 2.
    - Only Murders is "2023–".
    - In `on_screen_map`, both titles keep the site's own runs: 2017–2019 and 2021–.
  - **Left out:**
    - Voice roles: Fantastic Mr. Fox, Hoppers, Project Hail Mary, Narnia: The Magician's Nephew, Lincoln in the Bardo, The Roosevelts, The American Revolution and other documentary narration
    - One-episode guest spots: Extrapolations (1 episode); Web Therapy (guest, 5 episodes)
    - Executive-producer credits
    - The SNL 50th special
    - Lesser or older roles, to stay within 25: It's Complicated, Hope Springs, The Giver, The Homesman, Suffragette, Mary Poppins Returns, Angels in America (2003, HBO), Adaptation, Silkwood and others
- **Networks and studios, all from pages I opened:**
  - **Wikipedia infobox, via the Wikipedia API:**
    - The Devil Wears Prada 2 (20th Century Studios) and Only Murders (Hulu)
    - Don't Look Up, The Prom and The Laundromat (Netflix)
    - Let Them All Talk: the infobox gives Warner Bros. Pictures, and the article says HBO Max acquired it, so I wrote "Warner Bros. Pictures / HBO Max".
    - Little Women (Sony Pictures Releasing), Big Little Lies (HBO), Mamma Mia! Here We Go Again (Universal) and The Post (20th Century Fox)
  - **Rotten Tomatoes "Distributor" field:** every other film, because Wikipedia began rate-limiting me (see "Blocked or failed" below).
  - **Names I adjusted:**
    - Into the Woods: RT says "Walt Disney"; I wrote "Walt Disney Studios Motion Pictures", as in the Emily Blunt profile.
    - "Weinstein Co." became "The Weinstein Company".
    - The Iron Lady: RT lists the US distributor (Weinstein). Pathé is the production company.
    - Ricki and the Flash: RT gives Sony Pictures Entertainment as distributor and TriStar Pictures as production company.
  - **Doubtful:** Sophie's Choice. RT lists no distributor, only production companies (Incorporated Television Company, Keith Barish Productions). I used "Incorporated Television Company (ITC)". Replace it if you want the US distributor, which I didn't verify on any page.
- **Stylist: Micaela Erlanger.**
  - Source: Who What Wear, May 1, 2026: "I got the opportunity to interview Meryl Streep's stylist, Micaela Erlanger."
  - **Pages I opened that also credit her:**
    - WWD via Yahoo, Cannes opening ceremony, May 14, 2024: "Styled by Micaela Erlanger…"
    - People via Yahoo, Cannes 2024: "Michaela Erlanger, Streep's stylist"
    - Harper's Bazaar via AOL, Tokyo, Apr 2026
    - W, Late Show arrival, Apr 2026: "her stylist, Micaela Erlanger"
    - The Zoe Report, NYC premiere, Apr 2026
    - W, NYC premiere, Apr 2026
    - Woman & Home, red trench look, Apr 2026
  - From search snippets only: Erlanger has styled her for about 11 years, and she also styled the custom McQueen suit at the 2024 Emmys.
  - I found no other stylist for 2024–2026.

## On-screen map: Streep's character only

- **The Devil Wears Prada 2, Miranda Priestly (medium).** Costume designer Molly Rogers.
  - Several outlets name Miranda pieces, but there are only a few per article, and the key pieces are custom.
  - Hello!, Apr 30, 2026:
    - Custom Balenciaga gown by Pierpaolo Piccioli in the Met Gala scene. Rogers says Balenciaga flew in several times for fittings.
    - Armani Privé jewelled evening duster in a Milan scene. The writer's ID.
    - CVS silver hoops, per Rogers. It's not clear they appear on screen.
  - W easter eggs, May 1, 2026: Cartier Tank watch, Charlotte Tilbury Pillow Talk lipstick and the Balenciaga gown.
  - Tatler Asia, May 7, 2026: crimson Valentino Rockstud heels, seen in the teaser.
  - AP via NBC New York, Sep 27, 2025: a Dolce & Gabbana vinyl trench at D&G's Milan show. D&G's press office confirmed the scene was filmed for the sequel.
  - Dazed (Rogers interview), from search snippets: Armani Privé appears across the cast's looks. I didn't open it, and the emily-blunt research already used it.
  - **Not repeated in `articles` because the site's title file already cites them:**
    - The Star/NYT deep dive and the motionpictures.org Rogers piece. Both are about Miranda's "crimson" gala look; the motionpictures.org piece is reused as `costume_source`.
    - Who What Wear's "I Tracked Down Every Outfit". Its intro says Miranda's bags (Chanel messenger styles, Bottega Veneta Andiamo) were "sourced via Fashionphile".
    - The next step may want to re-read all three for Miranda.
  - **Not cited:**
    - Backstage's Rogers interview on "Miranda Priestley's New Looks" returned a 403.
    - W's "devil-wears-prada-2-style-fashion-costumes-shop" set-photo guide was seen in search only. It may name Miranda's July–Aug 2025 set looks.
    - Set-photo reports describe a purple blouse, leather pencil skirt and beige trench, with no brands in what I could open.
    - InStyle via AOL (Aug 2025) describes the red ballgown and a camel trench, with no brands.
- **Only Murders in the Building, Loretta Durkin (low).** Costume designer Dana Covarrubias (Stylist UK interview, Oct 2023).
  - Covarrubias interviews describe Loretta's shawls, black button-downs and 1970s "sliding doors" concept. They name no brands.
  - The Daily Beast (via Yahoo) names one specific piece: a paisley shawl Streep brought from a Chekhov production.
  - All brand IDs I found for Loretta (Banana Republic, Ted Baker, Free People, Farm Rio, Taller Marmo) came only from WornOnTV search results, so I excluded them.
  - Variety's piece on Loretta redirects to tollbit.variety.com, a bot paywall, so I didn't open it.
- **Big Little Lies S2, Mary Louise Wright (low).** Costume designer Alix Friedberg; Bustle (Jul 2019) confirms her for season 2.
  - Bustle quotes Friedberg: "Belgian loafers" and "old Hermès scarves".
  - Harper's Bazaar Arabia also names her Hermès scarf.
  - No specific styles are named.
- **The Prom, Dee Dee Allen (low).** Costume designer Lou Eyrich.
  - Refinery29 (Dec 2020):
    - Valentino marigold cape and trousers, plus Stuart Weitzman ankle boots (bus scene)
    - A satin Moncler piece with a pink tracksuit
  - Marie Claire AU: a Dolce & Gabbana dress cut into a tunic.
  - Eyrich custom-built about half the wardrobe.
- **Don't Look Up (none).** Costume designer Susan Matheson (Rotten Tomatoes).
  - A search snippet from eTalk says Streep "had those Armani suits", but the page returned a 404.
  - The snippet cites a Matheson interview with GQ, which I didn't find.
- **Let Them All Talk and The Laundromat (none).** Costume designer Ellen Mirojnick on both (Rotten Tomatoes); nothing written about Streep's wardrobe.
- **Mamma Mia! Here We Go Again (none).** Costume designer Michele Clapton (RT). Streep appears only briefly.
- **Ricki and the Flash (none).** Costume designer Ann Roth (RT). NPR's review describes "black vinyl and chains", with no brands.
- **Skipped as period or fantasy:** Florence Foster Jenkins, The Post, Little Women and Into the Woods.

## Off-screen map: points to check

- **Mexico City, 2026-03-30, one day with two looks.**
  - Press day: red Dolce & Gabbana suit, custom per W. Who What Wear adds Aldo slingbacks, Fope jewelry and brooches, and a custom Olympia Le-Tan book clutch.
  - Premiere: navy Schiaparelli shirtdress with Sole Bliss shoes.
  - **Venues conflict:**
    - Town & Country: press conference and premiere.
    - Who What Wear: Museo Frida Kahlo for the red suit.
    - W: a "Mexico Fashion Week event" for the Schiaparelli dress.
    - ABC7: a fan screening at Museo Anahuacalli.
  - I marked the press day "likely" because the Aldo and Fope pieces can be bought, though the suit is custom.
- **Late Show, 2026-04-01.**
  - Arrival: Givenchy by Sarah Burton leopard pussy-bow coat (pre-fall 2026), DeMellier Hudson bag and Gianvito Rossi shoes.
  - On air: J.Crew cerulean cable-knit, custom-made with Erlanger. A search snippet says it is a custom version of a J.Crew style that sells for $198.
  - **Jewelry conflicts:** W says Mejuri hoops; Who What Wear says Fope jewelry and Lapima sunglasses.
  - **Air date:** some outlets say April 2.
- **Tokyo, 2026-04-06.** Chanel Métiers d'Art pre-fall 2026 coat and skirt (Matthieu Blazy), plus Chanel slingbacks, clutch and sunglasses, per Harper's Bazaar. The event was a fan event; Marie Claire calls it the Tokyo premiere. The date is inferred from Bazaar's "today", published Apr 6.
- **Seoul, 2026-04-08.**
  - Press conference: custom red Prada suit (W).
  - Red carpet: custom Celine, all black (ABC7; the Korea Times describes the look without naming a designer).
  - Who What Wear calls the Prada suit "orange"; other sources say red.
- **Shanghai, 2026-04-10.** Saint Laurent.
  - **Collection conflict:** Erlanger, interviewed by Who What Wear, says Anthony Vaccarello's spring 2025 blue structured jacket with a black belt. W says a fall 2025 satin coat dress, and Who What Wear's own roundup says F/W 25.
- **New York premiere, 2026-04-20.**
  - Arrival "decoy": Gucci animal-print coat with Gucci sunglasses and Fope earrings. Outlets disagree on tiger vs. cheetah print.
  - Red carpet: scarlet Givenchy by Sarah Burton fall 2026 cape dress with leather gloves, Stuart Weitzman and David Yurman.
- **SiriusXM, 2026-04-20.** Celine black look with four belts and Bared Footwear boots (W). Woman & Home names Celine belts and the Celine Luggage bag "earlier this week", without a date.
- **Dolce & Gabbana patent trench outing, 2026-04 (date unknown).** Maroon trench, Gabriela Hearst dress and Manu Atelier bag (W).
  - Hello! has a Financial District sighting on about Apr 17 in a "burgundy patent trench" but names no brands. It may be the same outing.
  - A search snippet adds D&G pumps, Emmanuelle Khanh sunglasses and Effy jewelry. That came from pulse.bot, an aggregator, so I didn't use it.
- **Red leather trench outing, 2026-04 (date unknown).** Nour Hammour trench, Lilysilk striped shirt, Jimmy Choo heels and the Mulberry Amberley bag (Woman & Home, Apr 25 2026, "over the last few days").
- **London, 2026-04-22.**
  - Premiere: Prada and a custom Judith Leiber Runway-book clutch. Some outlets describe a red satin coat and others a midnight-blue coat dress, so treat the exact Prada piece as unconfirmed.
  - A Night With Runway reception: Richard Quinn fall 2023 sequin coat or cape and Sauer Opus earrings (archive).
- **2024 appearances:**
  - Golden Globes, Jan 7: custom Valentino.
  - SAG Awards, Feb 24: a bespoke Prada gown in a spring/summer 2023 print. I took this from search results and didn't open those pages.
  - AFI gala, Apr 27: Monique Lhuillier fall 2023.
  - Cannes opening ceremony, May 14: custom Dior Haute Couture and Fred Leighton. Some outlets say Hanut Singh earrings.
  - Cannes photocall, the same day per People: Michael Kors Collection suit, Lilysilk shirt, Gigi Burris fedora, Jimmy Choo pumps, Zameer Kassam hoops and Prada sunglasses.
  - Only Murders S4 premiere, Aug 22: Stella McCartney dress, per People. Only one piece is named.
  - Emmys, Sep 15: custom Alexander McQueen pink suit. The Woman & Home and Marie Claire pages were seen in search results, not opened.
- **Not found or not attended:**
  - I found no piece IDs for the SNL50 special (Feb 16, 2025), the Only Murders S5 premiere (Sep 2025) or any 2025–2026 awards show.
  - I found no report placing Streep at the Only Murders in London premiere (Nov 23, 2026), apart from a tabloid piece I ignored.
  - A search summary says she did not attend the 2026 Met Gala.
- **Kept out of the off-screen map:**
  - The Milan D&G show (Sep 27, 2025) was filming, so it belongs to the on-screen map.
  - Any personal-life coverage of her.

## Blocked or failed (not retried another way)

- **Wikipedia API:** returned "too many requests" (rate limit) partway through the infobox batch. I made no further Wikipedia requests and used Rotten Tomatoes for the remaining studios.
- **403 Forbidden:**
  - backstage.com (Rogers interview)
  - vogue.ph (Erlanger press tour piece); I didn't try other Vogue PH pages
  - aarp.org (press tour roundup)
- **451:** cnn.com (2024 Emmys roundup)
- **Bot paywall (tollbit redirect):** variety.com
- **404:**
  - etalk.ca (Don't Look Up costumes)
  - two AOL set-photo pages
  - the AOL syndication of the Emmys "Barbiecore" piece
- **Excluded as aggregators, gossip or outfit-ID sites:**
  - WornOnTV, Just Jared and Fashion Police NG
  - pulse.bot and RealityTea (an AOL page republished from RealityTea, for the Chanel shirt in Mexico)
  - New Idea
  - Tom & Lorenzo (blog; the GMA appearance and Only Murders S4 rundown are covered only there)
