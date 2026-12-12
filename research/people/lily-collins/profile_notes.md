# Lily Collins: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 20 credits and 4 stylist entries (Megan Bowman, Andrew Mukamal, and the duo Rob Zangardi and Mariel Haenn)
- 5 on-screen titles: 1 high (Emily in Paris), 1 low (Windfall), 3 none
- 30 off-screen appearances, 17 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately for:
- allowed kinds
- date format, with every date in 2024 or later
- 1–3 articles per appearance, and no more than 8 per title
- no banned or aggregator domains

Web searches: I used 23 of the 35 allowed. I fetched every article myself with curl and our own User-Agent (`scripts/ua.js`), because WebFetch cut Marie Claire short. No site refused that User-Agent.

## Bio
- Copied unchanged from `data/celebs/lily-collins.json`, as instructed. Source: https://en.wikipedia.org/wiki/Lily_Collins.

## Credits
- **Source:** https://en.wikipedia.org/wiki/List_of_Lily_Collins_performances, via the Wikipedia API. "Lily Collins filmography" redirects to the main article; the list page is the filmography. Titles, years and character names come from it.
- **Left out:**
  - Voice roles: Tarzan, Here Comes the Grump, Calls.
  - Bit parts and guest spots: Growing Pains (as a toddler), 90210 (2 episodes), Curb Your Enthusiasm (as herself).
  - Producer-only credits: The Summer Book, Lurker.
  - Unreleased films:
    - Close Personal Friends (Amazon MGM comedy, "post-production" on the list page).
    - Golightly, Gia Coppola's film about the making of Breakfast at Tiffany's, with Collins as Audrey Hepburn (Marie Claire, Dec 9 2026).
- **Emily in Paris years:**
  - Given as "2020–", matching our title file and the Wikipedia infobox ("last_aired = present", 5 seasons).
  - The list page already says "2020–2026". Season 6 is the final season and premieres 2026-12-24 (Marie Claire), so after that date it becomes "2020–2026".
- **Networks and studios, all from pages I opened:**
  - From the Wikipedia infobox:
    - Emily in Paris: Netflix
    - MaXXXine: A24
    - Windfall: Netflix
    - Mank: Netflix
  - From Rotten Tomatoes "Movie/Series Info":
    - Tolkien: "Fox Searchlight", written as Fox Searchlight Pictures
    - Rules Don't Apply: 20th Century Fox
    - Love, Rosie: The Film Arcade (US distributor)
    - The Mortal Instruments: "Sony Pictures Entertainment", written as Sony Pictures
    - The English Teacher: Cinedigm
    - Stuck in Love: Millennium Entertainment
    - Mirror Mirror: Relativity Media
    - Abduction: "Lionsgate Films", written as Lionsgate
    - The Blind Side: Warner Bros.
    - Okja: Netflix
    - The Last Tycoon: "Prime Video", written as Amazon Prime Video
    - Les Misérables: BBC (BBC One not confirmed)
  - Other pages:
    - Extremely Wicked: RT lists no distributor. It lists Netflix among the production companies and gives a streaming release date, so I wrote Netflix.
    - To the Bone: RT lists no distributor, but its "Where to Watch" says "Watch To the Bone with a subscription on Netflix", and it gives a streaming release date. I wrote Netflix.
    - Priest: Box Office Mojo (tt0822847), "Domestic Distributor: Screen Gems".
    - Inheritance: **doubtful**. RT and Box Office Mojo name no distributor, and the Hollywood Reporter review was behind a bot paywall (see below). TheWrap's review carries "Vertical Entertainment" under its lead image, which is most likely a photo credit, and says the film debuted on DirecTV. A search summary also names Vertical Entertainment, but I didn't open that page.
- **Spelling and year differences:**
  - The English Teacher: Wikipedia has "Halle Anderson"; RT has "Hallie"/"halle". I used Wikipedia's spelling.
  - The Last Tycoon: RT has "Celia Brady"; Wikipedia has "Cecelia Brady". I used Wikipedia's.
  - Love, Rosie (2014) and Stuck in Love (2012) use the list page's years. RT gives their US releases as Feb 2015 and Jul 2013.

## Stylists
- **Megan Bowman (current, Dec 2026).**
  - Source: Marie Claire, Dec 9 2026, Season 6 New York premiere ("Her stylist, Megan Bowman, sourced… Elie Saab").
  - **Only one page names her.** A search for "Lily Collins" "Megan Bowman" returned nothing else.
  - No opened page says who styled her other 2026 looks: PaleyFest, the King's Trust events, Calvin Klein.
- **Andrew Mukamal (2024–2025).**
  - Source in the JSON: Marie Claire, S5 Paris premiere (Dec 15 2025): "Marking their second Emily In Paris season together, Collins and Mukamal…".
  - Other pages I opened that also name him:
    - Marie Claire, S5 Venice photocall (Dec 13 2025)
    - Marie Claire, S4 LA premiere (Aug 15 2024)
    - Marie Claire, timeless neutrals (Aug 14 2024)
    - Nylon (Aug 13 2024)
    - W, Devil Wears Prada musical (Dec 2 2024)
    - Hello! (Dec 17 2025)
- **Rob Zangardi and Mariel Haenn (through 2024).**
  - Source: Marie Claire, press tour (Aug/Sep 2024): she works "with stylist Andrew Mukamal, as well as the duo Rob Zangardi and Mariel Haenn".
  - Who What Wear (Aug 2024) credits them for her S3 press looks (2022). The Zoe Report (Dec 2022) credits "@marielhaenn".
  - No 2025–2026 page names them. I kept them because the off-screen window starts in 2024.

## On-screen map
- **Emily in Paris (high).** Costume designers and source copied from our title file (Netflix About, S2 article).
  - Our file has 24 looks: S1 4, S2 1, S3 1, S4 4, S5 14, S6 0.
  - S5 is well covered; its sources (Tudum Italian costumes, W S5, Bustle fake Fendi, Daily Beast, Yahoo) are already in the file.
  - **Seasons with press our file may not cover yet:**
    - **S6 (final season, premieres 2026-12-24).**
      - W (Sep 1 2026) names Emily's pieces from first-look stills: Alémais top, Carel pumps, Swarovski earrings, Jerome Dreyfuss bag; an Alexandre Vauthier giraffe dress with Jimmy Choo heels and Vanrycke earrings; a Carolina Herrera spring 2026 dress and Casadei heels.
      - Marie Claire (May 21 2026) covers a set photo in Santorini in Fitoussi's costume: Tommy Hilfiger espadrilles (sold out), Ermanno Scervino blouse, Maje shorts, Aquazzura sunglasses.
      - More S6 press should follow after release.
    - **S4.**
      - W S4 names many Emily pieces: Isabel Marant Étoile coat, Louboutin boots, Soeur bag, Rimowa case, Missoni faux fur coat, O.A. Devolde, Miu Miu, AGL, Moncler Gamme Rouge, Jean Patou, Marni, Delvaux, Saint Laurent.
      - Refinery29 S4 (Fitoussi interview): Lisou polo set; Vivienne Westwood blouse, Louboutin loafers and Christopher Cowan shorts for the Rome arrival.
      - Other S4 pages: FashionUnited S4 (Possery jacket, Harris Reed for Nina Ricci) at https://fashionunited.com/news/fashion/emily-in-paris-who-wears-what-in-season-4/2024082361542, and Tudum S4 (Kate Spade and Aquazzura, named only generally).
    - **S2.**
      - Variety (Patricia Field's favorites): S2E4 Mary Katrantzou dress, Vassilis Zoulias cape, Scorpios boots, Shein hat; S2E10 H&M x Giambattista Valli (already in our file).
      - Bustle S2: Zara, Self-Portrait, Anouki, Maison Skorpios, Tana Chung, Vanrycke.
      - Also: The National (Rotate dress, Magali Pascal dress, Miu Miu sunglasses, Carel bag) at https://www.thenationalnews.com/lifestyle/fashion/2021/12/28/a-closer-look-at-the-fashion-in-emily-in-paris-from-elie-saab-to-valentino/, and the Nylon S2 shopping guide.
    - **S3.** Few pages name pieces.
      - Bustle S3 names a Le Double J jacket.
      - Marie Claire SCAD FASH (Nov 16 2026) names Emily's green Miu Miu coat.
      - Refinery29 S3 is mostly interview; Tudum S3 is a video.
    - **S1.** Marie Claire SCAD FASH names the Veronica Beard gingham set with the red beret. That piece is not in our file.
- **Windfall (low).** Costume designer Megan Gray (Netflix Tudum, Mar 31 2022). It's a single look all film: black silk patterned blouse, beige blazer, black jeans, and Bottega Veneta square-toe flats (the only brand named).
- **Inheritance, To the Bone, Okja (none).**
  - Costume designers:
    - To the Bone: Maria Tortu, from RT cast & crew.
    - Okja: Catherine George and Choi Seyeon, from RT cast & crew. I wrote "Choi Se-yeon".
    - Inheritance: none listed on RT.
  - A combined search for Windfall, To the Bone and Inheritance found only the Windfall article. I didn't search Okja on its own; her character Red wears activist gear.
- **Skipped as period wardrobe:** MaXXXine (1985 setting), Mank, Tolkien, Extremely Wicked (1970s), Les Misérables, The Last Tycoon, Rules Don't Apply.

## Off-screen map: doubts and choices
- **Aug 13 2024 photocall (Saint Laurent, LA).** The sources disagree:
  - Marie Claire (press tour) calls it a "burgundy pencil skirt" from Spring 2024.
  - Marie Claire (neutrals) says a caramel bodysuit and chocolate brown skirt.
  - Nylon says a sunset photo call in LA.
  - Who What Wear labels it the LA premiere. Marie Claire and Who What Wear's own roundup put custom Armani Privé at the Aug 14 premiere.
  - Who What Wear names the products: Saint Laurent Gio Belt, Pencil Skirt, Cross-Back Bodysuit, Lee Slingback Pumps.
- **Sep 10 2024, Rome.** Schiaparelli's own post says Ready-To-Wear Fall Winter 2024-2025 (gold laminated viscose dress, aluminum cuffs, velvet mules). Marie Claire (May 2026) mentions a Sep 2024 "ribbed Schiaparelli dress, featuring yellow-gold padlocks" for straps. It isn't clear whether that is this dress.
- **Dates I couldn't pin down:**
  - **2025-12-14 Paris train arrival:** the date comes from an InStyle-via-AOL search snippet. The pages I opened (Who What Wear and W, both Dec 15) don't state it.
  - **Breakthrough Prize:** month from a search snippet (Apr 5 2025, Santa Monica). W says only "2025… in Los Angeles".
  - **Saint Laurent fall 2024 show:** no date in the source, so the date is "2024".
  - **Wimbledon:** Hello! (Mon Jul 7 2025) says "this weekend", so the date is "2025-07".
  - **Paris press days:** dated "2025-12" from the Hello! article (Dec 17 2025), which quotes her post.
- **Calvin Klein, 2025-09-12 (likely):** Marie Claire says the top "appears to be a modification" of the Fall 2025 runway look, but the skirt is the same one.
- **Calvin Klein, 2026-02-13 (unlikely):** rated unlikely because no pieces are named. PVH's press release lists Collins among guests "dressed in Calvin Klein Collection". Hello! describes a coral crop top, black trench, flared trousers, heels and bag, with no brands.
- **Tonight Show, 2025-12-09 (unlikely):** the dress is archival Fendi AW 1997-98 (Hello!). The red Fendi Baguette (Bustle) may still be buyable.
- **New York, 2025-12-10 (unlikely):** W and Bustle say "Roberto Cavalli" giraffe coat. A search headline (ground.news, not opened, not a source) called it vintage. She also carried a purple sequined Fendi Baguette.
- **Tonight Show, 2024-09-17:** two Versace dresses with no collection named (W). The Paley Museum event the same evening is in the same W article; I didn't list it separately.
- **Left out:**
  - Met Gala: no 2024–2026 attendance found; her last was 2023.
  - BAFTA 2024 (Tamara Ralph couture): unlikely to be buyable, and I was short on space.
  - Netflix Dinner Time Live (Celine Cropped Cardigan, Cartier; Who What Wear S4): date and place not given, only "before" the Aug 7 2024 kickoff.
  - Alessandra Rich plaid blazer mini-dress press day (Marie Claire): no date.
  - NBC Olympics promo spot: a shoot, not an appearance.
  - London arrival in jeans and sneakers: travel.
  - Hello!'s King's Trust Carol Concert report: it describes the outfit without brands and is mostly about her private companions.
- **Not used:** syndicated copies on AOL and Yahoo, such as People's "11 Outfits in 1 Week" (Sep 2024) and InStyle's S5 pieces. I couldn't find the originals.
- **Not used as sources:** Tom & Lorenzo, Fashonation, RealityTea, Just Jared, ground.news and inkl, all of which appeared in search results.
- **Personal life:** several pages I opened mention her husband or father. None of that is in the JSON.

## Sites that blocked or failed
- **Wikipedia API:** "You are making too many requests to the API" (rate limit) after about 5 quick requests. I made no further Wikipedia requests with any tool. I had already fetched the performances list and four infoboxes (Emily in Paris, MaXXXine, Windfall, Mank). The scratchpad shows other sessions using the API today, so the limit may be shared.
- **hollywoodreporter.com:** WebFetch was redirected to tollbit.hollywoodreporter.com (paid bot access). I didn't follow it.
- **Not blocks:** Rotten Tomatoes returned 404 for guessed slugs (`/tv/les_miserables_2018`, `/m/priest_2010`, `/m/the_english_teacher_2013`), and the-numbers.com returned 404 for guessed URLs.
- **Served our User-Agent:** Marie Claire (US and UK), Who What Wear, W, Bustle, Hello!, The Zoe Report, Nylon, Netflix Tudum, Refinery29, FashionUnited, Variety (redirects to `/shop/…`), The National, Schiaparelli, Vogue Scandinavia, PVH, L'Officiel USA, Grazia.
