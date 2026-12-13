# Ella Rubin: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, with 11 credits, 1 stylist, 9 on-screen titles (1 "high", 8 "none") and 8 off-screen appearances (4 likely buyable, 4 unlikely). `node scripts/check-research.js` reports no issues.

Overall: Almost all of her outfit coverage starts in August 2026, with the Sterling Point launch. Before that I found nothing that names the pieces she wore at a public appearance. On screen, Sterling Point is the only title with piece-level coverage, and it has a lot: the costume designer, Marissa Schwartz, gave interviews to several outlets. Off screen, nearly everything since September is Chanel. She is a regular Chanel guest and, per WWD, a Chanel Beauty partner.

## Sources used

- **Bio and credits:** https://en.wikipedia.org/wiki/Ella_Rubin. I opened the article and its `action=raw` wikitext. The bio is in my own words. The page lists no major acting awards. IMDb, seen only in a search snippet, shows two festival ensemble awards for Adult Children (Newport Beach and Bentonville). I left them out of the bio because they're minor and unverified.
- **Network or studio for each credit, from the title's own Wikipedia page:**
  - Sterling Point: Amazon Prime Video. All 8 episodes premiered 2026-08-05, and a second season has been ordered. She plays Annie Jacobson.
  - Fear Street: Prom Queen: Netflix, released 2025-05-23. Chernin Entertainment is the studio.
  - Until Dawn: Sony Pictures Releasing distributes, released 2025-04-25. The studios are Screen Gems, PlayStation Productions and others.
  - Anora: Neon distributes in the US and Canada, and Focus Features handles international. Premiered at Cannes 2024-05-21, US release 2024-10-18.
  - The Idea of You: the studio is Amazon MGM Studios, and Amazon Prime Video distributes. I used "Amazon MGM Studios" so it matches `data/titles/the-idea-of-you.json`.
  - The Sweet East: Utopia.
  - The Girl from Plainville: Hulu, 2022-03-29 to 2022-05-03.
  - Gossip Girl (2021): HBO Max, 2021-07-08 to 2023-01-26.
  - The Chair (2021): Netflix.
  - The Rewrite: RLJ Entertainment. It premiered at a festival in 2014, and the US release was 2015-02-13.
- **Doubts about the credits:**
  - **Adult Children (2025) has no network.** I found no distributor. It is a festival film (Bentonville world premiere, then Newport Beach, Chicago, Miami and Galway), and the release info conflicts: IMDb Pro shows a US date of 2025-06-19, while Movieinsider says TBA. I set `network` to null.
  - **Gossip Girl: role and years conflict.** Her Wikipedia filmography table says "Bianca Breer, 2021–2022". Its career text says she played "Pippa Sykes" from 2021 to 2023. The Gossip Girl (2021) cast list says "Ella Rubin as Bianca Breer, Julien's rival from another school", so I used Bianca Breer. For the year I used the series' run, 2021–2023.
  - **Birth year:** 2001 per Wikipedia's categories, while one search snippet said 2002. It isn't used anywhere.
- **Credits left out:**
  - One-episode guest spots: Unforgettable (2013), Difficult People (2017), Billions (2018) and Masters of the Air (2024).
  - Taxon (2024), a voice role in a short film.
  - The God of the Woods (Netflix, main role as Louise Donnadieu). Wikipedia lists it under 2026, but W says she is "currently back in New York shooting" it, so it isn't out. It is also a 1970s period piece. Add it once it's released.
  - The Rose Tattoo (2019): stage only.

## Stylists

- **Emma Jade Morrison (current, 2026).** Three pages I opened name her:
  - Marie Claire (2026-09-11, the Chanel NYFW party): "Her stylist, Emma Jade Morrison (who also works with Kaia Gerber, Sarah Pidgeon, and Zoey Deutch)".
  - Nylon's "Night Out With Ella Rubin" (2026-09-14), whose credits read "Stylist: Emma Morrison".
  - Red Carpet Fashion Awards' Academy Women's Luncheon piece (2026-12-10, read through Yahoo): "Styled by Emma Jade Morrison."
- **Editorial only, not listed:**
  - Jensen Leigh is credited with styling her Coveteur September 2026 cover. I saw this only in a snippet of a third-party Instagram viewer, so it is unconfirmed, and it is a magazine shoot anyway.
  - Tabitha Sanchez is credited with "Fashion" on the V Magazine shoot (April 2026).
  - Nylon's October 2026 cover story credits no stylist in the text I read.
- **Not stylists:** Jacob Rozenberg and DJ Quintero do her hair, and Shayna Goldberg (WWD spells it "Gold") does her makeup.

## On-screen map: decisions and doubts

### Sterling Point: "high"

- **Costume designer: Marissa Schwartz.** The Nod, The Zoe Report, Bustle, Elite Daily and Who What Wear all name her.
- **Pieces named in articles I opened:**
  - The Nod:
    - Still Here denim
    - Frye boots
    - a Chloé cashmere sweater
    - a handmade yellow tennis skirt (episode 3)
    - a Chanel Spring/Summer 2023 black-and-white lace dress (episode 2)
    - a blue suede Chanel 22 hobo bag
    - Chanel watch, ballet flats and sunglasses
    - Sea NY embroidered shorts (finale)
    - other brands named for her wardrobe: Leset, Cou Cou, Flore Flore, Gil Rodriguez, Paloma Wool, Brandy Melville and Urban Outfitters
  - The Zoe Report:
    - the Chanel SS23 white lace dress
    - a blue suede quilted bag from Chanel SS25
    - two-tone beige-and-black Chanel flats
    - black oval Chanel sunglasses
    - the Chanel Première watch in gold-plated metal with black leather chain (her first all-white look)
  - Elite Daily, O.C. piece: a vintage Roxy floral green top and Still Here NYC jeans (episode 4).
  - Elite Daily, lakecore piece: a brown wool sweater, embroidered shorts and rain boots (finale). Its shopping widgets are lookalikes, not identifications.
  - Bustle: the Chanel SS23 lace gown (episode 2) and an oversize blue button-up shirt (pilot), with no brand given for the shirt.
  - Marie Claire: the Chanel Première watch she wears in the show.
  - Who What Wear podcast: says the swimsuit Annie wears in the sauna (episode 4) was custom-made.
- **Doubtful:**
  - **Streets of Toronto isn't in `data/source-allowlist.json`.** It is a local Toronto city magazine, not a fan site. It says Schwartz "has been sharing key pieces" (I assume on her own social media), and it names many of them:
    - Still Here jeans (episode 1)
    - American Eagle and Aerie basics, including a blue tube top
    - a James Perse charcoal tank (episode 4)
    - a Flore Flore white tee (episode 3)
    - a Coach white Hamptons Hobo bag
    - a Coach Brooklyn Shoulder Bag (episode 2)
    - Chanel '90s-style black sunglasses
    - a Vitamin A black one-piece (sauna)
  - **The sauna swimsuit:** Streets of Toronto says Vitamin A, while Schwartz told Who What Wear it was custom-made. Trust Who What Wear.
  - **Chanel doesn't sell ready-to-wear, bags or most shoes online in the US**, so many of the most-covered pieces (the dress, bag and flats) can't be linked to a checkout.
  - **Not used:** Fangirlish (fan blog), The Everymom (lookalike shopping guide) and Comic Basics (aggregator).

### The other titles

- **The Idea of You: "none".** Jacqueline Demeterio is the costume designer, per W, the same source the site already uses. All the coverage I found (W, Variety, Harper's Bazaar via AOL, ELLE via AOL) is about Anne Hathaway and Nicholas Galitzine. Nothing names a piece Izzy wears. The slug matches the existing `the-idea-of-you`.
- **Anora and The Sweet East: "none".** Jocelyn Pierce designed the costumes for both, per Cultured (2024-10-15), which names her for Anora and quotes her on The Sweet East. W's Anora costume interview doesn't mention Vera.
- **The Girl from Plainville: "none".** Mirren Gordon-Crozier is the costume designer, per W. The series is set around 2012–2017, so I treated it as modern. Coverage is all about Elle Fanning.
- **Gossip Girl (2021): "none".** Eric Daman is the costume designer, per TheWrap. Nothing names a piece worn by Bianca Breer, a minor recurring character.
  - **Slug:** `gossip-girl` could clash with the 2007 original. Consider `gossip-girl-2021`.
- **The Chair: "none".** No costume designer listed. A search snippet of IMDb's full credits names Amy Stofsky, but I didn't open it.
  - **Slug:** `the-chair` is very generic. Consider `the-chair-2021`.
- **Until Dawn and Adult Children: "none".** No costume designer found. The Rotten Tomatoes crew page for Until Dawn lists none.
- **Left out of the map:** Fear Street: Prom Queen (set at a 1988 prom, so a period wardrobe) and The Rewrite (2014, before 2015).

## Off-screen map: notes per appearance

- **2026-12-08 Academy Women's Luncheon (Chanel), LA: likely.**
  - Bustle: "a black, red, and yellow tunic with matching shorts from Chanel's Cruise 2026/27 collection", plus white almond-toe pumps.
  - WWD, through Yahoo: "colorful tunic and matching shorts from cruise 2026-27".
  - Red Carpet Fashion Awards, through Yahoo: "Chanel Resort 2027 ensemble", styled by Emma Jade Morrison.
  - Cruise/Resort 2027 is current-season ready-to-wear, sold in boutiques.
- **2026-11-17 Chanel Watches & Fine Jewelry holiday dinner, Humm, NYC: likely.**
  - WWD, through Yahoo: "Rubin stacked various Chanel rings for the night, a Chanel watch and some ear cuffs."
  - No model names are given, so the pieces will be hard to pin down.
  - The date is worked out from "Tuesday night the week before Thanksgiving" in a story published 2026-11-18.
- **2026-10-17 Academy Museum Gala, LA: unlikely.**
  - Tatler Asia: "a custom Chanel gown with a dropwaist detailing".
  - W: "In Chanel."
- **2026-10-05 Chanel SS27 show, Paris: unlikely.**
  - Who What Wear says the guests, Rubin included, were "all dressed in head-to-toe Blazy-designed looks".
  - A Who What Wear video, hosted on Yahoo, says "a black crop top and a vibrant red skirt".
  - No pieces are named.
  - WWD's beauty story (Yahoo Singapore copy) covers only her makeup and hair.
- **2026-09-10 Chanel Coco Mademoiselle Crush Absolu party, Balthazar, SoHo: likely.** This is the best-covered appearance.
  - Nylon: "a silky black Chanel slip dress with a plunging neckline and the brand's classic black-and-white cap-toe slingbacks".
  - Marie Claire: V-neck slip, cap-toe pumps, and "a top-handle, north-south tote".
  - Bustle: LBD with black-and-white cap-toe slingbacks.
  - The Chanel slingback is a long-running catalog item, though Chanel doesn't sell it online.
- **2026-08 The Tonight Show: unlikely.**
  - Marie Claire: "a similar vintage Prada dress", with peep-toe mules (no brand given).
  - Nylon's cover story says this was "days after the show premiered", so after 2026-08-05.
  - The exact date isn't stated.
- **2026-08 outside NBC Studios, NYC: likely.**
  - Who What Wear (2026-08-04) gives a credit line: "On Ella Rubin: Freja Mercer Bag ($298); Khaite Marcy Pumps ($1100)". It also mentions a white high-boat-neck minidress (no brand) and sunglasses.
  - The date is on or before 2026-08-04 (the story says the show "releases tomorrow"), so I used "2026-08".
  - This is probably a different NBC visit from the Tonight Show appearance above.
- **2026-08-03 Sterling Point world premiere, Regal Union Square: unlikely.**
  - Red Carpet Fashion Awards, through Yahoo: "a white Louis Vuitton jersey cocktail dress" (halterneck) with black mules.
  - Russh: she "repped LV for the Sterling Point premiere".
  - I marked it unlikely because it reads as a loaned look and no season is given.
- **Found but left out (no pieces named):**
  - Louis Vuitton Cruise 2027 show at the Frick, 2026-05-20. A search snippet lists her among the guests, but none of the pages I opened (The Zoe Report, W) mention her or her outfit. Russh says LV was "her first-ever fashion show".
  - Ralph Lauren suite at the US Open, September 2026, mentioned in Nylon's cover story.
  - Chanel MoMA Film Benefit, 2026-11-12. Bustle doesn't mention her.
  - The Until Dawn influencer screening (2025-04-16) and WonderCon (2025-03-29).
  - The Fear Street "Shadyside Prom '88" fan event (2025-05-18).
  - The Idea of You NY premiere (April 2024). A search summary mentioned a black spaghetti-strap dress, a bow and a "Simon G" ring, but I couldn't find a page that says so. Unverified.
- **Not appearances (magazine shoots):**
  - Who What Wear Fear Street cast shoot (2025-05-07): Valentino mint capelet dress.
  - V Magazine (2026-04-03): Loewe, Miu Miu, Zimmermann.
  - Wonderland Summer 2025: "full look Chanel", seen only in a snippet.
  - Nylon cover (2026-10-20): Mothfood vintage, Chloé, Chanel.

## Syndicated copies (record the original outlet)

These are Yahoo copies that turned up directly in searches. I didn't go looking for them:
- yahoo.com …/taylor-swift-maggie-gyllenhaal-more-024933544.html: **WWD** (Ryma Chikhoune), 2026-12-09.
- yahoo.com …/sarah-pidgeon-ella-rubin-more-140100353.html: **WWD** (Leigh Nordstrom), 2026-11-18.
- sg.news.yahoo.com …/ella-rubin-chanel-girl-she-213928948.html: **WWD** (Kaleigh Werner), 2026-10-05. Beauty only, so it isn't in the JSON.
- yahoo.com …/90s-archives-familiar-favourites-chanel-202118301.html: **Red Carpet Fashion Awards** (Catherine Kallon), 2026-12-10.
- yahoo.com …/ella-rubin-wore-louis-vuitton-151108565.html: **Red Carpet Fashion Awards** (Catherine Kallon), 2026-08-04.
- yahoo.com …/videos/ella-rubins-chic-arrival-chanel-130100515.html: a **Who What Wear** video, 2026-10-07.
- Two notes on these:
  - WWD is on the known-blocks list. I never tried wwd.com, and these copies came up directly in searches, which is what the brief allows. The Sarah Pidgeon file did the same.
  - Red Carpet Fashion Awards (redcarpet-fashionawards.com) is an independent red-carpet blog that makes its own identifications. It isn't on the allowlist. Decide whether it counts as credible before step 2.

## Blocked or not reachable

- **The WebSearch domain filter refused** vogue.com, elle.com, glamour.com, harpersbazaar.com and people.com ("not accessible to our user agent"). I didn't fetch those sites. Unfiltered searches never returned a Rubin outfit story from them.
- **Never tried** (known blocks): wwd.com, instyle.com, Footwear News, parade.com, the Hollywood Reporter and Fashionista.
- **Marie Claire:** the WebFetch tool returned only the headline. A plain curl with our own User-Agent returned the full text (HTTP 200).
- **No other site refused me.**
