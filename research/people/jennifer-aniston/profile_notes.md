# Jennifer Aniston: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Ryan Hastings, but see the stylist section: that credit is from January 2024)
- 8 on-screen titles: 1 medium, 3 low, 4 none
- 12 off-screen appearances, 7 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those myself: kinds, date format, 2024-01 or later, 1–3 articles per appearance, and no banned domains. I used about 37 web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Jennifer_Aniston (read through the Wikipedia API), written in my own words. It covers her work only: no relationships, family or health.
  - **Award claims, each checked against that page:**
    - Primetime Emmy for Outstanding Lead Actress in a Comedy Series (Friends)
    - Golden Globe in 2003, Best Actress – Television Series Musical or Comedy (Friends)
    - Golden Globe and SAG nominations for Cake
    - SAG Award for The Morning Show's first season
  - **Out of date:** the Wikipedia article stops around 2021 for her career. It doesn't cover Morning Show seasons 3–4 or anything later.
- **Credits:** https://en.wikipedia.org/wiki/List_of_Jennifer_Aniston_performances. Character names come from its tables.
  - **Networks and studios:** taken from each title's Wikipedia infobox, fetched in one API batch. Where an infobox lists more than one distributor, I gave the US one:
    - Bruce Almighty: Universal
    - Life of Crime: Lionsgate and Roadside Attractions, both listed
    - Cake: Cinelou Releasing
    - The Yellow Birds: Saban Films. DirecTV Cinema is also listed.
  - **The Morning Show:** the infobox still says "Apple TV+". The streaming service has since been renamed, and the article links it as "Apple TV (streaming service)". I kept "Apple TV+" to match the slug already on the site.
    - The show's Wikipedia page says season 5 is the final season, premiering March 31, 2027, so the run stays "2019–".
  - **Years follow the filmography page:**
    - Life of Crime is listed as 2013 (TIFF). Its US release was August 2014.
    - The Yellow Birds is listed as 2017 (Sundance). Its US release was June 2018.
  - **Left out:**
    - Voice roles: The Iron Giant, Storks, Out of My Mind (2024)
    - Cameo as herself in Gail Daughtry and the Celebrity Sex Pass (2026)
    - Friends: The Reunion (herself)
    - Guest spots: 30 Rock (Emmy-nominated), Cougar Town, Dirt, Live in Front of a Studio Audience, SNL hosting
    - Not yet released: Naughty (Universal, filming, Nov 2027), I'm Glad My Mom Died (TBA)
    - Smaller or older films, to stay within 25: She's Funny That Way, Rumor Has It, Derailed, Love Happens, Picture Perfect, The Object of My Affection, Rock Star and others
- **Stylist: Ryan Hastings.** People (via Yahoo, Jan 15 2024) says she "collaborated with stylist Ryan Hastings and Dolce & Gabbana on a custom black strapless gown" for the 2024 Golden Globes.
  - **I found no stylist credit for 2025–2026.** None of the articles I opened for the Morning Show season 4 press tour, the ELLE Women in Hollywood event, the Variety reception or the 2026 FYC event names one. Marie Claire (June 2024) says the stylist credit "was not yet available".
  - Treat Hastings as unconfirmed for now. Step 3 should look for a current credit before relying on him.
  - **Earlier stylists, not in the JSON:**
    - WorldTempus (2021) names Nina and Clare Hallworth as the stylists who borrowed the Chopard watches for The Morning Show seasons 1–2.
    - A Marie Claire 2020 article says the Hallworths styled her. I saw it in search results only.
  - **Not her wardrobe stylist:** Chris McMillan (hair).

## On-screen map

- **The Morning Show (medium).**
  - **Costume designers:**
    - Debra McGuire dressed Alex Levy in season 3 (W Magazine interview, Oct 2023; Harper's Bazaar UK via Yahoo).
    - Sophie de Rakoff was head costume designer in the earlier seasons.
  - **Named pieces I saw:**
    - Season 3:
      - Khaite strapless jumpsuit and an Alexander McQueen look (W)
      - Loewe jumpsuit (HB UK)
      - Valentino replica of her 2010 Golden Globes gown (Marie Claire)
      - Jil Sander nude knit dress (Bustle)
    - Seasons 1–2: Chopard Alpine Eagle and another Chopard watch (WorldTempus)
  - **The Ethos link** lists pieces in a RealReal "Alex Levy edit": Dior mules, a Tom Ford strapless top and a Gabriela Hearst dress. The article doesn't say these were the pieces worn on screen. Step 2 should treat them as unconfirmed.
  - **Season 4 (2025):** I found no credible article naming her pieces. Every piece-level ID I saw (Dior, Tove, Alexander McQueen, Tom Ford, Valentino) traces to WornOnTV or Femestella, so I left them out.
  - **Two sources already on the site, not in the map:**
    - Hollywood Reporter (watch brands): hollywoodreporter.com redirects bots to TollBit.
    - Harper's Bazaar (season 3 costume interview): WebFetch refused harpersbazaar.com.
  - The next step can't open either, so I left both out of the map.
- **Murder Mystery 2 (low).** Debra McGuire (Netflix Tudum). The only named piece is a commissioned Manish Malhotra lehenga, so nothing to buy.
- **Murder Mystery (none).** No costume designer found. Rotten Tomatoes lists none and the Wikipedia page doesn't mention one. No outfit articles.
- **Dumplin' (none).** Bina Daigeler (Rotten Tomatoes cast and crew). No outfit articles.
- **The Yellow Birds (none).** Mid-2000s setting, no coverage, no costume designer found.
- **Office Christmas Party (low).** Karen Patch (Rotten Tomatoes).
  - I saw a Footwear News article in search results only ("Jennifer Aniston Wears Louboutin Heels In 'Office Christmas Party'", footwearnews.com/fashion/celebrity-style/jennifer-aniston-christian-louboutin-heels-in-office-christmas-party-trailer-274342/).
  - Footwear News now sits behind wwd.com, which redirects bots to TollBit, so I didn't open it and it isn't in the articles list.
- **Mother's Day (none).** Marilyn Vance and Beverley Woods (Rotten Tomatoes). No outfit articles.
- **Friends (low), rated on what is buyable now.**
  - Debra McGuire told Nylon she made much of the wardrobe herself in the early seasons.
  - The famous yellow strapless dress came from Idol, a London boutique (Zoe Report). Bustle says the company no longer exists.
  - The site's existing Friends pieces came from The Knot and The Zoe Report.

## Off-screen map

Event names, dates and places come from pages I opened. Award show venues come from each ceremony's Wikipedia page, opened through the API: the Beverly Hilton, Barker Hangar, Shrine Auditorium and Peacock Theater. The MoMA venue for the season 4 premiere comes from Apple TV's own press release.

- **2026-06-07 Emmy FYC red carpet.**
  - Woman & Home gives the date and the DGA theater.
  - The two sources name the dress differently:
    - Who What Wear: "Victoria Beckham Bela Midi Dress ($1350)"
    - Woman & Home: "Victoria Beckham Gathered Midi Dress", deep forest green, at Mytheresa
  - Step 3 should settle which is right.
- **2025-11-19 Variety x Apple TV reception.**
  - The date and "Los Angeles" come from Bustle.
  - InStyle (via AOL) calls it a Thursday two days after the Monday ELLE event, which doesn't add up. Nov 19 2025 was a Wednesday.
  - The pieces are a Givenchy by Sarah Burton dress and Jimmy Choo slingbacks. Woman & Home says the dress is from Givenchy's spring/summer 2026 runway collection.
- **2025-11-17 ELLE Women in Hollywood.**
  - Her dress was a vintage Ralph Lauren gown from fall 1997, so I rated it unlikely.
  - Hello! gives the venue only as "The Four Seasons hotel", with no city. I didn't add one.
  - I avoided relationship-framed articles about this event.
- **2025-09-11 Adidas Sambas.**
  - Marie Claire gives the date and New York. It frames the outing as New York Fashion Week timing, not as a work appearance.
  - I placed it as press-week street style because the opened articles show she was in New York doing season 4 press that week (Bustle Sept 9; Marie Claire Sept 10, "day three of her press tour").
  - A WWD/Footwear News search snippet says "while promoting 'The Morning Show'", but I couldn't open it (TollBit).
  - Drop this entry if press week isn't enough work context.
- **2025-09-10 Colbert.**
  - The date and the Ed Sullivan Theater come from Harper's Bazaar (via AOL). Neither that copy nor InStyle names brands.
  - The brands come from a Red Carpet Fashion Awards post syndicated on Yahoo (Catherine Kallon): a Tom Ford "Couture" mock-neck mini dress, custom Jimmy Choo sandals, and a Givenchy by Sarah Burton Pre-Fall 2025 dress for leaving. RCFA is a long-running fashion blog, not a magazine, so it's weaker than the other sources.
  - CNN's "Look of the Week" (Sept 11 2025) also credits Tom Ford, but cnn.com returned 451, so I didn't use it or its syndicated copies.
  - A search snippet calls the dress Tom Ford Resort 2025 at $5,600. I didn't open that page.
  - I marked this appearance likely because of the Givenchy ready-to-wear dress. The Tom Ford dress may not be ready-to-wear.
- **2025-09-10 press tour day three.** Dune London Dharla bucket bag in burgundy ($150). Hello! says that colour is sold out, but other colours are still sold.
  - A Who What Wear article (Sept 11) shows a purple dress at a New York press appearance "today" with no brands. It's probably the same day's look. Not used.
- **2025-09-09 premiere.**
  - Rick Owens strapless dress (W), and custom Jimmy Choo sandals at the after-party (Who What Wear).
  - I marked it likely because Rick Owens is ready-to-wear. The exact dress isn't named.
- **2024-09-15 Emmys.** Oscar de la Renta gown with Tiffany & Co. crystal drop earrings. I rated it unlikely: a 2024 runway gown and fine jewellery.
- **2024-06-02 FYC.** Reformation Kourtney dress, $278 (Marie Claire). Marie Claire also mentions a red pendant necklace and a black bucket bag, neither named.
- **2024-02-24 SAG.** Celine silver gown, rated unlikely as a 2024 runway gown.
- **2024-01-14 Critics' Choice.** Dolce & Gabbana jumpsuit with a custom feathered bustier, and De Beers jewels.
- **2024-01-07 Golden Globes.** Custom Dolce & Gabbana, per People.
  - Harper's Bazaar Singapore and V Magazine headlines (search results only) call a Globes gown "Dior". That's probably a different year. I didn't use them.

**Found, but left out (nothing identified, or not work):**
- PaleyFest, Apr 12 2024, Dolby Theatre: no brands.
- Jimmy Kimmel Live!, Oct 2 2024 (book promotion): leather mini dress, no brand. Woman & Home's Mango link is a lookalike.
- Season 4 press days, Sept 8 2025: no brands. Footwear News's loafer-heel piece is gated.
- LolaVie x Rare Beauty Galentine's pop-up, Feb 2025, San Vicente Bungalows: no brands.
- LolaVie dry shampoo event, Aug 2025: no outfit coverage.
- A Who What Wear piece from Sept 24 2026 names a Givenchy dress and Christian Louboutin heels in New York, with no work context. Left out.
- Several 2025–2026 Who What Wear and Marie Claire street-style pieces were private outings: dinners, holidays, a partner's book event, errands. Left out under the private-life rule. They include The Row Nuance Hobo, AGCF Mayfair bag, Tkees flip-flops and The Row Marlo tote.
- I found no 2026 Golden Globes or 2026 Emmys appearance.

## Sites that blocked us or failed

- **harpersbazaar.com:** WebFetch refuses the domain ("unable to fetch"). This wasn't a 403 or 429.
  - I opened two Harper's Bazaar articles through AOL and Yahoo before I knew. One more (the Galentine's pop-up) came after, and nothing from it is used.
  - One of those syndicated copies is in the map: Harper's Bazaar UK on Yahoo, for The Morning Show.
- **hollywoodreporter.com and wwd.com (including Footwear News):** they redirect bots to tollbit.* (a bot paywall). Left alone.
- **cnn.com:** HTTP 451. Left alone, including its syndicated copies (Yahoo, KRDO, KTVZ, ABC17).
- **AOL 404s:** several aol.com syndicated copies returned 404 to WebFetch. Not retried.
- **Pages read with curl:** Marie Claire, Who What Wear, Woman & Home, Bustle, The Zoe Report, Nylon, Hello!, ET and WorldTempus. Every one used our own User-Agent from scripts/ua.js and returned 200.
