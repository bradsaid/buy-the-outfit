# Tessa Thompson: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Karla Welch)
- 11 on-screen titles: 2 medium, 3 low, 6 none
- 25 off-screen appearances, 20 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those separately: kinds, date format, 2024-01 or later, 1–3 articles per appearance, and no banned domains. I used about 37 of the 40 allowed web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Tessa_Thompson (read through the Wikipedia API), written in my own words.
  - Breakthrough: Dear White People (2014), which won her the Gotham breakthrough award.
  - Best known for: Bianca in Creed, Creed II and Creed III; Valkyrie in the Marvel films; Westworld; Sorry to Bother You; Men in Black: International; Passing.
  - Awards: BAFTA Best Actress nomination for Passing, and a Golden Globe nomination (Best Actress, Drama) for Hedda. The same page covers the 2026 Broadway debut in The Fear of 13.
- **Credits:** the "Acting credits" tables on the same Wikipedia page (no separate filmography page exists). Character names come from those tables.
  - **Networks and studios:** taken from each title's Wikipedia infobox, fetched in one Wikipedia API batch.
    - Where an infobox lists more than one distributor, I gave the US one, or both where there are two main ones (Creed III: MGM in the US, Warner Bros. internationally).
    - **Mississippi Damned has no distributor in its infobox.** Its article says the film premiered on Showtime in 2011 and was distributed by ARRAY in 2015. I used "ARRAY". Swap it out if that looks odd.
  - **Years** follow the Wikipedia filmography. The Listener is listed as 2022 (Venice premiere), though its US release was March 2024. Little Woods is listed as 2018 (Tribeca), though its US release was 2019.
  - **Left out:**
    - Voice roles: Lady and the Tramp (2019), BoJack Horseman, Tuca & Bertie, What If...?, Marvel Zombies, Brave Girl Rising
    - Minor or cameo: The Marvels (2023), Between Two Ferns: The Movie
    - Guest spots: Cold Case, Grey's Anatomy, Heroes, Private Practice, Rizzoli & Isles, Portlandia, Drunk History, Dear White People (TV, 2 episodes) and others
    - Shorts: Dirty Computer, The Grand Romantic
    - Smaller films: Furlough, Salt Water, South Dakota, Make It Happen and others
    - Producer-only or not yet released: Is God Is (2026, producer), Foxfinder (TBA, filming)
- **Stylist: Karla Welch.** The JSON cites Who What Wear UK, Met Gala 2026 ("STYLED BY: Karla Welch"). Other pages I opened that credit her:
  - Coveteur, Hedda press tour (Oct 23 2025)
  - W, Critics Choice Celebration of Black Cinema (Dec 10 2025)
  - Grazia, Academy Museum Gala (Oct 2025)
  - Who What Wear, Hedda press red skirt (Oct 22 2025)
  - W, Acne Studios look (Jan 16 2026)
  - Who What Wear, Golden Globes 2026 and Spirit Awards 2026
- **Earlier stylists, not in the JSON:**
  - **Wayman Bannerman and Micah McDonald (Wayman + Micah)** styled her for years before Welch.
    - W (Dec 2021, Del Core dress) names them.
    - LA Mag (May 2025) recalls their 2018 Met Gala look for her.
    - Hola US says her style "shifted" when she teamed up with them.
    - I found no page naming them for 2025–2026.
  - **Shiona Turini:** a search snippet credits her with a June 2024 V&A party look. I didn't open a page that says so, so she isn't listed.

## On-screen map

Left off the map as period, fantasy or superhero costume: Hedda (1950s), Passing (1920s), Sylvie's Love (1950s–60s), Thor: Ragnarok, Avengers: Endgame, Thor: Love and Thunder and The Marvels.

- **His & Hers (medium).** Costume designer Mirren Gordon-Crozier (PureWow, Jan 29 2026).
  - PureWow names a COS trench, an &Daughter argyle sweater, a Khaite snakeskin belt and an early-2000s Chanel Cerf tote. Many other pieces in that article are "similar" shopping picks, not her actual pieces.
  - The second article is ELLE's "Why Tessa Thompson Only Wears One Color in 'His & Hers'", syndicated on AOL. AOL returned 404 to my fetcher and elle.com is not reachable from here. I saw it only in search results, so check it opens.
  - Most piece-level IDs I saw in searches (a Zara trench, a Ralph Lauren leather blazer, L'Agence) trace to WornOnTV, so I didn't use them.
- **Sorry to Bother You (medium).** Costume designer Deirdra Elizabeth Govan.
  - Several interviews, but most of Detroit's pieces are custom (earrings made in-house or with a friend, a bra made from army-surplus gloves).
  - The one store-bought piece named is the "The future is female ejaculation" T-shirt from Otherwild (Nylon). Refinery29 notes the earrings were sold as film merch.
  - I opened Nylon and Refinery29. I saw Inverse, the Motion Picture Association (motionpictures.org) and Hypebae only in search results.
- **Westworld (low).**
  - The costume designer shown in the JSON is Debra Beebe, for season 4 (MPA and W, Aug 2022).
  - Season 1 was designed by Ane Crabtree (Westworld Wikipedia page). A Business Insider snippet says season 3 was Shay Cunliffe, but I didn't open it.
  - W names an Armani gown and an Alexander McQueen belt on Charlotte Hale. Seasons 3–4 are set in the near future, but with designer clothes.
- **Creed III (low).**
  - Costume designer Lizz Wolf, per Rotten Tomatoes cast and crew.
  - The Citizen (Apr 12 2023) names the Thebe Magugu Heirloom Blouse, worn in the South Africa fight scene.
- **Men in Black: International (low).** Costume designer Penny Rose. Agent M's suit is a Paul Smith "A Suit to Travel In" suit, made by Paul Smith with Rose (California Apparel News, May 2019; Harper's Bazaar Arabia). The Fashionista article returned 403, so I saw it only in search results.
- **No coverage found:** Creed, Creed II, Little Woods, Annihilation, War on Everyone and The Listener. Costume designers come from Rotten Tomatoes cast-and-crew pages. The Listener's page lists no costume designer.
- **Doubtful:**
  - Rotten Tomatoes lists three costume designers for Creed (2015): Emma Potter, Antoinette Messam and Sekinah Brown. Their exact roles are unclear.
  - Rotten Tomatoes credits Lizz Wolf on both Creed II and Creed III. That's plausible, but I couldn't check it against IMDb (blocked).

## Off-screen map: notes per appearance

- **Coverage is concentrated in Sept 2025 to Jun 2026:** the Hedda campaign, awards season, His & Hers and The Fear of 13.
- **2024: none.** I found no 2024 appearance where a credible outlet names the pieces.
  - W mentions a 2024 premiere LBD and a 2024 Met Gala after-party look, but names no designer for either.
  - BuzzFeed says she wore Chanel to the 2024 Met Gala. BuzzFeed is not a fashion source, and Grazia's 2024 Met Gala page names no designer for her.
- **Hedda press day, NYC, Oct 21 2025 (three looks):**
  - Commission SS26 rugby shirt, check skirt and moto coat, with an Hermès Birkin. Grazia and W place this at LIVE with Kelly and Mark.
  - Tory Burch SS26 red leather skirt and cardigan. Grazia places this at Watch What Happens Live; Who What Wear says she wore it leaving LIVE. **The sources disagree on which show.**
  - Willy Chavarria red satin in the evening (Grazia).
- **Oct 20 2025:** Hedda screening at the Museum of Arts and Design. Maria McManus SS26 silk bomber and lace-trimmed skirt (W, Coveteur).
- **Oct 19 2025:** Newport Beach Film Festival Honors. Simone Rocha SS26 sequin-and-lace bra top and vinyl skirt (Coveteur). The date and Balboa Bay Resort venue come from a festival announcement snippet in search results.
- **Oct 18 2025:** Academy Museum Gala. Yellow Balenciaga SS26 dress from Pierpaolo Piccioli's first collection (Grazia, which credits Welch). I marked it likely buyable as runway ready-to-wear.
- **London Film Festival (Erdem SS26 white mini dress):**
  - The exact date isn't in a source I can use. The festival ran Oct 8–19 2025, and a Just Jared URL suggests Oct 13.
  - Coveteur also mentions a Screen Talk skirt suit and an all-leather look, with no designer named, so I left those out.
- **Hedda LA screening (Khaite Quan top):** no date in any source. W says it was a 2025 screening.
- **TIFF premiere, Sep 7 2025:** archival Chanel Fall 2022 Haute Couture, so unlikely buyable. Coveteur also mentions archival Celine SS18 at another screening (no date or place), which I left out.
- **Tribeca Chanel luncheon outing (Sep 2025):** marked unlikely buyable.
  - Vintage Chanel tweed jacket, bag and sunglasses.
  - The Public Laundry Fiona Apple T-shirt ($49) is buyable.
  - The exact luncheon date isn't given; the article is from Sep 17 2025.
- **Gotham Awards (Dec 1 2025) and Vanity Fair x Amazon MGM party (Jan 10 2026):** both from Schiaparelli's own news pages, both Ready-to-Wear SS26. These pages give no year, but Dec 1 2025 and Jan 10 2026 fall on the weekdays they name.
- **Jan 8 2026, Los Angeles (doubtful):** Schiaparelli's page says ready-to-wear SS26: a burgundy wool suit with bijoux buttons and a Mini Secret Bijoux bag.
  - The page's listing headline instead says "Haute Couture at the 17th Governors Awards" with the date 15 November 2026. That headline seems to belong to a different post, whose URL returned 404.
  - **Check this page before using it.**
- **Governors Awards (Nov 2026):** not in the JSON. The Schiaparelli news index lists "Tessa Thompson wears Schiaparelli Haute Couture at the 17th Governors Awards" (15 November 2026), but the post 404'd.
- **Golden Eve (Jan 6 2026):** Monse Pre-Fall 2026 slate column gown and Christian Louboutin Miss Z pumps, styled by Welch.
  - Source: WWD / Footwear News, seen in search results. wwd.com redirects to a TollBit paywall gateway, so I didn't open it.
  - RealityTea covered the same look but is excluded as a gossip site.
- **New York Theatre Workshop benefit gala (2026) and Late Night with Seth Meyers (2026):**
  - Both come only from WWD headlines and snippets in search results; I couldn't open either (TollBit redirect). Exact dates unknown.
  - NYTW gala: silk suiting and Louboutin Miss Z pumps.
  - Seth Meyers: Eckhaus Latta fall 2026 gossamer top and skirt.
- **Golden Globes (Jan 11 2026):** Balenciaga gown and Bulgari jewelry (W, Who What Wear, Irish Times). A Fashion Magazine snippet calls it custom, but that site blocked me (403). Marked unlikely buyable.
- **Met Gala 2025 and 2026:** both custom (Prabal Gurung in 2025, Valentino in 2026), so unlikely buyable. 2026: Who What Wear UK lists "Valentino dress; Pandora jewelry". The "custom" wording for both comes from search snippets.
- **Jan 15 2026:** W describes two looks the same day: Acne Studios SS26 (styled by Welch), and Chanel SS26 by Matthieu Blazy with Chanel slingbacks. W doesn't name an event. A Ground News headline says the Acne look was worn to SiriusXM.
- **Aspen (Moncler):** Who What Wear, Feb 7 2026, says only "recently", so the date is given as 2026. Items named: Devez field jacket, wool gabardine cargo pants and Envile combat boots.
- **March 2026 Tory Burch FW26 look:** red sweater, brown leather skirt and Pierced Pumps (Who What Wear, Mar 13 2026). Neither Who What Wear nor Marie Claire UK names the place.
- **Jun 1 2026, New York, Fear of 13 promotion:** Giovanna Flores upcycled patchwork dress (likely one of a kind) and Jude "Haze" pumps (W).

## Left out

- **Fear of 13 opening night (Apr 15 2026):** Broadway.com describes a "peony-adorned dress" but names no designer. A Ground News summary credits Commission, but I couldn't confirm it.
- **Fear of 13 photocall (Commission FW25/FW26):** the only source is a Red Carpet Fashion Awards blog post syndicated on Yahoo.
- **Harper's Bazaar x Bulgari ICONS (Sep 2025):** the Willy Chavarria SS26 claim appears only on a radio-station slideshow (hot1009).
- **Tory Burch SS26 show, NYFW (Sep 2025):** The Zoe Report describes her blazer, sheer skirt and silk polo but names no brand.
- **Balenciaga show at Paris Fashion Week SS26:** Nylon caption only, outfit not described.
- **Sundance Institute gala (Jan 24 2025):** WWD via Yahoo describes a pinstripe suit but names no designer.

## Sites that blocked me

- **403:** fashionmagazine.com, essence.com, fashionista.com, imdb.com, amp.cbc.ca.
- **404 to my fetcher:** aol.com article URLs.
- **wwd.com:** redirects to tollbit.wwd.com, a paywall/bot gateway. I didn't follow it.
- **Wikipedia API:** rate-limited me (429-style message) once. I waited, then used a single batched request.
- **Not available to the search tool:** vogue.com, harpersbazaar.com, instyle.com, elle.com, glamour.com and people.com. So the obvious Vogue and Bazaar red-carpet sources are missing from this map, and the next step might find more there.
