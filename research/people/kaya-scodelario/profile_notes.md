# Kaya Scodelario: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist
- 7 on-screen titles: 0 high, 1 medium (The Gentlemen), 6 none
- 7 off-screen appearances, 5 of them likely buyable

`node scripts/check-research.js` reports no issues. I also checked the two maps separately: kinds, date format, dates from 2024-01 on, 1–3 articles per appearance, and no banned or known-blocked domains.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Kaya_Scodelario, written in my own words.
  - Breakthrough: Effy Stonem in Skins. She was cast at 14 with no acting experience, and the role brought two Golden Nymph nominations.
  - Her only listed win is a shared ensemble award (Ashland, 2013, The Truth About Emanuel), so the bio names no major award. It mentions her 2024 Gotham TV Award nomination (Outstanding Performance in a Comedy Series, The Gentlemen) instead.
  - The bio avoids the title "The King's Daughter" because the checker's personal-life pattern matches "daughter".
- **Credits:** the same Wikipedia page, filmography section. I read the raw wikitext through the Wikipedia API using our User-Agent.
  - **Networks and studios:** from each title's Wikipedia infobox (`distributor` or `network` field), pulled in one API request.
    - Resident Evil: Welcome to Raccoon City. The infobox gives "Screen Gems (through Sony Pictures Releasing; United States/United Kingdom)". I used "Sony Pictures Releasing".
    - Now Is Good: Warner Bros. Pictures (UK and Ireland).
    - Wuthering Heights: Curzon Artificial Eye (UK).
    - Tiger House: Koch Media (UK).
    - Moon: Sony Pictures Classics (the infobox also lists Stage 6 Films).
    - **The Pale Horse:** the infobox has no network field. "BBC One" comes from the article lead ("for the BBC") and its cited BBC Media Centre release, titled "Casting announced for BBC One's The Pale Horse".
    - **The Truth About Emanuel:** the infobox `distributor` field is empty. I used the first company in its `studio` field, MRB Productions. Treat this as a production company, not a distributor.
  - **Years:**
    - Skins is "2007–2010, 2013": main cast for series 1–4, then she returned for "Skins Fire" in 2013. The same comma format is already used elsewhere in the data.
    - Tiger House is 2014 per her filmography table. Its own infobox gives a 24 Aug 2015 video-on-demand release in the UK.
    - The Gentlemen: season 2 premiered 2026-09-03, and the show was renewed for a third season in Aug 2026 (series page lead).
  - **Roles:**
    - Senna: the filmography table says "Laura", and her career section says the character is "a reporter called Laura Harrison". I used "Laura Harrison".
    - The Woman in Cabin 10: "Grace" as on Wikipedia. Other coverage calls her Grace Phillips.
  - **Left out to stay within 25:**
    - Twenty8k (2012, Sally Weaver)
    - True Love (BBC One, 2012, two episodes of an anthology)
    - Spike Island (2012, cameo as a T-shirt vendor)
    - Walking Stories (2013)
  - No 2026 film credits are on her Wikipedia filmography, and a search found none confirmed.
- **Stylist: Holly Gorst.**
  - Source: her own site, https://hollygorst.co.uk/bio: "Talent: Aimee Lou Wood, Kaya Scodelario, Olivia Dean, Bella Maclean, Whitney Peak, Phoebe Dynevor." The bio also says she is Fashion Editor at Harper's Bazaar UK and ELLE UK.
  - A search result (not opened) from fxoxo.com corroborates it: "Kaya Scodelario for The Italian Rêve … Styled by Holly Gorst – September 2026". That is an editorial shoot.
  - The bio gives no dates, and no credible outlet I opened credits Gorst on a specific 2025–2026 red carpet.
  - The 2024 Harper's Bazaar UK Venice piece quotes Kaya on "my stylist" without naming anyone.
  - Older editorial stylists turned up in search (Abigail Hazard for Wonderland Spring 2024; Karen Clarkson for FAULT, Dec 2024). They are shoot credits, not red-carpet stylists, so I didn't list them.

## On-screen map

- **The Gentlemen: medium.** Costume designer Loulou Bontemps for both seasons. Pages that name her: the Netflix Tudum S2 style feature, The Set Set, What's on Netflix and Country & Town House, plus WWD and IndieWire via Yahoo.
  - **HELLO!, 13 Mar 2024 (season 1).** Names:
    - Stella McCartney red velvet jacket, shirt and trouser combo
    - Dolce and Gabbana pinstriped three-piece power suit with waistcoat
    - floor-length emerald green Marchesa gown
    - Ralph Lauren Prince of Wales check coat and matching trousers
    - Hermès Birkin bag
    - Christian Louboutin heels
    - Carvela stud pumps
    - No costume designer is quoted.
  - **HELLO! shopping, 8 Sep 2026 (season 2), "Where to shop Susie Glass' exact looks".** Names:
    - Ralph Lauren tweed blazer and cashmere knitted vest (ep 1 shooting party)
    - Sandro studded two-piece (sold out)
    - Gucci embroidered multicolour tweed dress
    - Hermès red bag
    - Dolce & Gabbana leopard print suit
    - D&G heart and pearl stud earrings
    - Swarovski pearl cat-eye sunglasses
    - Doubtful: a Fairfax and Favor black leather belted jacket is linked with "I love this", while the text says her exact jacket is out of stock. The rest are lookalikes; ignore them.
  - **The Set Set, 3 Sep 2026 (season 2, Bontemps interview).** Names:
    - Planet Loving Company oxblood velvet smoking jacket (episode 2)
    - vibrant green Roberto Cavalli silk dress (rehearsal dinner)
    - Hoorsenbuhs diamonds (no specific piece)
  - **Woman & Home (US edition), 12 Sep 2026 (season 2).** Names:
    - Fairfax & Favor Sienna Cape (taupe houndstooth)
    - Fairfax & Favor black leather jacket. Its link points to a tan suede Frances Jacket, so the colour is doubtful.
    - Really Wild red check coat (sold out)
    - Ralph Lauren herringbone blazer
    - Ralph Lauren Fair Isle vest (sold out)
    - No costume designer is named.
  - **Netflix Tudum, 8 Sep 2026.** Only a "Chanel towel" (sauna scene), a Birkin with no brand stated, and Kaya's line "She's gone full Dolce & Gabbana". Thin, but it is the official source.
  - **Opened, but no named Susie pieces:**
    - Country & Town House S2 piece
    - What's on Netflix S2 interview ("For Susie, it's not really about the brands")
    - Awards Radar (Jun 2024)
    - Awards Focus
    - WWD (via Yahoo, Apr 2024)
    - IndieWire (via Yahoo, Mar 2024)
    - Digital Spy (via Yahoo, Mar 2024)
    - The Telegraph (via Yahoo, Apr 2024)
  - **Left out of `articles`:**
    - Grazia UK's two shopping pieces (blocked, see below)
    - ahandtailoredsuit.com and luxuryendless.com (blogs)
    - Replica-jacket shops
- **The Woman in Cabin 10: none.**
  - Costume designer Eimer Ní Mhaoldomhnaigh. Her Wikipedia filmography lists the film. A Tudum search snippet also quotes her as the film's costume designer, but I didn't open that page.
  - I found no coverage of Grace's wardrobe.
- **Adulthood: none.** Jennifer Stroud ("Costume Design") per Rotten Tomatoes' cast-and-crew page.
- **This Is Christmas: none.** Sekou Traoré per Rotten Tomatoes. IMDb was seen only in search results.
- **Crawl: none.**
  - Momirka Bailovic per Rotten Tomatoes (the page I opened).
  - A search snippet had suggested "Andy Brierley", but the opened page credits Bailovic.
  - Little modern wardrobe in the film anyway.
- **Don't Make Me Go and Spinning Out: none.** No costume designer found. Rotten Tomatoes lists none for Don't Make Me Go, and searches found none for Spinning Out.
- **Skipped as period, fantasy or genre costume:**
  - Senna (1980s–90s)
  - The King's Daughter
  - Resident Evil: Welcome to Raccoon City (set in 1998)
  - The Pale Horse (1960s)
  - Extremely Wicked, Shockingly Evil and Vile (1970s)
  - Pirates of the Caribbean
  - The Maze Runner films
  - Tiger House and earlier titles are before 2015.

## Off-screen map

### Notes on each appearance

**2026-11-07, Gentlemen FYC event, Netflix Tudum Theater, LA**
- HELLO! US (Nicola Conville, 9 Nov 2026) credits "the floor-length creation by Stella Hanan".
- **This attribution is doubtful.** Lesser sites (Fashion Times, celeb blogs) report that Reddit users identified the dress as Simkhai Resort 2027, and that Stella Hanan is a model who wore that dress at the CFDA Awards. None of those sources is credible.
- I marked the look "likely" buyable only because a Resort 2027 ready-to-wear dress would be. Verify the designer before recording any piece.
- Yahoo carries a copy of the HELLO! story (kaya-scodelario-34-dazzles-glamorous-021758363). I cited HELLO!'s own page.

**2026-09-02, Gentlemen S2 world premiere, Guildhall, London**
- Paolo Sebastian Spring/Summer 2026 couture ("Forget Me Not" collection) with Bulgari jewellery. Unlikely buyable.
- Glam Adelaide (23 Sep 2026) describes a silk georgette gown with crepe inlay, Forget Me Not embellishments and bow detailing, look code PSSS2608.
- Vanity Teen names only "Paolo Sebastian couture" and "Bulgari jewelry".
- Blogs describe a black corset gown, so whether these describe the same gown is uncertain.

**2024-08-31, Venice red carpet and Armani Beauty dinner**
- **Harper's Bazaar UK via Yahoo** (Kimberley Bond, 2 Sep 2024). Kaya says: "I'm wearing a black sequinned Giorgio Armani gown and Bulgari jewellery." She wore it to the red carpet and then the Armani Beauty party.
- **The Hollywood Reporter via Yahoo** (Chris Gardner, 31 Aug 2024). Caption: "Kaya Scodelario in a Giorgio Armani dress."
- **HELLO!** (2 Sep 2024): Armani Beauty dinner at Arsenale on 31 Aug, with "an understated black clutch from Giorgio Armani".
- **Date doubt:** THR's headline ties the red carpet to the Babygirl premiere, which was 30 Aug. HELLO! dates the dinner 31 Aug.
- "Likely" assumes the gown is Giorgio Armani main line, not Armani Privé. Not confirmed.

**2024-07-08, Wimbledon day 8**
- HELLO! (8 and 9 Jul 2024) describes a white linen three-piece with waistcoat, strappy white heels, a navy leather bag and a neck-tie. No brands.
- SheKnows via Yahoo (14 Jul 2024): "three-piece linen suit by Ralph Lauren", worn with a scarf tied at the neck.
- Search snippets of Getty captions also say she wore Ralph Lauren (Ralph Lauren suite).
- See the note on the SheKnows copy under "Sites that blocked me".

**2024-03-05, The Gentlemen world premiere, Theatre Royal Drury Lane, London**
- Venue per Outlook India and search results.
- Yahoo copy, byline Yana Grebenyuk: "The lace ensemble, which she paired with Bulgari jewelry, was from the Sabina Bilenko Spring 2024 Couture line." Couture, so unlikely buyable.
- The Yahoo page doesn't state the original outlet. The fetch tool inferred Us Weekly from the page's branding and links. Confirm this before recording `original_publisher`.
- **The headline mentions her split** (personal life). Only the outfit sentence is usable.

**2024-02-18, BAFTA Film Awards**
- Who What Wear: "WHO: Kaya Scodelario WEAR: Vivienne Westwood, Jimmy Choo".
- HELLO! and blogs describe a white strapless gown.
- "Likely" rests on the Jimmy Choo shoes. The Vivienne Westwood gown may be bridal or made-to-order.

**2024-02-17, Molly Goddard AW24 show, London Fashion Week**
- HELLO! best-dressed Feb 2024: "a frothy lime green Molly Goddard dress and platform loafers". The loafers have no brand.
- Search snippets of Getty captions say: "wears a Molly Goddard dress, shoes and bag".

### Appearances found but not mapped

No credible page I opened names the pieces for these:
- **2026-10-01, Balenciaga Spring 2027 show, Paris.**
  - The Daily Front Row caption confirms she attended.
  - A CNN search snippet describes "a buttonless brown jacket, misty grey balloon skirt and cat eye shaped sunglasses" but no brand. CNN returned 451 when I tried to open it.
  - The only page naming Balenciaga was an RCFA copy, which I discarded (see below).
- **2026, Netflix x British Vogue BAFTA TV party (Tudum, May 2026).** No brands.
- **2025-09-26, Tod's Spring 2026 show, Milan.** HELLO!: "a gorgeous grey dress", no brand. The Zoe Report gives no outfit.
- **2025-09-11, Adulthood premiere at TIFF.** Only an X post says "vintage Elie Saab purple ombre suit". The E! caption for the premiere party ("pretty in pink") names no brand.
- **2025-02-16, BAFTA Film Awards.** ELLE Uzbekistan says only "High Jewelry creations" from Bvlgari, with no pieces.
- **2025-07-04, Bvlgari Hotel London summer party.** Getty listing only.
- **2025-09-25, The Woman in Cabin 10 London premiere.** Nothing found about her look.
- **2024-11-26, Senna premiere, São Paulo.** The only coverage traces to Just Jared, which is banned.
- **2024-01-31, Vanity Fair EE Rising Star party; 2024 Harris Reed AW24 show; 2024 JW Anderson show.** No brands named.
- **2026-09-09, TODAY 3rd Hour interview.** No outfit coverage found.

## Sites that blocked me (not retried)

- graziadaily.co.uk: 402. Two Kaya and The Gentlemen shopping pieces are there and might name more Susie pieces.
- forbes.com: 403, on the Loulou Bontemps interview of 18 Jun 2024.
- essence.com: 403, on the PFW SS27 front-row piece.
- cnn.com: 451, on the 28 Sep 2026 Paris Fashion Week roundup.
- goldderby.com and sheknows.com: both redirect to a tollbit bot paywall, which I didn't follow.
- **The SheKnows Wimbledon copy on Yahoo:** it came up directly in the same search as the SheKnows page, and I fetched both at once. I did not go looking for it after the refusal. Please confirm this is acceptable before using it.
- The search tool refuses `allowed_domains` filters naming vogue.com, vogue.co.uk, elle.com, elle.co.uk, glamour.com, glamourmagazine.co.uk, harpersbazaar.com, people.com, cosmopolitan.com, townandcountrymag.com and usmagazine.com. Those outlets were searchable only through general searches.

## Red Carpet Fashion Awards

Two Yahoo pages I opened turned out to be RCFA copies; their URLs don't show it. I discarded both and used nothing from them: no piece, no date and no stylist credit.
- yahoo.com/…/kaya-scodelario-rerun-netflix-gentlemen-200852693 (FYC event)
- yahoo.com/…/celebrities-front-row-balenciaga-spring-203546280 (Balenciaga show)

I found Holly Gorst independently, through a general "Kaya Scodelario stylist 2026" search and her own bio page.

After that I avoided Yahoo results with RCFA-style titles, including "Kaya Scodelario in Paolo Sebastian at 'The Gentlemen' Premiere". I never opened RCFA's own URLs, its X posts, or CelebMafia, Hawtcelebs, Just Jared, Tom & Lorenzo or Starstyle.

Step 2 should check the original publisher of any yahoo.com/entertainment/celebrity/… URL before reading it.

## Other doubts

- Glam Adelaide and Vanity Teen are minor outlets and aren't in `data/source-allowlist.json`; neither are countryandtownhouse.com and glamadelaide.com.au. The Set Set, HELLO!, Who What Wear and Woman & Home are on it.
- The Yahoo copies used, with the original outlet of each:
  - ca.style.yahoo.com getting-ready-venice: Harper's Bazaar UK
  - yahoo.com armani-delivered-parade-stars-venice: The Hollywood Reporter
  - yahoo.com celebrities-cheered-style-2024-wimbledon: SheKnows
  - yahoo.com kaya-scodelario-stuns-red-carpet-133946487: probably Us Weekly (not stated on the page)
