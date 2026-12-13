# Dakota Johnson: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Kate Young)
- 15 on-screen titles: 1 high (Materialists), 2 medium (Verity, The Lost Daughter), 4 low, 8 none
- 30 off-screen appearances (2024-01-27 to 2026-10-03), 22 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately: kinds, date format, 2024-01 or later, 1–3 articles each, at most 8 per title, URL format, and no banned or known-blocked domains.

## How pages were read

- WebFetch for most pages.
- **Marie Claire (US and UK):** WebFetch cut the article body off twice (the Kate Young and Valentino ambassador pieces). After that I fetched Marie Claire pages with curl, using the project User-Agent from `scripts/ua.js`, and read the text locally. Every Marie Claire page returned 200. Its URLs in the JSON are the pages' own canonical URLs.
- **Wikipedia:** networks and studios came from each title's own article infobox (distributor field), read through the Wikipedia API with the project User-Agent, 3 seconds apart. This is the same method `scripts/fetch-title-facts.js` uses.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Dakota_Johnson (career sections only), written in my own words.
  - I left out The Lost Daughter: the checker's personal-life filter matches "Daughter".
- **Credits:** https://en.wikipedia.org/wiki/Dakota_Johnson_filmography for titles, years and roles.
  - Years follow the filmography's first-screening year:
    - Our Friend: 2019 (TIFF); US release was 2021
    - Am I OK?: 2022 (Sundance); released on Max in 2024
    - Daddio: 2023 (Telluride); US release June 2024
  - Fifty Shades Freed: the role cell came back blank (a merged table row). The character is Anastasia Steele, the same as the other two films.
  - Left out:
    - The Three Incestuous Sisters (not released yet)
    - Flesh Impact and Loser Baby (shorts)
    - The Disappearance of Shere Hite (voice role)
    - The Office finale (one episode)
    - SNL hosting
    - Beastly, 21 Jump Street, Goats, Cymbeline, Chloe and Theo, Vale and similar small titles, to stay at 25
- **Networks and studios, each from the title's own Wikipedia infobox:**
  - Verity: Amazon MGM Studios (US and Canada)
  - Materialists: A24 (US)
  - Splitsville: Neon
  - Madame Web: Sony Pictures Releasing (Columbia Pictures)
  - Daddio: Sony Pictures Classics
  - Persuasion: Netflix
  - Am I OK?: Warner Bros. Pictures and Max. I recorded "Max".
  - Cha Cha Real Smooth: Apple Original Films via Apple TV+
  - The Lost Daughter: Netflix (US)
  - The High Note: Focus Features (US)
  - Our Friend: Gravitas Ventures
  - The Peanut Butter Falcon: Roadside Attractions
  - Wounds: Hulu (US)
  - Suspiria: Amazon Studios (US)
  - Bad Times at the El Royale: 20th Century Fox
  - Fifty Shades trilogy and The Five-Year Engagement: Universal Pictures
  - How to Be Single and Black Mass: Warner Bros. Pictures
  - A Bigger Splash: Fox Searchlight Pictures (US)
  - Need for Speed: Walt Disney Studios Motion Pictures (Touchstone banner)
  - The Social Network: Sony Pictures Releasing
  - Ben and Kate: Fox (from the article's lead; the infobox network line didn't parse)
- **Stylist: Kate Young.** Every page below was opened.
  - Marie Claire UK, 2025-06-06: "Longtime stylist Kate Young" (Cannes 2025 interview)
  - Marie Claire, 2025-08-20: Splitsville LA premiere
  - Marie Claire, 2026-01-28: Valentino couture show, "Pre-Fall 2026 selects she chose with stylist Kate Young"
  - W, 2026-04-24: TIME100 Gala, "Stylist Kate Young styled the look"
  - Marie Claire, 2026-09-16: Verity junket
  - Marie Claire, 2026-09-24: Verity London. This is the source used in the JSON.
  - Marie Claire, 2026-10-04: SNL
  - A search snippet linked Natalie Gilhool to the Valentino Cruise 2026 campaign alongside Young. I didn't open a page that says so, so she isn't recorded.
- **Brand ties, useful for step 3:**
  - Gucci ambassador from 2017/2018 until October 2025. Marie Claire says the Zurich Film Festival gown ended the run.
  - Valentino global ambassador since 2025-10-20 (Marie Claire)
  - Roberto Coin global ambassador since May 2025 (Marie Claire)
  - Many 2025–2026 looks are Gucci, Valentino or Roberto Coin.

## On-screen notes

- **Materialists (high).** Costume designer Katina Danabassis (Marie Claire interview and The Zoe Report, both opened). Named pieces:
  - Aritzia skirt suit and blazer
  - Vintage Versace skirt, Banana Republic blouse and Wolford tights
  - Paris Texas boots
  - Proenza Schouler blue "hero dress" with a Meuchner collar, worn with Bottega Veneta heels
  - Kamperett silk slip dress
  - Hereu tote
  - Dôen and Another Tomorrow
  - Also mentioned: Zara jeans, Gucci shoes, Simkhai, Nili Lotan and Filippa K
  - W's "wardrobe explained" piece (June 2024, updated March 2025) is built from on-set photos taken during filming, not from the finished film.
  - Refinery29, Who What Wear, Fizzy Mag, Harper's Bazaar India and Grazia UK were seen in search results but not opened.
- **Verity (medium, Lowen's wardrobe only).** Costume designer Jacqueline Demeterio (Marie Claire interview, opened).
  - Named pieces: Theory taupe cashmere coat, A.L.C. burnt-orange corduroy trousers, The Row black boots, and a red ribbed Versace dress. The Nod names the boots "The Row Nobilis boots" and the coat "Theory double-breasted cashmere".
  - The Who What Wear "exact outfits" article puts its products (Róhe coat, Citizens of Humanity corduroys, The Row Zipped Boot I, Reformation cardigan and jeans, Dôen top) under "Shop the Look" headings. They may be lookalikes, so check the text before using any.
- **The Lost Daughter (medium).** Netflix Tudum (opened), with costume designer Edward K. Gibbon. Nina's named pieces:
  - PCP cycling shorts, belly tops and tie-dye hoodie
  - Inamorata swimsuits
  - Vintage Alexander McQueen lemon-yellow leather miniskirt
  - Gap hoodie
  - Havaianas flip-flops
  - The Awards Daily and The Art of Costume interviews were seen in search results, not opened.
- **The High Note (low).** Jenny Eagan, per The Star (byline "AGENCY"; it says the interview first ran in Variety). It names no brands for Maggie, only T-shirts, thrifted pieces and a fringe jacket that belonged to Joni Mitchell.
- **Fifty Shades Freed (low).** Shay Cunliffe (CinemaBlend, opened):
  - Monique Lhuillier wedding gown (made for the film)
  - Stella McCartney and Agent Provocateur underwear, named by brand only
  - The corset article, Marie Claire UK and The Knot were seen in search results, not opened.
- **Fifty Shades Darker (low).** Shay Cunliffe (GMA Network, opened, 2017-02-08). Brit + Co (opened) covers the Monique Lhuillier masquerade gown and its ostrich-feather capelet, both made for the film. A Yahoo copy of a WWD story ("Monique Lhuillier Designs Slinky Silver Gown…") came up in search. I didn't use it because WWD is a known block.
- **Fifty Shades of Grey (low).** Mark Bridges (Time, opened, 2015-05-07). No brands. Time describes a gray silk chiffon graduation dress and a toggle coat Bridges designed.
- **None:**
  - **Splitsville:** no costume designer found. The Rotten Tomatoes "splitsville" page is a different film.
  - **Daddio:** IMDb was named in a search summary but not opened, so no designer is recorded.
  - **Our Friend:** same as Daddio; an IMDb snippet named Alana Morshead, but I didn't open it.
  - **The Peanut Butter Falcon:** nothing found.
  - **Am I OK?:** April Napier (Rotten Tomatoes, opened).
  - **Cha Cha Real Smooth:** Michelle Thompson (Rotten Tomatoes, opened).
  - **How to Be Single:** Leah Katznelson (Rotten Tomatoes, opened).
  - **A Bigger Splash:** Giulia Piersanti (Grazia, opened). Coverage is all about Tilda Swinton's Raf Simons/Dior pieces; nothing names Penelope's.
- **Skipped:**
  - Madame Web: superhero film. Search found no named modern pieces; the costume designer is Ngila Dickson per search results.
  - Period films: Persuasion, Suspiria, Bad Times at the El Royale and Black Mass.
  - Wounds: not searched.
  - The Yahoo story "The Costumes in 'The Lost Daughter' Symbolize…" reads like a Fashionista piece, a known block, so I didn't use it. The other Yahoo Lost Daughter interview has an unknown original outlet, so I didn't use it either.
- **Domains not in `data/source-allowlist.json`:** thenodmag.com, fizzymag.com, harpersbazaar.in, marieclaire.co.uk, brit.co, gmanetwork.com, time.com, awardsdaily.com, theartofcostume.com and rottentomatoes.com. Rotten Tomatoes is used only as a costume-designer source. Add a domain to the allowlist only if step 2 uses it.

## Off-screen notes, including doubts

- **2024-02-05, Madame Web press day.**
  - Marie Claire's page was published 2024-02-06 00:37 UTC (Feb 5 evening in the US). W dates the outing Feb 7.
  - I used Feb 5, because Marie Claire had published before Feb 7.
  - Marie Claire names: Loeffler Randall sandals, a Bottega Veneta Sardine bag, a Gucci leather jacket, a Gucci Jackie Notte bag and Gucci sunglasses.
  - W names: a Carolina Herrera Pre-Fall 2024 red top and palazzo pants, and a Rebecca Vallance pinstripe suit.
- **2024-01-27, SNL hosting.** W names a Tom Ford jumpsuit (no season) and a Jimmy Choo bag. Whether the jumpsuit is ready-to-wear isn't stated, so "likely" is a guess.
- **2025-06-07, Materialists NY premiere.** Marie Claire and W say the Gucci gown is from the Cruise 2026 collection. Tatler Asia and Fashonation (search results only) call it custom. Messika jewelry; the Gucci Horsebit 1955 bag and Oliver Peoples x Khaite sunglasses were worn leaving the hotel.
- **2025-06-05, Materialists press tour.** Only Coveteur (Nensi Dojaka dress and Gucci Jackie bag). The date is inferred from its "yesterday". The event name isn't given.
- **2025-05-30, Materialists press tour.** The date is inferred from Coveteur's "last Friday"; Marie Claire's story ran May 31.
  - Marie Claire names: Khaite Saraphina Jacket, Commando Classic Control Bodysuit, Khaite Colt Wedge and Gucci Panthos sunglasses.
  - Marie Claire credits the necklaces "via @dakotajohnsonscloset", a fan Instagram account. Treat the jewelry as a fan-account identification.
- **2026-10-03, SNL.** Marie Claire dates the vintage Versace Fall 2013 dress "per @dakotajohnsonscloset", another fan account. The Giuseppe Zanotti Intriigo Mule 90 and the Roberto Coin pieces are buyable, but the main dress is archive, so I marked it "unlikely".
- **2025-09, Kering Caring for Women Dinner.** The exact date wasn't found; Hola's story ran 2025-09-17.
  - The Gucci black lace gown is probably custom, so I marked it "unlikely".
  - Marie Claire's Verity London piece names the lingerie underneath: Fleur du Mal Top Stitch Convertible Bra.
- **2026-09, Verity press junket.** Marie Claire ran 2026-09-16; the exact day isn't stated. It names: Toteme Everyday Dress, Jude wedges and a vintage Valentino Rockstud tote.
- **2026-04-23, TIME100 Gala.** W names Valentino and Roberto Coin but no season. Aggregator sites in search results (not used) called it Valentino Fall/Winter 2026 ready-to-wear.
- **2026-09-22, Vogue World: Milano.** Nylon (opened) names a Valentino Fall/Winter 2026 runway dress and a Valentino Spike bag. The Coveteur MFW SS27 roundup was seen in search results only.
- **2025-10-26 Vogue World: Hollywood and 2025-11-16 Governors Awards.** Valentino Spring 2026 runway looks, plus Jessica McCormack jewelry at the Governors Awards. Marked "likely" because they are runway ready-to-wear.
- **2025-12-05, Red Sea.** Phoebe Philo medallion necklace, Completedworks beaded necklace, and Chloé Fall 2025 Look 37 (evening). The previous night's Giant premiere gown was custom Alessandra Rich; I left that appearance out.
- **2025-05-19, Cannes.**
  - Recorded: the Splitsville after-party (Saint Laurent floral slip dress and Boucheron earrings, per W).
  - Left out: the Highest 2 Lowest premiere (custom Gucci, pink fringe) and the Splitsville photocall (Gucci LBD, no other detail).
  - An AOL copy credited to Elle came up for the after-party. I didn't use it.
- **Also left out:**
  - Madame Web Vogue Brazil Ball (custom Annie's Ibiza)
  - Madame Web Mexico City (vintage Luis Estévez)
  - Kering dinner September 2024 (no date)
- **Personal-life items skipped:**
  - Off-duty sightings: a St. Vincent concert (Marie Claire, Aug 2026), December 2025 leopard-coat street style, and a Marie Claire "date night" Valentino story
  - A Bustle/AOL "revenge dress" framing of the Materialists premiere
  - Family mentions in the Splitsville premiere coverage

## Sites that blocked me

- rappler.com: 403 (Fifty Shades Darker gown article). Not retried.
- entertainment.inquirer.net: 403 (Fifty Shades Darker gown article). Not retried.
- fidm.edu: redirects to asufidm.asu.edu, so the page is gone. Not followed.
- I didn't try the known blocks: WWD, Footwear News, InStyle, Parade, The Hollywood Reporter and Fashionista.
