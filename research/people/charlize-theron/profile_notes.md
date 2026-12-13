# Charlize Theron: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Leslie Fremar)
- 17 on-screen titles: 0 high, 0 medium, 4 low, 13 none
- 30 off-screen appearances, 27 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those with a script: kinds, date format, 2024-01 or later, 1–3 articles per appearance, at most 8 articles per title, and no banned or known-blocked domains.

A helper covered off-screen appearances for 2024–2025, working to the same brief and rules. I did 2026, the credits, the stylist and the on-screen map. I spot-checked several of the helper's pages myself (Bustle, Schiaparelli, The Zoe Report) and trimmed its 18 appearances to 13 (see "Left out").

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Charlize_Theron (lead section via the Wikipedia API), written in my own words. It covers her work only.
  - Every claim is from that page: rise with The Devil's Advocate, Mighty Joe Young and The Cider House Rules; first South African to win Best Actress, for Monster; Oscar nominations for North Country and Bombshell; praise for Young Adult and Tully; the action films; three Fast & Furious films; Denver and Delilah Productions (Dark Places, Long Shot).
- **Credits:** https://en.wikipedia.org/wiki/Charlize_Theron_filmography (wikitext via the API). Character names come from its film table.
  - **Networks and studios:** from each title's Wikipedia infobox, fetched in one API call.
    - Gringo: the infobox lists Amazon Studios and STX Entertainment (United States), so I used "Amazon Studios / STX Entertainment".
    - Dark Places: A24 is the US distributor (Mars Distribution in France).
    - The Last Face: Saban Films is the North American distributor. It premiered at Cannes in 2016 but opened in the US in June 2017. I used 2016, the year in the filmography.
    - Mad Max: Fury Road: Warner Bros. Pictures (international). Roadshow distributed it in Australia and New Zealand.
    - Monster: Newmarket Films (North America). Hancock: Sony Pictures Releasing.
  - **Left out:**
    - Voice roles: Kubo and the Two Strings, The Addams Family 1 and 2, Astro Boy
    - Cameos: Doctor Strange in the Multiverse of Madness
    - Hosting and one-episode TV: Saturday Night Live, The Orville, The Boys, RuPaul's Drag Race, The Studio, Robot Chicken, Home Movie: The Princess Bride
    - Not yet released: Tyrant (filming)
    - Producer-only: Mindhunter, Girlboss, Hyperdrive, Murder Mystery 1 and 2, Into the Fire
      - murder-mystery-2 is on the site, but she has no role in it (executive producer only).
    - To stay within 25: Arrested Development (5 episodes, 2005), The Life and Death of Peter Sellers (TV film, Emmy-nominated), A Million Ways to Die in the West, The Road, The Burning Plain, Sleepwalking, In the Valley of Elah, Æon Flux, The Cider House Rules, Mighty Joe Young and older films
- **Stylist: Leslie Fremar.** Pages I opened that name her:
  - Marie Claire, Apr 24 2026: "It's been a whirlwind week for Charlize Theron and her stylist, Leslie Fremar." This is the source in the JSON.
  - W, Apr 23 2026 (Apex day): "stylist Leslie Fremar took Theron back to all-black"
  - W, Aug 4 2026 (Seoul premiere): "Styled by Leslie Fremar"
  - Hello!, Aug 3 2026: "longtime stylist Leslie Fremar"
  - Tatler Asia, Aug 7 2026: "Working with longtime stylist Leslie Fremar"
  - PureWow (June 2025) and InStyle via AOL (May 2025) also credit her, per the helper.
  - No other clothing stylist turned up for 2024–2026. Hola names Adir Abergel, her hairstylist, who isn't relevant here.

## On-screen map

Every credit from 2015 on is listed. Per the brief, period, fantasy and action-costume wardrobes are rated low or none. I found no title with piece-level coverage of a modern-day wardrobe, so nothing is rated high or medium.

Costume designers mostly come from Rotten Tomatoes cast-and-crew pages, which I fetched with our User-Agent and which list "Costume Design". The exceptions are noted below.

- **Long Shot (low).** Mary E. Vogt, per a SyncOnSet interview (June 28 2019) and Rotten Tomatoes.
  - The interview says she dressed Charlotte Field after Queen Letizia and Queen Noor, but it names no brands.
  - TheWrap's review (the one article in the map) says "Charlotte lives in Chanel and Dolce & Gabbana". That names brands, not pieces.
  - Spotern has a Long Shot list, but it's banned and I didn't use it. I found nothing else naming pieces.
- **Bombshell (low).** Colleen Atwood, per Variety via Yahoo (Nov 26 2019). The slug matches Nicole Kidman's and Margot Robbie's maps.
  - A Yahoo story (original publisher not identified) appeared in search with a snippet saying Atwood "used a few Roland Mouret dresses" for Megyn Kelly and recreated others, such as the 2015 debate black sheath. It returned 404 when opened, so it isn't listed.
  - AwardsDaily: the red, white and blue opening dress was made for the film.
- **Atomic Blonde (low; 1989 Berlin, period).** Cindy Evans, per Refinery29 (July 30 2017).
  - Refinery29 names a Dior sweater, a Massimo Dutti coat, a Wolford skirt and Stuart Weitzman boots.
  - Fashionista's costume story is a known block and wasn't opened.
  - W's "Atomic Blonde wardrobe" story is about premiere looks, not the film, so it isn't listed.
- **The Old Guard (low).** Mary E. Vogt (Rotten Tomatoes). SyFy Wire's "Look of the Week" discusses Andy's wardrobe but names no brands, so it isn't listed.
- **Apex (none).** Margot Wilson, per her agency page (Camerons Management: "Most recently, Margot designed the Netflix feature Apex"). MovieMeter, in search results, also lists her.
  - Rotten Tomatoes doesn't list crew for Apex.
  - No wardrobe coverage turned up. Climbing.com's review mentions "a weathered Black Diamond helmet" without saying whose it is.
  - The Netflix Tudum articles cover stunts, not costumes.
- **The Last Face (none).** Diana Cilliers, from MovieMeter (seen in search results) only. That's doubtful; check it if the title matters.
- **Dark Places (none).** April Napier (Rotten Tomatoes).
- **Mad Max: Fury Road (none).** Jenny Beavan, per Interview Magazine.
- **The School for Good and Evil (none).** Renée Ehrlich Kalfus, per Netflix Tudum.
- **Others rated none:**
  - The Odyssey: Ellen Mirojnick
  - The Old Guard 2: Mary E. Vogt
  - Fast X and F9: Sanja Milkovic Hays
  - The Fate of the Furious: Marlene Stewart
  - The Huntsman: Winter's War: Colleen Atwood
  - Tully: Aieisha Li
  - Gringo: Donna Zakowska

## Off-screen map notes

Dates are taken from the article text, its publish date or its photo caption. "Last night" and "Saturday" are counted back from the publish date.

**2024–2025 (helper research, spot-checked):**
- **Oscars 2024 (unlikely).** Dior Haute Couture gown with Boucheron jewelry. Outlets disagree on the gown's color (silver, pink or white). The Boucheron collection name ("Quatre Radiant Edition") appears only in search snippets.
- **Critics Choice LGBTQ+ celebration, June 7 2024.** Bustle is the only source: Givenchy Fall/Winter 2024. The year is inferred from the publish date, and she was a presenter.
- **CTAOP Block Party, July 13 2024.** W says full Dior. WWD (via Yahoo AU) names "J'Adior slingbacks". No collection is named for the blazer, bra or skirt.
- **Into the Fire screening, Sept 9 2024.** W and WWD name Alexander McQueen for the denim shirt and trousers. The product names appear only in their shop boxes, which don't count as identifications.
- **Baby2Baby Gala, Nov 9 2024.** Confirmed by Schiaparelli's own page: Ready-to-Wear Spring Summer 2025. W's Dior gallery mislabels it 2025.
- **Jimmy Kimmel Live!, May 8 2025.** Oude Waag Fall 2025 and Anita Ko jewelry, from InStyle via AOL only. The date comes from a photo caption in a search snippet.
- **The Old Guard 2 press, June 23–25 2025:**
  - TODAY, June 23: The Zoe Report names a Dior pink shirt. Woman & Home names Bottega Veneta Blink sandals.
  - Watch What Happens Live, June 23: McQueen Spring 2025. Outlets disagree on whether it was a sweater and skirt or a mini dress.
  - Tonight Show, June 23: Givenchy by Sarah Burton. The Zoe Report says Spring 2025 and InStyle says Fall 2025. Burton's first Givenchy collection was Fall 2025, so The Zoe Report looks wrong.
  - The View, June 24: Bottega Veneta, including the Andiamo bag. W calls it a SoHo look.
  - Late Night, June 24: Chloé. The Zoe Report places it the day after the Tonight Show, and "Biba pumps" needs checking.
  - LA premiere, June 25: Givenchy Fall 2025 fishnet catsuit. The blazer and boots aren't branded.
- **Givenchy Spring/Summer 2026 show, Oct 3 2025.** People ties the jewel top to Sarah Burton. The white suit isn't explicitly branded, and the top may be runway-only.

**2026 (my research; I opened every listed page):**
- **Palm Royale season 2 finale event, Jan 15.** Givenchy graphic tee ("unravelled" print). The trousers and sneakers aren't branded. She attended in support of the cast, not as a cast member.
- **Apex press day, New York, Apr 22.** W says she wore five looks that day:
  - Alaïa halter top and skirt
  - Bottega Veneta set with an Intrecciato bag (subway promo)
  - Balmain quilted leather pants
  - Givenchy by Sarah Burton at the Tonight Show
  - Dior by Jonathan Anderson Fall 2026 suit at the premiere
- **Apex dates and shows:**
  - Tatler Asia ties the Balmain look to The View, but W doesn't name the show, and I didn't verify The View's date.
  - Marie Claire says seven outfits over 48 hours. It also mentions a Givenchy tuxedo shirt with barrel-leg pants and an Alexander McQueen LBD for Late Night with Seth Meyers. TheWrap says Late Night aired Thursday, Apr 23, so I left that one out.
  - The Drew Barrymore Show aired Tuesday, Apr 28, per search results, so its date is given as 2026-04. Tatler Asia: Saint Laurent white shirt and Givenchy T-bar sandals. Who What Wear UK (Apr 25) describes the "Saint Laurent Faille Overshirt" look without naming the show.
- **Apex premiere.** Cinemablend says she wore Dior Fine Jewelry "per People". I didn't use Hello!'s premiere story, which covers her children.
- **The Odyssey press tour:**
  - London premiere, July 6 (unlikely): Tatler Asia says the Givenchy velvet halter gown was custom. Cinemablend quotes Givenchy's Instagram: "white leather Bonbon gloves", which may be buyable. The red after-party version was custom, per W.
  - Paris photo call, July 7: Tom Ford by Haider Ackermann, with Anita Ko rings.
  - Paris, July 8: Chloé Pre-Fall 2026 jeans and cropped jacket, photographed leaving her hotel on the premiere day. I counted it as street style while working.
  - Paris premiere, July 8 (unlikely): Tatler Asia says Anderson reworked a Fall 2026 Dior runway design for her, and she wore Dior jewelry.
  - Good Morning America (date unknown, so given as 2026-07): Bottega Veneta shirt and trousers. Tatler Asia is the only source.
  - Beijing meet & greet, Thursday July 30: Givenchy Fall 2026 lace gown, per Hello! and Tatler Asia. Hello! says Tiffany & Co. jewelry "reportedly worth more than US$50,000".
  - Seoul press conference, Monday Aug 3: Tom Ford Fall 2026 glass-effect wrap skirt, striped shirt, "TF" tights and gloves.
- **Autumn 2026:**
  - Academy Museum Gala, Oct 17: W's gallery says "In Tom Ford by Haider Ackermann and Boucheron jewelry". No collection is named and nothing says it was custom, so "likely" is a guess.
  - amfAR Dallas, Oct 24: Givenchy Spring 2027 pants and tank top. She was honored.
  - Airbnb.org Gala, Oct 28: Hello! names a green Givenchy dress. A search snippet says Givenchy's Instagram also named "Boudoir Pompom sandals"; that's unverified.
  - Governors Awards, Nov 15: Tom Ford Spring 2027 runway, per W. Hello! names no brand.

## Left out

- **Dior Fall 2024 show, Brooklyn, Apr 15 2024:** nearly all coverage is about her daughter attending.
- **The Odyssey New York premiere, July 13 2026:** a custom Dior short suit, and the coverage (Hello!, Hola) centres on her daughters and on speculation about her body.
- **2024 Vanity Fair Oscar party:** W says only "in Dior".
- **Prelude to the Paris Olympics, July 2024:** a non-allowlisted outlet calls the Dior dress couture.
- **Netflix Upfront, May 2025:** the only source is a Hello! health-section story about an injury.
- **Dior Spring/Summer 2026 show, Oct 1 2025:** no article names her pieces as Dior. AOL's own piece calls the jacket custom.
- **CTAOP Block Party 2025:** no allowlisted source. SheKnows redirected to a paid bot gateway and wasn't followed.
- **2026 Block Party:** only a Hola photo caption mentions it.
- **Malibu Food & Wine opening night, Sept 18 2026:** she hosted it for CTAOP, but Hola's text names no brand for the white suit.
- **Dior Fall 2026 show, Mar 3 2026:** People (via AOL) gives no brands. Hola Spain says Anderson designed the cape after a 1983 couture piece. The AOL "Dior Cape" story returned 404.
- **2026 Winter Olympics opening ceremony, Feb 6:** the LBD isn't branded.
- **Milan, Feb 2026:** paparazzi street style with no brands.
- **The Odyssey China premiere:** custom Louis Vuitton.
- **Seoul premiere, Aug 4 2026:** custom Celine, per W and Tatler Asia. Left out to stay within 30, though the Celine sunglasses and boots might be buyable.
- **The Odyssey LA screening, Nov 2026:** no brands.

## Syndicated copies used (all found directly in search)

- People via Yahoo Malaysia: Oscars 2024
- People via AOL: Givenchy show, Oct 2025
- WWD via Yahoo AU: Block Party 2024; Into the Fire screening
- InStyle via AOL: Kimmel; WWHL; Tonight Show 2025; Givenchy show
- Harper's Bazaar via AOL: June 2025 New York press days
- Variety via Yahoo: Bombshell costume source

WWD and InStyle are known blocks on their own sites. These copies were found in search, not sought out after a refusal, but you may want to weigh them.

## Blocks and errors

- **Search filter refused:** the search tool refused to limit searches to elle.com, glamour.com, harpersbazaar.com, people.com, townandcountrymag.com, usmagazine.com, vanityfair.com and vogue.com ("not accessible to our user agent"). The helper hit this; none of those sites was fetched.
- **404s:**
  - aol.com …004600302 (Boucheron at the Oscars)
  - sg.news.yahoo.com …134515527
  - news.yahoo.com …173358321
  - aol.com …185207309 ($1,090 Dior pumps)
  - aol.com/articles/charlize-theron-layers-micro-miniskirt-052120804 (Dior cape)
  - yahoo.com …stilettos-spanx-push-bras-bombshell-130000893
  - yahoo.com …charlize-theron-nicole-kidman-margot-120000936
- **Rotten Tomatoes:** the pages for Apex, Dark Places and Mad Max loaded without crew names. The Last Face and Atomic Blonde slugs returned 404.
- **Known blocks:** not tried (wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com).
- **Outlets not on the source allowlist:** tatlerasia.com, hola.com, cinemablend.com and bustle.com are on it. climbing.com, synconset.com, cameronsmanagement.com.au and moviemeter.com are not; I used them only for costume-designer credits or context.
