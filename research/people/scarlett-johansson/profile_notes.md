# Scarlett Johansson: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Kate Young)
- 16 on-screen titles: 0 high, 0 medium, 0 low, 16 none
- 27 off-screen appearances, 18 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those with a script: kinds, date format, 2024-01 or later, 1–3 articles per appearance, and no banned or known-blocked domains. Every article host is on data/source-allowlist.json except schiaparelli.com, which is the brand's own page.

A helper covered off-screen appearances for 2024–2025, working to the same brief and rules. I did 2026, the bio, the credits, the stylist and the on-screen map. I re-opened three of the helper's pages myself (Schiaparelli's photocall page, The Zoe Report's Time100 Gala story, W's TIFF story) and they say what the helper reported.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Scarlett_Johansson (lead section via the Wikipedia API), in my own words. Every claim is from that lead: early recognition for Manny & Lo, The Horse Whisperer and Ghost World; Lost in Translation (BAFTA for Best Actress) and Girl with a Pearl Earring in 2003; Black Widow in eight MCU films from Iron Man 2 to Black Widow; simultaneous Oscar nominations for Marriage Story and Jojo Rabbit; the Tony for A View from the Bridge; films grossing over $15.4 billion (third-highest-grossing actor). No personal life.
- **Credits:** https://en.wikipedia.org/wiki/Scarlett_Johansson_on_screen_and_stage (wikitext via the API; "Scarlett Johansson filmography" redirects there). Character names come from its film table.
  - **Networks and studios:** each title's Wikipedia infobox, fetched in one API call. Where an infobox lists several distributors I used the US one:
    - Paper Tiger: Neon (US). Fly Me to the Moon: Sony Pictures Releasing and Apple Original Films (split release). Asteroid City and The Phoenician Scheme: Focus Features (US). My Mother's Wedding: Vertical (US). Lucy: Universal Pictures (international; EuropaCorp in France). Under the Skin: A24 (US). Vicky Cristina Barcelona: The Weinstein Company (North America). Match Point: DreamWorks Pictures (North America). Lost in Translation: Focus Features. Iron Man 2: Paramount Pictures (rights later moved to Disney).
  - **Years:** the filmography's years. My Mother's Wedding is listed as 2023 (TIFF premiere); it opened in the US on Aug 8 2025.
  - **Doubt:** Paper Tiger's character is "Hester Pearl" on Wikipedia (filmography and the film's own cast list) but "Linda Pearl" on Rotten Tomatoes. I used Hester Pearl.
  - **Left out:**
    - Voice roles: Her, The Jungle Book, Sing and Sing 2, Isle of Dogs, Transformers One, Sing: Thriller, Ray Gunn (2026, Venus Nova), Catching Fire: The Story of Anita Pallenberg, The SpongeBob SquarePants Movie
    - Directing only: Eleanor the Great (2025, her feature directing debut). She doesn't appear in it (Wikipedia cast list), so it has no on-screen entry.
    - Cameos and archive footage: Captain Marvel (uncredited), Thor: Ragnarok
    - TV: Saturday Night Live (seven-time host, 2006–2025), Robot Chicken (voices), The Client and Entourage (one episode each), StoryBots, HitRecord on TV, Marvel Studios: Assembled
    - Not yet released: The Exorcist: Martyrs (2027), Scapegoat, The Batman: Part II (2028)
    - To stay within 25: Chef, Hitchcock, We Bought a Zoo, He's Just Not That Into You, The Spirit, The Other Boleyn Girl, The Nanny Diaries, The Prestige, The Black Dahlia, Scoop, The Island, In Good Company, A Love Song for Bobby Long, Girl with a Pearl Earring, Ghost World, The Horse Whisperer and older films
- **Stylist: Kate Young.** Pages I opened that name her:
  - W, Sept 9 2025 (TIFF, Eleanor the Great): "Styled by Kate Young, Johansson slipped into a custom powder pink Valentino number for the occasion." This is the source in the JSON.
  - InStyle via Yahoo, Oct 11 2026 (BFI London Film Festival): "Johansson's stylist, Kate Young".
  - Hola (Spain), Oct 11 2026: "El look, firmado por la estilista Kate Young" (Paper Tiger, London).
  - Harper's Bazaar via AOL, Sept 23 2025 (Colbert): she and "her stylist Kate Young".
  - The helper also found her credited by W (July 2024, July 2025), The Zoe Report (Sept 2024), Marie Claire (Cannes and Seoul 2025), InStyle via AOL (June 2025) and Hola US (June 2025). No other clothing stylist turned up for 2024–2026. Hair: Renato Campora and David von Cannon; makeup: Hung Vanngo (not relevant here).

## On-screen map

Every credit from 2015 on is listed. Nothing is rated high, medium or low: I found no allowed article that names a piece she wears on screen in any of them.

- **Marriage Story (none).** The one fully modern-day lead role. Mark Bridges (Rotten Tomatoes). Deadline's Bridges interview (Yahoo copy, Nov 12 2019, opened) says only that Nicole goes "from the New Yorker" back to "her roots, as a California person"; no brands. Other wardrobe coverage is about Laura Dern's character or Johansson's own premiere looks.
- **Rough Night (none).** Modern-day. Leah Katznelson (Rotten Tomatoes). No wardrobe coverage found; results were premiere looks.
- **My Mother's Wedding (none).** Modern-day. Sinéad Kidao (Rotten Tomatoes; Deadline's first-look story also names her, seen in search). No wardrobe coverage found.
- **Jurassic World Rebirth (none).** Expedition gear. Sammy Sheldon Differ, per the MPA's interview with her (motionpictures.org, not on the allowlist; used only for the credit). It names no brands.
- **Fly Me to the Moon (none).** 1960s. Mary Zophres (Rotten Tomatoes). No article on the film's costumes turned up; coverage is of the Prada premiere looks.
- **Paper Tiger (none).** Set in 1986. Amy Roth (Rotten Tomatoes).
- **Asteroid City (none).** 1950s. Milena Canonero, per Focus Features' interview with her; it names nothing worn by Midge.
- **The Phoenician Scheme (none).** 1950s. Milena Canonero (Wikipedia: costume credit and her Seattle Film Critics nomination).
- **Hail, Caesar! (none).** 1950s. Mary Zophres (Wikipedia's costume design section).
- **Jojo Rabbit (none).** WWII. Mayes C. Rubeo (Rotten Tomatoes). The Hollywood Reporter's costume story is a known block and wasn't opened.
- **Black Widow (none).** Jany Temime (Rotten Tomatoes). Same slug and rating as Florence Pugh's map. Variety's costume story redirected to tollbit.variety.com (a bot paywall), so I didn't follow it.
- **Marvel ensemble films (none):** Avengers: Endgame, Avengers: Infinity War and Captain America: Civil War (Judianna Makovsky); Avengers: Age of Ultron (Alexandra Byrne). All from Rotten Tomatoes.
- **Ghost in the Shell (none).** Sci-fi. Kurt & Bart (Rotten Tomatoes).

Rotten Tomatoes pages were read with curl and our User-Agent. Its Hail, Caesar! slug returned 404, and its Asteroid City, Phoenician Scheme and Jurassic World Rebirth pages listed no costume designer.

## Off-screen map notes

Dates come from the article text, its publish date or its photo captions.

**2026 (my research; I opened every listed page):** her year was quiet (she was filming The Exorcist: Martyrs and The Batman: Part II), so there are only three appearances.
- **Paper Tiger, New York Film Festival opening night, Sept 25 (likely).** WWD via Yahoo: Prada, and "a Prada reedition 2005 Saffiano leather mini bag". Who What Wear (Sept 26) names the "Prada Re-Edition 2005 Re-Nylon and Saffiano Mini Bag ($1390)" in its text and a credit line. Grazia US names the Re-Edition 2005 Mini Bag. The grey dress is branded Prada by WWD but not named.
  - A Reality Tea story via Yahoo (not on the allowlist) calls the dress the Prada Stretch Kid Mohair Dress (about $3,200) and names Prada sandals and Kate Young. A theFashionSpot copy on Yahoo has the same "$3K Prada minidress" headline; I didn't open it. Step 3 may want a second source for the dress name.
  - Cultured confirms the date (Sept 25) and Alice Tully Hall but names no clothes.
- **Ray Gunn world premiere, BFI London Film Festival, Oct 10 (likely).** Hola: a red strapless dress from Hermès Resort 2027, red Manolo Blahnik "Leva" sandals and a Cece Jewellery pendant. InStyle via Yahoo: Hermès 2027 Resort, cherry-red sandals. Cinemablend: "resortwear from Hermès' recent collection".
- **Paper Tiger gala, BFI London Film Festival, Oct 10 (unlikely).** Custom Prada red georgette gown (Hola, InStyle via Yahoo, Cinemablend), with a Barron London necklace (Hola, Cinemablend) and a 20.18-carat Barron London ring (InStyle). Royal Festival Hall comes from Hello! US, which I opened but didn't list because it centres on a tattoo said to honour her daughter.

**2024–2025 (helper research):**
- **Fly Me to the Moon, July 2024:** the NYC premiere set was custom Prada (unlikely). The after-party Patou dress comes from People via Yahoo Canada only. Berlin: Erdem, with custom status not stated. Madrid: only the Prada sandals are branded.
- **Transformers One London premiere, Sept 19 2024:** custom Saint Laurent gown. Rated likely for the Saint Laurent Liza sandals and Jessica McCormack jewelry (Zoe Report).
- **LIVE with Kelly and Mark, Nov 26 2024:** only the Prada Galleria Saffiano bag is branded (Hello!).
- **SNL 50th Anniversary Special, 2025-02:** borderline. She attended as a six-time host, not as a spouse, but the helper couldn't confirm she was on air. Woman & Home (Feb 17 2025) gives no date or place, so the month only. The dress is a black Prada midi.
- **Oscars, Mar 2 2025:** she was a presenter. Archival Thierry Mugler couture and De Beers (unlikely).
- **Time100 Gala, Apr 24 2025:** she was a 2025 honoree. Tom Ford LBD and Roberto Coin; Harper's Bazaar names the Navarra collar.
- **Cannes, May 2025:**
  - The blue Prada gown: Marie Claire says "the May 19 premiere of Eleanor the Great", but InStyle and Harper's Bazaar say the Vie Privée premiere. Eleanor premiered May 20 per Wikipedia. The date is doubtful.
  - Eleanor the Great photocall, May 21: Prada pinstripe skirt suit, branded by W.
- **The Phoenician Scheme NY premiere, May 28 2025:** custom Saint Laurent.
- **Jurassic World Rebirth tour, June–July 2025:**
  - London photocall: June 16 per Schiaparelli, June 17 per InStyle. Schiaparelli SS25 RTW cardigan and mini skirt, with Nadine Aysoy earrings.
  - London premiere: custom Vivienne Westwood.
  - Berlin, June 18: Balmain Fall/Winter 2025–26.
  - NY premiere, June 23: Givenchy gown, then a Prada pink mini. The Zoe Report's "Spring '26" label looks wrong.
  - NY press day, June 25: Giuliva Heritage set (pants per InStyle, skirt per Woman & Home), Jessica McCormack Hex ring and Moonshine necklace, Paris Texas mules.
  - Shanghai: custom Prada and Chopard high jewelry.
  - Seoul photo call, July 1: Prada polka-dot shirt dress ($6,000 per Marie Claire) and Prada Saffiano slingback pumps. This is the strongest buyable lead.
  - Seoul premiere: Prada gown; "unlikely" is a guess.
- **Eleanor the Great tour, Sept 2025:**
  - TIFF premiere, Sept 8: custom Valentino.
  - Colbert, Sept 22: Balmain dress and belt.
  - CBS Mornings, Sept 23: the Dune London clutch and BaubleBar necklace are named only in a Who What Wear photo credit, and that article doesn't name the show.
  - Cinema Society screening, Sept 24: Chloé suit and David Webb pendant (InStyle via AOL). The venue comes from a Parade copy that wasn't used.

## Left out

- **White House Correspondents' Dinner, Apr 2024; AMNH Museum Gala, Dec 2024:** she attended as a spouse or guest.
- **SNL, Dec 21 2024 (Weekend Update cameo) and the SNL season 50 finale she hosted, May 17 2025:** no brands named (WWD via Yahoo; InStyle via AOL).
- **Tonight Show, July 2024:** Prada LBD only on Tom & Lorenzo (banned; not opened).
- **Tonight Show, June 2025; Eleanor the Great Cannes screening; Newport Beach Film Festival Honors, Oct 2025:** no brand in an allowed source.
- **2025 Emmys, Sept 14 2025:** custom Prada, and the only source found was Parade via AOL (Parade is a known block). It's also unclear she was there in a working capacity.
- **The Outset Total Clarity launch, Jan 16 2026:** her own brand's event, but no outlet names the dress maker. The InStyle copies on AOL returned 404, and theFashionSpot (known block) wasn't opened.
- **TODAY, Nov 5 2026 (Paper Tiger press, Al Roker's weather robe):** no outfit identification found.
- **Paper Tiger Cannes premiere, May 2026:** she didn't attend.
- **Met Gala, Golden Globes and Oscars 2026:** no evidence she attended.
- **Super Bowl LX ads (Ritz, Amazon Alexa), Feb 2026:** advertising, not appearances.
- **Prada Galleria campaign:** a 2023 campaign, out of range.

## Syndicated copies used (all found directly in search)

- WWD via Yahoo: NYFF 2026; Transformers One London 2024
- InStyle via Yahoo: BFI London 2026
- InStyle via AOL: Oscars 2025; Cannes 2025; JWR London photocall; JWR NY press day; Cinema Society screening 2025
- Harper's Bazaar via AOL: Cannes 2025 (Kate Young interview); Time100 2025; Colbert 2025; CBS Mornings 2025
- People via Yahoo Canada: Fly Me to the Moon premiere and after-party 2024

WWD and InStyle are known blocks on their own sites. These copies were found in search, not sought out after a refusal, but you may want to weigh them.

## Blocks, errors and pages I didn't use

- **Banned copy opened by mistake:** "Scarlett Johansson Keeps It Simple for 'Paper Tiger'" (yahoo.com …131357696) turned out to be a Red Carpet Fashion Awards story once opened. Nothing from it is used: not the Prada sandals, and not its Kate Young credit.
- **Not on the allowlist, not used:** Reality Tea via Yahoo (…064835012) and SheFinds via Yahoo (…014537899), both about NYFF 2026.
- **Variety:** the Black Widow costume story redirected to tollbit.variety.com (bot paywall). I didn't follow it.
- **404s:** AOL …180627510 and …170655562 (Outset launch), …235959893, …163144674 (knit LBD), plus the eleven AOL 404s in the helper's notes.
- **No 403 or 429 responses.**
- **Known blocks:** not tried (wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com).
- **Banned sites seen only in search results and not opened:** tomandlorenzo.com, justjared.com, wornontv.net, theimpression.com, a CelebMafia mirror.
- **Non-allowlisted outlets seen in search, not used:** comicbasics.com, fictionhorizon.com, netflixjunkie.com, realitytea.com, ibtimes.com.au, fashionsizzle.com.
