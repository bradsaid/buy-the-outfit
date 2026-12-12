# Jenna Ortega: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 24 credits and 1 stylist (Enrique Melendez)
- 19 on-screen titles: 1 medium (Wednesday), 1 low (Beetlejuice Beetlejuice), 17 none
- 30 off-screen appearances (2024-08-18 to 2026-10-19), 23 of them likely buyable

`node scripts/check-research.js research/people/jenna-ortega/profile.json` reports no issues. I also checked the maps by script:
- only allowed kinds, dates from 2024 on, newest first
- 1–3 articles per appearance and no more than 8 per title
- no banned or refused domains

Pages were fetched with curl and our own User-Agent (`scripts/ua.js`). Wikipedia was queried through its API, with requests at least 3 s apart. About 50 web searches in all: 21 for bio, credits and the on-screen map, and 29 by a helper run that built the first draft of the off-screen map. Every URL in the JSON was opened and returned 200, except Rotten Tomatoes pages, which were opened for the costume credit only.

## Bio
- Written from https://en.wikipedia.org/wiki/Jenna_Ortega (lead and Career sections) and the awards table on https://en.wikipedia.org/wiki/List_of_roles_and_awards_of_Jenna_Ortega.
- Award claims checked against that table:
  - Golden Globe nominations: 2023 (80th) and 2026 (83rd)
  - SAG nomination 2023 (29th) and Actor Awards nomination 2026 (32nd). The main article says SAG was renamed the Actor Awards in Nov 2025.
  - Primetime Emmy nomination: 75th Emmys, listed as 2024 (the ceremony was held in Jan 2024)
  - Saturn Award win: 52nd Saturn Awards (2025), Best Performance by a Younger Actor, for Beetlejuice Beetlejuice
- Producer credit on Wednesday from season 2: the list says "also producer (season 2)".
- I left out the bio's other wins (Imagen, MTV, Kids' Choice, Critics' Choice Super Awards) to keep it to 3 sentences.
- No personal life. I didn't use the article's Activism or Personal life sections.
- The old bio on the site (data/celebs/jenna-ortega.json) said "Golden Globe, Emmy and SAG nominations". The new one counts them and adds the later work.

## Credits
- **Source:** the Filmography tables on "List of roles and awards of Jenna Ortega". "Jenna Ortega filmography" doesn't exist on Wikipedia.
- **Networks and studios:** from each title's own Wikipedia infobox or lead. All 25 title pages came in one API request.
  - **Klara and the Sun:** "Sony Pictures Releasing (via Columbia Pictures)". I wrote Sony Pictures Releasing.
  - **The Fallout:** the infobox names Warner Bros. Pictures/New Line Cinema. The article says it "was released on HBO Max", so I wrote HBO Max.
  - **Finestkind:** Paramount+ (infobox distributor).
  - **Winter Spring Summer or Fall:** Republic Pictures.
  - **Studio 666:** the infobox lists Open Road Films and Briarcliff Entertainment. I used the first.
  - **You:** the infobox lists Lifetime (season 1) and Netflix (from season 2). She is only in season 2, so I wrote Netflix.
  - **Rake:** Fox, from the infobox `channel` field.
- **Years:**
  - **Winter Spring Summer or Fall:** listed as 2024 (Tribeca premiere, June 6, 2024). Its US digital release was April 25, 2025.
  - **The Fallout:** listed as 2021 (SXSW). It reached HBO Max on Jan 27, 2022.
  - **The Gallerist:** premiered at Sundance on Jan 24, 2026. The infobox gives a US release of Dec 4, 2026.
- **Left out:**
  - Voice roles: Elena of Avalor, Elena and the Secret of Avalor, Big City Greens, Jurassic World Camp Cretaceous, Over the Garden Wall.
  - One-episode spots: Rob, CSI: NY, Days of Our Lives, Bizaardvark, Home Movie: The Princess Bride, SNL (as host).
  - Small indie films: After Words (2015; its infobox has no distributor), Saving Flora (2018), Wyrm (2019).
  - The Little Rascals Save the Day (2014, direct-to-video).
  - The Great Beyond (2027, post-production).
- **Wednesday:** written "2022–". The infobox has `last_aired = present` and 2 seasons, and the main article says she will return for season 3.

## Stylists
- **Enrique Melendez is the only clothing stylist named, from 2024 through Oct 2026.**
  - Source in the JSON: Marie Claire, Golden Globes (Jan 12, 2026): "her longtime stylist, Enrique Melendez". I reopened this page to check the wording.
  - Other pages that name him:
    - Marie Claire, Actor Awards (Mar 2026): "styled by Enrique Melendez"
    - Hola, SXSW (Mar 2025): "who has been working with Ortega since 2016"
    - W, Late Show (Mar 2025)
    - W, Rome Film Fest (Oct 2026)
    - Marie Claire, Klara NYC screening (Oct 2026)
    - The Zoe Report, Klara press (Oct 2026)
    - E! Golden Globes 2026
    - Coveteur, Wednesday press tour (Aug 2025)
  - Wikipedia's "Media image" section also names him.
- **Doubtful:** when they started working together. E! (Sep 2026 recap) says 2014. Marie Claire's 2025 interview says she was 14 (about 2016–17). Hola and The Zoe Report say 2016.
- Not clothing stylists: hair Cesar DeLeon Ramirez, makeup Mélanie Inglessis, and Nirvana Jalalvand (hair and makeup on Wednesday season 2, per Tudum).

## On-screen map
I included every credit from 2015 on except X (2022), which is set in 1979.

### Wednesday (medium)
Costume designers are Colleen Atwood, with Mark Sutherland as co-costume designer (Tudum season 2 feature). Many designer interviews exist, but almost everything Wednesday wears is custom. The uniform stripes are hand-printed, and on the principal cast "we made our own clothes" (Atwood, Tudum video). Few named retail pieces:
- **Season 1, Rave'N dress:** Alaïa Fall 2021, bought at the Bond Street store and altered by Atwood. Confirmed by Atwood to IndieWire, PEOPLE (Yahoo UK copy; Yahoo labels it PEOPLE) and Refinery29. It's past-season, so not buyable.
- **Season 2, break-in scene:** Adidas tearaway track pants and a glossy black puffer vest (Coveteur, Atwood and Sutherland quoted). The exact Adidas model isn't named.
- **Season 2, Venice gala:** sheer silk bobbinet costume and eye mask, custom (Tudum video).
- **Season 1 shoes, from Capital FM (Nov 2022, updated Apr 2024):**
  - Prada Monolith brushed-leather lace-ups. **Doubtful:** Capital says she "appears to wear" them.
  - Naked Wolfe "Slider" platform sneakers. **Doubtful:** Capital says "fans have ID'd" them.
  - No designer confirms either pair, so they may fail the source rule. I included the link so the next step can judge it.
- **Not used:**
  - Awards Focus interview (Jun 2026) and RTÉ interview (Sep 2025): no named pieces.
  - Hello! (Sep 2024): an on-set first look that describes the uniform only.
  - The Dr. Martens and Crocs Wednesday collections are merchandise, not what she wears on screen.

### Beetlejuice Beetlejuice (low)
Costume designer Colleen Atwood. Refinery29's interview describes Astrid's pieces: the Marie Curie gown in Japanese metal-nylon fabric, and a daisy dress from old stock fabric. All are custom, and no retail piece is named for Astrid. Atwood also used vintage pieces and Elena Dawson designs, but not tied to Astrid. Cultured magazine's interview has nothing on Astrid. The scenes are modern-day, so I kept the title.

### Titles rated none
- **Scream VI:** Avery Plewes's interview with the Motion Picture Association says Tara is kept in "baby tones", but names no pieces.
  - A POPSUGAR Australia Halloween piece (https://popsugar.com.au/?p=907150) seems to have Plewes naming Tara's "white Converse with the red stripe". I saw that only in a search summary. The page redirects to popsugar.com's homepage, so I couldn't open it and didn't use it.
- **Miller's Girl:** CinemaBlend's interview with the director describes Cairo's looks (pinstripe shirts, khaki shorts, a leather dress) but names no brands.
- **The Fallout:** the only costume interview I found is a blogspot repost that looks like a Fashionista article ("How Jenna Ortega and Maddie Ziegler..."). Fashionista refuses us, so I didn't open it.
- **Klara and the Sun, The Gallerist, Hurry Up Tomorrow, Death of a Unicorn:** coverage is all press-tour fashion. I found nothing on the characters' wardrobes. Klara is an android in a near-future setting.
- **Others:** nothing found.
- **Costume designer sources:**
  - Rotten Tomatoes cast-and-crew pages: Hurry Up Tomorrow, Death of a Unicorn, Miller's Girl, Finestkind, Scream (2022), The Fallout, Yes Day.
  - Klara and the Sun: Rome Film Fest programme. Rotten Tomatoes lists only "Mayes C. Rubeo".
  - Winter Spring Summer or Fall: its Wikipedia article.
  - No credit found: The Gallerist, American Carnage, Studio 666, The Babysitter: Killer Queen, You, Stuck in the Middle, Richie Rich. Rotten Tomatoes' studio_666 slug points to another film.
  - **Doubtful:** Hurry Up Tomorrow. Rotten Tomatoes lists both Erin Benach and Hannah Jacobs under Costume Design. Fandango (seen only in search) lists Hannah Jacobs.
- **New slugs (none are on the site yet):** klara-and-the-sun, the-gallerist, hurry-up-tomorrow, death-of-a-unicorn, winter-spring-summer-or-fall, millers-girl, finestkind, scream-vi, american-carnage, studio-666, scream-2022, the-fallout, yes-day, the-babysitter-killer-queen, you, stuck-in-the-middle, richie-rich.
  - Existing slugs kept: wednesday, beetlejuice-beetlejuice.

## Off-screen map
Rule for "buyable":
- **likely:** ready-to-wear from a current or recent collection, or shoes, jewelry and bags still sold
- **unlikely:** custom, couture, archival or vintage, one-of-one, or a no-alteration show piece

Pieces named, per appearance:
- **2026-10-19, Seth Meyers (Klara press):** Balmain Pre-Spring 2027 gold python-effect look (TZR). The date comes from Headline Planet's NBC photo captions.
  - **Doubtful:** "New York" is inferred. No opened page states where the show was taped. TZR and Marie Claire place her in NYC that day.
- **2026-10-19, Klara NYC screening (unlikely):** one-of-one Elias Matso corset gown (Marie Claire), plus nude Louboutin pumps (TZR).
- **2026-10-15, BFI London Film Festival (unlikely):** Torlowei slip with lace cap (Hello!, Dazed). TZR calls it custom and adds black Louboutin platforms.
- **2026-03-01, Actor Awards:** Christian Cowan Fall 2026 lace slip (Marie Claire) and Mikimoto necklaces (E!). Place: Shrine Auditorium (E!).
- **2026-01-24, The Gallerist premiere, Sundance:** Mugler Spring 2026 camel skirt suit. Same day, IndieWire Studio: Dior Spring/Summer 2026 green check shirt-dress. Both from Bustle, which gives the date and Park City.
- **2026-01-11, Golden Globes:** Dilara Findikoglu Spring 2026 two-piece gown (Marie Claire, Hola), Christian Louboutin heels (E!).
  - Place from E!: The Beverly Hilton. Marie Claire's "Beverly Hill Hotel" is a slip.
  - The gown is a heavily beaded runway sample. The Louboutins are the safer buy.
- **2025-11-28, Marrakech Film Festival:** Bevza Spring/Summer 2026 Look 21 (TZR).
- **2025-11-09, Netflix Wednesday FYC event:** Ann Demeulemeester Fall 2025 pinstripe vest and trousers (Marie Claire).
- **2025-10-23, InStyle Imagemaker Awards:** Amiri Spring/Summer 2026 gown and Ducie fur jacket (Marie Claire), Effy jewelry and the Bel Air place (Hello!). I didn't open InStyle itself.
- **2025-10-03, Givenchy Spring/Summer 2026 show:** Givenchy red ruffled dress straight off the runway, plus Clara Chehab jewelry.
  - **Doubtful:** check whether the dress went into production.
- **2025-10-01, Dior Spring/Summer 2026 show:** Dior denim mini and top (Bustle, Marie Claire).
- **2025-09-14, Emmys (unlikely):** Givenchy Fall 2025 jeweled illusion top, a show piece lent with no alterations allowed (E!, Marie Claire).
- **2025-08-14, Sydney fan event:** Valentino Resort 2026 coat, Valentino Panthea bag and Miista boots (Marie Claire).
  - **Doubtful:** Hypebae calls it Valentino Spring 2026, so the collection name conflicts.
- **2025-08, Seoul press conference:** Simone Rocha "Lady With a Bird" bodysuit and skirt (W, Tatler Asia, Hypebae).
  - **Doubtful:** no page states the day; W published on Aug 11, 2025. I wrote "2025-08".
  - W calls the bodysuit Spring 2025; Tatler and Hypebae call the skirt Fall 2025.
- **2025-08-05, NY premiere screening, Paris Theater:** Ann Demeulemeester leather-and-silk slip (Marie Claire says Fall 2025, W says Fall 2024), Miista "Shana" boots, $685 (W).
- **2025-08-04, Late Night with Seth Meyers:** Elena Velez corset dress and Black Suede Studio "Millie" mesh heels (W, Hola). The Aupen bag is one-of-one.
- **2025-08-04, Good Morning America:** Willy Chavarria skirt suit and hat (W, Marie Claire), Christian Louboutin Cassia pumps (Marie Claire), Dezi sunglasses (Marie Claire, Hola).
- **2025-07-31, Paris "Le Beach Club de Mercredi":** Andreas Kronthaler for Vivienne Westwood Fall/Winter 2025 gown (TZR, W, Bustle).
  - **Doubtful:** the cross pendant is Bond Eye in TZR but Loree Rodkin in Coveteur.
  - **Doubtful:** one W article says the event was Friday, another says Thursday. I kept Thursday Jul 31.
- **2025-07-30, London world premiere (unlikely):** Ashi Studio couture gown. Rainbow K jewelry is sold (Marie Claire).
- **2025-07-28, London photocall, Natural History Museum:** Givenchy Fall 2025 Look 32 and Jimmy Choo pumps (Marie Claire, TZR, Tatler Asia).
- **2025-05-31, Netflix Tudum live event, Kia Forum:** Markgong Spring/Summer 2025 trench dress (TZR).
- **2025-05-13, Hurry Up Tomorrow premiere (unlikely):** vintage Dior by Galliano newspaper dress (Marie Claire).
- **2025-05-05, Met Gala (unlikely):** custom Balmain (E!, Marie Claire).
- **2025-04-01, CinemaCon:** Versace blazer, shorts, shirt, belt and heels (Marie Claire).
- **2025-03-08, Death of a Unicorn world premiere, SXSW:** Oscar de la Renta Fall 2025 glen plaid suit and Kendra Scott earrings. The date (Sat, Mar 8), Austin and The Paramount Theatre are all on that Hola page.
  - This replaced the first draft's Mar 11 NY premiere entry (David Koma dress). Its only designer source was Tom + Lorenzo, a blog, and Grazia gave the date but no designer.
- **2024-08-30, London photocall, One Marylebone:** McQueen Resort 2025 blazer dress, Calzedonia tights, Le Silla "Uma" pumps (Marie Claire, Hello!).
- **2024-08-28, Venice premiere (unlikely):** custom Dior gown and a custom Paul Smith suit (Marie Claire, Hello!).
- **2024-08-19, NYC press day:** Thom Browne shirt, skirt, cardigan and brogue pumps, plus a Suzanne Kalan ring (Nylon, W, Marie Claire). The Ozias bag is custom.
- **2024-08-18, NYC press, street style:** VIVAIA shoes (Marie Claire, TZR).
  - **Doubtful:** the shoe style conflicts: Marie Claire says kitten heels, TZR says ballet flats.

Found but left out:
- **Rome Film Fest, Oct 17, 2026:** Roberto Cavalli Spring/Summer 2027 runway dress.
- **Klara London photocall, Oct 14, 2026:** Calvin Klein Spring 2027. Not in stores yet.
- **Academy Museum Gala, Oct 2025:** Grace Ling show piece.
- **Graveyard Gala, Aug 2025:** custom GapStudio.
- **Vanity Fair Oscar Party, Mar 2025:** archival Donna Karan.
- **Late Show, Mar 25, 2025:** Oscar de la Renta mosaic dress (W). The taping place isn't on the page.
- **Met Gala 2026:** only a fan account says she attended. Today's guest list doesn't name her.
- Street-style sightings that weren't clearly work, and anything personal.

## Sites that blocked us or were avoided
- **Refused our User-Agent (403), not retried with any tool:**
  - fashionmagazine.com (FASHION magazine's Wednesday outfit article)
  - bloody-disgusting.com (Cloudflare challenge, Scream VI costume interview)
  - scmp.com and parade.com (both seen by the helper run)
- **Not opened, per the run's list:** Hollywood Reporter, WWD, Footwear News, Gold Derby, Harper's Bazaar, Vogue (including vogue.ph and vogue.sg), EW, InStyle, Neiman Marcus, Fashionista, Red Carpet Fashion Awards, Backstage, Just Jared, CNN (also the CNN-affiliate and AOL copies of its Beetlejuice costume story), SheKnows.
- **Mistake:** I opened one InStyle syndication by accident: https://au.lifestyle.yahoo.com/beetlejuice-beetlejuice-fashion-comes-alive-114500045.html. The site's existing beetlejuice-beetlejuice.json already cites it as a source.
  - I only saw it was InStyle (Yahoo's "brands/instyle" tag) after it loaded. I deleted the copy and used nothing from it.
  - Worth checking in the next step: the existing title file still cites it.
- **Not used:**
  - Capital FM's link to Harper's Bazaar.
  - Yahoo/AOL copies whose original outlet I couldn't tell.
  - The AOL copy of PEOPLE's season 2 costume exclusive: it returned 404.
- **The search tool refused some domain filters,** so no filtered searches were run there: People, ELLE, Glamour, Cosmopolitan, Page Six, POPSUGAR, The Cut, Us Weekly.
