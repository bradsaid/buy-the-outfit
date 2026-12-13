# Nicole Kidman: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Jason Bolden)
- 15 on-screen titles: 1 high, 2 medium, 6 low, 6 none
- 30 off-screen appearances, 18 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those with a script: kinds, date format, 2024-01 or later, 1–3 articles per appearance, at most 8 articles per title, and no banned or known-blocked domains. Part of the research was split across three parallel helpers (on-screen titles A, off-screen 2024–Mar 2025, off-screen Apr 2025–now), each working to the same brief and rules. I checked their output, spot-checked several of their pages, and trimmed the combined list to 30.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Nicole_Kidman (lead section via the Wikipedia API), written in my own words. It covers her work only.
  - Every claim is from that page: breakthrough with Dead Calm and Bangkok Hilton (1989); prominence with Days of Thunder, To Die For, Eyes Wide Shut; The Others as a commercial hit; Best Actress Oscar for Virginia Woolf in The Hours; Oscar nominations for Moulin Rouge!, Rabbit Hole, Lion, Being the Ricardos; the Volpi Cup for Babygirl; Primetime Emmys for Big Little Lies (Outstanding Limited Series, as producer, and Outstanding Lead Actress); the later TV series.
  - The bio says "won the Volpi Cup for Best Actress at the 2024 Venice Film Festival" without naming Babygirl, because the checker's personal-life filter matches "baby" inside "Babygirl" and fails the bio.
- **Credits:** https://en.wikipedia.org/wiki/Nicole_Kidman_on_screen_and_stage (the old "Nicole Kidman filmography" title now redirects there). Character names come from its film and TV tables.
  - **Networks and studios:** from each title's Wikipedia infobox, fetched in one API call (no rate limiting this time).
    - The Others: Dimension Films is the US distributor in the infobox.
    - Lion: the infobox lists only the Australian (Transmission Films) and UK distributors. I used The Weinstein Company, which the same infobox lists first among production companies.
    - To Die For: Sony Pictures Releasing (North America). Dead Calm: Roadshow Films. The Hours: Paramount Pictures (North America).
    - Margo's Got Money Troubles: the infobox says "Apple TV" (the service's current name). The Morning Show on the site uses "Apple TV+"; change it if you want them to match.
  - **Big Little Lies:** the infobox now says "last_aired: present" (a third season was announced), but nothing has aired since 2019. I kept "2017–2019" to match the site's title page and slug.
  - **Practical Magic 2:** released 2026-09-10 in the US (London premiere 2026-08-26), per its infobox.
  - **Margo's Got Money Troubles:** 4 episodes as Linda "Lace" Sawkins. Included as a recurring role.
  - **Left out:**
    - Voice roles: Spellbound (2024), The Guardian Brothers (2017)
    - Producer-only: Love & Death, The Last Anniversary
    - Herself or one-episode: Sesame Street, Hello Ladies: The Movie, Roar (one episode of an anthology)
    - Not yet released: The Young People (film, post-production), Discretion (series)
    - To stay within 25: Aquaman and the Lost Kingdom, The Killing of a Sacred Deer, The Beguiled, Boy Erased, The Goldfinch, The Upside, Top of the Lake: China Girl, Faraway Downs, Paddington, Grace of Monaco, Rabbit Hole, Cold Mountain, Eyes Wide Shut, Days of Thunder, Far and Away, Batman Forever and others
- **Stylist: Jason Bolden.** Pages I or a helper opened that name him:
  - W, March 4 2026 (Scarpetta premiere): "Styled by Jason Bolden, the actor wore a monochrome Chanel ensemble". This is the source in the JSON; I opened it myself.
  - W, Sept 2024 (The Perfect Couple UK premiere) and W, Jan 2025 (Palm Springs, Loewe)
  - Hello!, Aug 2024 (Venice boat arrival, Schiaparelli) and Hello!, Feb 2025
  - Hello!, May 17 2025 (Nine Perfect Strangers S2 premiere, Tom Ford)
  - Roberto Coin's own page, Aug 11 2026 (Lioness S3 premiere, July 29 2026)
  - Search results (not opened) also credit him for Met Gala 2026 (Elle Singapore), the 2026 Oscars (Vogue Korea) and the Erdem look in Sydney. No other stylist turned up for 2024–2026.
  - Marie Claire's April 2026 Chanel Cruise piece reportedly says Bolden "likely" helped; it's hedged, so not used.

## On-screen map

Coverage ratings, as I applied them:
- **high/medium:** credible articles name specific pieces she wears on screen.
- **low:** credible coverage discusses her wardrobe (designer interviews, brand-level mentions) but names few or no specific pieces, or the named pieces are vintage.
- **none:** no piece-level documentation, and the wardrobe was largely made, thrifted or unremarked.

Titles in the map:
- **The Undoing (high).** Signe Sejlund (The Zoe Report, Dec 1 2020).
  - The Zoe Report: 3.1 Phillip Lim burgundy coats, The Row camel pencil skirts, Bottega Veneta silk crepe dresses, Rebecca Elbek Scarab, Owl and Nomad rings and "Secret Woman" earrings. Its "get the look" boxes are lookalikes, not on-screen pieces.
  - E! Online gallery (Feb 24 2021): Max Mara crimson coat (lengthened by the costume team), Etro floral trench (episode 5), The Row dark-teal coat. The green hooded look was custom.
  - JCK (Amy Elliott, Dec 3 2020): the four Rebecca Elbek pieces.
  - NZ Herald Viva (Caroline Leaper, Oct 29 2020): Givenchy resort 2019 pleated metallic gown (school gala). nzherald.co.nz isn't on the source allowlist; add it if the next step uses it.
  - Bustle (Dec 1 2020): 3.1 Phillip Lim red belted coat.
  - Several coats were made or altered for the show, and the 2018–2019 retail pieces are probably sold out.
  - Vogue Singapore's Rebecca Elbek story returned 403. The Golden Globes interview (goldenglobes.com/?p=97649, where Sejlund names Max Mara and Cartier) returned 404.
- **Babygirl (medium).** Kurt Swanson and Bart Mueller ("Kurt and Bart"), per Refinery29.
  - Refinery29 names about 9 pieces: Max Mara wool-cashmere coat, Giorgio Armani bodycon dress, Khaite coat, Etro blouse, Valentino stilettos, Zuhair Murad velvet gown, Jason Wu pussy-bow blouse, Journelle cami, Saint Laurent top.
  - InStore (Oct 13 2024): Monica Rich Kosann Mini Compass and Anna Locket necklace, Points North drop earrings.
  - The Diamond Collective (Jan 2025): the Monica Rich Kosann compass necklace.
  - Grazia: on-set photos (Max Mara camel coat, Valentino Garavani Moon hobo bag). It doesn't confirm they're in the finished film.
  - Flare (fashionmagazine.com) returned 403.
- **Expats (medium, borderline).** Malgosia Turzanska (W, Feb 2024). Only one article, but it names six of Margaret's pieces: Cefinn shirts and shirt dresses, Loewe tote, Monse emerald gown, custom-dyed Everlane top, Stella McCartney navy dress, Agua by Agua Bendita maxi dress. Could fairly be "low". Backstage's designer interview returned 403; The Contending's Turzanska interview is about Hamnet and has nothing on Expats.
- **Scarpetta (low).** Ane Crabtree (Motion Picture Association interview, Apr 2 2026). The interview names no brands; Kay's modern trench has a custom "blood" lining. WornOnTV (banned) identifies Madewell and Nili Lotan pieces, so the wardrobe is at least partly retail, but no credible outlet names any piece.
- **Margo's Got Money Troubles (low).** Mirren Gordon-Crozier (W, May 6 2026).
  - TheWrap (Aug 12 2026): "vintage Dolce & Gabbana acid yellow and black tiger-print dress" on Lace.
  - W: "This one is Thierry Mugler" for a pictured Lace look, item not stated; her wrestling costume was made in latex.
  - Both named pieces are vintage, so nothing buyable yet.
- **The Perfect Couple (low).** Signe Sejlund (The Star Malaysia, carrying the NYT story).
  - No credible outlet names a piece Greer wears. WWD's designer interview (Yahoo AU copy, turned up in search) and Elle (AOL copy) discuss her wardrobe; Elle's brands sit only in shop cards. WornOnTV (banned) names Safiyaa, Ted Baker, The Great and Roland Mouret.
  - Favourbrook's blog post on her wardrobe returned 404. The AOL "Nantucket rich" copy returned 404.
- **A Family Affair (low).** Luis Sequeira. IndieWire, via a Yahoo Canada copy that turned up in search: an oversized Blondie T-shirt and denim cutoffs for Brooke. Its designer brands are for Zac Efron's character.
- **The Prom (low).** Lou Eyrich (Refinery29, Dec 2020): Max Mara aqua mohair-wool coat and Max Mara croc-embossed over-the-knee boots. The fringed "Zazz" blouse and skirt were custom.
- **Big Little Lies (low), slug kept as big-little-lies.** Alix Friedberg (W, Mar 19 2017, same source as the site's title page).
  - I found only brand-level credits for Celeste, so the articles list is empty: W ("Celeste: Max Mara, The Row, Le Perla"), Romper (Max Mara, The Row, Céline, Chloé), and Elle via Yahoo (Céline and Max Mara).
  - Harper's Bazaar Arabia and Marie Claire AU describe her season 2 disco outfit and Perry's shirt, with no brands.
- **None:**
  - **Practical Magic 2:** Alexandra Byrne (Rotten Tomatoes cast and crew). Airmail, Zoe Report, Bustle and SheerLuxe cover the original film's costumes or shopping picks; none names a Gillian piece in the sequel.
  - **Holland:** Susan Lyall. The credit is from an AOL page's search snippet (Kidman praising Lyall at the premiere); that URL returned 404 when opened, and IMDb returned 403. Original outlet unknown. The film is set in 2000, close to period.
  - **Lioness:** Kimberly Adams (Bleeding Cool, Aug 26 2023), season 1 only. Every Lioness fashion article I found is about her red carpets.
  - **Nine Perfect Strangers:** Lizzy Gardiner, season 2 (credit line on Theaterkunst's page, a German costume-rental house; TVMaze also lists her on a season 2 episode). I didn't find a season 1 designer.
  - **Bombshell:** Colleen Atwood (Variety, via a Yahoo copy that turned up in search, Nov 26 2019). She describes colors only and says she made about 80% of Theron's and Kidman's clothes.
  - **Destroyer:** Audrey Fisher (Refinery29, Jan 3 2019). Erin's green leather jacket was made for the film; the rest came from Goodwill, Kohl's, Sears and J.C. Penney.
- **Skipped as period, fantasy or costume:** Being the Ricardos, The Northman, Aquaman, Lion (mostly 1980s–2000s). Older titles are before 2015.

## Off-screen map: pieces named per appearance (for step 3)

Likely buyable (18):
- **2024-07-29 Omega "Her Time" event, Omega House Paris:** Valentino white crop top and midi skirt, Charles & Keith Flor slingbacks, Omega De Ville Prestige watch (Who What Wear, Marie Claire, WorldTempus). She's an Omega ambassador. Her daughter attended; the appearance itself is a brand event.
- **2024-08-30 Babygirl photocall, Venice:** Bottega Veneta black dress and white mules, Roberto Coin earrings. Marie Claire was cut off when opened, so these details are from its search snippet; the Star Tribune's AP story backs up the Bottega Veneta dress. startribune.com isn't on the allowlist.
- **2024-09-02 The Perfect Couple UK premiere, London:** black Balenciaga pre-fall 2024 strapless gown (W, GMA). A Yahoo AU copy of WWD calls it a "reimagined archival" gown; if it was a one-off, change to unlikely.
- **2024-10-23 Lioness S2 LA premiere:** Bottega Veneta spring 2025 butter-yellow leather-strip skirt and halter top (W, GMA, Hello!). I opened W myself: it was published Oct 24 and says "last night"; it doesn't give the venue, so the place is just "Los Angeles".
- **2025-02-07 Critics Choice Awards:** Saint Laurent spring 2025 cream suit, Omega watch (Woman & Home, Hola, Hello!).
- **2025-03 Holland at SXSW, Austin:** Jacquemus Agave skirt (Who What Wear, Woman & Home). Day unknown: Woman & Home's caption says the March 9 premiere, but Hello! says she wore archival Fendi to the premiere.
- **2025-03-25 Holland screening, Nashville:** Bottega Veneta resort 2025 gingham shirt (W).
- **2025-05-15 Nine Perfect Strangers S2 LA premiere:** Tom Ford black sequined blazer, look 50 of Haider Ackermann's first collection (Hello!, May 17 2025, which I opened). The day comes from a search summary; Hello! doesn't state it.
- **2025-05-18 Kering Women in Motion Talk, Cannes:** Balenciaga fall/winter 2025 leather corset jacket and curved-waistband jeans (Coveteur, Hello!).
- **2026-01-26 Peninsula Classics award, Paris:** orange Chanel spring 2026 long-sleeved gown (Hello!).
- **2026-03-02 Scarpetta press day, New York:** Chanel Métiers d'Art leopard tweed coat (look 78) and Chanel cap-toe heels (Zoe Report, W). W calls this her arrival in New York on the Monday.
- **2026-03-02 The Tonight Show Starring Jimmy Fallon:** Khaite cropped leather jacket and pencil skirt (Zoe Report, W). W doesn't give the taping date; the date is the helper's reading of the Zoe Report.
- **2026-04-08 Margo's Got Money Troubles NY premiere:** Schiaparelli fall 2026 sheer jacket and skirt set, Gianvito Rossi sandals (W, PureWow, Marie Claire). The date is from a search summary; W's story is dated Apr 9.
- **2026-04-28 Chanel Cruise 2026/27 show, Biarritz:** Chanel long black dress with a feather-and-chain back, pale blue Chanel bag, Chanel oval sunglasses (W, Woman & Home, both opened by me). Woman & Home says Cruise 2026/27; Tatler Asia (search only) says autumn 2026.
- **2026-07-29 Lioness S3 NY premiere:** Roberto Coin Cobra ring and bangle ($39,900), Classic Diamond ring ($7,300), Florentine diamond drop earrings ($10,360), per Roberto Coin's own page. The top and trousers were look 32 from Fendi's fall 2026 haute couture (W, Hello! US), so only the jewelry is buyable.
- **2026-08-27 Practical Magic 2 photocall, Claridge's, London:** Chanel black slip dress with pearl straps, Chanel slingbacks (Zoe Report, Tatler Asia). The Press Association says Thursday (Aug 27); the Zoe Report is dated Aug 28 and says "today".
- **2026-09-04 Practical Magic 2 screening, Sydney:** Erdem pre-spring 2027 ivory satin-and-lace dress (Hello!). The date is worked out from Hello!'s "Friday" and its Sept 5 date. retailboss.co also covers it but isn't an established outlet.
- **2026-10-05 Chanel SS27 show, Paris:** Chanel grey tweed blazer minidress (Grazia). Her daughter attended; it's still a working fashion-week appearance.

Unlikely buyable (12): Expats NY premiere (custom Atelier Versace), AFI Life Achievement Award (custom gold Balenciaga, Omega Mini Trésor), Met Gala 2024 (Balenciaga couture), Venice Babygirl premiere (Schiaparelli Haute Couture), Babygirl LA premiere (custom Balenciaga), Golden Globes 2025 (custom Balenciaga), Met Gala 2025 (custom Balenciaga based on a 1952 design; one article, Hello!), Scarpetta NY premiere (Chanel blazer and sheer skirt; PureWow alone calls it couture), Met Gala 2026 (custom red sequin Chanel, Omega watch), Practical Magic 2 London premiere (custom Chanel), Practical Magic 2 LA premiere (Atelier Versace lace gown by Pieter Mulier), Emmys 2026 (Chanel feather-trimmed dress, Chanel High Jewellery, Omega; sources disagree on white or pale blue).

Left out to stay within 30, or for other reasons:
- **SAG-AFTRA Foundation Expats talk, 2024-06-11 (Ferragamo fall 2024 knit set, Louboutin pumps).** The only pages that name the brands are Yahoo Singapore copies of WWD and Footwear News, both known blocks. They turned up directly in search and we never tried the originals, so the rules may allow them, but past reviews treated this differently. Hello! covers the event without naming brands. Add it back if you accept those copies.
- **Oscars 2026 (custom Chanel) and Texas Conference for Women, Oct 2025 (Schiaparelli):** found only as AOL copies of InStyle (known block). Not used.
- **GQ Men of the Year 2024 (red Balenciaga gown, collection not named), Palm Springs 2025 (custom Loewe), Kering Women in Motion Awards 2025 (custom Balenciaga), Chanel Couture SS26 show (Jan 2026):** unlikely buyable with thinner coverage. Cut to stay within 30.
- **Gotham Awards 2024 (vintage Dolce & Gabbana), The Perfect Couple LA premiere (custom Ferragamo), Holland SXSW premiere (archival Fendi):** not buyable.
- **Chanel SS26 show (Oct 2025):** coverage is framed around her personal life. **Balenciaga couture shows (June 2024, July 2025):** coverage is about her daughter, or names no brand. Left out under the no-personal-life rule.

## Blocked or failed
- **403:** vogue.sg, fashionmagazine.com (Flare), backstage.com, imdb.com
- **404:** goldenglobes.com/?p=97649, favourbrook.com journal post, two AOL copies (The Perfect Couple "Nantucket rich" and the Holland premiere story)
- **Truncated fetches:** Marie Claire's Venice photocall, Golden Globes 2025, Omega, July 2025 couture and Aug 2026 cut-out gown pieces
- **The fetch tool refused** people.com, vogue.com, harpersbazaar.com, elle.com and glamour.com ("crawler not allowed"). One helper hit this; I didn't retry.
- I didn't try any known-blocked site (wwd.com, Footwear News, instyle.com, parade.com, Hollywood Reporter, Fashionista).

## Syndicated copies in the JSON (all turned up directly in search)
- A Family Affair costume source and article: ca.news.yahoo.com, original IndieWire.
- Bombshell costume source: yahoo.com, original Variety (Jazz Tangcay).
- Holland costume source: aol.com, original outlet not shown (page 404 when opened; credit is from the search snippet).

## Doubtful
- **Expats** rated medium on a single article.
- **The Undoing** rated high, but much of it is custom or made-over, and the retail pieces are from 2018–2019.
- **Holland** costume credit rests on a search snippet.
- **Dates from search summaries or inference:** Nine Perfect Strangers S2 premiere, Margo premiere, Fallon taping, Claridge's photocall, Sydney screening.
- **Places I didn't verify myself:** the venues the helpers recorded (MoMA, Dolby Theatre, BFI IMAX Waterloo, DGA Theater Complex, Barker Hangar, The Beverly Hilton) look right but should be checked against the articles in step 3.
- **Domains not on the source allowlist that the next step may need:** nzherald.co.nz, startribune.com, elle.com.sg. The costume-designer sources (motionpictures.org, rottentomatoes.com, bleedingcool.com, theaterkunst.de) don't need to be on it.
