# Jessie Buckley: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 21 credits and 1 stylist (Danielle Goldberg)
- 6 on-screen titles, all rated none
- 20 off-screen appearances, 15 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately with a short script: kinds, date format, 2024-01 or later, 1–3 articles each, URL format, and no banned or gossip domains. I used 34 of the 40 allowed web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Jessie_Buckley (lead and Career sections, read as raw wikitext), written in my own words.
  - The bio doesn't name The Lost Daughter, because the checker's personal-life filter matches "Daughter". It says "the younger Leda in Maggie Gyllenhaal's 2021 drama" instead.
  - Awards are from the Wikipedia lead and Career section:
    - Olivier Award for Cabaret (2022)
    - For Hamnet: Golden Globe, Critics' Choice, Actor Award, BAFTA and Academy Award. Wikipedia says she was the first Irish winner of Best Actress.
    - BAFTA nomination for Wild Rose
    - Oscar and BAFTA supporting nominations for The Lost Daughter
  - The Wild Rose BAFTA nomination sentence carries a "citation needed" tag on Wikipedia.
- **Credits:** the "Acting credits" tables on the same Wikipedia page. There is no separate filmography page.
  - Years follow Wikipedia (earliest release). So:
    - Wild Rose is 2018 (TIFF premiere), though the UK release was 2019.
    - The Courier is 2020 (Sundance premiere), though the US release was 2021.
    - Wicked Little Letters is 2023 (TIFF premiere), though the UK release was 2024.
  - Fargo is listed only as her season, "2020". Her role is in season 4 only.
  - Romeo & Juliet (2021) is a National Theatre production filmed for Sky Arts. Wikipedia lists it under Television; I typed it "film".
  - Left out:
    - Voice roles: Jack and the Cuckoo-Clock Heart, Scrooge: A Christmas Carol, The Scarecrows' Wedding, and the video game The Devil in Me
    - Herself: I'd Do Anything
    - Minor roles: Shades of Love (3 episodes) and Endeavour (one episode)
    - Unreleased: The Three Incestuous Sisters (TBA, post-production)
    - Announced only, per Wikipedia: Hold On to Your Angels and The Heart in Winter (Focus Features)
- **Networks and studios, all from pages I opened.** I read each title's Wikipedia infobox and text with one batched Wikipedia API call. Where a film has a separate US distributor, I used the US one, as in the earlier profiles.
  - **Infobox distributor or network:**
    - Films: The Bride! (Warner Bros. Pictures), I'm Thinking of Ending Things (Netflix), Misbehaviour (20th Century Fox), Fingernails (Apple TV+), Women Talking (United Artists Releasing)
    - Series: Fargo season 4 (FX), The Last Post (BBC One), The Woman in White (BBC One), War & Peace (BBC One)
  - **Infobox US entry:** Hamnet (Focus Features), Dolittle (Universal Pictures), The Lost Daughter (Netflix) and Judy (Roadside Attractions).
  - **Article text, for the US distributor:**
    - Men: A24 (infobox: Entertainment Film Distributors, UK)
    - Wicked Little Letters: Sony Pictures Classics, which bought North American rights (infobox: StudioCanal)
    - Wild Rose: Neon, which bought US rights (infobox: Entertainment One)
    - Beast: Roadside Attractions handled the US release (infobox: Altitude)
  - **The Courier:** the infobox lists Lionsgate and Roadside Attractions. I used Roadside Attractions (US).
  - **Two networks:** Chernobyl (HBO / Sky Atlantic) and Taboo (BBC One / FX), both from the infobox.
  - **Romeo & Juliet:** "Sky Arts", from the notes column of Buckley's Wikipedia credits table.
- **Stylist: Danielle Goldberg.**
  - Main source: W, Mar 16 2026, Oscars interview. Buckley says: "My incredible stylist, Danielle Goldberg, found this picture of Grace Kelly…"
  - Other pages I opened that credit Goldberg:
    - Irish Times, Golden Globes, Jan 12 2026 ("under her new stylist, Danielle Goldberg")
    - RTÉ:
      - Hamnet LA premiere, Nov 2025
      - Bride! photocall and world premiere, Feb 2026
      - Bride! NY premiere, Mar 2026
      - Chanel pre-Oscars dinner, Mar 2026
    - W, Bride! NY premiere
    - WWD via Yahoo, Oscar Nominees Luncheon
    - Hola, Mar 6 2026
    - Hello!, Mar 13 2026
    - The Gloss, Mar 16 2026
  - The Irish Times calls her "new" in Jan 2026. The earliest Goldberg credit I opened is RTÉ's for the Hamnet LA premiere (Nov 18 2025).
  - **Earlier stylist, not in the JSON:** RTÉ credits "Rose Ford" for the Wicked Little Letters European premiere (Feb 2024). That is outside 2025–2026, so I didn't list her. Step 3 may find her useful for the two 2024 looks. The spelling is RTÉ's; I did not verify it elsewhere.
  - **Not a stylist:** an AOL search snippet said "working with stylist Nina Park". W's Oscars interview names Nina Park as her makeup artist, so I treated the snippet as an error.
  - **Brand ties:** Vogue PH (a snippet; the page returned 403) and other BAFTA coverage seen in search say Matthieu Blazy named her a Chanel ambassador. Hola and a search summary say no formal title was confirmed. Many of her 2025–26 looks are Chanel or Dior.

## On-screen map

Every credit from 2015 on with a modern-day wardrobe is rated **none**. I found no credible article naming a specific piece she wears on screen.

Costume designers:
- **Fingernails (2023):** Bina Daigeler (AFI watch page). Apple TV+'s press cast-and-crew page lists no costume designer. A search snippet (notastalker) agrees on Daigeler.
- **Men (2022):** Lisa Duncan (Rotten Tomatoes cast and crew; TV Insider and IMDb agree in search results). The search found nothing on Harper's wardrobe.
- **The Lost Daughter (2021):** Edward K. Gibbon (Awards Daily interview, Jan 17 2022; Rotten Tomatoes agrees).
  - Gibbon describes young Leda's clothes only in general terms ("more thrown together", "she has less money").
  - Netflix Tudum's "Where to find the caftans and bathing suits" (Jan 13 2022) names pieces only for Olivia Colman's and Dakota Johnson's characters: Palmer//Harding, Max Mara and others. That is useful only if Olivia Colman or Dakota Johnson is ever added.
- **I'm Thinking of Ending Things (2020):** Melissa Toth (Rotten Tomatoes). No costume interview found. The only page about it was a fan site, which I didn't use.
- **Wild Rose (2018):** Anna Robbins (Rotten Tomatoes; Wikipedia lists her BIFA costume nomination).
  - Her white leather cowboy boots are discussed in interviews (RTÉ 2019, seen in search), but no brand is named.
  - British Comedy Guide (a snippet) credits "Anna Bartlett" instead, which conflicts.
- **Beast (2017):** Jo Thompson (Rotten Tomatoes). Not searched separately.

**Left off as period, fantasy or not modern:**
- The Bride! (1930s)
- Hamnet (1580s)
- Wicked Little Letters (1920s)
- Women Talking (traditional Mennonite dress; costume designer Quita Alfred, per Wikipedia)
- Fargo season 4 (1950)
- Misbehaviour (1970)
- The Courier (1960s)
- Dolittle
- Judy (1968)
- Chernobyl (1986)
- The Woman in White
- Taboo
- The Last Post (1965)
- War & Peace
- Romeo & Juliet (a filmed stage play)

**Slugs:** none of her titles is already on the site. `men` and `beast` are short generic slugs; rename them (for example `men-2022`) if they risk clashing with other pages.

## Off-screen map: pieces named per appearance (for step 3)

Check every item against its article. "Hello" means Hello!'s "10 best fashion moments" (Mar 13 2026), which names many products.

- **2026-03-15 Oscars (unlikely):** custom Chanel couture by Matthieu Blazy (W interview).
  - Light-pink chiffon bustier gown with a red satin stole. The Irish Times calls it a "blood red satin backed leather and rose pink chiffon" gown.
  - Chanel Fine Jewelry diamond necklace and Bouton de Camélia earrings, which may be buyable.
  - A search snippet (yournextshoes, not a source) mentions pink satin pumps.
  - Venue: not stated in the pages I opened. "Los Angeles" is from general knowledge.
- **2026-03-14 Chanel and Charles Finch pre-Oscars dinner (likely):** Bustle says a powder-blue embellished silk top from Chanel Fall/Winter 2026 RTW, and white-gold earrings with diamonds and pearls. RTÉ calls it a "jade dress from Chanel".
  - The sources disagree on the colour and on whether it was the 16th or 17th dinner.
- **2026-03-03 The Bride! NY premiere (likely):** Chanel Métiers d'Art 2026 (= Pre-Fall 2026), worn by Anok Yai on the runway (W).
  - Black fitted turtleneck
  - Feather-edged tiered skirt with an ombré blue-green cheetah print
  - Hello: Gianvito Rossi Ribbon stiletto sandals in black, a Chanel Lion Solaire ring and Khaite x Oliver Peoples 1961C sunglasses
  - RTÉ: teal stud earrings and black sunglasses
- **2026-03-01 Actor Awards (unlikely):** custom Balenciaga (Pierpaolo Piccioli, per Hola) black bustier gown with a white silk faille veil or ruff.
  - Balenciaga Duchesse leather pumps (Hello), which may be buyable
  - Jessica McCormack jewelry (W, Hello)
  - The date is from a search summary. The pages I opened give no day. Shrine Auditorium is from Hello.
- **2026-02-26 The Bride! world premiere (unlikely):** Maison Margiela Artisanal by John Galliano, SS24 Look 13 (RTÉ), with a sheer black gown over a peach bra and briefs and a nude corset.
  - Christian Louboutin strappy black heels (RTÉ). Hello says Christian Louboutin x Margiela heels.
  - Margiela evening bag and Jessica McCormack jewels (Hello)
  - Venue conflict: RTÉ says Cineworld Leicester Square; Wikipedia's Bride! infobox says Empire Leicester Square. I entered only "Leicester Square, London".
- **2026-02-25 The Bride! London photocall, Corinthia (likely):** Diotima Fall 2026 RTW (RTÉ).
  - Hello: Mane scoop-neck top and Lou feathered wool maxi skirt
  - Jimmy Fairly sunglasses and Jessica McCormack jewels (Hello)
- **2026-02-22 BAFTAs (unlikely):** custom Chanel blue velvet gown, adapted from a Métiers d'Art look (search snippets), with shoulder brooches and a scooped back (Irish Times).
  - Jimmy Choo Jenn sandals (Hello), which may be buyable
  - Chanel jewels
- **2026-02-10 Oscar Nominees Luncheon (likely):**
  - WWD via Yahoo: Alaïa black strapless dress with a tulip skirt and a Sophie Buhai necklace
  - Hello: Alaïa rounded wool dress, Alaïa Le Teckel small bag in goatskin, Sophie Buhai Constellation necklace in lapis blue
- **2026-02-01 Critics' Circle Film Awards (likely):** Bottega Veneta sequined mesh dress (W; no season given), and silver strappy heels and diamond studs (RTÉ, no brands). Check the season.
- **2026-01-11 Golden Globes (unlikely):** custom Dior by Jonathan Anderson. Hola says it is a custom version of Look 31 from Haute Couture SS26, a powder or baby-blue gown; the Irish Times says it was Irish-crafted.
  - Jimmy Choo Love pumps in suede (Hello), which may be buyable
  - Dior Small Dior Bow bag (Hello), which may be buyable
  - Martin Katz jewels
- **2026-01-09 AFI Awards luncheon (likely):** Khaite leather Hilda dress and Khaite Jett d'Orsay pumps (Hello).
  - The date is from AP coverage seen in search.
  - W's text, as I read it, ties the Khaite look to the AFI Awards. A search summary said W's photo caption may sit under Critics' Choice, so check the photo.
- **2026-01-04 Critics Choice Awards (likely):** Dior Pre-Fall 2026 by Jonathan Anderson (Hello, Hola): satin halter blouse that crosses the body and ties in bows at the hips, black tailored trousers, Boucheron Vendôme Liseré solitaire ring and Lavallière diamond pendant earrings.
- **2026-01-03 Palm Springs International Film Awards (likely):** Dries Van Noten (TheWrap caption). W says a bustier with slouchy trousers. A search snippet said Spring 2026; I didn't confirm that on an opened page.
- **2025-12 Hamnet photography exhibition, Tristan Hoare Gallery (likely):** Proenza Schouler Rocio cashmere cardigan in teal and Fontana jeans, plus unbranded black block-heel boots (Woman & Home, Mar 20 2026). The article doesn't say how it identified them.
  - The article gives "December last year" with no day. "London" is from general knowledge of the gallery.
  - Woman & Home's "recreate the look" picks are stand-ins, not her pieces.
- **2025-12-01 Gotham Awards, Cipriani Wall Street (likely):** Chanel SS26 by Matthieu Blazy, his debut collection (Hola). W calls it a T-shirt-style dress with layered sleeves and a relaxed fit. The piece isn't named.
- **2025-11-18 Hamnet LA premiere, Academy Museum (likely?):** Valentino plunging gown and Jessica McCormack jewels (W).
  - RTÉ describes a black-and-white gown with white column skirt, tuxedo lapels and a black chiffon overlay, with no designer.
  - **Check:** I marked it likely, but no collection is named. It may be custom.
- **2025-11-17 ELLE Women in Hollywood, Four Seasons Beverly Hills (likely?):** Ralph Lauren embellished dress (RTÉ caption). An AOL headline in search says "Ralph Lauren embroidered gown". No collection is named; check it was sold.
- **2025-10-11 Hamnet at the BFI London Film Festival, Royal Festival Hall (likely):** Roksanda SS26 RTW strapless gown with tiers of faux feathers in red, black and white (RTÉ). W says "fringed ball gown by Roksanda".
- **2024-12-08 British Independent Film Awards, Roundhouse (likely?):** all-white Andreas Kronthaler for Vivienne Westwood outfit (W). RTÉ's snippet describes a bustier front, draped sleeves and straight trousers. No season is named.
  - The date and venue are from search snippets (BFI and AwardsWatch winner lists).
- **2024-02-13 Wicked Little Letters European premiere, Odeon Luxe (likely):** Simone Rocha SS24 pale-peach empire-waist gown with bows, ankle socks and patent black heels (RTÉ). This is an older season, so it may be sold out.

**Leads considered but left out:**
- **No designer named on any page I opened:**
  - TIFF Hamnet premiere (2025-09-07, Roy Thomson Hall): off-the-shoulder cream-and-black top, black trousers and a gold tassel necklace (RTÉ, W)
  - BFI "Jessie Buckley in Conversation" (2026-01-31, BFI Southbank): black corset top and trousers (Hello)
  - Hamnet photocall at Shakespeare's Globe (2025-12-17): cranberry separates. Marie Claire UK's body was cut off.
- **Event unknown:**
  - Chanel SS26 Charvet-made white bib shirt with a black high-low skirt and cap-toe heels (Harper's Bazaar via AOL, seen in search; the AOL page returned 404; Hola also mentions it)
  - Issey Miyake SS26 oversized suit with chunky The Row pumps (Hello; Getty caption for Focus Features)
- **Only weak sources:**
  - British Vogue x GQ Fashion & Film party (2026-02-22, Simpson's in the Strand): Chanel Métiers d'Art per Tom & Lorenzo only. Luxury London confirms she was at the BAFTA after-party but names no clothes.
  - Tonight Show with Jimmy Fallon (about Mar 5 2026): leather look per Tom & Lorenzo only
  - Wicked Little Letters NYC screening (2024-03-20, Crosby Street Hotel): Erdem per Tom & Lorenzo only. Fashion Week Daily confirms she attended but doesn't describe the outfit.
- **Telluride Hamnet premiere (2025-08-29):** no outfit coverage found.
- **CinemaCon (Apr 2025):** left out because the coverage is about her personal life.
- **After March 2026:** no appearances with named pieces turned up. She was not on the 2026 Met Gala lists I saw, and searches for Oct–Nov 2026 found nothing.

## Sites that blocked me or failed

- **403:** vogue.ph (BAFTA essentials piece) and scmp.com (Blazy Chanel awards-season edit).
- **402:** graziadaily.co.uk (workwear outfit piece).
- **404 on aol.com/articles/... links:**
  - "Pre-Oscars Style Streak" (Town & Country)
  - "Classic Button-Down Shirt" (Harper's Bazaar)
  - Yahoo's "Costumes in The Lost Daughter" syndication
  - The other AOL links were seen in search only.
- **Truncated:**
  - Marie Claire UK (Dec 21 2025): the body was missing.
  - Marie Claire US (Bride! London premiere): partly cut off.
- **Rotten Tomatoes:** the `wild_rose` slug is a 1984 film. `wild_rose_2019` is right.
- **Wikipedia:** `Romeo & Juliet` redirects to the Shakespeare play article. There is no page for the 2021 Sky Arts film.
- **Not used, as gossip, aggregator or shoe-blog sources:** Just Jared, CelebMafia mirror, yournextshoes, Tom & Lorenzo, Lainey Gossip, Fiction Horizon, comicbasics, Talking with Tami, latestly.

## Doubts

- **Dates and places from snippets or general knowledge:**
  - From search snippets: the Actor Awards date (Mar 1), and the BIFA date and venue (Dec 8, Roundhouse).
  - From general knowledge: "Los Angeles" for the Oscars, and "London" for Tristan Hoare Gallery.
  - The Hamnet exhibition is entered by month only.
- **Sources disagree:**
  - Bride! world premiere venue: Cineworld (RTÉ) vs Empire (Wikipedia)
  - Chanel dinner look: a blue top (Bustle) vs a jade dress (RTÉ)
  - BAFTA gown colour: electric, royal or midnight blue
- **"Likely" caveats:**
  - Pieces worn as they hit the runway, so check stock: Diotima FW26, Chanel FW26, Chanel Métiers d'Art 2026, Dior Pre-Fall 2026, Chanel SS26, Roksanda SS26.
  - Older seasons: Simone Rocha SS24 and the Kronthaler look.
  - Valentino (LA premiere) and Ralph Lauren (ELLE) have no collection named and may be custom.
- **Personal life:** many 2025–26 articles mention her family or a recent birth. I kept event names and notes to clothing only, and left out CinemaCon 2025, whose coverage centres on that.
