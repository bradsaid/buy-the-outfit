# Zoey Deutch: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Emma Jade Morrison)
- 16 on-screen titles: 1 medium (Voicemails for Isabelle), 1 low (Not Okay), 14 none
- 13 off-screen appearances, 6 of them likely buyable

`node scripts/check-research.js research/people/zoey-deutch/profile.json` reports no issues. That script doesn't check the two maps, so I checked them separately for: allowed kinds, date format (all 2025 or later), 1–3 articles per appearance, at most 8 per title, and no banned domains.

How pages were read:
- Wikipedia via `action=raw` with our User-Agent.
- Rotten Tomatoes cast-and-crew pages, Marie Claire, Who What Wear, Nylon, The Zoe Report, W, Hello!, TheWrap and Harper's Bazaar Arabia with curl and our User-Agent (`scripts/ua.js`). WebFetch cut Marie Claire short.
- Everything else with WebFetch.

## Sites that blocked us
- **Refused by the search tool's domain filter** ("not accessible to our user agent"): vogue.com, elle.com, glamour.com, harpersbazaar.com, instyle.com, people.com, usmagazine.com, thecut.com. I didn't fetch these sites.
- **fashionista.com:** 403. This is the Not Okay costume article.
- **altpress.com:** 403. This is the Alana Morshead interview.
- **hollywoodreporter.com:** answers with a 307 to `tollbit.hollywoodreporter.com`, a bot paywall. I didn't follow it.
- **instyle.com:** 402 to curl.
- **wwd.com and footwearnews.com:** not tried, as instructed.
- **Removed copies (404):** two AOL syndicated copies (the ELLE Longchamp dinner story and an AOL LACMA story) and the Yahoo copy of the Fashionista article.
- **models.com:** asks for a login.

## Bio and credits
- **Sources:**
  - Bio: https://en.wikipedia.org/wiki/Zoey_Deutch (career section and awards table).
  - Credits: the filmography tables on the same page. There is no separate filmography page.
- **Network or studio:** for each credit, taken from the distributor or network field in that title's own Wikipedia infobox, read through the raw wikitext. Where the infobox lists more than one:
  - Something from Tiffany's: Amazon Studios via Prime Video.
  - Not Okay: Searchlight Pictures, released on Hulu.
  - Nouvelle Vague: Netflix (US); ARP Sélection in France.
  - Anniversary: Lionsgate; Roadside Attractions is also listed.
  - The Professor: Saban Films; DirecTV Cinema is also listed.
  - The Disaster Artist, Beautiful Creatures and The Outfit: the US distributor (A24, Warner Bros. Pictures and Focus Features).
- **Years** follow the Wikipedia list, which uses festival years. US releases came later for:
  - Buffaloed: listed 2019, US release Feb 2020.
  - Flower: listed 2017, US release Mar 2018.
  - The Professor: listed 2018, US release May 2019.
- **Left out:**
  - Voice roles: Minions & Monsters, Invincible, Fairfax.
  - A deleted scene: The Amazing Spider-Man.
  - A short film: Of Dogs and Men.
  - Appearances as herself: Ben Platt Live, Under the Gunn.
  - Single episodes: NCIS, Criminal Minds: Suspect Behavior, Home Movie: The Princess Bride.
  - An unaired pilot: Hallelujah.
  - Switched at Birth (2 episodes).
  - Mayor Cupcake.
  - The 99'ers (2027, in post-production).
  - Good Kids, Vincent N Roxxy and The Year of Spectacular Men, to stay at 25.

## Stylist
- **Emma Jade Morrison:** the only current stylist I could confirm. Who What Wear's 2026 Spirit Awards gallery (published 15 Feb 2026) reads "WEAR: Valentino S/S 26 dress / STYLED BY: Emma Jade Morrison". This is a single source. No other page I opened names her, and no 2025 page names any stylist.
- **Elizabeth Stewart:** dressed her through the 2022 Not Okay press tour (W Magazine, https://www.wmagazine.com/fashion/zoey-deutch-not-okay-press-tour-style). Nothing I found ties her to 2025–2026, so I left her out of the JSON.

## On-screen map
Every title is new to the site, so the slugs are new. "anniversary" and "flower" are generic; use "anniversary-2025" or "flower-2017" if they collide.

**Voicemails for Isabelle (medium)**
- **Harper's Bazaar Malaysia** names 5 pieces:
  - STAUD Lucca mini dress (red, tomato print)
  - Polo Ralph Lauren nautical-motif minidress
  - The North Face 1996 Retro Nuptse jacket
  - Réalisation Par The Devon (70s Floral) and The Isabeli (spelled "Isabelli" in the body)

  The article notes that some colorways are sold out. harpersbazaar.my is not on the allowlist (only harpersbazaar.com is).
- **The WWD interview with costume designer Carla Hetland:** https://wwd.com/pop-culture/culture-news/voicemails-for-isabelle-zoey-deutch-style-netflix-1239034572/
  - I did not open it.
  - Her agency reposts the text at https://innovative-production.com/production/production-headlines/carla-hetland-wwd-vfi/. I opened that page and used it only as `costume_source`, not as an article.
  - It names: a color-blocked North Face puffer, a floral Reformation dress, a "No Doubt" T-shirt with Levi's cut-offs, the Retrofete "Corralee" dress (wedding scene), "a few Doen dresses", green Adidas Gazelle Indoor sneakers and a coral Retrofete dress. It also says Deutch has 30 costume changes.
  - It's a copy of a wwd.com story, so please decide whether it can be used.

**Gail Daughtry and the Celebrity Sex Pass:** Bryn Carter is **doubtful**. I read the name from the Mongrel Media press kit PDF. The PDF's text extracts the credit labels and the names as separate runs, so I matched them by order: after the co-executive producers, the remaining labels are DP, Production Designer, Editor, Costume Designer, Music and Casting, and the remaining names are Kevin Atkinson, Justin Lieb, John Daigle, Bryn Carter, Craig Wedren and Jeanne McCarthy. Please check against the film's credits. I found no wardrobe coverage.

**Something from Tiffany's:** Alana Morshead is **doubtful**. It comes from a search snippet of her Alternative Press interview, which calls it "a movie on Amazon coming out in December"; the page itself gave a 403. All the coverage I found is about her premiere and press looks, not Rachel's on-screen wardrobe.

**Flower:** Michelle Thompson is **doubtful**. It comes from a search snippet of a Yahoo article ("How a Bunch of Guys Made a Movie About Teenage Female Sexuality"), which I did not open.

**Not Okay (low)**
- Costume designer Sarah Laux comes from Rotten Tomatoes.
- The Costume Designers Guild page is an excerpt of the Fashionista feature. It names "a blue floral Reformation dress" (in the faked Paris trip) and a red beret.
- Search snippets of the Fashionista original (403) also mention a Shein argyle sweater, Urban Outfitters flares, Steve Madden platform slides and a Prada bag.
- Not used:
  - ET's "Shop 10 pieces inspired by" (lookalikes).
  - Nylon's BonBonWhims article, which only says "pieces similar to".

**The Politician (none)**
- Claire Parkinson dressed Deutch, according to W. Lou Eyrich dressed Paltrow's and Lange's characters.
- W, Bustle and Who What Wear describe Infinity's look, but none of them names a piece she wears.

**Other costume designers:** from Rotten Tomatoes cast-and-crew pages, except Juror #2.
- Anniversary: Lorna Marie Mugan
- Zombieland: Double Tap: Christine Wada
- Set It Up: Rebecca Hofherr
- Before I Fall: Eilidh McAllister
- Why Him?: Leesa Evans
- Dirty Grandpa: Christie Wittenborn
- Juror #2: Deborah Hopper, from her Wikipedia filmography.

**No costume designer found:** The Threesome, Buffaloed and The Professor (none on Rotten Tomatoes). I searched once each for The Threesome and Buffaloed, and not at all for The Professor beyond Rotten Tomatoes.

**Coverage "none" is based on one search** for each of these: Zombieland (Madison), Set It Up, Before I Fall, Juror #2, Gail Daughtry, Anniversary, The Threesome and Buffaloed. Set It Up's only wardrobe article (Vulture, seen only on mirror sites) covers Lucy Liu, not Harper.

**Skipped as period wardrobe:**
- Nouvelle Vague (1959 Paris). Netflix Tudum says the costume team was led by Pascaline Chavanne and worked with Chanel; Rotten Tomatoes lists Elsa Capus.
- The Outfit (1956).
- Rebel in the Rye (1940s).
- Everybody Wants Some!! (1980).
- The Disaster Artist (set 1998–2003, small role).

Vampire Academy, Beautiful Creatures, Ringer and The Suite Life on Deck are before 2015.

## Off-screen map
What the articles name:

**2026-10-17, Academy Museum Gala:** "textured Prada gown … floor-length, long-sleeve column dress" (Zoe Report, which also gives the date). Likely custom.

**2026-10-05, Zimmermann SS27 show:**
- The Zoe Report gives the date: Monday, Oct. 5, at Le Carreau du Temple.
- Nylon names the Zimmermann "Cloud 91 clutch".
- The dress is described but has no brand in the text: Nylon calls it a white long-sleeve silk maxi with black diamond panels, and Marie Claire and the Zoe Report call it a turtleneck maxi.

**2026-06-28, Minions & Monsters LA premiere (Dolby Theatre):** CinemaBlend is the only source that names Prada for the yellow gown.

**2026-06-11, Voicemails for Isabelle press tour, NYC:** High Sport grape cardigan and tomato-red trousers, Gianvito Rossi heeled flip-flops (Marie Claire).

**2026-06-10, Tribeca premiere of Gail Daughtry:**
- Who What Wear: long black Dries Van Noten dress and a Tiffany & Co. Elsa Peretti Bean necklace, photographed "while headed to the premiere."
- The June 10 date comes from The Playlist search snippets; I didn't open the page.

**2026-02-15, Spirit Awards:** Valentino S/S 26 dress (Who What Wear).

**2026-01, Sundance:**
- Proenza Schouler cinnamon-brown floor-length knit dress (Zoe Report, and Harper's Bazaar Arabia, which is not on the allowlist).
- Neither article names the event. Gail Daughtry premiered there on Jan 25, according to search snippets.

**2026-01-11, Golden Globes:**
- Prada white silk georgette plissé gown with a black beaded peplum (TheWrap).
- W and Hello! add Boucheron jewelry; Nylon says she wore no necklace.

**2025-10, Academy Museum Gala:** Zac Posen plunging red ballgown (Marie Claire). The exact day isn't on the page.

**2025-05, Cannes photocall:**
- Custom Chanel inspired by a 1956 Chanel dress (Marie Claire, Zoe Report). Marie Claire says it was the photocall, not the May 17 premiere. No exact day.
- Her premiere gown (white Chanel, per search snippets from non-allowlisted sites) was not added.

**2025-03, Vanity Fair Oscar Party:** Nylon: "In Tamara Ralph Couture and Marco Bicego jewelry". That caption follows her name in the page text, and other captions on the page follow the same pattern. The page doesn't give the day.

**2025-03, Le Grand Dîner du Louvre:** Giambattista Valli Fall 2024 couture (Marie Claire). No day given.

**2025, Longchamp Le Roseau garden-party dinner** (The Foundry, Long Island City):
- She co-hosted. According to Hollywood Reporter search snippets she wore head-to-toe Longchamp: khaki leather safari jacket, sleeveless top, skirt and black leather Roseau ballerina flats.
- THR is behind a bot paywall and ELLE's copy (on AOL) is gone.
- The month isn't confirmed: "fresh off her Broadway debut" and a URL slug saying "nyfw 2025" suggest February 2025.

## Leads not used
These had no credible, allowlisted source naming pieces:

**From non-allowlisted or banned sites:**
- **2026-06-15 Today show:** Your Next Shoes, a shoe blog, names an Almada ivory satin slip dress, Gianvito Rossi "Ribbon" sandals and a black Alaïa bag.
- **June 2026 Empire State Building promo for Gail Daughtry:** only Tom & Lorenzo (banned) names pieces: a Lii white sleeveless mini dress and Gianvito Rossi mules.
- **2026-05-26 Longchamp x Jeremy Scott party, SoHo:** Fashion Week Daily, Purepeople and W confirm she attended. Pieces are named only by RealityTea and Tom & Lorenzo: a Longchamp tweed skirt suit, Jimmy Choo mules and a Le Pliage Xtra M.
- **2025 NYFF Nouvelle Vague premiere:** Brandon Maxwell, from a Ground News headline only.
- **2025-09-03 The Threesome premiere at Metrograph:** Loewe, from Tom & Lorenzo only.
- **2025-10-21 Anniversary NY premiere:** Courrèges, from a CelebMafia mirror only.
- **2024-10-15 CBS Mornings:** Oscar de la Renta, from Tom & Lorenzo only.

**Pages that name no pieces:**
- 2026 Vanity Fair party (Nylon names only Boucheron jewelry)
- 2025 Governors Awards
- 2025 American French Film Festival screening (Hello!)
- Chloé FW25 (ELLE)
- Prada FW26 in Milan (Nylon gallery)
- Longchamp SS27 event, Nov 2026 (Nylon)
- Tiffany South Coast Plaza opening, Sept 2026 (W: "wore Tiffany jewels")

**Left out on purpose:**
- Coachella 2025 (W), because it was personal leisure.
- The 2023 Chanel Tribeca dinner, which is before 2024.

**2024 is thin.** I found no allowlisted page naming her pieces for the Juror #2 AFI Fest premiere (2024-10-27) or the Our Town opening night (Oct 2024).
