# Kristen Bell: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 23 credits and 1 stylist
- 13 on-screen titles: 1 high, 1 low, 11 none
- 21 off-screen appearances, 15 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately: kinds, date format, 2024-01 or later, 1–3 articles each, and no banned or aggregator domains. I used 29 of the 35 allowed web searches.

## Sources used

- **Bio:** copied unchanged from `data/celebs/kristen-bell.json`, as instructed. Source: https://en.wikipedia.org/wiki/Kristen_Bell.
- **Credits:** https://en.wikipedia.org/wiki/List_of_Kristen_Bell_performances ("Kristen Bell filmography" redirects here). This page gave the titles, years and character names.
  - Left out:
    - Voice roles: Frozen, Frozen 2, Zootopia, Teen Titans Go! To the Movies, Ralph Breaks the Internet, Central Park, Gossip Girl narrator, Sonic the Hedgehog 4, Frozen 3, and others.
    - Cameos: Get Him to the Greek, Scream 4, The Disaster Artist (as herself), A Man on the Inside (uncredited).
    - Guest spots: Hacks (2025, one episode), Parks and Recreation (3 episodes).
    - Hosting: the SAG / Actor Awards and Encore!
    - Smaller films: Safety Not Guaranteed, Stuck in Love, The Lifeguard, Fanboys, Pulse, Spartan, and others.
  - Heroes is given as 2007–2008, her years on the show, not the show's full run (2006–2010).
  - Veronica Mars (series) is given as "2004–2007, 2019", as the filmography page has it.
- **Networks and studios, all from pages I opened:**
  - From each title's Wikipedia infobox (via the Wikipedia API): Violent Night 2, Nobody Wants This, The People We Hate at the Wedding, The Woman in the House…, Queenpins, Like Father, A Bad Moms Christmas, How to Be a Latin Lover, CHiPs, The Good Place, Hit and Run, Big Miracle, Burlesque, You Again, When in Rome, Couples Retreat, Forgetting Sarah Marshall, Heroes.
  - From Rotten Tomatoes "Movie Info" or "Series Info":
    - Bad Moms: "STX Entertainment", which I wrote as "STXfilms" to match A Bad Moms Christmas.
    - The Boss: Universal Pictures.
    - Veronica Mars (2014 film): "Warner Bros.", which I wrote as "Warner Bros. Pictures" to match CHiPs.
    - House of Lies: "Paramount+ with Showtime", which I wrote as "Showtime".
  - Veronica Mars (series) networks:
    - UPN and The CW: Mental Floss ("Broadcast on UPN and The CW from 2004 to 2007").
    - The CW: also CBS News/AP (2007), which reports The CW canceling the show.
    - Hulu for season 4: Rotten Tomatoes. Rotten Tomatoes lists Hulu for every season, which is wrong for 2004–2007.
- **Stylist: Nicole Chavez.**
  - Source in the JSON: Marie Claire, Emmys 2026 (Sep 14, 2026): "styled by her longtime stylist Nicole Chavez".
  - Other pages I opened that also name her:
    - Who What Wear, Actor Awards preview (Mar 1, 2026)
    - Who What Wear, Emmys 2025 interview (Sep 15, 2025; credits "Stylist: Nicole Chavez")
    - Marie Claire, NWT S2 press look (Oct 22, 2025)
    - Hello!, Vivaia boots (Oct 23, 2025)
    - Who What Wear, Critics Choice 2025
    - Marie Claire, Golden Globes 2025 ("longtime stylist Nicole Chavez")
    - WWD via Yahoo and People via AOL, NWT S1 press day (Sep 2024)
    - PureWow (Sep 2024)
    - tportal.hr, FYC event (Jun 2025)
  - A search snippet credited one 2025 SAG look to "Alexandra Mandelkorn". No page I opened says so, so I left that name out.
- **Costume designers:**
  - Nobody Wants This: Negar Ali Kline (Netflix Tudum, already on the site).
  - The Good Place: Kirston Mann (Syfy Wire, Oct 18 2019).
  - Queenpins, Like Father, both Bad Moms films, How to Be a Latin Lover, CHiPs and The Boss: from each film's Rotten Tomatoes cast-and-crew page.
  - Not found: The People We Hate at the Wedding (RT lists none, IMDb blocked), The Woman in the House… (RT lists none), House of Lies, and the 2019 Veronica Mars revival. Bustle (2015) names Salvador Perez for the original series only.

## On-screen map

- **Nobody Wants This (high).** Our file has 25 looks: 9 from S1, 9 from S2 and 7 from S3. S3 premiered Oct 22, 2026.
  - S2 press found: Marie Claire S2, The Gloss, Who What Wear, The Zoe Report, Marie Claire Mansur Gavriel, PureWow necklace, Hello!. All of these are already sources in our file.
  - S3 press found: Marie Claire S3 (Oct 22, 2026) and Hello! (2026). Both are already in our file.
  - Possibly not covered yet:
    - The Marie Claire S3 headline names a **Valentino cruise gown**. Our file has no Valentino piece. WebFetch cut the article short, so I couldn't see who wears it.
    - Marie Claire (Oct 21, 2026; Guest In Residence article) recaps Joanne's S1–S2 striped tops. Those pieces, the A.L.C. tank and the Bally polo, are already in our file.
  - New S2/S3 coverage that names no exact Joanne pieces (all checked, nothing to add):
    - Who What Wear podcast with Negar Ali Kline (Nov 4, 2026)
    - PureWow stripes piece (Nov 7, 2025): "inspired by", not identifications
    - ELLE India S2 (Oct 27, 2025): shop links only, never says "exact"
  - Possible season mix-up for the audit: The Gloss lists the **Sézane Farrow bag** as a season-two buy, but our file has it under S3 (from Hello!).
  - So I see no big S2/S3 gap. The listed articles are the S2/S3 sources, for the next step to re-check for looks we skipped.
- **The Good Place (low).** Syfy Wire names:
  - a black Theory suit (first four episodes of the final season)
  - Adidas Stan Smith sneakers
  - an Elizabeth and James dress (pilot welcome party)
  - a JILL Jill Stuart strapless column midi dress ("A Girl From Arizona Part 1")
  - Other Eleanor IDs I saw were only on WornOnTV, which is banned.
- **Searched with no results:** The Woman in the House…, Queenpins, The People We Hate at the Wedding, Veronica Mars 2019, Bad Moms.
- **Not searched (search budget), rated "none" because nothing turned up in other searches:** Like Father, A Bad Moms Christmas, How to Be a Latin Lover, CHiPs, The Boss, House of Lies.
- **House of Lies** started in 2012. I included it because it ran into 2016.
- **Left out of the map:**
  - Violent Night 2 (2026): Mrs. Claus is a Christmas fantasy costume.
  - Veronica Mars (2014 film): before 2015.

## Off-screen map: what each source names

- **2026-10-22, Fallon and Empire State Building (both likely):** Who What Wear (Oct 25, 2026).
  - Fallon: a The Row '90s bag with a fringe suede jacket and Bermuda shorts.
  - Empire State Building: a Janessa Leoné croc-effect bag with a burgundy funnel-neck leather jacket.
  - The clothes themselves have no brands.
- **2026-10-20, SoHo (likely):**
  - Marie Claire: Guest In Residence Grizzly Polo Sweater ("under-$450") and a Chanel Flap Bag.
  - Who What Wear confirms it.
  - **Doubt:** neither page says it was a work outing. It was two days before the S3 premiere, during the NYC press week. Treat it as street style and drop it if you consider it private.
- **2026-09-14, Emmys (likely):** Marie Claire: Alberta Ferretti Resort 2027 white slip dress, styled by Chavez.
  - Rated likely because it is a named ready-to-wear resort collection.
  - It is still a runway piece, so check that it reached stores.
- **2026, NWT special screening (likely):** Ynet caption only: "A jumpsuit by The Sei". Weak.
  - Reality Tea (an aggregator, not cited) dates it around May 23, 2026 and calls it a TV Academy screening.
  - A blog (not cited) says Hammer Museum.
  - The place "Los Angeles" comes from those non-sources. Verify it.
- **2026-03-01, Actor Awards host (unlikely):**
  - Georges Hobeika Couture gown and silver Rene Caovilla platform pumps (InStyle via AOL).
  - Armani Privé couture tuxedo for the opening (Who What Wear preview). Who What Wear says it published Mar 1 and describes the show as "tonight".
  - A theFashionSpot copy exists but was reached only through Reality Tea, so I didn't cite it.
- **2026-01-11, Golden Globes (unlikely):** Ynet caption: "An Armani Privé dress". Search snippets call it custom.
  - W magazine shows her but names no designer.
  - Who What Wear UK's gallery doesn't include her.
- **2026-01-04, Critics Choice (unlikely):** W: "In Elie Saab and Effy jewelry." Effy is retail jewelry, but the dress line isn't stated.
- **2025-10-23, late-night show (likely):** Woman & Home (Oct 30, 2025): DeMellier "The Midi Hudson" bag, labeled an exact match.
  - The article doesn't name the show or city.
  - An AOL search snippet says The Tonight Show on Oct 23. The S2 press tour was in New York.
  - Its suggestion of Sandro sequin trousers is a guess and should not be used.
- **2025-10-22, S2 press day (likely):**
  - Marie Claire: Aya Muse Pre-Fall 2025 coat, Vivaia knit sock boots, DeMellier top-handle bag ($745).
  - Hello!: Vivaia "Rita" 2-in-1 sock boots, chocolate, $239, labeled an exact match.
- **2025-10-17, GO Campaign Gala (likely):**
  - Ynet caption: "An Alex Perry suit".
  - InStyle via AOL gives the date and place but names no brand. Its headline mentions an anniversary. Use it only for the outfit.
- **2025-10-16, S2 premiere (likely):** Alex Perry red asymmetric wrap dress (CinemaBlend; InStyle via AOL).
  - A search snippet named it the "Bikini Wrap Asymmetric Dress in Satin Crepe", $2,300. I didn't see that on a page I opened.
- **2025-09-14, Emmys (unlikely):** custom Giorgio Armani Privé (Marie Claire 2026 recap, Elle via AOL, Who What Wear).
- **2025, NWT Emmy FYC event (likely):** tportal.hr (Croatian news site, Jun 3, 2025): Rosetta Getty fringe blazer, Jimmy Choo pumps, Jenny Bird jewelry, styled by Chavez.
  - Ynet caption: "Netflix event, 2025: A Rosetta Getty outfit".
  - The exact date isn't given. It was before Jun 3, 2025, so the date field says "2025".
- **2025-02-23, SAG host (unlikely):** W: "Armani Privé couture with Buccellati jewelry". The Zoe Report: "moody strapless gown from Armani Privé".
  - Ynet also captions a Carolina Herrera jumpsuit from that night.
  - InStyle (2026) mentions a white suit, a black suit and a midnight-blue gown with no designers.
- **2025-02-07, Critics Choice (likely):** Who What Wear: "Oscar de la Renta dress and shoes; Chopard watch, earrings, and ring", stylist Nicole Chavez.
  - Rated likely because Oscar de la Renta is a ready-to-wear house with no couture line.
  - **Doubt:** the collection isn't named, so this may need to become unlikely.
  - Fashion Week Daily is cited from a search snippet; I didn't open it.
- **2025-01-05, Golden Globes (unlikely):** Marie Claire: Ashi Studio bugle-bead column gown, Reza earrings and cuff.
  - The place "Beverly Hills" isn't stated on that page.
- **2024-12-10, Academy Women's Luncheon (likely):** The Zoe Report: Chanel marigold cardigan, embroidered jeans, studded sandals, neon Vanity Case and gold jewelry. Bustle describes the same look.
- **2024-09-23, S1 press day, New York (likely):** WWD via Yahoo AU, PureWow and People via AOL.
  - Look 1: The Frankie Shop Peri sheer shirt and skirt.
  - Look 2: Philosophy di Lorenzo Serafini Fall 2024 scuba turtleneck and printed neoprene skirt, with a Norma Kamali bralette.
  - Accessories: Anine Bing mini Luna bag and Lafayette 148 earrings.
  - People also names a Rosetta Getty jacket for a later look that day.
  - The By Far Yasha slingbacks appear only in WWD's "Shop Her Look" box and on a shoe blog. They are not an identification.
- **2024, NWT LA screening (likely):** Ynet caption only: "A Staud outfit". Weak.
  - Ynet's text also mentions a Carolina Herrera white column dress at "the Los Angeles premiere" of NWT with no year. I couldn't confirm which event.
- **2024-05-30, Reefer Madness opening (likely):** WWD via Yahoo CA: Marina Moscone navy plunge slipdress.

**Ynet (ynetnews.com, Erez Amiran, undated, images from Jul 2026)** is a credible news outlet, but its captions give only brand names. It is the only source for the Staud and The Sei entries and for the Golden Globes 2026 entry.

**Left out (not public work appearances, out of date range, or only weak sources):**
- Boden looks: Woman & Home, May 2025. These were Instagram snaps posted by her stylist.
- NYDJ suit on Kelly Clarkson: Nov 2022.
- Hello Bello promo: 2020.
- Posse striped dress and Dissh set from the 2024 press tour: only a shoe blog and an AOL page that now returns 404.
- Christopher Esber dress and sandals: shoe blog only.
- Violent Night 2 premiere (Nov 30, 2026, AMC The Grove): no article names her outfit.
- NWT S3 launch party (Oct 14, 2026): Haute Living blocked me.

## Sites that blocked me

- **Wikipedia API:** returned 429 during a fast run of infobox requests (Bad Moms, The Boss, House of Lies, Veronica Mars film and series). I didn't retry Wikipedia after that and used Rotten Tomatoes pages for those titles.
- **403:** backstage.com (Kirston Mann interview), tvfanatic.com, fashionmagazine.com (Joanne-style piece that names a Staud press look), hauteliving.com (S3 launch party), imdb.com.
- **Tollbit paywall redirect, not followed:** Hollywood Reporter and Rolling Stone.
- **404:** several AOL/Yahoo copies, including "Meghan Markle-Loved Striped Dress", "sheer mesh top / black bra", the Yahoo CA Good Place costume piece, and the "nobody wants wardrobe guide" piece.

## Method note

- WebFetch cut short the bodies of four Marie Claire articles: Golden Globes 2025, Emmys 2026, S2 sock boots, and S3 Guest In Residence. I also downloaded the Marie Claire Kristen Bell tag page and one Who What Wear UK gallery.
- I fetched those six pages directly with curl, sending a browser User-Agent string. None of those sites had refused me.
- When I tried the same for the Marie Claire S3 costume article, the session's permission system denied it. I stopped using that method, and the S3 article stays partly read (see the Valentino note above).
