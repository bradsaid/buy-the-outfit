# Jean Smart: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist
- 12 on-screen titles: 0 high, 1 medium (Hacks), 11 none
- 8 off-screen appearances, 2 of them likely buyable

`node scripts/check-research.js` reports no issues. The first run flagged "bio mentions personal life": that was a false positive, because "Babylon" matches the script's `baby` pattern. I reworded the bio to name The Accountant instead.

That script doesn't check `on_screen_map` or `off_screen_map`, so I checked these separately:
- kinds and date format
- every date is 2024-01 or later
- each appearance has 1–3 articles
- URL format
- no banned or blocked domains

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Jean_Smart, written in my own words.
  - Breakthrough: Charlene in Designing Women.
  - Eight Primetime Emmys, credited to three roles: Lana Gardner (Frasier, guest), Regina Newly (Samantha Who?) and Deborah Vance (Hacks). Five of them are for Hacks (2021, 2022, 2024, 2025, 2026). The page says the total ties the record for acting Emmy wins.
  - Three Golden Globes and three Actor Awards.
  - Wikipedia spells the Samantha Who? character "Newly" in the filmography and "Newley" in the lead. The credits use "Regina Newly".
- **Credits:** https://en.wikipedia.org/wiki/Jean_Smart_filmography, for titles, years and roles.
  - Series years are her own run:
    - Dirty John "2018–2019": season 1 on Bravo only.
    - Legion "2017–2019": main cast in seasons 1–2, guest in season 3.
    - Girlfriends' Guide "2015–2016": recurring in season 2.
    - Fargo "2015": season 2.
    - 24 "2006–2007".
  - In `on_screen_map`, Girlfriends' Guide gets the show's full run (2014–2018).
  - Hacks ran 2021–2026: 5 seasons, last aired 2026-05-28 per its infobox.
- **Networks and studios:** taken from each title's Wikipedia infobox `network`, `channel` or `distributor` field. I pulled these in one Wikipedia API request with our User-Agent.
  - Senior Moment lists two distributors (Chicken Soup for the Soul Entertainment and Screen Media Films). I used "Screen Media Films".
  - Hope Springs: Sony Pictures Releasing (US).
  - Garden State: Fox Searchlight Pictures (US).
  - Sweet Home Alabama and Bringing Down the House: Buena Vista Pictures Distribution.
  - Youth in Revolt: Dimension Films. Its year is 2009 per the filmography (festival premiere); the US release was January 2010.
  - Wildflower: 2022 per the filmography (TIFF); the US release was March 2023.
- **Left out of credits:**
  - Voice roles: Kim Possible, Big Mouth, Static Shock, The Oblongs, Ghostwriter, Charlotte's Web (narrator), Balto III, Whisper of the Heart.
  - Uncredited parts: Life As We Know It, Miss Meadows.
  - Appearances as herself: SNL host (2024), The Studio (2025, one episode).
  - Short films: Too Good (2025), Getting Ed Laid.
  - **The Families Stone** (Searchlight, release 2027-11-19 per its infobox). The filmography lists her role as "TBA" and the film as in post-production. Add it in step 2 or later once the role is known.
  - Older or lesser roles, to stay within 25: The District, Hawaii Five-0, Center of the Universe, In-Laws, I Heart Huckabees, Snow Day, The Kid, Lucky You, Flashpoint, Guinevere and others.
- **Stylist: Micah Schifman.**
  - Source cited: Who What Wear, 2025 Emmys roundup (Sept 14, 2025): "WHO: Jean Smart WEAR: Rahaminov Diamonds earrings and rings STYLED BY: Micah Schifman".
  - **Other pages I opened that credit him:**
    - goldenglobes.com, 82nd Globes arrivals (Jan 5, 2025): "Stylist: Micah Schifman".
    - WWD via Yahoo, 2024 Emmys: "Micah Schifman styled her".
    - His agency page (theonly.agency/artists/micah-schifman) lists Jean Smart among his clients.
  - **2026:** no page I opened names a stylist for her 2026 looks. The 2026 Who What Wear roundups and E! give no styling credit for her.

## On-screen map

- **Hacks: medium.** Costume designer Kathleen Felix-Hager, for all five seasons.
  - Credible articles do name pieces, but only a few per article. Most of the deep season-5 coverage sits on sites that blocked me (see below).
  - **WWD via Yahoo (Apr 11, 2025), season 4:**
    - Alex Perry red dress (ep 1, neckline recut) and a vintage St. John red fur coat
    - Cinq à Sept embellished blazers
    - Oscar de la Renta floral silk blouse
    - Etro leopard-print blazer
    - Camilla silk kaftan (ep 2)
  - **TheWrap (Apr 25, 2025):** "bronzy Bagley Mishka [sic] suit with a custom-made sequined jacket", S4E4 "I Love LA". Three sets were made, so it's partly custom.
  - **The Art of Costume, S4 (June 17, 2025):** Alex Perry red dress, ep 1.
  - **Amy Odell, Back Row (Substack, May 29, 2024), interview with Felix-Hager, season 3:**
    - Vintage 1988 Bill Blass yellow dress from The RealReal, customized with horsehair and tulle (opening episodes)
    - Christopher John Rogers white bubble-skirt dress bought on Net-a-Porter, worn with custom black opera gloves (S3E8 photo shoot)
    - Back Row is a fashion journalist's newsletter on Substack. It's not on `data/source-allowlist.json`; the next step may need to add it, or skip it.
  - **The Art of Costume, S3 (Aug 23, 2024):** Bill Blass yellow dress.
  - **TheWrap, Art of Costume panel (May 25, 2022):** costume supervisor Karen Bellamy says a Deborah costume "was made by a company called Casablanca". No season is stated; it's likely the season-2 cruise look.
  - **PAPER (Aug 2, 2021), season 1:**
    - vintage Salvatore Ferragamo bomber jacket
    - "bedazzled" Jimmy Choo stilettos in the season-1 finale
  - **Not cited:**
    - AV Club finale interview (May 29, 2026): describes many season-5 pieces but names no brands.
    - Who What Wear podcast page (June 4, 2025): no pieces named.
    - "Meet Me at Crafty" Substack: no brands.
    - Most custom showpieces have no buyable equivalent: the season-5 "Queen of Hearts" playing-card gown and the Bob Mackie/Carol Burnett jumpsuit recreation (S5E9).
  - **Excluded as outfit-ID or shop sites:** Femestella's season-5 "where to get" guides and Seek (seek-shop.com / seekarchive.com). Their Cinq à Sept, Alice + Olivia, Camilla and Valentino IDs are not sourced to the production.
- **Babylon: none.** Costume designer Mary Zophres (Vogue Scandinavia).
  - It's a 1920s period film, and Smart's Elinor St. John wardrobe was all handmade.
  - The one article on her costumes is IndieWire's "Dressing to Be Seen" (Feb 2023). IndieWire blocked me (see below), so I didn't open its Yahoo copy.
- **Mare of Easttown: none.** Costume designer Meghan Kasperlik (The Art of Costume interview, Aug 2021).
  - Helen's wardrobe isn't described with any named pieces.
  - From search snippets: Smart suggested padding to give Helen a pear shape.
- **Watchmen: none.** Costume designers:
  - Meghan Kasperlik took over after the pilot (motionpictures.org, Nov 2019: "I came on after the pilot").
  - Sharen Davis did the pilot, per search snippets.
  - Laurie Blake first appears in episode 3. A search snippet says Kasperlik custom-designed all of Laurie's pantsuits, inspired by 1990s silhouettes. That snippet came from a Yahoo copy whose publisher I couldn't see, so I didn't open it. It may be Fashionista, a known block.
  - No named pieces.
- **Dirty John: none.** Costume designer Susie DeSanto, from Bravo's own video page and search snippets.
- **Girlfriends' Guide to Divorce: none.** Costume designer Cynthia Ann Summers (motionpictures.org, Feb 2016). The coverage is about Lisa Edelstein's Abby, not Smart's Katherine.
- **None, costume designer from the Rotten Tomatoes cast-and-crew pages:**
  - Senior Moment: Yasmine Mustaklim
  - Superintelligence: Louise Mingenbach
  - A Simple Favor: Renee Ehrlich Kalfus. Its coverage is all Blake Lively and Anna Kendrick.
  - Life Itself: Melissa Toth
  - The Accountant: Nancy Steiner
- **Wildflower: none.** Costume designer Debra LeClair, from the IMDb full-credits URL as seen in search results. I didn't open it. Some listings spell her name "LeClaire". Rotten Tomatoes lists no costume designer.
- **Skipped as period or stylized:**
  - Fargo season 2 (set in 1979)
  - Legion (stylized superhero series)
  - Babylon is kept, as requested, but rated none.
- **2025–2026 films and series:** none with a modern wardrobe apart from Hacks season 5.
  - The filmography lists a 2025 short (Too Good, as God), a cameo as herself in The Studio and narration for Charlotte's Web.
  - The Families Stone is a 2027 release.

## Off-screen map: points to check

Her red carpet is mostly custom or couture gowns (Christian Siriano, Laura Basci, Tony Ward) with Rahaminov high jewelry. That is why only 2 of the 8 appearances are rated likely buyable.

- **2026-09-14, 78th Emmys: likely buyable.**
  - Tadashi Shoji's own blog (Sep 14, 2026): "a custom version of the Benulo Pleated Embroidered Waist Gown (CJI26163L) by Tadashi Shoji". I marked it likely because the Benulo is a ready-to-wear style, but the gown she wore was a custom version, and I haven't checked whether the Benulo is still sold.
  - Glam: Saidian Vintage Jewels earrings (vintage) and a Rahaminov ring.
  - Hello! describes the gown but names no designer.
  - A Yahoo roundup credited to "FCCE Evergreen" also says Tadashi Shoji. That isn't a credible original outlet, so I didn't cite it.
- **2026-03-01, 32nd Actor Awards: unlikely buyable.**
  - E!: "Jean Smart in Laura Basci and Rahaminov Diamonds jewelry".
  - Town & Country via AOL: Rahaminov 18k white gold diamond bib necklace and ring.
  - Who What Wear: Rahaminov Diamonds jewelry.
  - The gown was two-tone: a champagne satin wrap top and a black skirt.
  - The trade site news.centurionjewelry.com also covers the Rahaminov pieces (34 ct necklace). I didn't cite it.
- **2026-01-11, 83rd Golden Globes: unlikely buyable.**
  - **Designer conflict:** W says "In Laura Basci and Rahaminov jewelry"; NZ Herald's Viva says "Jean Smart in Tony Ward". Women.com, from search snippets only, also says Laura Basci.
  - Tom & Lorenzo (banned; seen only as a search-result title, not opened) also says Tony Ward Couture.
  - A search summary mentioned a Tyler Ellis clutch, but I didn't see it on any page I opened.
  - The Town & Country Yahoo story on this look names no brands.
  - The official goldenglobes.com page for the 83rd Globes returned 404; only the 82nd page exists for her.
- **2026-01-04, 31st Critics' Choice Awards: unlikely buyable (vintage).**
  - E! gallery: "Jean Smart In Saidian Vintage Jewels".
  - A fashion blog, seen in search results, says "custom Louis Vuitton". I didn't cite it, and it's unconfirmed.
  - Date and venue come from the Wikipedia snippet in search results and the Boston Globe gallery URL.
- **2025-09-14, 77th Emmys: unlikely buyable.**
  - Who What Wear: Rahaminov earrings and rings, styled by Micah Schifman.
  - The Diamond Collective: Rahaminov 29.74 ct earrings with a "Christian Siriano gown".
  - Search snippets (Soap Central) call the emerald gown "bespoke". SheKnows and Wonderwall also credit Siriano; I didn't open either.
- **2025-06-08, Tony Awards: unlikely buyable.**
  - E!: "Jean Smart In Christian Siriano".
  - CNN, from a search snippet: "custom Christian Siriano black floor-length gown". I didn't open it because CNN returned 451 in another person's research.
  - The date is from CNN's dated URL (2025/06/09 roundup); the ceremony was the Sunday before. Treat the day as close but unchecked.
- **2025-01-05, 82nd Golden Globes: likely buyable.**
  - goldenglobes.com: "Gown: Rhea Costa, Clutch: Rodo, Jewelry: Rahaminov, Stylist: Micah Schifman".
  - Harper's Bazaar via Yahoo: "In Rhea Costa gown, Rahaminov jewelry, and carrying a Rodo clutch".
  - I marked it likely because Rhea Costa and Rodo sell ready-to-wear, but no page says whether the gown was custom.
- **2024-09-15, 76th Emmys: unlikely buyable.**
  - WWD via Yahoo: "navy strapless Laura Basci gown featuring a sheer black cape", silver heels, styled by Micah Schifman.
  - People via Yahoo: "custom couture gown by Laura Basci".
  - An AOL copy, seen in search results only and with no publisher shown, adds Rahaminov jewelry.
- **No outfit IDs found for these:**
  - SXSW Hacks S3 premiere (2024-03-09, Austin). An NBC caption mentions a blue sequin jacket, but no brand.
  - SNL season-50 premiere as host (2024-09-28): a pink suit, no brand.
  - SAG Awards 2025: she didn't attend; she was filming.
  - PaleyFest LA (2025-03-28) and the Hacks S4 FYC event (2025-04-07, DGA).
  - Hacks S5 premiere (2026-04-08, Los Angeles). One MSN video says "silver pantsuit"; that item centres on her personal life, so I didn't use it.
  - Jimmy Kimmel Live: a satin blue suit set. The only article that turned up names an Amazon lookalike, so I didn't use it.
- **Not opened, possible leads:**
  - AOL "Jean Smart, 74, Turns Heads in a Plunging Semi-Sheer Black Lace Gown": the Television Academy Hall of Fame, 2026-08-13, per a search summary. No publisher was visible and the headline style suggests Parade (403), so I left it alone.
  - A Roundabout Gala look (women.com snippet, date unknown).
- Personal-life coverage (her family, late husband, private outings, a boyfriend at the premiere) was excluded.

## Blocked or failed (not retried another way)

- **Bot paywall (tollbit redirect):**
  - deadline.com: Hacks season-5 costume interview, Aug 2026
  - indiewire.com: Hacks S3 Bill Blass dress
  - I didn't open their Yahoo copies or any other copy:
    - "From Vintage Levi's To Playing Cards" (Deadline)
    - "Yes, That Was a Real Bill Blass Dress" (IndieWire)
    - "Dressing to Be Seen" on Babylon (IndieWire)
    - The Bob Mackie jumpsuit piece (IndieWire)
    - "Lesbian Cruise Outfit Required Legal" (likely IndieWire)
- **403 Forbidden:**
  - tvinsider.com: Hacks S3 yellow dress. I didn't open the innovative-production.com repost of it either.
  - forbes.com: Hacks final-season design
- **Not tried, as known blocks:**
  - variety.com: the "Queen of Hearts" playing-card dress
  - hollywoodreporter.com, instyle.com, parade.com and fashionista.com
  - backstage.com: Hacks interview. It 403'd in an earlier person's research. I also skipped the innovative-production.com repost of it, and "creators.yahoo.com" (likely the Forbes writer's piece).
- **Search-tool domain errors:** vogue.com, elle.com, harpersbazaar.com, glamour.com, people.com, nytimes.com, thecut.com, townandcountrymag.com, vanityfair.com, cosmopolitan.com and usmagazine.com can't be used in the search tool's domain filter. I searched without a filter instead.
- **WWD copies:** wwd.com is a known block (402), but I used two WWD stories syndicated on Yahoo that turned up directly in search, as the Meryl Streep research did: Hacks S4 costumes and 2024 Emmys winners. Remove them if WWD copies should count as "refused".
- **Excluded as outfit-ID, shop or banned sites:**
  - WornOnTV, Spotern, ShopYourTV and Tom & Lorenzo: titles seen in search results only; none opened.
  - Femestella, Seek, and replica-jacket shops
  - CelebMafia/Just Jared: not seen
  - Low-quality sites: el-balad.com, li-studios.com, edvigo.com and soapcentral.com
