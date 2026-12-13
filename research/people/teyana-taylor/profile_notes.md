# Teyana Taylor: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 16 credits and 3 stylist entries (she mostly styles herself, sometimes with Wayman + Micah; Ruth E. Carter for the 2025 Met Gala only)
- 12 on-screen titles: 0 high, 0 medium, 3 low, 9 none
- 30 off-screen appearances, 25 of them likely buyable

`node scripts/check-research.js research/people/teyana-taylor/profile.json` reports no issues. The checker doesn't look at the two maps, so I checked them with a short script:
- every kind is allowed
- every date is YYYY, YYYY-MM or YYYY-MM-DD and falls in 2024-01 or later
- each appearance has 1–3 articles
- every article domain is on the allowlist, apart from three pages on the brands' own sites (schiaparelli.com ×2, thombrowne.com)

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Teyana_Taylor (read through the Wikipedia API), in my own words. It covers:
  - the move from music and choreography into acting
  - her breakthrough in A Thousand and One (National Board of Review breakthrough award)
  - the Golden Globe win and Oscar nomination for One Battle After Another
  - All's Fair, Straw, The Rip and 72 Hours

  Personal-life sections were left out.
- **Credits:** the Film and Television tables on the same page (there is no separate filmography page). I read them from the page wikitext.
  - **Networks and studios:** taken from each title's Wikipedia infobox.
    - The Book of Clarence: TriStar Pictures, although release was through Sony Pictures Releasing.
    - Hit the Floor: BET (her 2018 season; VH1 aired 2013–2016).
    - Stomp the Yard: Homecoming: Sony Pictures Home Entertainment (direct-to-video).
    - A Thousand and One: Focus Features is the US distributor; Universal handled international.
  - **Years:**
    - The Book of Clarence is listed as 2023 (London Film Festival); its US release was January 2024.
    - Hit the Floor is "2018" because she was in only its final season.
  - **Left out:**
    - Reality, talk and competition shows: My Super Sweet 16, Teyana & Iman, We Got Love Teyana & Iman, The Masked Singer, Hip Hop Squares, Ridiculousness, America's Best Dance Crew (judge), SNL host 2026, and other talk-show appearances.
    - Voice roles: Entergalactic (2022) and Slime (TBA).
    - Cameo: Scary Movie (2026).
    - Short film: Cruel Summer (2012).
    - Director only: Get Lite (2027).
    - Minor films with no Wikipedia article, so no studio could be sourced: Gang of Roses II (2012), The Love Section (2013), Honey: Rise Up and Dance (2018, direct-to-video), The Trap (2019).
- **Stylists:**
  - **Teyana Taylor (styles herself).** W, Grammys interview (Feb 2 2026): "Acting as her own stylist, as has been the case throughout much of this awards season". W's Oscars article (Mar 15 2026) also says she has mostly styled herself, sometimes with Wayman and Micah.
  - **Wayman + Micah.**
    - W, Costume Designers Guild Awards (Feb 13 2026): "Working with stylist duo Wayman and Micah".
    - W, The Rip NY premiere (Jan 14 2026) also credits them.
    - Their full names (Wayman Bannerman and Micah McDonald) come from earlier research for Tessa Thompson. I didn't open a page that gives them for Teyana Taylor, so the JSON uses only the duo's name.
  - **Ruth E. Carter.** Good Morning America (May 6 2025): she "wore custom Marc Jacobs and was styled by two-time Academy Award-winning costume designer Ruth E. Carter". This was for the 2025 Met Gala only. Carter is a costume designer, not a regular stylist.
  - **Not listed:**
    - A search snippet from iol.co.za mentions Law Roach in a Golden Globes roundup, but it isn't clear who it refers to. I didn't open it.
    - A Gofugyourself snippet repeats the Wayman + Micah point (gossip blog, not used).

## On-screen map

Slug "alls-fair" matches the slug already used in `research/people/kim-kardashian/profile.json` and `on_screen.json`.

No title reached medium or high.

**Left off the map:**
- The Book of Clarence (2023): biblical period costume.
- The Breaks (2017): set in 1990. A minor recurring role, and I found no coverage.

**All's Fair (low).**
- Costume designer Paula Bradley, per The Zoe Report.
- The Zoe Report's season 2 piece quotes Bradley: Milan's wardrobe "leans heavily on Thom Browne with some vintage mixed in". It names no specific pieces.
- Every piece-level ID I found for Milan was on WornOnTV, which is banned, so none were used. WornOnTV lists Rick Owens pieces in 1x02, 1x03 and 1x05.
- The other All's Fair costume articles from Kim Kardashian's research (Coveteur and Soki Mak, Hello!, SI Lifestyle, The Zoe Report costume design) are about Kim and the other leads, not Milan.

**Coming 2 America (low).**
- Ruth E. Carter, per Rotten Tomatoes cast and crew.
- The one article is WWD (Booth Moore, Feb 25 2021), syndicated on Yahoo Life (original publisher: WWD). Carter says Taylor's bustier cage dress in a party scene was made by LA designer Laurel DeWitt. That piece is custom, not for sale.

**A Thousand and One (low).**
- Melissa Vargas, per Rotten Tomatoes. This is a period role (1994–2005), so it is rated low as asked.
- The only costume interview I found is on snobette.com, which is not on the allowlist. It names baggy Tommy Hilfiger jeans and Timberland boots as a favorite look, but the snippet doesn't say which character wore them. It isn't in the JSON.

**One Battle After Another (none).**
- Costume designer Colleen Atwood (MPA, CDG Awards winners, Feb 13 2026).
- I found no article identifying Perfidia's on-screen pieces. Interview Magazine (Chase Infiniti talking with Taylor) mentions shared boots and a leather jacket but no brands. An ELLE story (via AOL) mentions "baggy cargo pants and flannel sweater", also without brands.
- Variety's article on Atwood redirected to a bot paywall (tollbit), so I didn't read it. Vogue's Atwood piece is not reachable from here.

**The Rip (none).**
- Kelli Jones, per a What's on Netflix interview. That site is not on the allowlist, but it carries the costume designer's own words and is used only for her name.
- The interview names nothing Numa wears.

**Straw, 72 Hours, The After Party, Hit the Floor, Star, Brotherly Love (none).**
- No costume coverage found.
- Rotten Tomatoes lists no costume designer for Straw or 72 Hours. I didn't look further for the older titles.
- White Men Can't Jump (none): Neishea Lemle is listed as costume designer on Rotten Tomatoes. No article on Imani's wardrobe.

## Off-screen map

Each entry lists the pieces the articles name.

**Appearances left out:**
- Left out because her children are in the coverage:
  - 2026 Actor Awards: she walked with her daughter, and Marie Claire covers it.
  - The Critics Choice Celebration of Black Cinema: E! mentions her daughters.
- Left out to stay within 30 and to favor buyable looks (all custom or couture):
  - Golden Globes 2026 (custom Schiaparelli)
  - BAFTA 2026 (Burberry gown and archive Tiffany, Marie Claire)
  - Critics Choice Awards 2026 (custom Saint Laurent blazer)
  - Costume Designers Guild Awards 2026 (Tamara Ralph)
  - Santa Barbara Film Festival 2026 (Ashi Studio couture, Marie Claire)
  - Schiaparelli couture show, Jan 26 2026 (W)
  - Billboard Women in Music, Apr 29 2026 (Ashi Studio plus Christian Louboutin lace-up booties, E!)
  - BET Awards, Jun 28 2026 (Stéphane Rolland Haute Couture, W)
  - Academy Museum Gala, Oct 17 2026 (Schiaparelli couture, Bustle)
  - Met Gala 2025 (custom Marc Jacobs and Ruth E. Carter, David Yurman jewelry, GMA)
  - Met Gala 2024 (The Blonds)
  - All's Fair London premiere (Tamara Ralph)
  - All's Fair season 2 NYC premiere (Nicholas Oakwell Couture, via a Yahoo copy whose publisher I didn't confirm)
  - Governors Awards 2025 (Miss Sohee)
- Tonight Show, Jan 2026 (W): a Maximillian Raynor spring 2026 dress. Left out because the label is a small London designer and is unlikely to have a US-dollar store page.

**Appearances that need care:**
- **Chanel looks** (Chanel fall 2026 show, pre-Oscars dinner, Tribeca dinner and panel, Gotham Awards): marked likely because they are ready-to-wear runway pieces, not custom. Chanel sells ready-to-wear only in its boutiques, so product pages may have no online checkout.
- **Kimmel, OBAA New York premiere, OBAA LA premiere, VF Oscar Party 2025, CFDA 2024:** these rest mainly on E!'s gallery "Teyana Taylor Keeps Winning One Fashion Battle After Another".
  - Kimmel: E! says the show taped the day before the Dec 9 2025 Critics Choice event, so about Dec 8. I recorded "2025-12".
  - Pieces named:
    - Kimmel: Rabanne pantsuit
    - OBAA New York premiere: Helen Anthony three-piece
    - OBAA LA premiere: Marc Jacobs olive dress and platform boots
    - VF Oscar Party 2025: LaQuan Smith dress
    - CFDA 2024: LaQuan Smith cutout dress
- **Dates I left as a month:** OBAA London premiere, OBAA New York premiere, Saint Laurent spring 2026 show (Marie Claire says only "the September event"), Gotham Awards 2025 and ELLE Women in Hollywood 2025. The articles I opened don't give the exact day.
  - ELLE Women in Hollywood was probably Nov 17 2025, going by the AOL publish time.
- **Dates I took from the calendar, not from an article:** VF Oscar Party (2025-03-02) and CFDA 2024 (2024-10-28) are the known event dates. The OBAA LA premiere date (2025-09-08, TCL Chinese Theatre) comes from Wikipedia.
- **CFDA 2025 (host): marked unlikely**, because the looks were custom and couture Thom Browne (per thombrowne.com and Harper's Bazaar via AOL). Thom Browne's own page does name "4-bar platforms in black smooth calf leather", a regular stock shoe, so one piece may be buyable.
  - Date 2025-11-03 is from the AOL copy of Harper's Bazaar, published 00:55 UTC Nov 4, which says the show premieres "tomorrow, November 4". The event itself is Nov 3.
- **Oscars, Grammys, Met Gala 2026: unlikely** (custom Chanel, Tom Ford and Tom Ford). Tiffany & Co. jewelry is named at the Oscars and Grammys.
- **The Rip NY premiere: unlikely.** The dress is Ashi Studio (Marie Claire says it is from the Spring 2025 Couture collection). The jewelry is named only by brand (Spinelli Kilcollin, Repossi). A yournextshoes.com page names Aquazzura pumps, but that site isn't allowed.
- **Grammys after-party (Marie Claire): the best buyable look.** It names:
  - Saint Laurent spring 2026 Look 23 sheer trench
  - Saint Laurent brown sunglasses, $595
  - Saint Laurent Amalia pumps, $2,050
  - Tiffany & Co. Large Link earrings, $5,100

  The same article covers the Saint Laurent show in September 2025: a lettuce-green Fall 2025 Saint Laurent coat and Amalia pumps in chocolate brown.

**Syndicated copies used (each found directly in a search):**
- AOL, ELLE Women in Hollywood (Balmain hooded gold gown): original publisher ELLE.
- AOL, CFDA 2025: original publisher Harper's Bazaar.
- Yahoo, Balenciaga couture show 2024 (black sock boots) and King's Trust Gala 2024 (Marc Jacobs Kiki boots): original publisher Footwear News.
- Yahoo Canada, Thom Browne couture show 2024: original publisher WWD.
- Yahoo Life, Coming 2 America (on-screen): original publisher WWD.

## Sites that blocked me or that I skipped

- **Not reachable by the search tool** (refused for our user agent): vogue.com, harpersbazaar.com, elle.com, glamour.com, people.com, vanityfair.com, cosmopolitan.com, nytimes.com, thecut.com.
- **Variety:** redirected to tollbit (bot paywall). Not followed.
- **AOL:**
  - These returned 404: "A deep look at Teyana Taylor's 'museum'-level style" (aol.com/articles/deep-look-teyana-taylors-museum-153822336), the AOL Thom Browne skirt-suit story and the "leather-feather skirt" SNL story.
  - Other AOL pages loaded through curl with our own User-Agent.
- **Marie Claire:** WebFetch cut its pages short. I read them in full with curl using our own User-Agent (scripts/ua.js), as `_rules.md` allows.
- Known blocks not tried: wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com.

**Skipped because the source isn't allowed:**
- AOL copies of Reality Tea / TheFashionSpot stories: the Chanel PFW coat and the Colbert Phoebe Philo jacket with Khaite Bella boots.
- Yahoo copy of Red Carpet Fashion Awards: Cong Tri at the All's Fair LA premiere, which is covered instead by Marie Claire and E!.
- Tom & Lorenzo (Sacai at an OBAA NY screening; Colbert).
- WornOnTV (All's Fair).
- Not on the allowlist (not used): yournextshoes, fashionbombdaily, comicbasics, fictionhorizon, blackamericaweb, tvone, essence.com, dazeddigital.com, bet.com, thesource.com.
  - Essence and Dazed write their own identifications and could be worth adding to the allowlist.
  - Dazed covers a Tom Ford look at an All's Fair event; Essence covers the Straw premiere (velvet Schiaparelli gown).
- **Colbert's Late Show (Feb 25 2026):** a strongly buyable look (Phoebe Philo jacket, Khaite Bella boots, Schiaparelli Eyelash sunglasses). It is left out because only disallowed sites covered it in what I found.

## Doubtful points

- W's "style evolution" gallery (wmagazine.com/fashion/teyana-taylor-style-evolution-red-carpet-fashion, updated Mar 17 2026) is the only source for the Oscar Nominees Luncheon (Cong Tri) and Gotham Awards (Chanel) entries. It gives Feb 10 2026 for the luncheon but no date for the Gothams.
- The Schiaparelli TIME Women of the Year page I fetched with curl came back in the French-site layout, but the product text was in English. The All's Fair Paris page is cited at its /en/ URL. Its date reads "Tuesday, October 21st (Paris, FR)" with no year, and I took 2025 from context.
- The Kevin Hart roast is a live Netflix comedy special, not a red carpet. It is listed as kind "event". The Zoe Report names The Attico but no product name.
