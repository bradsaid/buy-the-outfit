# Selena Gomez: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 21 credits and 1 stylist (Erin Walsh)
- 6 on-screen titles: 1 high (Only Murders in the Building), 1 low (Emilia Pérez), 4 none
- 30 off-screen appearances, 21 of them likely buyable

`node scripts/check-research.js` reports no issues. I also checked the two maps by script: allowed kinds, dates from 2024 on and newest first, 1–3 articles per appearance, no more than 8 per title, no banned domains.

Web searches: 13. I fetched pages with curl and our own User-Agent (`scripts/ua.js`). Every page cited in the JSON was opened, except one TZR URL that I only saw in search results (noted below).

## Bio
- Rewritten from the lead of https://en.wikipedia.org/wiki/Selena_Gomez_videography ("Selena_Gomez_filmography" redirects there). I didn't open the main Selena Gomez article, so `bio_source` now points to the videography page.
- The old bio's lines about albums and Rare Beauty are gone. The new one covers only her screen work and awards: Satellite win, Critics' Choice and Emmy nominations, four Golden Globe nominations for Only Murders, the shared Cannes Best Actress award, and BAFTA and Golden Globe nominations for Emilia Pérez.

## Credits
- **Source:** the videography page's Film and Television tables, via the Wikipedia API (one request).
- **Networks and studios:** from each title's own Wikipedia infobox. I fetched all 23 pages in one API request, so there was no rate limit.
  - **Emilia Pérez:** the infobox names Pathé Distribution (France). The article says the film debuted on Netflix in the US, UK and Canada, so I wrote Netflix.
  - **Another Cinderella Story:** "Warner Bros. Pictures, released under the Warner Premiere label". I wrote Warner Premiere.
  - **A Rainy Day in New York:** I wrote MPI Media Group, the first distributor listed (US).
- **Years:**
  - A Rainy Day uses the list's 2019. Its US release was Oct 2020.
  - In Dubious Battle is listed as 2016. It played Venice in 2016 and was released in the US in Feb 2017.
- **Left out:**
  - Voice roles:
    - Hotel Transylvania 1–3, Transformania and Puppy!
    - the Arthur films, Horton (uncredited), Dolittle
    - Not Alone (2027, in production)
  - Cameos and bit parts: The Muppets, Aftershock, The Big Short (uncredited), Spy Kids 3-D ("Waterpark Girl").
  - Shorts and direct-to-video Barney releases.
  - Producer-only credits: 13 Reasons Why, Living Undocumented and others.
  - Playing herself or hosting: Selena + Chef, Selena + Restaurant, SNL, specials.
  - Guest spots and unsold pilots.
  - The Wizards Return: Alex vs. Alex (2013 TV special).
  - The Origin of the World (TBA, "Filming").
- **Only Murders in the Building years:** written "2021–". The infobox has `last_aired = present` and 6 seasons. Season 6 ("Only Murders in London") premiered 2026-12-08.
  - **Doubtful:** Marie Claire (Emmys 2026 article, Sep 14 2026) says the show "just filmed its final season". Wikipedia says showrunner John Hoffman said on 2026-11-24 the show would return to New York "if renewed for a seventh season". I found no renewal or cancellation, so I kept "2021–".

## Stylists
- **Erin Walsh, the only stylist named.** She has styled every 2024–2026 look I checked.
  - Source in the JSON: Marie Claire, 2026 Emmys (Sep 14 2026): "Gomez's stylist, Erin Walsh".
  - Other pages I opened that also name her, among many:
    - Marie Claire, Jennifer Hudson Show (Oct 2025): "longtime stylist"
    - Marie Claire, Marty premiere (May 2026)
    - Marie Claire, Fast Company (Sep 2026)
    - W Magazine, Rare Impact 2026 (Oct 2026)
    - PureWow and Marie Claire, Golden Globes 2026
  - Bustle (Aug 23 2024) calls Walsh "her new stylist". Marie Claire says Walsh sourced the Jan 2024 Emmys gown.
  - I didn't check who styled her before 2024, which is outside the window.

## On-screen map
- **Only Murders in the Building (high).** Costume designer Dana Covarrubias (W interview, 2022). Our title file keeps its slug.
  - Coverage by season:
    - S1–2: E! "decoding coats" (Covarrubias interview).
    - S3: ELLE via Yahoo ("Where to Shop… Season 3", Sep 2023).
    - S4:
      - W (Sep 12 2024, Covarrubias)
      - ELLE via AOL (Oct 29 2024; the old aol.com/found-… URL redirects to aol.com/articles/found-…)
      - Bustle set photo (May 30 2024): Rebecca Vallance "Cherie Amour" dress and Linda Farrow sunglasses.
    - S5:
      - Marie Claire Covarrubias interview (Oct 8 2025): LaPointe burgundy satin suit in episode 4.
      - ELLE via Yahoo (Oct 28 2025).
      - Marie Claire set photos (Jun 9 2025): A.W.A.K.E. Mode studded leather coat; a Nanuska vegan-leather mini dress and Paul Andrew biker boots on May 7.
    - S6 (London, premiered Dec 8 2026): two searches found no costume or piece-level coverage yet. Worth searching again after more episodes air.
  - Set photos show costumes on set, not necessarily as aired. Step 2 should match each look to an episode.
  - **Not used:**
    - Marie Claire "10 Best Fall Outfits from OMITB" (Oct 2024) is lookalike shopping ("Stand Studio…", "Aritzia…"), not identification.
    - Marie Claire trench (Apr 2025) names no brands.
    - Stylist UK S3 interview names no pieces.
    - Grazia US (Jun 2025) gave almost no readable text.
  - Covarrubias tells Stylist UK the wardrobe mixes vintage, The RealReal and department stores, so many pieces won't be buyable.
- **Emilia Pérez (low).**
  - Costume designer Virginie Montel, "artistic director and costume designer" (Netflix Tudum). Wikipedia says Anthony Vaccarello (Saint Laurent) created the costumes; Montel tells Marie Claire that Saint Laurent opened its collection and archives to them.
  - Jessi's named pieces: a large Saint Laurent fur coat in the Switzerland scenes (Marie Claire) and a printed Saint Laurent blazer (WWD via Yahoo AU). Archival or costume, so probably nothing to buy.
- **Wizards Beyond Waverly Place (none).** No costume designer found (Rotten Tomatoes lists none). No search spent. Alex Russo appears in 7 episodes.
- **The Dead Don't Die, A Rainy Day in New York, The Fundamentals of Caring (none).** Costume designers come from Rotten Tomatoes cast & crew pages: Catherine George, Suzy Benzinger and Peggy Stamper. One search on A Rainy Day found nothing on Chan's wardrobe.
- **Skipped:**
  - In Dubious Battle: period setting.
  - Neighbors 2: small role, no search.
  - Everything before 2015.

## Off-screen map: doubts and choices
- **No date or place on the page.** Where the opened page gives none, I left `place` null:
  - 2026 Golden Globes, Jennifer Hudson Show, 2025 SAG Awards and 2025 Golden Globes have no place.
  - 2025 Golden Globes is dated "2025-01" from a later Marie Claire recap. It was custom Prada; I opened no dedicated article.
  - **Dates and places from photo captions, not body text:**
    - Sephora Managers Conference: "Las Vegas August 2024", so dated "2024-08".
    - Rare Beauty Mental Health Summit: May 1 2024, New York.
    - Drew Barrymore Show: New York.
  - Ordre des Arts et des Lettres: dated 2024-10-03 because the Fri Oct 4 article says "Thursday night". The place is as Marie Claire writes it: "French Institute for Culture and Education in New York City".
- **Mixed looks rated likely for one buyable part:**
  - **2025-03-20 Tonight Show:** on air she wore a vintage 1981 Thierry Mugler "Vampire" dress (archival). She left in a Balmain leather jacket and mini skirt "retailing for $15,000" (Marie Claire). Nylon calls it a Balmain chain-and-leather skirt suit.
  - **2025-09-09 Tonight Show:** on air she wore a custom Danielle Frankel gown. Afterwards, a Cult Gaia Kaela Knit Dress ($758) with strawberry-red heels (W, Marie Claire).
- **Drew Barrymore Show (2025-03-25):**
  - Marie Claire in March 2025 said "a designer has yet to claim credit".
  - Marie Claire in Oct 2025 says it was the Ronny Kobo Michelle Jumpsuit in gray pinstripe ($688), with black Jimmy Choo pumps and a Celine Western belt.
- **2025-09-08 New York:** two Jacquemus dresses, "The Castagna knit dress" (red) and "La Mini Robe Trapeze" (black).
  - Marie Claire ties the day to the Rare Impact Fund. Hello! frames it as a day out in Tribeca marking the S5 launch.
  - I used Marie Claire's framing.
- **Fast Company (2026-09-17):** Gianvito Rossi pumps and the Longchamp "Looong Shoulder Bag" are named. The blouse and skirt are not.
- **Marty, Life Is Short (2026-05-06):** Carolina Herrera Spring 2026 crystal-embroidered midi dress, $6,490 per the article text. The Farfetch link on the page sits in a shopping card, so step 3 should check it.
- **Rare Beauty launch (2026-04-02):** Prada Spring 2026 pink satin dress ($6,700 per TZR), Prada bow slingback pumps, Effy hoops.
- **Ordre des Arts (2024-10-03):** the text says "black double-breasted Saint Laurent blazer dress", Christian Louboutin Lipchick pumps and Missoma hoops. The product names "Satin-Trimmed Grain De Poudre Wool Mini Dress" and "Hera Dome Double Ridge Medium Hoop" sit in shopping cards, so step 3 must confirm them from the text.
- **Sephora conference (2024-08):**
  - Named: Saint Laurent blazer (~$2,000), Icon Denim jeans ("most… currently sold out"), Saint Laurent belt, Alaïa pumps, Tabayer jewelry.
  - "Jolie Wool-Gabardine Blazer" appears only in page tags.
- **Cannes:**
  - Photocall (05-19): only Hola names the brand (Oscar de la Renta dress, Louboutin heels). ELLE via Yahoo UK names none.
  - Day one (05-17): Bustle names every piece: Self-Portrait White Knit Peplum Mini Dress $495, Roger Vivier pumps, Aspinal of London Midi Mayfair Raffia Bag, Etnia Barcelona Ampat sunglasses, Jennifer Meyer earrings.
- **S4 premiere (2024-08-22):** Hello! names a Self-Portrait tinsel bouclé halter mini and Roger Vivier bow pumps.
- **London photocall (2024-10-10):** Schiaparelli velvet keyhole gown. Marie Claire cites the designer's own site, so it was sold ready-to-wear.
- **Rated likely, but these are 2024 pieces that may be sold out:** ELLE Women in Hollywood (Ralph Lauren beaded suit, not called custom), Mental Health Summit (Maticevski gown, no product name), Rare Beauty blush launch (Versace midi), Steve! premiere (Oscar de la Renta lace midi, Louboutin, Pasquale Bruni; Us Weekly via Yahoo).
- **2026 Emmys:** the TZR URL (thezoereport.com/culture/selena-gomez-2026-emmys-dress) was seen in search results only, not opened. A search summary called the Louis Vuitton gown custom. Marie Claire's text doesn't say.
- **Left out, mostly custom:**
  - 2024: Jan 2024 Emmys (custom Oscar de la Renta); 2024 Golden Globes (custom Armani Privé); Sep 2024 Emmys (custom Ralph Lauren); TIFF Sep 2024 (custom Rodarte, Santoni heels); Tonight Show Sep 2024 (custom Zuhair Murad); NYFF Oct 1 2024 (custom Vera Wang); BFI Headline Gala (Oscar de la Renta with custom bow); Emilia Pérez LA premiere Oct 21 2024 (Elie Saab); Academy Museum Gala (Armani Privé).
  - 2025: Disney Upfront, May 13 2025, Javits Center (custom Thom Browne); 2025 Oscars (Ralph Lauren; the AOL pages 404); Palm Springs, Jan 2025 (AOL 404).
- **Nexus Summit 2024, left out but worth recovering:** Banana Republic silk-linen midi dress, Frankie Shop Sal trench, Santoni slingbacks (Marie Claire, Jul 4 2024). The article gives no date or place. Step 3 could add it if a source dates it.
- **Personal or off-duty, left out:**
  - Feb 7 2026 birthday party
  - Venice and Orient Express (Aug 2026)
  - London Memorial Day and Big Ben Instagram photos
  - San Vicente Bungalows
  - Giorgio Baldi dinner
  - Tribeca street style (Sep 16 2026)
  - Carbone dinner
  - Sabrina Carpenter concert
  - Instagram "randoms"
  
  Several opened articles mention her marriage or wedding. None of that is in the JSON.
- **On-set paparazzi photos (S6 London, S5 New York):** left for step 2 as costume, not appearances.
- **Grammys 2026 and SAG 2026:** Marie Claire says she skipped both red carpets.
- **No coverage found:** two searches found nothing on an Only Murders season 6 premiere event.

## Sites that blocked or failed
- **fashionista.com:** 403 to our User-Agent (Fashionista S2 costume article). Not retried with any other tool.
- **aol.com:** 404 on four URLs from search results (Palm Springs suit, Oscars dress, Elie Saab London night, S5 pinstripes 185600407). Not blocks, just dead or renumbered links. The S5 ELLE story is live at its Yahoo URL.
- **Wikipedia API:** two requests in total, no rate limit.
- **Served our User-Agent:** Marie Claire, W, Bustle, Hello!, The Zoe Report, Nylon, PureWow, Hola, Yahoo and AOL, E! Online, Netflix Tudum, Rotten Tomatoes, Stylist UK, Grazia US.
