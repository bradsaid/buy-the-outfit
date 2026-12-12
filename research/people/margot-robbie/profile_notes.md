# Margot Robbie: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist
- 6 on-screen titles: 2 low (Barbie, Focus), 4 none. None rated high or medium.
- 30 off-screen appearances, 14 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately: kinds, date format, 2024-01 or later, 1–3 articles each, URL format, and no banned or aggregator domains. I used 23 of the 40 allowed web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Margot_Robbie (the lead, read via the Wikipedia API), written in my own words.
  - Breakthrough: The Wolf of Wall Street (2013), after Neighbours and Pan Am.
  - Oscar nominations: Best Actress for I, Tonya; Best Supporting Actress for Bombshell; Best Picture as a producer of Barbie.
  - The bio leaves out Babylon because the checker's personal-life filter matches "baby" in "Babylon".
  - A WebFetch summary of the page said she won a SAG award for I, Tonya. The lead doesn't say so and I believe it's wrong, so I didn't use it.
- **Credits:** https://en.wikipedia.org/wiki/Margot_Robbie_filmography. It supplied titles, years and character names.
  - **Networks and studios:** taken from each title's Wikipedia infobox, read via the Wikipedia API.
    - Z for Zachariah's infobox lists both Lionsgate and Roadside Attractions.
    - Suite Française lists Entertainment One (UK) as its distributor. The Weinstein Company appears only as a production company.
    - Dreamland: the filmography year is 2019 (its Tribeca premiere). The US release by Vertical Entertainment was November 2020.
    - Neighbours aired on Network 10 until December 2010 and on Eleven from January 2011, hence "Network 10 / Eleven".
    - Pan Am aired on ABC from Sept 2011 to Feb 2012.
  - **The Legend of Tarzan:** the filmography gives her role as "Jane Clayton", while the main article's lead says "Jane Porter". I used the filmography.
  - **Left out:**
    - Voice roles: Peter Rabbit, Peter Rabbit 2, Flopsy Turvy
    - Cameos: The Big Short, Slaughterhouse Rulez, and The Further Mis-Adventures of Cliff Booth (2026, as Sharon Tate)
    - Short film: Australian Psycho
    - Producer-only credits: Promising Young Woman, Saltburn, My Old Ass, Borderline, Maid, Mike, Sirens, Sterling Point, The Humming of the Beast
    - Dollface (one episode)
    - Early films: Vigilante, I.C.U.
    - One-off TV: City Homicide, Review with Myles Barlow, The Elephant Princess, SNL host, Top Gear
    - Unreleased: the untitled Ocean's Eleven prequel (2027, filming)
- **Stylist: Andrew Mukamal.**
  - Main source: W (Jan 29 2026, updated Feb 4 2026), which calls him her "long-time stylist" and "the mastermind behind all those Barbie moments".
  - Other pages I opened that also credit him:
    - W, Paris premiere (Feb 2 2026)
    - W, Australia premiere (Feb 12 2026)
    - Hello! press-tour roundup (Feb 11 2026)
    - The Zoe Report (Feb 2026)
    - RTÉ (Jan 27 2026)
    - Hello! US, Chanel FW26 show (Mar 9 2026)
    - Grazia and Coveteur, A Big Bold Beautiful Journey tour (Aug–Sep 2025)
    - Marie Claire (Aug 21 2025)
    - W, Golden Globes (Jan 8 2024)
  - I found no other stylist for 2024–2026. Nothing I opened after March 2026 names a stylist.

## Blocked, failed or unopened

- **vogue.sg:** 403 (the Barbie costume-designer piece). Not retried.
- **thefashionspot.com/?p=549341:** 403 (the Focus wardrobe piece). It is still listed for Focus because it's the only lead. Step 2 will probably hit the same 403.
- **Yahoo, "Stilettos, Spanx, and Push-Up Bras" (Bombshell):** 404.
- **AOL, "Margot Robbie Pairs Chanel Leather Coat With Birkin Bag for UK Outing":** 404. It also looked like an off-duty outing, so I left it out.
- **Marie Claire US and UK:** these pages came back truncated. I saw only captions and intros, so some piece details below come from captions only.
- **Seen in search results but not opened (cited only where noted):**
  - nylon.com, theimpression.com, vogue.ph and the Yahoo "hidden details" piece (all Barbie)
  - Bustle's Mugler premiere piece
  - GMA's Armani Privé piece
  - Marie Claire's SAG piece and Fashion Magazine's SAG piece
  - The Irish Times and Nylon (Golden Globes)
  - Marie Claire AU (Met Gala)
  - Marie Claire, Tropfest couture piece
  - The two Yahoo Oscars 2024 pieces

## On-screen map

None of the site's existing title slugs apply to her, so all six slugs are new.

- **Barbie (2023), low.** Costume designer Jacqueline Durran (The Credits / motionpictures.org interview, Dec 5 2023, opened).
  - Per the extra rules, the wardrobe is mostly custom recreations of Mattel looks, so it's rated low despite heavy press.
  - That interview names no brands. It describes the custom swimsuit, the yellow finale dress, the Hot Skatin' look and a real-world cowgirl outfit.
  - Hello! (Jul 24 2023, opened):
    - Chanel pink heart-shaped bag, custom-made for the film
    - Archival Chanel suit with a "Claudia" label. A search snippet says it's from Claudia Schiffer's SS1995 runway.
    - Five Chanel looks from the ready-to-wear, COCO BEACH and COCO NEIGE lines, not matched to scenes
  - A search snippet says she wears salmon-pink Birkenstocks in the final scene. I didn't confirm it on an opened page.
  - Marie Claire UK was truncated, and Nylon, The Impression and Vogue PH were seen in search only. Step 2 should check each.
- **Focus (2015), low.** Costume designer Dayna Pink (Rotten Tomatoes cast and crew, opened).
  - The only credible article is The Fashion Spot (403). Its snippet says Robbie worked with Pink and the wardrobe mixed Gucci and Givenchy.
  - Spotern's IDs (a vintage Jaeger dress and a Hervé Léger swimsuit) are on a banned site and are not used.
- **A Big Bold Beautiful Journey (2025), none.** Costume designer Arjun Bhasin (Rotten Tomatoes, opened). Two searches found no article on her on-screen wardrobe, only her press-tour looks.
- **Bombshell (2019), none.** Costume designer Colleen Atwood (AwardsDaily interview, Nov 26 2019, opened; Rotten Tomatoes agrees).
  - The interview names a black dress for the Ailes scene, white underwear and jeans at the end, with no brands.
  - Search snippets say the costumes were mostly vintage or high-street.
- **Terminal (2018), none.** Costume designer Julian Day (Rotten Tomatoes).
  - A Flickering Myth review (snippet) mentions a full-skirted coat and seamed stockings, with no brands.
  - The film's look is a stylised retro diner world.
- **Whiskey Tango Foxtrot (2016), none.** Costume designer Lisa Lovaas (Rotten Tomatoes). I ran no dedicated search, and none of the other searches turned up anything.
- **Left off the on-screen map:**
  - **Period:**
    - Wuthering Heights (2026)
    - Asteroid City (1950s)
    - Babylon (1920s)
    - Amsterdam (1930s)
    - Once Upon a Time in Hollywood (1969)
    - Dreamland (1930s)
    - Mary Queen of Scots
    - Goodbye Christopher Robin
    - Suite Française
    - The Legend of Tarzan
    - I, Tonya (1980s–90s)
    - Pan Am (1960s)
  - **Superhero:** Suicide Squad, Birds of Prey, The Suicide Squad. A Hollywood Reporter piece on Birds of Prey designer Erin Benach appeared in search, but I didn't open it.
  - **Post-apocalyptic:** Z for Zachariah (not searched)
  - **Before 2015:** Neighbours, The Wolf of Wall Street, About Time
  - I didn't search for a costume designer for Wuthering Heights, so none is named.

## Off-screen map: pieces named per appearance (for step 3)

Check every item against its article. Unless a line says otherwise, "likely" means at least one named ready-to-wear or current-season piece.

- **2026-11-05 Chanel Cruise 2026/27 show, Sydney (likely).** Source: W. Venue not named.
  - Ivory Chanel slip with micro-pleats and a sheer bralette with a fabric flower, "fresh from Chanel's spring 2027 runway", over jersey briefs
  - Black Chanel flap bag
  - Whether the slip is ready-to-wear isn't stated. The flap bag is the surest buy.
- **2026-06 Gallery event in London (likely).** Source: Woman & Home, Jul 4 2026, which says "last week".
  - The gallery and exact date aren't named, so "2026-06" is approximate and could be the first days of July.
  - The Row fitted black jacket and cropped culottes
  - The Row Elise leather shoulder bag
  - Pointed kitten heels, no brand
- **2026-05-04 Saint Laurent Met Gala after-party (likely, judgment call).** Source: Bustle.
  - Chanel multicolour metal-mesh jacket and Chanel strappy heels
  - Light-blue straight jeans and a white tank, no brands
  - No season is given for the Chanel pieces.
- **2026-05-04 Met Gala (unlikely).** The theme is given as "Costume Art" in a Getty caption seen in search, but as "Fashion Is Art" by Bustle.
  - Custom Chanel by Matthieu Blazy: gold draped lamé gown with a petal and feather train (761 hours to make)
  - Chanel High Jewelry chandelier earrings and rings
  - Manolo Blahnik Paloma sandals, which may be buyable
- **2026-03-16 Ready or Not 2: Here I Come screening, AMC The Grove 14, LA (likely).** Sources: W and Marie Claire.
  - With Jéan "Luca" black drop-waist strapless mini with a double eyelet belt. A search snippet gives the price as $239.
  - Khaite "Clive" pointed boots
  - Petar Petrov chocolate-brown leather jacket
  - Black shoulder bag, no brand
- **2026-03-09 Chanel FW26 show, Grand Palais (unlikely).**
  - Chanel spring 2026 haute couture trompe-l'oeil "denim" silk mousseline trousers
  - Ivory tank, no brand
  - Khaki-green Chanel 25 bag, which is buyable
  - Two-tone kitten heels, no brand
- **2026-02 Tropfest 2026 (unlikely).** She was jury president.
  - Bustle (Feb 24) says only "over the weekend", so the date is probably Feb 21–22. It names no city; a search snippet says Sydney.
  - Chanel SS26 haute couture sheer black organza dress
  - Black lace bra and shorts
  - Chanel couture pumps
  - Pink organza bag from the couture show
- **2026-02-12 Wuthering Heights Australian premiere, Sydney (unlikely).**
  - Custom Ashi Studio ivory gown with a Mr. Pearl corset
  - Lorraine Schwartz jewels
  - Manolo Blahnik shoes, custom per The Zoe Report
- **2026-02-06 Q&A at Claridge's, London (unlikely).**
  - Vivienne Westwood archive FW1988 black leather corset and mini-crini
  - Louboutin lace-up pumps, which may be buyable
  - Same day, The Zoe Report also lists a John Galliano archive SS1997 sage corset and fringed sarong at an unnamed event. Not mapped.
- **2026-02-05 Wuthering Heights UK premiere, Odeon Luxe Leicester Square (unlikely).**
  - Custom Dilara Findikoglu dress with braided hair details (Hello! calls it Autumn 2025 RTW-derived)
  - Replica Brontë hair bracelet
  - Jessica McCormack earrings
  - Bespoke Manolo Blahnik shoes
- **2026-02-04 cast photocall, Spencer House, London (unlikely).**
  - John Galliano archive SS1992 feather-trim jacket, micro skirt and red stockings
  - Jacques Marie Mage glasses and Manolo Blahnik heels, per W. These may be buyable.
- **2026-02-04 arrival at BBC Radio, London (unlikely, judgment call).**
  - Dilara Findikoglu corseted lace-up brocade top and low-rise buckled trousers
  - No collection is named. The label sells ready-to-wear, so this may turn out buyable.
- **2026-02-02 Wuthering Heights Paris premiere, Le Grand Rex (unlikely).**
  - Custom Chanel by Blazy: burgundy velvet bustle gown
  - Lorraine Schwartz diamond choker on red velvet
  - The Zoe Report also lists a Thom Browne couture lace-up dress the same night. Marie Claire calls a black corset dress an after-party look.
- **2026-01-28 Wuthering Heights world premiere, TCL Chinese Theatre (unlikely).**
  - Custom Schiaparelli Haute Couture gown (Schiaparelli's own page)
  - Elizabeth Taylor's Taj Mahal diamond pendant
  - Custom Lorraine Schwartz earrings, from a search snippet
- **2026-01-28 global junket photocall, Greystone Mansion (likely).**
  - Dilara Findikoglu AW25 "Sharp Heart" look 29: red lacquered bra, lace-ribbon corset and ruffled mini. W calls it a python-print corset mini.
  - Manolo Blahnik slingback pumps (W says ombré heels)
  - Jessica McCormack jewelry
  - CeCe Jewellery signet ring
  - Dazed also mentions a sheer layered Markgong look from the Beverly Hills photocall. It's not mapped separately; check it in step 3.
- **2026-01-27 press day, LA (likely).**
  - Victoria Beckham SS26 white feathered mini dress, plus ankle-strap platform sandals (The Zoe Report)
  - The Zoe Report dates the Instagram reveal Jan 27. Hello! and W also show a VB feathered corset top with low-slung trousers, possibly a second look.
  - Dazed mentions black visor sunglasses, no brand.
- **2026-01-26 Jimmy Kimmel Live!, LA (likely).**
  - Alexander McQueen SS26 RTW sheer floral lace fluted mini with keyhole
  - Jessica McCormack diamond pavé hoops
  - The Hello! photo is dated Jan 26. RTÉ published on Jan 27.
- **2026-01-26 press-tour opening look (likely).**
  - Roberto Cavalli Resort 2026 babydoll mini with fluted sleeves
  - Louboutin pumps
  - Ruby pendant on a velvet choker
  - CeCe Jewellery signet rings and heart hoops
  - **Place:** "Los Angeles" is my inference from the same-day Kimmel taping. The Zoe Report doesn't name the event.
- **2025-10-06 Chanel SS26 show, Grand Palais (likely).**
  - Head-to-toe Chanel SS26 navy bomber jacket and matching straight trousers (Hello!)
  - Tiny bikini or bralette top
  - Bustle also mentions black shoes and a black shoulder bag, no brands.
- **2025-09-16 NYC press day (likely).**
  - Christopher Esber Resort 2026 tobacco reptile-texture bustier and suede midi skirt
  - Black strappy sandals and tortoiseshell sunglasses, no brands
- **2025-09-16 NYC press day (likely).**
  - Phoebe Philo grey plunging single-button blazer over a black bralette, light-grey trousers and clog-style platforms
  - Coveteur doesn't name the brand; Grazia does.
- **2025-09-16 NYC, later in the day (likely).**
  - Saint Laurent oversized check blazer
  - White tank and light-wash jeans
  - Phoebe Philo "Drive" bag
  - Black pointed heels and cat-eye sunglasses
  - Grazia gives no occasion, so the kind is "street style". Same-day Celine SS2014 archive look not mapped.
- **2025-09-15 ABBBJ NYC premiere, AMC Lincoln Square (unlikely).** Mugler archive Spring 1998 couture gown.
- **2025-09-12 BBC Radio 1, London (likely).**
  - Chanel Resort 2026 beige suede plunging waistcoat and high-waisted flared jeans
  - Manolo Blahnik Paloma sandals
  - Gold and cream Chanel top-handle bag
- **2025-09-11 ABBBJ UK premiere, Odeon Luxe Leicester Square (unlikely).**
  - Armani Privé SS25 couture beaded tulle slip gown
  - Aquazzura silver sandals, which may be buyable
  - Grazia's link points to SS23 while its text says SS25. Check which.
- **2025-09-11 London photocall, The Corinthia (unlikely).**
  - Mugler archive FW1998 pink cone bra and slit skirt
  - Louboutin pumps
  - Lorraine Schwartz jewels
- **2025-08-20 ABBBJ photocall, Four Seasons LA at Beverly Hills (likely).**
  - Stella McCartney Resort 2026 (Look 30) corseted sheer black LBD
  - Jessica McCormack pear earrings (W spells it "McCormak")
  - Strappy black heels, no brand
  - W's URL says "premiere" but the text calls it a photo call. This was her first red carpet since 2024.
  - I avoided articles whose angle is her private life.
- **2024-03-10 Academy Awards (unlikely).**
  - Versace strapless gown. Sources disagree on colour (People says brown; others say black). One snippet says it was a metal-mesh piece from Versace's Fall 2024 runway.
  - The date and venue are from my own knowledge, not a page I opened.
- **2024-02-24 SAG Awards, Shrine Auditorium (unlikely).**
  - Schiaparelli "lost" Fall 2020 couture black dress with a sculptural pink train
  - Black heels and diamond jewels, no brands
  - W's article is dated Feb 25 and says "tonight". I used Feb 24, the ceremony date as I know it. Check it.
- **2024-01-07 Golden Globes, Beverly Hilton (unlikely).**
  - Custom Armani Privé hot-pink sequin gown after 1977 SuperStar Barbie, with a polka-dot tulle boa
  - Pink pumps and sparkly clutch, no brands

**Considered but not mapped:**
- **To stay within 30 appearances:**
  - 2024 Critics Choice Awards: custom Balmain "Radiant Rose" look
  - 2024 BAFTAs: Armani Privé couture with opera gloves
  - Both are couture or custom. Sources are in the W "best red carpet looks" piece.
- **Mostly private-life coverage:** the Sept 9 2024 My Old Ass screening at TreePeople, LA. Coverage centres on her pregnancy, and no designer is named.
- **Off-duty paparazzi sightings, not work:** summer 2026 Paris sightings (Marie Claire Jul 26 and Aug 18 2026: Doen butter-yellow set, tube top and corset looks), and the Chanel leather coat with Birkin "UK outing".
- **No date or event found:** the Maison Margiela feather-print jacket with Tabi boots, the Pucci mini, the Markgong look and the Vivienne Westwood Fall 2025 velvet corset (ABBBJ tour, from Mukamal's Instagram).

## Other doubts

- **AOL and Yahoo pages:** many of these are syndicated from People, InStyle, WWD, Footwear News and similar. I cited Yahoo only for the 2024 Oscars and for Barbie. Step 3 should prefer the original outlet if it can find it.
- **Chanel ambassador:** her Chanel ties (partner since 2018, per a Met Gala search snippet) mean many Chanel looks are pulled from the runway or made to order. Treat "likely" Chanel ratings with care.
