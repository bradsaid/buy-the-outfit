# Florence Pugh: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 23 credits and 1 stylist (Rebecca Corbin-Murray)
- 11 on-screen titles: 3 rated low (A Good Person, Hawkeye, Midsommar) and 8 rated none
- 30 off-screen appearances, 17 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately with a short script: kinds, date format, 2024-01 or later, 1–3 articles each, URL format, no banned or gossip domains, and no slug that clashes with a title already on the site.

I used 26 of the 40 allowed web searches. One of them was rejected by the search tool (see "Sites that blocked me").

## Sources used

### Bio

- Source: https://en.wikipedia.org/wiki/Florence_Pugh (lead and Career sections, read as raw wikitext). Written in my own words.
- Facts used:
  - Debut in The Falling (2014).
  - BIFA win for Lady Macbeth.
  - 2019 breakthrough with Fighting with My Family, Midsommar and Little Women.
  - Oscar and BAFTA nominations for Little Women.
  - Yelena Belova in Black Widow, Hawkeye, Thunderbolts* and Spider-Man: Brand New Day.
  - Jean Tatlock in Oppenheimer.
  - Irulan in Dune: Part Two and Part Three.
  - We Live in Time and East of Eden.
  - "three Critics' Choice Awards" comes from the Wikipedia lead.

### Credits

Source: the Film and Television tables on the same Wikipedia page. There is no separate filmography page; `Florence_Pugh_filmography` returns 404.

**Networks and studios** come from each title's Wikipedia infobox, read with one batched Wikipedia API call:
- **We Live in Time:** A24 (US) and StudioCanal (UK and France).
- **Fighting with My Family:** MGM (US) and Lionsgate (UK). Universal handles international.
- **The Commuter:** Lionsgate (US) and StudioCanal (UK and other territories).
- **King Lear:** BBC Two, as given in the infobox. It is a BBC–Amazon co-production and a TV film, typed "film".
- **Marcella:** ITV (UK). Netflix has it internationally. Her role is 3 episodes of season 1 (2016).
- **Spider-Man: Brand New Day:** Sony Pictures Releasing (Columbia, Marvel Studios and Pascal Pictures).
- **Marvel films:** Walt Disney Studios Motion Pictures.

**Years** follow Wikipedia's filmography. Lady Macbeth is listed as 2016 (TIFF premiere) although the UK release was 2017.

**Included with a caveat:**
- **Dune: Part Three:** Wikipedia gives a world premiere on 2 December 2026 at the TCL Chinese Theatre and a US release on 18 December 2026. It has premiered, so I included it.
- **Spider-Man: Brand New Day:** Wikipedia's film article confirms Pugh as Yelena; the article it cites (GamesRadar) calls it a cameo. It was released 31 July 2026.

**Left out:**
- **Not yet released:**
  - Avengers: Doomsday (premiere 14 Dec 2026, release 18 Dec 2026; Wikipedia still marks it "post-production")
  - Avengers: Secret Wars (2027)
  - 42.6 Years (filming)
- **Voice roles:** Puss in Boots: The Last Wish, The Boy and the Heron (English dub), Human Resources and Marvel Zombies.
- **As herself:** Leading Lady Parts, Marvel Studios: Assembled, Running Wild with Bear Grylls and No Taste Like Home.
- **Short films:** Paradise Lost?, In the Time It Takes to Get There and Father of the Bride Part 3(ish).
- **Other:** the unaired Studio City pilot, and Acting for a Cause (one episode).

### Stylist: Rebecca Corbin-Murray

These pages, all of which I opened, name her as Pugh's stylist. I cite the Dec 2026 one.
- **Dec 9, 2026:** https://www.wmagazine.com/fashion/florence-pugh-dune-part-3-red-carpet-looks-photos (Dune: Part Three tour)
- **Oct 13, 2026:** https://www.tatlerasia.com/style/fashion/florence-pugh-east-of-eden-fashion (East of Eden tour)
- **Sept 18, 2026:** W, East of Eden butter-yellow Rodarte article
- **Oct 2026:** CNN "Look of the Week", syndicated by KSL
- **Updated Nov 24, 2026:** W, "Florence Pugh's Best Red Carpet Moments". It says she is "often working with stylist Rebecca Corbin-Murray".
- **Apr 28, 2025:** W, The Attico look. It says "Pugh and her stylist Rebecca Corbin-Murray..."
- **Apr 23, 2025:** W, Thunderbolts* after-party
- **Dec 21, 2024:** Paris Match, Ham Yard screening
- **Feb 2024:** Bustle (Kimmel), and Marie Claire via Yahoo (Mexico City photocall)

Rose Forde, whom I checked in the first search: the search summary found nothing linking her to Pugh, so she is not listed.

## On-screen map

Every modern-day credit is thinly documented. No credible article names a buyable, branded piece she wears on screen.

**Costume designers and coverage, newest first:**
- **Spider-Man: Brand New Day (none).** Sanja Milkovic Hays (Wikipedia). Superhero film; Yelena's role is small.
- **Thunderbolts* (none).** Sanja Milkovic Hays (Wikipedia).
  - The coverage I found is about superhero suits and concept art: comicbook.com, ComingSoon and Marvel.com.
  - I found nothing naming Yelena's civilian clothes.
- **We Live in Time (none).** Liza Bracey (Rotten Tomatoes cast and crew).
  - Three searches found no article identifying Almut's clothes on screen.
  - Reviews describe the costumes only in general terms.
- **A Good Person (low).** Tere Duncan (Motion Picture Association interview, Mar 30, 2023, opened).
  - The interview describes Allison's clothes: leggings, a sports bra, sweats, and a paint-stained hoodie with a Hawaii logo, from a company Duncan says still exists.
  - It names no brands.
- **Hawkeye (low).** Michael Crow (comicbook.com, Jan 4, 2022, opened).
  - Yelena's coat in the loft scene is covered in enamel pins, including a Black Widow spider pin and a finger-gun pin.
  - No brand is named. The coat is probably costume-built.
- **Black Widow (none).** Jany Temime (Rotten Tomatoes).
- **Midsommar (low).** Andrea Flesch (Wikipedia).
  - The two articles cover the custom Hårga folk costumes and Dani's May Queen flower dress, which is not buyable. I saw them in search results but did not open them:
    - A24 Notes, "so you think you can dress like a may queen"
    - Bustle, the Flesch costume explainer
  - Nothing identifies Dani's modern clothes in the film's opening scenes.
- **Fighting with My Family (none).** Matthew Price (Rotten Tomatoes).
- **King Lear (none).** Fotini Dimou (Rotten Tomatoes). A modern-dress TV film.
- **The Commuter (none).** Jill Taylor (Rotten Tomatoes). A small role.
- **Marcella (none).** No costume designer found; I didn't search, since it is a 3-episode role. Its `costume_source` is left empty.

**Left off as period, fantasy or superhero-only:**
- East of Eden (a Steinbeck period adaptation)
- Dune: Part Two and Dune: Part Three (science fiction)
- Oppenheimer (period)
- The Wonder (1862)
- Don't Worry Darling (1950s-styled)
  - Its costumes do have coverage, seen only in search results: Who What Wear's "dont-worry-darling-costumes", and "The Deeper Meaning Behind Don't Worry Darling's Costumes" via AOL/Yahoo.
- Little Women (period)
- The Little Drummer Girl (set in 1979, per Wikipedia)
- Malevolent (set in 1986, per Wikipedia)
- Outlaw King (period)
- Lady Macbeth (period)
- The Falling (before 2015)
- Avengers: Doomsday (unreleased; costume designer Judianna Makovsky, per Wikipedia)

**Slugs:** none of her titles is already on the site. `spider-man-brand-new-day` is distinct from the existing `spider-man-homecoming`. `hawkeye`, `black-widow`, `thunderbolts`, `king-lear`, `marcella` and `the-commuter` are short generic slugs; add a year if they risk clashing.

## Off-screen map

**How I rated "buyable":**
- **Likely** means a named piece is ready-to-wear. That covers:
  - a named season of a ready-to-wear collection (Francesco Murano SS25, Rodarte SS25 and Fall 2026, McQueen Fall 2025, Erdem FW26 and Resort 2027, Coach Spring 2025 RTW, Dior Pre-Fall 2026)
  - a ready-to-wear label worn off the red carpet (Max Mara, Chloé, Acne Studios, Oude Waag, Patou, The Attico, Galvan)
  - named retail accessories (Aquazzura, Louboutin, Karen Wazen, Jessica McCormack, Shaun Leane, Anita Ko, Hunting Season, Lié Studio, Miu Miu)
- **Unlikely** means custom, couture or archive, or ready-to-wear status not stated for a red-carpet gown.

**Mixed cases rated "likely" (main garment is custom or runway; buyable pieces are mostly accessories):**
- **2024-02-05 Mexico City photocall:** custom Galvan London set. Aquazzura slingbacks, Shaun Leane earrings, Anita Ko necklaces.
- **2025-04-30 NY Cinema Society screening:** Zoe Report calls the Loewe leather dress custom. The Attico clutch, Louboutin pumps, Karen Wazen sunglasses and Jessica McCormack earrings.
- **2025-04-28 Thunderbolts* LA premiere:** McQueen (Seán McGirr) Fall 2025 runway dress, worn before that season reached stores. Aquazzura sandals.

**Dates and places that are inferred or uncertain:**
- **Kimmel appearances (2024-02-01 and 2026-12-02):** "Los Angeles" is general knowledge; the articles don't name a studio.
  - 2024-02-01 is the date Bustle gives.
  - 2026-12-02: TheWrap (Dec 3, 2026) says she was on Kimmel "Wednesday", i.e. Dec 2.
- **Dune: Part Three LA premiere, 2026-12-02:** date and venue from Wikipedia. TheWrap says the original premiere was moved because of rain on Tuesday; Wikipedia's 2 Dec is consistent with that.
- **SiriusXM (Dune: Part Three tour):** date and city not stated, so the date is "2026-12" and the place is empty.
- **Thunderbolts* LA press day:** W (Apr 28, 2025) says "over the weekend", so "2025-04".
- **Dune: Part Two NY premiere:** the date is not stated on the pages I opened (Marie Claire published Feb 26, 2024), so "2024-02".
- **Dracula opening night:** the W article is dated Feb 18, 2026 but gives no event date, so "2026-02".
- **Dior coat look (East of Eden, London):** no date. The KSL/CNN caption calls it an East of Eden photocall in London. Zoe Report (Sept 24, 2026) dates the Dior coat to Pre-Fall 2026 and pairs it with a Chloé top. It may be the same day as the Rodarte London photocall (a Monday, per CinemaBlend). That Rodarte look is archival, so I left it out.
- **East of Eden NY premiere, 2026-09-30:** KSL/CNN says "Wednesday" and the article was syndicated Oct 2. Tatler gives the venue, The Plaza.
- **Spider-Man: Brand New Day UK premiere, 2026-07-29:** from the search summary. One outlier (Comic Basics, not used) said July 23.

**Conflicts in the sources:**
- **2026-09-27 Paley Center Erdem dress:** Tatler's text says Resort 2027, but its photo caption says Pre-Spring 2027.
- **2024-12-20 Ham Yard screening:**
  - Paris Match says the dress is Rodarte Spring/Summer 2025.
  - A search snippet from an IMDb news item names crystal-embellished Aquazzura heels. IMDb returned 403, so that detail is unverified. Marie Claire's headline only says "sky-high platform heels".
- **2024-09-09 We Live in Time NY screening:**
  - The Christian Dior lace dress is rated unlikely only because no page says it is ready-to-wear. Step 3 should check, as it may be current Dior RTW.
  - Same for the Dolce & Gabbana corset dress and sheer trench at the 2025-04-22 after-party.
- **Avengers: Doomsday fan event (2026-12-07):** the Iris van Herpen gown is called Fall/Winter 2025 haute couture (Hello) and the "Anima Mundi" gown (CinemaBlend).

**Appearances found but left out:**

2024:
- **Golden Globes (2024-01-07):** Valentino, per the W roundup. No dedicated article opened.
- **Oscars (2024-03-10):** custom Del Core, per the W roundup.
- **Dune: Part Two Mexico City premiere (2024-02-06):** "Standing Ground" per the W roundup; a white gown per search snippets. Hola's Spanish article covers both Mexico looks.
- **Dune: Part Two London photocall (2024-02-14):** W's Zendaya article mentions Pugh in a black off-the-shoulder dress. The W roundup lists a Maticevski jumpsuit at a Dune photocall.
- **BAFTA 2024 after-party:** a lace and feather look, designer not named.
- **Glastonbury Q&A (June 2024):** W, no brands named.
- **Governors Awards 2024:** Rodarte, per the W roundup.

2025:
- **Harris Reed Fall 2025 London Fashion Week show:** she walked the runway (WWD, seen in search).
- **SoHo street style (2025-04-30):** Marie Claire photo caption only.

2026:
- **Netflix Upfront (2026-05-13, New York):** Simone Rocha. Tom & Lorenzo and the W roundup; ready-to-wear status unknown.
- **East of Eden LA screening (2026-09-15):** archival Rodarte Spring 2017 (W, Tatler).
- **Atlantic Festival panel:** a Shushu/Tong dress, per KSL/CNN only; my search found nothing else.
- **The Tonight Show (late Sept 2026):** Vivienne Westwood black cocktail dress, per KSL/CNN.
- **Late Night with Seth Meyers (2026-09-30):** archival McQueen Fall 2001 (Tatler).
- **Jaguar Type 01 premiere (2026-10-06, New York):** Patrick McDowell slip and waistcoat with Bulgari Serpenti jewels (W, opened). Ready-to-wear status unknown; it would be the next to add.
- **BFI London Film Festival 2026:**
  - "Klara and the Sun" gala (2026-10-15), Rodarte. Seen only in search snippets from CinemaBlend and Entertainment Now.
  - "In The Shadows" screening, Wiederhoeft Spring 2027 runway, per the W roundup.
- **Governors Awards (Nov 2026):** custom Valentino, per the W roundup.
- **Dune: Part Three Berlin premiere:** custom Vivienne Westwood (W, Hello). No date given.
- **BAFTA 2026:** a search snippet from jang.com.pk claimed a Chloé lace dress "at $9,090". My search found no credible confirmation, so it is not used.

**Roundup worth reusing in step 3:** https://www.wmagazine.com/fashion/florence-pugh-best-red-carpet-moments. It lists designers by event for 2024–2026 (updated Nov 24, 2026), but gives years only, not dates.

**Sources not used:** Fiction Horizon, Comic Basics, Entertainment Now, Creepy Catalog, Sportskeeda, ssbcrack, streamlinefeed, RealityTea, Just Jared, inkl, theFashionSpot, Tolly Boost (blogspot) and jang.com.pk. They are aggregators, fan or gossip sites, or blocked.

**Left out on purpose:** the GMA article about the Dune: Part Two London premiere, because its angle is a family member.

## Sites that blocked me or failed

- **IMDb news** (imdb.com/news/ni65029164): 403. Not cited.
- **WWD:** article pages redirect to tollbit.wwd.com, a bot paywall. I did not follow it. These three WWD URLs are cited from search results only:
  - the Coach party articles
  - the Francesco Murano photocall gallery
  - the Iris van Herpen Doomsday article
- **Marie Claire:** article bodies are cut off after the intro. The We Live in Time NY screening, the Rodarte at Ham Yard, Dune: Part Two NY, and the Thunderbolts* tour roundup are cited from headlines, captions and search snippets.
- **Search tool:** rejected a query limited to elle.com, harpersbazaar.com and instyle.com ("not accessible to our user agent").
- **Wikipedia:** `Florence_Pugh_filmography` returns 404 (the page doesn't exist).
- **Rotten Tomatoes:** its Hawkeye season page lists no costume designer, so I used comicbook.com instead.
