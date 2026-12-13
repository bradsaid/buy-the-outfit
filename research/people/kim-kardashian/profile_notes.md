# Kim Kardashian: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 11 credits and 5 stylists (Law Roach, Soki Mak, Danielle Levi, David Friend, Jahleel Weaver)
- 4 on-screen titles: 1 high (All's Fair), 3 none (American Horror Story: Delicate, The Kardashians, Keeping Up with the Kardashians)
- 30 off-screen appearances, 9 of them likely buyable

`node scripts/check-research.js` reports no issues. The first run flagged "bio mentions personal life" because "divorce attorney" matched the checker's word list, so the bio now says "attorney Allura Grant". I also checked the maps by script: allowed kinds, dates from 2024 on, 1–3 articles per appearance, no more than 8 per title, no banned domains.

Pages were fetched with curl and our own User-Agent (`scripts/ua.js`). Every URL in the JSON was opened, either at that address or at the address it redirects to (Marie Claire adds a trailing slash, AOL adds `/articles/`, and thezoereport.com adds `www.`). Wikipedia was read through its API.

## Bio
- Written in my own words from the lead and the career section of https://en.wikipedia.org/wiki/Kim_Kardashian.
- It covers only her screen work, Skims and the 2015 Time 100. Nothing about relationships or family.

## Credits
- **Source:** https://en.wikipedia.org/wiki/List_of_Kim_Kardashian_performances (Film table, plus the "As herself" and "As an actress" TV tables).
- **Networks and studios:** each comes from the title's own Wikipedia infobox, all fetched in one API request.
  - **Deep in the Valley:** the infobox names no distributor, only the studio, Persistent Entertainment, so that is what I wrote.
  - **Disaster Movie and Temptation:** I used the US distributor, Lionsgate.
- **Years:**
  - Drop Dead Diva (4 episodes) and Beyond the Break (4 episodes) use her own years from the list, not the shows' full runs.
  - All's Fair is "2025–". Wikipedia: season 2 premiered 2026-11-04 and its finale aired 2026-12-02. I found no word on a season 3.
- **Ordered by start year, newest first.** That puts American Horror Story: Delicate (2023) ahead of The Kardashians (2022), and Keeping Up (2007) last.
- **Left out:**
  - Voice roles: PAW Patrol: The Movie, PAW Patrol: The Mighty Movie, Zoolander: Super Model, American Dad!
  - Cameos and appearances as herself: Ocean's 8, 30 Rock, How I Met Your Mother, 90210, 2 Broke Girls, Last Man Standing and others.
  - One-episode guest roles: CSI: NY. Hosting: SNL 2021.
  - Documentaries: The Justice Project, The First Step, This Is Paris, In Vogue: The 90s, Elizabeth Taylor: Rebel Superstar.
  - Smaller reality shows: Dash Dolls, Kourtney and Khloé Take the Hamptons, I Am Cait and others.
  - The Fifth Wheel: a Netflix film listed for 2027, still unreleased.
- **Reality shows:** The Kardashians, Keeping Up with the Kardashians and the two Kourtney and Kim shows are listed with role "Herself", as the brief allows.

## Stylists
1. **Law Roach:** her current red-carpet stylist since September 2026.
   - W (Sep 21 2026) says the Lucas Museum opening was the start of their partnership.
   - Hola (Oct 23 2026), W (Oct 28 and Nov 3 2026) and Hello (Nov 2026) say he styled the All's Fair season 2 press tour.
2. **Soki Mak:** styled the season 1 press tour (2025) and designs Allura's wardrobe on All's Fair.
   - Coveteur (Dec 1 2026), headline: "Soki Mak Is Kim Kardashian's Stylist".
   - Bustle (Nov 12 2025) credits her with the Rio premiere look.
   - In Complex (Feb 5 2026), Kim herself names Soki Mak as her stylist for the press tour.
3. **Danielle (Dani) Levi:** her longtime stylist.
   - Kim to Complex (Feb 2026): "I still collaborate with Dani [Levi] sometimes."
   - Marie Claire credits Levi with the 2024 Met Gala look.
   - W (Sep 2026): "Most recently she had worked with Danielle Levi." It is unclear how much Levi still does now that Roach has started.
4. **David Friend:** Kim to Complex (Feb 2026): "Now I have a new daily stylist… David Friend." He styles her everyday looks (he did the Aspen trip and the Complex cover shoot). I found no red-carpet credit for him.
5. **Jahleel Weaver:** Bustle says he styled the 2025 Met Gala look and her March 2025 Perfect Magazine cover. I found no other credit for him.

## On-screen map
- **All's Fair (high).**
  - **Costume design:**
    - Paula Bradley is the series costume designer. She is interviewed by TZR in Nov 2025 and Nov 2026.
    - Kim's own character wardrobe was put together by her stylist Soki Mak (TZR S2, Coveteur, Hypebae). Both are listed.
  - **Most of Allura's pieces are archival runway or vintage.** They come from Gaultier archive loans, Galliano for Dior, Donna Karan, Mugler, Cavalli and McQueen. Few will be buyable; the most likely exceptions are the Gucci G-string (S2) and the Hugo Boss suit.
  - **What the articles cover:**
    - Coveteur: McQueen SS2004, Galliano AW1996 and Margiela SS1994 suits in S2.
    - TZR S2: the Tiziana Roma Scorpion cape copies and the Gucci crystal G-string.
    - Hello (Nov 2025): a Valentino yellow strapless dress, a Gaultier coat and boots, a Galliano dress and a 1995 briefcase.
    - SI Lifestyle (Dec 2025): a Mugler blazer and skirt, a Cavalli animal print with Gucci boots, and a Hugo Boss pinstripe suit.
    - AOL (InStyle copy, Dec 2025): a 1989 Donna Karan suit.
    - The Star (Nov 2025): a Galliano for Dior dress worn in the auction-house scene, and Gaultier.
    - TZR costume interview and Hypebae: mostly general, with few specific pieces.
  - **Episode numbers are rarely given.** Most identifications come from Kim's Instagram carousels as the articles describe them.
  - **Possible conflict:** Hello spells the designer "John Paul Gaultier".
- **American Horror Story: Delicate (none).**
  - Costume designer: Jacqueline Demeterio (Television Academy page; the season won the 2024 Emmy for contemporary costumes).
  - I found no credible article naming a piece Siobhan wears.
  - E! (https://www.eonline.com/news/1393031/…) and TZR (https://www.thezoereport.com/culture/kim-kardashian-american-horror-story) appeared in search results describing her gothic set look. Neither names a brand, so neither is in the map.
- **The Kardashians and Keeping Up with the Kardashians (none).** Rated none and not mapped, as instructed: their outfits are from her private life.
- **Slugs:** none of these four titles is on the site yet. New slugs: `alls-fair`, `american-horror-story-delicate`, `the-kardashians`, `keeping-up-with-the-kardashians`.

## Off-screen map
### Buyability
Nine appearances are marked likely:
- Tonight Show 2024 (Grace Ling dress, Paris Texas mules)
- Tonight Show 2025 (Vex Clothing latex dress)
- Call Her Daddy (SKIMS Fits Everybody Cami in Onyx)
- NikeSKIMS library performance
- SKIMS LA pop-up
- SKIMS London party (Ludovic de Saint Sernin Mermaid Bi Dress)
- Gucci Cruise 2027 (Gucci sunglasses)
- Vanity Fair Oscar Party 2026
- Rome premiere (Christian Louboutin updated Pigalle pump)

Doubtful calls among them:
- **Vanity Fair 2026:** a gold gown "fresh off" Demna's Gucci Fall 2026 ready-to-wear runway. I marked it likely because it comes from a ready-to-wear collection, but I didn't check that it reached stores.
- **Rome premiere:** only the shoes are buyable. The gown is archival Saint Laurent couture, and sources disagree on its season: TZR and W say Fall 1998 couture, while InStyle (via AOL) and WWD (via Yahoo SG) say Fall 1986 couture.
- **Gucci Cruise:** Marie Claire names only the sunglasses (Gucci's "space age-inspired" style) and a fur collar.
- **NikeSKIMS library performance:**
  - Marie Claire calls the pantaboots part of the "Shine" edit, and her later look was "presumably" NikeSKIMS.
  - Bustle thinks the launch-dinner catsuit was custom, with similar separates sold. I marked the dinner unlikely.

### Dates
- **Academy Museum Gala 2026:** written as "2026-10". Coverage is dated Oct 18–19 and says "Saturday night", which would be Oct 17, but no page I opened states the date.
- **All's Fair S2 Rome photocall (Galia Lahav):** written as "2026-10"; no exact date given.
- **All's Fair S2 New York street style (Dolce & Gabbana fall 1997 crochet dress):** written as "2026-11".
  - W (Nov 4 2026) says she was "heading to promotional appearances" but gives no exact date.
  - The GMA appearance (Paco Rabanne spring 1989 couture) is in the same W article, dated "today", Nov 4.
- **Call Her Daddy:** 2025-10-15 is the day the episode came out. The taping date and place are not stated, so place is null.
- **All's Fair NY premiere 2025-10-28 (Saint Laurent fall 2003 fox-fur stole):** only one source, a paragraph in Bustle's Rio article.

### Syndicated copies
Each was found directly in a search. The original outlet is in parentheses.
- aol.com/articles/kim-kardashian-revives-millennial-night… (InStyle)
- aol.com/articles/kim-kardashian-covers-her-face… (InStyle)
- aol.com/articles/kim-kardashian-wows-figure-hugging… (InStyle)
- aol.com/articles/kim-kardashian-rocks-super-short… (InStyle)
- aol.com/lifestyle/kim-kardashian-literally-unrecognizable… (Harper's Bazaar)
- aol.com/articles/kim-kardashian-embodies-romance… (Harper's Bazaar)
- aol.com/articles/kim-kardashian-goes-glam-vintage… (People)
- aol.com/lifestyle/kim-kardashian-just-wore-3… (Elle)
- aol.com/articles/kim-kardashian-wears-icy-blue… (Elle)
- aol.com/articles/kim-kardashian-naomi-campbell-runway… (Elle)
- au.lifestyle.yahoo.com/kim-kardashian-melds-minimalism-cutouts… (WWD)
- yahoo.com/…/kim-kardashian-models-christian-louboutin… (Footwear News)
- sg.news.yahoo.com/kim-kardashian-kris-jenner-sport… (WWD). I read it to check the Rome gown's season but did not cite it in the JSON.
- thestar.com.my "Exposure is power?" (The New York Times, Nov 5 2025)

### Left out
**Private life** (following the extra instructions):
- Formula 1 races with Lewis Hamilton (Monaco Gucci thong dress; Singapore)
- the Broadway outing in vintage Dior (May 2026)
- her 45th and 46th birthday dinners (Paco Rabanne chainmail)
- the Bezos wedding in Venice
- the Aspen trip
- New Year's
- the Lewis Hamilton date night
- the Jan 2026 NikeSKIMS Rift outing in LA (Bustle calls it "off-duty")
- the Nov 2026 Dior red leather pants (Instagram Stories at home)

**No brand named in the coverage I could read:**
- the Graham Norton taping (Oct 2025, nude latex minidress)
- the Jimmy Kimmel taping (Oct 2026, peplum dress; reported only by comicbasics and fictionhorizon)
- the NikeSKIMS Shanghai event (Sep 2026, bronze catsuit)
- the Tom Brady roast (May 2024)
- the London after-party (Oct 2025)
- New York street style with fur stoles (Oct 2025, Harper's Bazaar via AOL)

**Left out for space or a weak ID:**
- Balenciaga fitting in pink pantaboots (Jul 8 2025)
- DVF Awards 2025 (Margiela couture)
- Margiela couture show (Jan 2024)
- Alaïa and Margiela SS26 shows (Oct 4 2025): the trench's maker isn't named in the copies I could read
- Paris night out in vintage Givenchy by McQueen (Oct 2025): it was a birthday party, so it's private
- Vanity Fair Oscar Party 2025 (white Balenciaga ball gown)

### Kind choices
- The podcast is filed under "talk show".
- The NikeSKIMS and SKIMS store events are "event".
- Walking the Balenciaga couture runway is "fashion show".

## Sites that blocked us or failed
- scmp.com (403, bot check): its All's Fair outfits article appeared in search, naming a Dior spring 2001 Galliano silk dress and coat. Not used.
- news.artnet.com (403): its article on the All's Fair wardrobe charity auction. Not used.
- Several aol.com URLs from search results returned 404: the pixie-cut pieces, kim-kylie-kris-grand-entrance, the sheer-top SKIMS visit, the Vanity Fair "8-inch heels" piece, retro bombshell, sheer pink top and pairs daring strapless. None are cited.
- The search tool refuses domain filters for vogue.com, elle.com, people.com, harpersbazaar.com, glamour.com and usmagazine.com. That is a limit of the search tool, not a block by those sites. I did not try those sites directly.
- I did not try wwd.com, footwearnews.com, instyle.com or parade.com (known blocks).
  - Copies of their stories are used only where they came up directly in a search.
  - I skipped an AOL copy of a Parade LACMA 2024 story (https://www.aol.com/kim-kardashian-stuns-skintight-dress-194231135.html). It names no brand anyway, so the LACMA entry cites Bustle (Gucci) only.

## Not allowlisted
Two cited domains are not in `data/source-allowlist.json`:
- **hypebae.com:** a fashion outlet. Used for one All's Fair map article and for the Academy Museum Gala 2026, which has no other source.
- **televisionacademy.com:** the Emmys site. Used only as the source for the AHS: Delicate costume designer.

If step 2 wants to source pieces from either, add it to the allowlist first. Every other cited domain is on the allowlist, or is aol.com or yahoo.com.
