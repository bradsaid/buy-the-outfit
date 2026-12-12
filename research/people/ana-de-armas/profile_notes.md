# Ana de Armas: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 23 credits and 1 stylist (Samantha McMillen)
- 14 on-screen titles: 1 medium (No Time to Die), 1 low (Blonde), 12 none
- 24 off-screen appearances (2024-01 to 2026-11-12), 17 of them likely buyable

`node scripts/check-research.js research/people/ana-de-armas/profile.json` reports no issues. I also checked by script:
- only allowed kinds, dates from 2024 on, newest first
- 1 to 3 articles per appearance and no more than 8 per title
- no banned or refused domains

Pages were fetched with curl and our own User-Agent (`scripts/ua.js`). Wikipedia was queried through its API, with requests at least 3 s apart. I ran about 33 web searches; one was refused (see the end). Every URL in the JSON was opened and returned 200 on a final recheck. The Wikipedia article was read through the API.

## Bio
- Written from https://en.wikipedia.org/wiki/Ana_de_Armas: the lead, the Career sections and the "Awards and nominations" table.
- Award claims checked against that table:
  - Golden Globe nominations: 77th (2020), Best Actress Musical or Comedy, for Knives Out. 80th (2023), Best Actress Drama, for Blonde.
  - 95th Academy Awards: Best Actress nomination for Blonde. The lead says she was "the first Cuban nominated" for it.
  - 76th BAFTAs and 29th SAG Awards: nominations for Blonde.
- She has no major wins, so the bio names nominations only. I left out the Saturn win (46th) for Knives Out, the Actors and Actresses Union wins and the Razzie nominations.
- No personal life. I didn't use the Early life or Personal life sections. The infobox's partner and spouse fields were ignored.
- The bio says "Cuban-born". The article's short description is "Cuban-Spanish-American actress".
- The old bio on the site (data/celebs/ana-de-armas.json) said she "leads" Ballerina. The new one says the same, and adds Joi, Paloma and the four Blonde nominations.

## Credits
- **Source:** the Filmography tables in the main article. "Ana de Armas filmography" doesn't exist on Wikipedia (I searched with the API).
- **Networks and studios:** from each title's infobox. All 23 title pages came in one API request.
  - **No Time to Die:** the infobox lists United Artists Releasing (US) and Universal Pictures (UK and Ireland), with studios MGM and Eon. I wrote United Artists Releasing. The site's data/titles/no-time-to-die.json says "MGM / Universal". Pick one at import.
  - **Wasp Network:** distributors are Memento (France), Wanda (Spain) and Netflix (select territories). I wrote Netflix.
  - **The Informer:** Vertical Entertainment (US). Warner Bros. distributed it in the UK.
  - **Overdrive:** Paramount Pictures (US). French and Belgian distributors are also listed.
  - **Eden:** Vertical.
  - **Deep Water:** Hulu.
  - **Ghosted:** Apple TV+ (Apple Original Films).
- **Years:**
  - **Eden:** listed as 2024, as the filmography has it (TIFF premiere Sep 7, 2024). Its US release was Aug 22, 2025.
  - **Wasp Network:** 2019 (Venice). Its French release was 2020.
  - **Hispania, la leyenda:** the series ran 2010 to 2012. The filmography gives her years as 2010–2011 (17 episodes), so I wrote 2010–2011.
  - **El Internado:** 2007–2010 (56 episodes).
- **Blonde role:** the filmography says "Norma Jeane". The site's looks say "Norma Jeane / Marilyn Monroe".
- **Left out:**
  - Short films: Y de postre, qué; Ánima; Perrito chino; Corazón.
  - Films with no Wikipedia page, so no distributor to cite: Madrigal (2007), Blind Alley (2011), Faraday (2013), Anabel (2015).
  - El edén perdido (2007 TV film).
  - SNL host (one episode, 2023), music videos, and Call of Duty: Black Ops 6.
- **No releases after Ballerina (2025)** are in the filmography. I saw these projects only in search results and didn't include them: Sweat, Impunity, Palm Grove, Deeper, Reenactment, Safe Houses, Bananas. W (Nov 12, 2026) says she "gears up for the release of the psychological thriller Sweat".

## Stylists
- **Samantha McMillen.** The JSON cites Marie Claire, LV Fall 2025 show (Mar 10, 2025): "Styled by Samantha McMillen".
- Other pages that name her:
  - Hola, Ballerina London premiere (May 23, 2025): "su estilista de confianza, con la que lleva años trabajando, Samantha McMillen"
  - Hola, CCXP São Paulo (Dec 9, 2024)
  - Hola, Fondation Louis Vuitton event (Sep 10, 2024)
- **Doubtful for 2026:** I found no credible page from 2026 that names her stylist.
  - A search summary credited McMillen for the LV show in Oct 2026, but the source was comicbasics.com, a blog. I didn't use it.
  - She is probably still the stylist, but this isn't confirmed for 2026.
- Not clothing stylists: makeup Mélanie Inglessis (Hello!, Hola), hair Halley Brisker (Golden Globes 2026, Hola) and Jenny Cho (Sep 2024, Hola).

## On-screen map
I included every credit from 2015 on with a modern-day setting. I also included Blonde because it is already on the site. Skipped:
- Eden: 1930s Galápagos.
- Wasp Network: 1990s.
- Blade Runner 2049: science fiction.
- Hands of Stone: 1970s boxing.

### No Time to Die (medium)
- **Costume designer:** Suttirat Anne Larlarb. The source is the Motion Picture Association's interview with her; Rotten Tomatoes and Wikipedia agree.
- **Paloma's look is well covered but small:** one scene, one outfit.
  - **Michael Lo Sordo 'Alexandra' gown:** in Christie's lot title, Marie Claire AU, Boss Hunting, Citizen (ZA) and Wikipedia.
    - Boss Hunting has the designer's account: Larlarb ordered 10 copies of the navy silk-satin Alexandra.
    - Marie Claire AU says Lo Sordo renamed it for the film and it sold out four times at Net-a-Porter. Check whether it is still sold.
  - **Chopard Green Carpet jewelry:** JCK names the necklace (43 ct), bracelet (82 ct) and earrings (14 ct). This is haute joaillerie, so not really buyable.
  - The Jimmy Choo clutch and Aquazzura sandals already on the site come from the Christie's lot.
- The MPA interview doesn't name Paloma's pieces, so it is the costume source only.

### Blonde (low)
- Costume designer Jennifer Johnson (the site's existing source, A.frame/Oscars newsletter). That URL now redirects to newsletter.oscars.org/news/post/... and returns 200.
- It's a period film, and every piece on the site is a custom recreation or vintage. I rated it low because nothing is buyable.
- The 2 articles are the site's existing sources. I reopened both.

### Titles rated none
- **Ballerina:**
  - **Costume designer:** Tina Kalivas, from her agency CV (Casarotto Ramsay, PDF dated Feb 2026), which lists Ballerina (Len Wiseman, Lionsgate). IMDb's bio says the same, but I saw that only in search results.
  - **Doubtful:** DiLei (Italian magazine, "Movie Look Addicted") credits "Judianna Makovsky" instead. Rotten Tomatoes' Ballerina page lists no costume designer, and Wikipedia doesn't name one.
  - DiLei describes Eve's looks: dark tutus, black gloves, lug-sole boots, tactical belts, a tearaway black evening dress over a combat suit, and a studded ballet dress on ice. It names no brands, so I didn't list it.
  - I searched for named on-screen pieces and found only replica-jacket shops, which I didn't use.
- **Knives Out:**
  - Syfy Wire's costume piece describes Marta's textured knits, cropped pants, white tennis shoes and colorful scarf, but names no brands.
  - Search results say Jenny Eagan doesn't know the brand of even Ransom's famous sweater. I didn't open Hollywood Reporter.
- **The Gray Man:** a goldenglobes.com piece on Judianna Makovsky came up in search, but the summary said it covers the male leads. Not opened.
- **Deep Water:** Net-a-Porter's "Art of Style" profile of Heidi Bivens (search only) is about her own wardrobe, not Melinda's.
- **Ghosted, The Night Clerk, Sergio, The Informer, Overdrive, War Dogs, Exposed, Knock Knock:** nothing found.
- **Costume designer sources:** Rotten Tomatoes cast-and-crew pages for Ghosted, The Gray Man, Deep Water, The Night Clerk, Sergio, Knives Out, The Informer, Overdrive, War Dogs, Exposed and Knock Knock. I checked that Ana de Armas is in each page's cast.
- **New slugs:** ballerina, ghosted, the-gray-man, deep-water, the-night-clerk, sergio, knives-out, the-informer, overdrive, war-dogs, exposed, knock-knock.
  - Existing slugs kept: blonde, no-time-to-die.

## Off-screen map
Rule for "buyable":
- **likely:** ready-to-wear (including runway pieces from a current or recent collection) or a named shoe or bag that is sold
- **unlikely:** custom, couture, high jewelry or archive

She is a Louis Vuitton ambassador, so most red carpets are custom LV and are marked unlikely. The buyable looks are mostly press days, fashion shows and street style while working.

Pieces named, per appearance:
- **2026-11-12, Latin Grammys:** Elie Saab Spring 2027 silk gown with a floral print and lace (Hello! twice).
  - The date and venue come from Wikipedia's "27th Annual Latin Grammy Awards" (MGM Grand Garden Arena).
  - **Doubtful:** Hello! 934921 says "Wednesday" (the ceremony was Thursday) and spells it "Ellie Saab".
  - A runway gown, so check that it went into production.
- **2026-11-11, Latin Recording Academy Person of the Year Gala:**
  - Wiederhoeft corset dress with lace cap sleeves, sheer skirt and tassels (W, Hola).
  - Black pointed heels, no brand named (Hello!).
  - The date is from Hello!. The place (Las Vegas) is from W and Hello!. No page names the venue.
  - **Doubtful:** no page says whether the dress is a stock style.
  - All 3 articles also cover her relationship. Use only the outfit details.
- **2026-10-17, Academy Museum Gala (unlikely):** LV black velvet gown, LV "Sirius" high-jewelry necklace and Mythica earrings (Hello!). The date is from Hello!'s Getty caption.
- **2026-10-06, LV Spring/Summer 2027 show:** TZR says "lace-up jacket, shorts, and knee-high boots". Hello! says an LV blazer worn as a mini dress over shorts.
  - The date is from Hello!'s caption. The Cour Carrée du Louvre is from FashionUnited ("Tuesday"), which doesn't mention her.
  - I saw "Donna High Boots, $2,480" only on blog sites in a search summary. Not used.
- **2026-10-04, Paris street style:** LV pale-pink fuzzy cardigan, black pencil midi skirt and black knee boots (Hola, which gives "el pasado 4 de octubre").
  - Only the cardigan's brand is named.
  - **Borderline:** she was talking to fans in the street during Fashion Week.
- **2026-04-29, LV Mythica High Jewelry presentation (unlikely):** LV Virtuosity "Maestria" emerald choker, earrings and ring. The white dress's brand isn't named.
  - The date comes from Hola ("el día de ayer", published Apr 30). The place is "the Moroccan desert"; no town is named.
- **2026-01-11, Golden Globes (unlikely):** custom LV black lace-and-sequin gown, LV Pure V high-jewelry necklace and an LV Diamonds ring (Hola). The Beverly Hilton is from Hola US.
- **2025-08-07, Ballerina Tokyo premiere (unlikely):** custom LV silk-muslin crystal gown. Hola says "este jueves" (published Aug 8), so I wrote Thu Aug 7. Roppongi Hills.
- **2025-05-28, Ballerina Paris premiere:** custom LV gown and LV high jewelry. Marie Claire says Christian Louboutin platform pumps, $1,195.
  - Marked likely only because of the Louboutins.
  - **Doubtful:** Hola says she wore white sandals. Check the photos before recording the shoes.
- **2025-05, Ballerina press in Berlin:** Alessandra Rich Fall/Winter 2025 white dress with a bow collar (Hola, Jun 4, 2025, in the LA premiere article). A menswear suit and tie with no brand is also mentioned.
  - No page gives the day. It was the Berlin premiere week, late May.
- **2025-05-22, Ballerina London premiere (unlikely):** custom LV crystal-scale gown by Ghesquière (Hola, "Anoche", published May 23). Cineworld, Leicester Square.
- **2025-05-13, Barry's NoHo Ballerina class:**
  - Celine ivory lace bolero and Celine jeans (Hello!)
  - Fleur du Mal Luxe Triangle Bra, $98 (Who What Wear; Marie Claire also gives $98)
  - LV Speedy Cargo Vibe bag, £2,890 (Hello!)
  - Black boots, no brand named
  - The date is from a Getty caption on Marie Claire.
- **2025-05-12, Tribeca:** LV Academy Loafers and LV Around Me PM bag (Marie Claire), plus a black leather mini skirt (Hola).
  - **Borderline:** street style during press week.
- **2025-05-11:** LV Sneakerina in tan, $975, with an LV monogram hobo and white jeans (Marie Claire).
  - **Doubtful:** a second Marie Claire article says she wore them landing at JFK on May 10, so this may be a travel-day sighting.
- **2025-04-03, CinemaCon Big Screen Achievement Awards (Action Star of the Year):** Rodarte sequin-lace nude dress and Aquazzura heels (Hello!). The date and Omnia, Caesars Palace come from Hello!'s caption.
- **2025-04, CinemaCon press:** black Adidas Samba, brown leather bomber, black tee, leather shorts and tortoiseshell sunglasses (Marie Claire).
  - No day is given. Marie Claire published on Apr 1.
- **2025-03-10, LV Fall 2025 show:** LV embroidered lace slip, LV floral silk robe, LV Biker bag (larger size), black pumps and a diamond ring (Marie Claire, Hola).
  - Hola (May 2025) says the dress and kimono are from LV's Spring/Summer 2025 collection.
- **2025-03-02, Oscars (unlikely):** LV silk-crêpe halter gown with crystal tulle, LV high-jewelry Flight earrings and an Astre Rouge ring (Hola, Hello!). Dolby Theatre is from Hola.
- **2024-12-08, CCXP São Paulo, Ballerina panel:** Proenza Schouler navy sheer long-sleeve midi dress (Hola). The article says "El domingo" (published Mon Dec 9).
- **2024-11, LV 57th Street NYC store opening:** head-to-toe LV sequin minidress, knee-high boots and a matching bag (Hola). No product names.
  - The day isn't given. Hola published on Nov 15.
- **2024-09-10, Fondation Louis Vuitton award ceremony:** LV Fall/Winter 2024 blue satin coat, white miniskirt and black top (Hola, "hoy").
  - Hola doesn't name the award.
  - Hola said the coat wasn't yet in stores in Sep 2024.
- **2024-09-07, Eden premiere at TIFF (unlikely):** custom LV blush bodysuit and embroidered skirt, plus LV high jewelry (fashionpress.it, which reads like LV's press note). Roy Thomson Hall.
- **2024-05-23, LV Cruise 2025 show:** LV bra top, sequin midi skirt and blazer, plus metallic heels (Hola; its headline wrongly says Paris).
  - The date and Park Güell come from a Getty caption on another Hola page (the Nov 2024 store-opening article).
- **2024-01, Australian Open:** LV Monogram bouclé miniskirt, €2,500, and LV Cruise 2024 faux-leather biker top, €2,700 (Hola, Jan 28, 2024).
  - **Doubtful:** the day. Hola says she revealed the trophy with Jim Courier "poco antes de que empezara el torneo", which could mean before the final or before the tournament.
  - These pieces may be sold out by now.

Found but left out:
- **LV Fall 2026 show, Mar 10, 2026:** Hola describes a white knit backless dress but doesn't name the brand.
- **LV Spring 2026 show, Sep 30, 2025:** TZR lists her but doesn't describe her look.
- **LV Spring 2025 show, Oct 1, 2024:** Hello! describes a sheer lace dress, bodysuit, trench and boots, with no brand named.
- **Red Sea Film Festival, Dec 4, 2025:** custom LV backless gown, per blogs and aggregators only. The Gulf News piece I opened has no outfit details.
- **Ballerina LA premiere (June 2025):** custom LV beaded slip; no day given.
- **Hollywood special screening:** Tom + Lorenzo only, which is a blog.
- **Berlin premiere:** custom LV; no day given.
- **Golden Globes after-party (2026), Vanity Fair Oscar Party (2025), a May 2025 NYC "night out" suit:** parties or nights out, and no brands for the last two.
- **Abu Dhabi Grand Prix paddock, Dec 7, 2025:** not a work appearance, and no pieces named.
- **Hello! 931121** (sequin LV mini at Ghesquière's Légion d'honneur event): it is dated Oct 2026 but calls her 36, so the dates don't add up.
- **Palmeiras club visit in Brazil, Dec 2024:** LV ivory blazer and Bermuda shorts, Celine white sneakers. Hola gives no date.
- Gym, shopping, dog-walking and vacation sightings, and anything about relationships.

## Sites that blocked us or were avoided
- **Refused our User-Agent (403), not retried with any tool:**
  - hauteliving.com (LV Spring 2027 show article)
  - afcinema.com (Ballerina crew page)
- **Not opened, per the run's list:** Hollywood Reporter, WWD, Footwear News, Gold Derby, IndieWire, Harper's Bazaar (including the .com.sg and Arabia editions that came up in search), Vogue, EW, People, InStyle, Neiman Marcus, Fashionista, Red Carpet Fashion Awards, Backstage, Just Jared, CNN, SheKnows.
- **Not used:**
  - Blog and fan-type sites in results: comicbasics, fictionhorizon, realitytea, tomandlorenzo, yournextshoes, stylectory, jamesbondlifestyle, ground.news
  - AOL, Yahoo and inkl copies whose original outlet I couldn't tell
  - IMDb
- **The search tool refused some domain filters,** so no filtered searches were run there: elle.com, glamour.com, pagesix.com, usmagazine.com.
