# Zendaya: profile notes (step 1)

Researched 2026-12-11/12. Output: `profile.json`, which has 17 credits, 1 stylist, 10 on-screen titles (2 high, 2 medium, 2 low, 4 none) and 20 off-screen appearances (15 likely buyable). `node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those separately: kinds, dates, URL format, and no banned domains.

## Sources used

- **Bio and credits:** https://en.wikipedia.org/wiki/Zendaya. "Zendaya filmography" redirects there, and that page's Filmography section supplied titles, years and character names. The bio is in my own words, written from the career and awards sections:
  - Emmys in 2020 and 2022 (youngest two-time winner in the category)
  - Golden Globe in January 2023
- **Networks and studios:** Wikipedia's tables don't list these. Sources:
  - The Drama (A24), Challengers (Amazon MGM Studios) and Spider-Man: Homecoming (Sony Pictures / Marvel Studios) match the existing `data/titles` files.
  - The rest come from general knowledge, not opened page by page: Sony Pictures, Universal Pictures (The Odyssey), Warner Bros. Pictures (Dune), Netflix (Malcolm & Marie, The OA), 20th Century Fox (The Greatest Showman), Disney Channel.
- **Stylist:** Law Roach, her stylist through 2024–2026.
  - W Magazine, Sept 15, 2026, Emmys ("Zendaya's longtime stylist"): https://www.wmagazine.com/fashion/zendaya-emmys-red-carpet-look-2026
  - Credited for The Drama press tour (W, Mar 2026; Coveteur, Apr 2026), The Odyssey (Zoe Report, Jul 2026), Spider-Man: Brand New Day (Zoe Report, Jun 2026), Dune: Part Three (W, Dec 2026), Golden Globes 2025 (Bustle) and Dune: Part Two (W, Feb 2024).
  - Search results say he "retired" in March 2023 but kept styling Zendaya. I found no other stylist for her.
- **Costume designers:**
  - Euphoria (Bivens S1–2, Newman-Thomas S3): The FADER, Apr 17, 2026.
  - The Drama (Katina Danabassis): W Magazine, Apr 2, 2026.
  - Challengers (Jonathan Anderson): W Magazine interview, seen in search. It's already the costume_source in data/titles.
  - Malcolm & Marie (Law Roach): Refinery29, Feb 2021.
  - Spider-Man: Homecoming (Louise Frogley) and Far From Home (Anna B. Sheppard): Syfy, Aug 30, 2019.
  - Spider-Man: Brand New Day (Sanja Milković Hays): Motion Picture Association interview, Aug 12, 2026.
  - Spider-Man: No Way Home (Sanja Milković Hays): Variety, seen in search only (it redirects to a TollBit bot gate, which I didn't try to get past).

## On-screen map: what each article actually names (Zendaya's character only)

- **Euphoria, Rue (high):**
  - Complex 2019 interview: Gosha Rubchinskiy tie-dye shirt (ep. 1), Proenza Schouler tie-dye tee (Bivens quote), Peels button-up.
  - Complex S2 guide (Feb 2022): Online Ceramics "Haunted Wagon" sweatpants and "Change Is Good" tee (around ep. 3), Andrew "2wo2imes" tee (ep. 5), Peels Z jacket. It also mentions a vintage Jean Paul Gaultier vest.
  - Coveteur (May 2026): "Angel of Death" hoodie (S3E1, from Saint Michael, whose name the article stylizes); 1950s men's suit, vintage shirt and her own Converse at the wedding.
  - PinkNews (Apr 2026): Saint Michael hoodie (S3 premiere, about $1,000) and a Saint Michael patchwork jacket.
  - Search snippets: Rue's maroon S1–2 hoodie was Hanes; Rue's Converse are Zendaya's own.
- **The Drama, Emma (medium):**
  - W Magazine (Danabassis interview): 6397 chartreuse fine-knit sweater (opening meet-cute); The Great "Slouch Sweatshirt" in navy and 6397 "Gathered Skirt" in black (tasting and first-dance rehearsal); YMC boxy sweater, YMC "Deadbeat Trouser" jeans and Ralph Lauren Pointed Leather Ballet Flat (photo test); MHL x Mizuno acid-green quarter-zip (vow brainstorming); Jenny Yoo Lawrence Gown with custom illusion side panels (wedding); vintage bag.
  - Elle India: Agolde denim and crewnecks, 6397 sweatshirts and striped tops, Eres lingerie, Harper's Magazine tee. Scenes are vague.
  - A Rabbit's Foot: Jenny Yoo for the wedding dress.
  - Not used: Marie Claire (Mar 5, 2026), whose headline says Emma wears The Row on screen. The body was cut off, so I couldn't confirm it.
- **Challengers, Tashi (high):**
  - Vogue Scandinavia: Loewe cotton shirt dress and Chanel espadrilles (final match), Loewe blue jacquard dress (flashback), Loewe bags, Cartier jewelry.
  - Town & Country via Yahoo: Adidas on court; Ray-Ban sunglasses, Chanel espadrilles, Cartier Trinity necklace and Love bracelet (final match); Juicy Couture zip hoodie (hotel-room scene); Adidas Superstars; Loewe Flamenco tote.
  - Cultured: Juicy Couture fuchsia hoodie, Loewe shirt dress, Chanel espadrilles.
  - Yahoo: the Loewe "I Told Ya" tee ($330).
- **Malcolm & Marie (medium):**
  - Custom Aliétte pewter lamé gown by Jason Rembert with Law Roach, later sold as the "Zee Dress" ($1,200), per Nylon and the Zoe Report.
  - Wolford back-seam tights and an Aerie ribbed tank (both buyable), plus a vintage floral robe from Zendaya's own closet, per Refinery29.
- **Spider-Man: Homecoming and Far From Home (low):**
  - Syfy names Converse high-tops (Homecoming) and unbranded slogan tees: Sylvia Plath (Homecoming, Washington Monument scene), Joan of Arc and "Votes for Women" (Far From Home).
- **Coverage none:**
  - No Way Home: only MJ's black dahlia necklace prop is discussed (Looper, not credible for this).
  - Brand New Day: the costume designer interview covers the suit only.
  - The OA, K.C. Undercover: K.C. Undercover IDs exist only on WornOnTV, which is banned.
- **Left off the on-screen map:**
  - Period, fantasy or sci-fi: The Greatest Showman (1800s), Dune and Dune: Part Two (sci-fi), The Odyssey (myth).
  - Before 2015: Zapped, Frenemies, Shake It Up.
  - Voice roles: Smallfoot, Space Jam: A New Legacy, Duck Duck Goose.

## Off-screen map: pieces named per appearance (for step 3)

All of these come from the articles in profile.json. Check every item against its article.

- **2026-12-06 Dune: Part Three Berlin press day (likely):**
  - Aniye Records snakeskin suit (blazer and fit-and-flare trousers) with pointy Le Silla pumps. The shoes are named in W's main Dune 3 roundup (https://www.wmagazine.com/fashion/zendaya-dune-part-3-press-tour-looks-photos).
  - Same weekend, Dec 5 (unlikely): custom Sarah Burton for Givenchy leather set with custom Louboutin boots (photocall), and a custom Mugler gown (premiere).
- **2026-12-02 Dune: Part Three world premiere (unlikely):** two custom Jean Paul Gaultier looks by Duran Lantink: an SS99 couture recreation with Chopard, and a stillsuit-style catsuit.
- **2026-11-30 SiriusXM interview, LA (likely):**
  - Issey Miyake Spring 2027 storm-gray draped knit dress with Fope diamonds. The pearlescent pumps aren't named.
  - Same press week: a custom Fear of God look on Jimmy Kimmel Live! (W).
- **2026-09-14 Emmys (unlikely):** custom Prada silver crystal gown (inspired by spring 2010), Mikimoto diamond-and-pearl earrings, Rolex.
- **2026-07-13 The Odyssey NYC press day (likely):**
  - Today Show: Jacquemus white T-shirt dress with cutouts. Harper's Bazaar India says Spring 2027, Marie Claire's search snippet says Spring 2027, and a RealityTea snippet names it "La Robe Evisa", which isn't confirmed. Worn with Jacquemus "Tourni" cream pumps.
  - Earlier that day: archival Alberta Ferretti Spring 2008 fringe minidress, Sophia Webster 2014 gladiator sandals, Fope earrings.
  - Zoe Report also lists a Pamella Roland Spring 2026 beige dress with René Caovilla sandals and Tiffany studs, from a "pre-film" carpet with no date.
- **2026-07-01 The Odyssey press, Tribeca (likely):** Khaite Resort 2027 ivory semi-sheer peplum blouse and matching knee-length skirt, Fope gold mesh diamond earrings. The belt and gold sandals aren't named.
- **2026-07 Spider-Man: Brand New Day Shanghai press day (likely):**
  - Coach Fall 2026 red collared shirt and trousers with a tie, white Louboutin Miss Z pumps. Tatler says the trousers are navy and the tie grey; Zoe Report says the trousers are black and the tie beige leather.
  - Zoe Report also lists a Conner Ives black suit with Khaite Miles loafers (from Law Roach's Instagram Story).
  - The exact day isn't given. It was before or around the Jul 24 Shanghai premiere, where she wore an archival Atelier Versace SS16 gown (unlikely).
- **2026-06-15 Madrid photocall, Four Seasons (likely):**
  - Christian Cowan Fall 2026 black strapless fringed gown, Christian Louboutin black So Kate pumps, Stéfère earrings, two-tone Rolex.
  - Second look: Ernesto Naranjo red halter dress (W calls it Fall 2026), Louboutin So Kate pumps.
- **2026-04-07 Euphoria S3 premiere (unlikely):** Ashi Studio couture chocolate satin halter column gown, Ashi Studio brown satin pumps, Chopard L'Heure du Diamant hoops and ring.
- **2026-04-01 The Drama NYC press day (likely):**
  - Leaving GMA: Erdem Fall 2026 black-and-white tweed funnel-neck jacket and shredded "feather" fabric skirt. Search snippets name the shoes as white Louboutin So Kate pumps, but Bustle doesn't.
  - Tonight Show: Zimmermann midnight-blue sheer lace corset dress (an AOL headline says Zimmermann; W spells it "Zimmerman"), black Louboutins, Rolex.
- **2026-03-24 The Drama Paris premiere and after-party (likely, for the after-party look):**
  - Premiere: custom Louis Vuitton bridal gown with a black bow train.
  - After-party: Ermanno Scervino Fall 2026 nude lace slip dress and oversized shearling coat (W spells it "Ermano"), salmon Louboutin pumps.
  - Next morning (Mar 25) press look: Matières Fécales Spring 2026 blush frayed chiffon dress with rosettes, with the same pumps.
  - Coveteur also lists a Maison Francesco Scognamiglio white shirt, tie and trousers look from a press day.
- **2026-03-17 Dune: Part Three trailer launch, LA (likely):** Elie Saab Pre-Fall 2026 brown leather funnel-neck jacket, pencil skirt and knee-high boots; Jessica McCormack jewelry (T&L).
- **2026-03-16 Jimmy Kimmel Live!, LA (likely):**
  - On air: Alexander McQueen Fall 2026 (Seán McGirr) sheer floral halter maxi dress. Bustle adds light-blue pumps and diamond hoops, with no brands.
  - Leaving: Moschino Fall 2026 gray blazer and Bermuda shorts, white ruffled shirt, white pumps.
- **2025-09-30 Louis Vuitton SS26 show, Paris (likely):**
  - Louis Vuitton silver coat-dress with faux-fur trim and bows. One search snippet says it's from Resort 2026; W doesn't name a season. Silver pumps, brand not named.
  - Marie Claire (Sep 30, 2025) also shows metallic Louis Vuitton micro-shorts and a white tank in Paris, with fans. This may be the same trip.
- **2025-01-05 Golden Globes (unlikely):**
  - Custom Louis Vuitton burnt-orange strapless gown, custom LV pumps, Bulgari diamonds and tourmaline pendant.
  - Second look: a Louis Vuitton halter dress, seen in search only.
- **2024-05-06 Met Gala (unlikely):**
  - Custom Maison Margiela Artisanal by John Galliano gown.
  - Archival Givenchy SS96 gown by Galliano, with a Philip Treacy for Alexander McQueen floral headpiece.
- **2024-04-23 Challengers NYC press day (likely):**
  - Tory Sport Tech Piqué Chevron Polo ($138) and Side-Stripe Tennis Skirt ($148) in forest green, Christian Louboutin Kate 100 white pumps, Bulgari Serpenti Viper bracelet (Who What Wear).
  - W Magazine's roundup also lists an Erdem gown for GMA.
- **2024-04-22 Challengers NYC screening (likely):**
  - Loewe "I Told Ya" tee (sold for $330), trench coat and black trousers.
  - Search snippets name Bottega Veneta mesh flats. Neither article I opened names the shoes.
- **2024-04-13 Monte Carlo photocall (likely):**
  - Brunello Cucinelli Fall 2024 RTW cable-knit sweater with emblem and slit crepe maxi skirt, Christian Louboutin heels, Bulgari studs.
  - Same stop: a custom On Running tennis look (Hypebae).
- **2024-02-14 Dune: Part Two London photocall, IET London (likely):** Roksanda Fall 2024 plum suit (plunging blazer, skirt, trousers; worn before it hit the runway), Louboutin heels, gold cuff earrings.

**Appearances considered but left out (leads):**
- Challengers tour (2024):
  - Sydney, Mar 26: custom Loewe gown; also an Elisabetta Franchi striped shorts set and a custom Lacoste look. No exact date for the press looks.
  - Paris: Louis Vuitton SS13 Damier dress, archival LV SS99 set, custom LV gown.
  - Rome, Apr 8–9: custom Loewe mini and tennis-ball heels; custom Calvin Klein suit; Rahul Mishra SS24 chartreuse Utility Crop Bomber and Utility Cargo Trousers, which would be buyable, but outlets disagree on the city.
  - London: archival Vivienne Westwood SS94 photocall look; Loro Piana cream set; Thom Browne premiere gown.
  - Milan: archival Ralph Lauren SS92.
  - LA premiere, Apr 16: Vera Wang, with a Celia Kritharioti after-party dress.
  - LA press: Jacquemus pink look.
  - NYC: Longchamp tennis skirt and sweater; custom Alaïa; custom On Running jumpsuit.
- Dune: Part Two (2024):
  - London premiere, Feb 15: archival Mugler FW95 robot suit.
  - Mexico City, Feb 5–6: Torishéju Dumi; Bottega Veneta FW23.
  - Seoul: archival Givenchy FW99 by McQueen; Juun.J pink jumpsuit.
  - Paris: Alaïa FW24 spiral dress.
  - Jimmy Kimmel: The Attico leather set.
- 2024 Gotham Awards: custom Louis Vuitton.
- Met Gala 2025: custom Louis Vuitton white suit.
- Oscars 2026 (Mar 15): custom Louis Vuitton.
- CinemaCon 2026: Schiaparelli.
- The Drama tour (2026):
  - NYC premiere: Schiaparelli couture feathers, with a Di Petsa dress at the after-party, which is likely buyable.
  - LA premiere: archival Vivienne Westwood 2015 Oscars dress, with a Harris Reed look at the after-party.
  - Rome: Armani Privé borrowed from Cate Blanchett.
- The Odyssey tour (2026):
  - London world premiere, Jul 6: Schiaparelli FW26 couture, plus a Valentino look.
  - Paris, Jul 7–8: custom Louis Vuitton; archival Givenchy SS97.
  - NYC premiere: Matières Fécales.
  - Tonight Show (Jul 15 or 16, sources differ): archival Zuhair Murad SS13 couture; Jitrois metallic gown earlier that day.
- Spider-Man: Brand New Day tour (2026):
  - LA premiere, Jul 27: Ashi Studio.
  - London, Jul 29: Tamara Ralph couture, with a custom LaQuan Smith after-party dress.
  - Amsterdam: Louis Vuitton Cruise 2027 tailcoat with a custom skirt; McQueen FW26.
  - Berlin: custom Coach and custom Louis Vuitton.
  - Rome: vintage Versace and Armani.
  - NYC photocall, Jul 17: Vetements suit; Louis Vuitton leather blazer the same day.
- Dune: Part Three tour (2026):
  - Paris, Dec 7: custom LV copper suit and Schiaparelli.
  - London, Dec 9: archival McQueen SS10; McQueen SS27 suit.
  - Governors Awards: archival Giles Deacon.

**Excluded as personal or non-working:**
- Airport sightings: The Row trench coat and loafers (Marie Claire, spring 2026).
- Any wedding-related coverage.

## Sites that blocked me or failed

- **Blocked (403):** fashionista.com (Spider-Man: Brand New Day press-tour roundup) and vogue.ph (The Drama press-tour roundup). Neither is cited.
- **TollBit bot gates (307 redirect), not bypassed:**
  - hollywoodreporter.com: Met Gala 2024 article. Not cited.
  - variety.com: cited only as the No Way Home costume_source, from the search result.
- **CNN (Dune: Part Two London premiere):** 451 Unavailable For Legal Reasons. Not cited.
- **marieclaire.com:** bodies cut off after the intro, as with Sydney Sweeney. Marie Claire URLs are used only where the headline or caption carries the fact, or as a second article seen in search.
- **AOL syndication 404s:** "See all the looks…", "Zendaya's The Drama press tour looks are next-level", "Zendaya perfects tennis court style", "Zendaya's white dress look dominates". Also Yahoo 404s: the Euphoria "heteronormative" article and the custom Aliétte article.
- **bet.com:** returned a homepage, not the Law Roach article.
- **tomandlorenzo.com:** I fetched the http URL, as in the Sydney notes. That's the one cited.

## Doubts

- **Dune: Part Three (Chani)** is left out of credits. Wikipedia lists it as releasing December 2026 (W says the 18th), so it isn't out yet. Its premieres have happened (LA, Dec 2). Add it after release. Shrek 5 (2027, voice) is also out.
- **The Odyssey role:** Wikipedia lists "Athena / Trojan priestess". I entered "Athena".
- **Euphoria years:** "2019–2026" follows Wikipedia. data/titles/euphoria.json still says "2019–".
- **Spider-Man: Homecoming network:** kept as "Sony Pictures / Marvel Studios" to match data/titles. The other Spider-Man titles say "Sony Pictures".
- **The OA:** her credit is 2019 (Part II, 3 episodes, recurring). The map row uses the show's run, 2016–2019. No credible costume designer source was found; one search snippet credits Meghan Kasperlik via Vulture, which I didn't open. Its costume_source is null.
- **K.C. Undercover:** no costume designer found. IMDb lists only a costume supervisor and costumers. Its costume_source is null.
- **Bio:** "youngest two-time winner" comes from Wikipedia's summary.
- **Dates:**
  - Shanghai Coach press day: only "2026-07".
  - SiriusXM (Nov 30): W puts it in LA from a photo caption.
  - Dune 3 Berlin Aniye Records look: W says Sunday and Marie Claire says Dec 6. The Daily Beast puts the photocall on Dec 5.
  - Odyssey Tonight Show: Jul 15 (Harper's Bazaar India) vs Jul 16 (W).
  - Monte Carlo is Apr 13, 2024 per Hello. Harper's Bazaar India implies Apr 25, but that's its publication date.
- **Places taken from general knowledge, not from an opened source:** Golden Globes at The Beverly Hilton, Met Gala at the Metropolitan Museum of Art.
- **Buyable "likely" with caveats:**
  - Runway pieces need an availability check. These were worn as or before they hit the runway: Roksanda FW24, Erdem FW26, Moschino FW26, McQueen FW26, Scervino FW26, Christian Cowan FW26, Coach FW26, Khaite Resort 2027, Jacquemus SS27, Issey Miyake SS27.
  - Matières Fécales and Aniye Records pieces may be limited.
  - The LV show coat may be runway-only.
  - The Paris Drama premiere entry is "likely" only because of the after-party look.
- **Articles seen in search but not opened:**
  - Marie Claire: Roksanda, snakeskin suit, Met Gala second look.
  - Zoe Report: Emmys, LV SS26.
  - Bustle: Golden Globes second dress.
  - Who What Wear: sweater trend.
  - Also: the Challengers costume_source URL (W interview), the No Way Home costume_source (Variety), and the Yahoo Loewe tee article. The Euphoria costume_source (The FADER) was opened.
  - The other article in each off-screen entry was opened.
