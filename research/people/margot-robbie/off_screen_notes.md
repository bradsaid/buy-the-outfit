# Margot Robbie: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 7 appearances and 23 pieces (20 identified, 3 vintage). 10 pieces have a product_url, and 4 of those also have alt_urls. No piece is marked `color_sold_out`.

`node scripts/check-research.js` reports 0 errors and 1 warning: the McQueen Manta Clutch in black appears twice, at Jimmy Kimmel Live! (Jan 26 2026) and at the 1536 opening (May 12 2026). I kept both on purpose. Footwear News names a black Manta clutch at Kimmel, and Woman & Home links this clutch for 1536.

**How this was researched**

- Every article link in the brief that I needed was opened with curl. All of them loaded.
- More articles came from the Marie Claire, Who What Wear and Zoe Report Margot Robbie tag pages and from links inside articles. Those cost no searches.
- Footwear News (on wwd.com) was the most useful find. It names her shoes by product, and its pages loaded.
- 36 of the 45 allowed web searches were used. Most went to confirming product pages on sites that blocked direct loading (With Jéan, Khaite, The Row, Net-a-Porter, CeCe, Hunting Season, McQueen, Mytheresa, Kith, Jessica McCormack).
- Rule followed throughout: a product_url is only a page I opened or saw in search results for the exact product, named or linked by the source's own text. Shop-widget, carousel and "Shop the look" links were not used as identifications.
- Her wardrobe at work is mostly runway, archive, couture and custom pieces with no product names, so few appearances have anything to buy. Most of the brief's "likely" appearances turned out to have nothing linkable (see "Left out" below).

## Sources used

- **Footwear News (WWD):**
  - Love Struck sandals (Sep 12 2025), Iriza pumps (Sep 11 2025), NYC Loulou and Celine (Sep 16 2025)
  - Alaïa photocall sandals (Aug 21 2025), War Child Wassail (Dec 5 2025)
  - McQueen horn-heel sandals at Kimmel (Jan 27 2026), Manolo Carolyne at Spencer House (Feb 4 2026)
  - Wuthering Heights shoe gallery (Feb 9 2026) and Chanel fall 2026 front row (Mar 2026)
- **W Magazine:**
  - Ready or Not 2 screening (Mar 17 2026), 1536 bumsters (May 12 2026), Chanel cruise (Nov 5 2026)
  - Wuthering Heights tour roundup, Chanel FW26 show, ABBBJ photocall, London gala (Dec 2025)
- **Marie Claire:**
  - Ready or Not 2 screening (Mar 17 2026) and the Chanel 25 rewear piece (Mar 29 2026), which says she rewore the same outfit on Mar 28
  - Flared jeans (Sep 12 2025), suede skirt (Sep 16 2025), corseted LBD (Aug 21 2025)
  - Also: Bermuda shorts, flap bag, Milan, black jeans, skull dress, PGA 2024
- **Who What Wear:** its "On Margot Robbie" credit lines name and link products.
  - Mini dress and Western boots (Mar 30 2026): the Sentinel Jacket, Luca Dress and Clive boots
  - Suede pencil skirt (Sep 19 2025): the Loulou sandals
  - Also: 1536 cropped jacket, blazer (Dec 2026), Met Gala, press tour shoes
- **Woman & Home:** The Row at RH London (Jul 4 2026) and McQueen at 1536 (May 13 2026). Both link products in the article text.
- **Grazia** (ABBBJ tour roundup, Sep 17 2025) and **Coveteur** (ABBBJ tour, Sep 22 2025; 1536, May 14 2026; Wuthering Heights tour, Feb 6 2026).
- **The Zoe Report** (Wuthering Heights tour, Jan 28 2026), **Hello!** (several), **Dazed**, **RTÉ** and **Bustle**.
- **Event date for RH London:** Tempus Magazine (25 June) and The PR Net (host committee list). Woman & Home's "last week" (Jul 4) agrees.

## Product links: how each was confirmed

- **Opened directly:**
  - Petar Petrov The Sentinel Jacket in Chestnut (petarpetrov.com): USD 4,300, **sold out**. See "product_url null" below.
- **Seen in search results (direct loading was blocked):**
  - **With Jéan Luca Dress, Black:** withjean.com, $239. The Revolve alt is "With Jean Luca Dress in Black", WITR-WD20, which also showed $239 and low stock.
  - **Khaite Clive Ankle Boot, black leather:**
    - The product_url is the Net-a-Porter US page that Who What Wear's own text links ("Clive leather boots", $1,680).
    - The alt is khaite.com "Clive Ankle Boot in Black Leather", also $1,680 in search.
    - Marie Claire's text said $1,580 in March. Khaite also sells a taller "Clive Boot". Every source says ankle boot, so I used the ankle style.
  - **The Row Kalyan Short, Black:** therow.com, $1,200. Search showed only size 8 in stock, with a waitlist for the rest.
  - **The Row Elise Bag, Black:**
    - The product_url is the Net-a-Porter US page (product id 46376663163049277) that Woman & Home linked. Search showed it as black, $4,400, low stock.
    - The alt is therow.com "Elise Bag Black" ($4,400, waitlist). The Elise also comes in Mustard/Tan; the black is confirmed.
  - **McQueen Manta Clutch in Black:**
    - en-us page 8613741VDXA1000, the exact URL Woman & Home linked. McQueen returned 403.
    - Coveteur linked an older-looking code (814097423) that didn't surface; I used Woman & Home's.
    - No US price seen.
  - **Christian Louboutin Iriza 100 mm Pumps, patent calf, Blush:** US page 3130524PK1A, $945. Footwear News gave $845 (Sep 2025). Some non-US pages showed Blush sold out. Recheck US stock.
  - **Aquazzura Love Struck Sandal 105, Silver:**
    - The product_url is the Mytheresa US page Footwear News linked (p01077839). Mytheresa served me a bot page, so I didn't retry it. The GB version of the same product id appeared in search (£840 on sale).
    - The alt is Farfetch item 31327288 (105mm, silver, about $1,114).
  - **Khaite Loulou Sandal, Cigar:**
    - Who What Wear linked khaite.com/products/loulou-sandal-75-in-cigar, but Khaite returned 429 and that URL never surfaced in search.
    - I used the Neiman Marcus "Khaite Loulou Nappa Leather Sandals" page instead. Search shows the cigar colour (741) there at $920.
    - **That page has more than one colour, so make sure the product photo is the cigar one.**
  - **Jessica McCormack 7.50ct Pear-Shaped Diamond Gypset Hoop Earrings:** jessicamccormack.com, price on request. It returned 429. The colour is "Diamond" because no source names the metal.

## Pieces recorded with product_url null (and why)

- **Petar Petrov The Sentinel Jacket, Chestnut:** **sold out** on the brand site, and no other store surfaced.
  - The same style is in stock in Stone Leaf (on sale, $2,550), and the Coffee version is also sold out.
  - I didn't link Stone Leaf because the rules forbid linking a colour she didn't wear.
  - The ID comes from Who What Wear on her Mar 28 rewear (The Bird Streets Club). Marie Claire (Mar 29) says it was the very same outfit as the Mar 16 screening.
- **The Row Bastien cotton jacket:**
  - Woman & Home links Net-a-Porter product 46376663163035300, which returned 403.
  - Two searches found the jacket only on category pages ($2,350 US), never the product page or its colour.
  - The article calls the whole look all-black. A human could check that NAP page and fill in the URL.
- **McQueen trousers at 1536:**
  - W calls them bumsters, Coveteur ultra low-rise trousers, and Hello! low-rise black jeans.
  - Woman & Home links McQueen "straight-leg trousers" 874023QJAF71000 (en-gb). That code didn't surface in search; only 874027QJAF71000 (a zip trouser) did.
  - Because of the mismatch I didn't link it.
- **No product names given:** McQueen military jacket (spring 2026), McQueen Kimmel lace dress and horn-heel sandals, Christopher Esber Resort 2026 bustier and skirt (Look 6), Armani Privé couture gown.
- **Khaite x Oliver Peoples 1969C:** no colour is named by Footwear News. The "Transparent" colour comes from Bustle's description of the same photocall. Treat it as unconfirmed.

## Sites that blocked me (not retried, no other tool used)

- **429:** withjean.com, khaite.com, therow.com, hunting-season.com, cecejewellery.com, kith.com, jessicamccormack.com (Shopify)
- **403:** net-a-porter.com, alexandermcqueen.com
- **Bot page:** mytheresa.com
- **Connection failed:** revolve.com

## Appearances left out and why

- **Nothing buyable or nameable (runway, Chanel ready-to-wear, couture or custom):**
  - **Chanel Cruise, Sydney (Nov 5 2026):** a spring 2027 slip and an unnamed "black Chanel flap".
  - **Wuthering Heights London screening/Q&A (early Dec 2026):** Chanel SS27 suit and two-tone pumps (Who What Wear, Harper's Bazaar via Yahoo). The SS27 shoes aren't in stores yet.
  - **Saint Laurent Met Gala after-party (May 4 2026):** unnamed Chanel jacket and heels, unbranded jeans and tank.
  - **Met Gala 2026:** custom Chanel. Manolo Blahnik Paloma sandals are named, but no colour or heel height is given.
  - **Chanel FW26 show (Mar 9 2026):** couture trousers, an unspecified khaki Chanel 25 bag, and cap-toe pumps with no name.
  - **RH Milan gallery opening (Apr 21 2026):** Armani fall 2026 runway look, no product names.
  - **Wuthering Heights tour, other stops:**
    - **Premieres:** LA (Schiaparelli), Paris (Chanel), London (Dilara Findikoglu custom), Sydney (Ashi Studio)
    - **After-parties:** Paris (Thom Browne custom)
    - **Archive looks:** Claridge's Q&A (Westwood archive with custom Louboutin Conquilla), Spencer House photocall (Galliano archive), and the Galliano SS1997 day look
    - **Runway looks:**
      - Global junket photocall (Dilara AW25, custom red Manolo Carolyne)
      - Jan 27 press day (Victoria Beckham SS26 dress and shoes)
      - SiriusXM (Markgong SS26 dress and boots)
      - Paris press day (Margiela couture)
    - **Vogue Australia Summer Ball:** custom McQueen.
  - **ABBBJ tour:**
    - **Aug 20 2025 photocall (Stella McCartney Resort 2026 Look 30):** the Alaïa sandals are unnamed and Jessica McCormack pear earrings have no product name.
    - **NYC premiere:** Mugler archive.
    - **Celine Spring 2014 archive day look.**
    - **Phoebe Philo suit (on the way to Late Night with Seth Meyers):** no product names.
    - **Saint Laurent check blazer look:** no occasion given and no product names.
  - **Chanel SS26 show (Oct 2025):** Chanel ready-to-wear. Hello! says navy and Bustle says black.
  - **Tropfest (Feb 22 2026):** Chanel couture.
  - **War Child Wassail (Dec 4 2025):** Footwear News names Aquazzura Crystal Moon 105 sandals in black leather, but says they were sold out on Aquazzura. No store surfaced in search, and the one-shoulder dress has no brand.
  - **London gala (Dec 4 2025, W):** no brands.
  - **2024 awards season:**
    - Golden Globes and after-party (custom Armani), Critics Choice (custom Balmain), BAFTAs (Armani Privé)
    - SAG (Schiaparelli couture), Oscars (Versace runway), Palm Springs (Balmain SS24), Governors Awards (Celine gown)
    - **PGA Awards (Feb 25 2024):** Balmain Pre-Fall 2024. Marie Claire links a Hunting Season "Small Top Handle in Satin" but gives no colour, and the bag comes in several. Its Manolo text says "black satin" while its link is a black suede BB, so I dropped it.
- **Sold out or not confirmable:**
  - **Wuthering Heights tour opening look (Jan 26 2026):** The Zoe Report links CeCe Jewellery Horseclip Hoops (small-horse-clip-hoops). A search snippet shows that page as sold out, and cecejewellery.com returned 429. The Roberto Cavalli Resort 2026 dress and Louboutin pumps are unnamed. Footwear News mentions Louboutin "Merci Allen 130" pumps on the tour but doesn't tie them to an appearance, so I didn't use them. Recheck the CeCe page; if it's in stock, this look can be added.
  - **BBC Radio studios arrival (Feb 4 2026):**
    - Footwear News names "Paris Texas Vera snake-effect black leather pumps".
    - Search showed a black "Vera 105 Mono Printed Python" pump at Kith (429) and a "Vera snake-effect leather pumps" in "multicoloured" at Mytheresa.
    - I couldn't tell which one she wore, so I left the look out. The Dilara pieces are unnamed (Coveteur calls the corset Spring 2023).
  - **Graham Norton Show (Feb 2026):**
    - Coveteur names the Wiederhoeft Venus corset with a matching floor-length skirt.
    - Only Reality Tea (not a usable source) gives the colour, Limestone Moire.
    - The moire Venus corset and Wasp skirt are sold out at Moda Operandi.
  - **Spencer House photocall (Feb 4 2026):** Footwear News says icy blue-gray satin Manolo Blahnik Carolyne slingbacks, but Hello! says silver point-toe heels. There's no heel height either, so no link.
  - **BBC Radio 1 (Sep 12 2025):**
    - Manolo Blahnik Paloma sandals in gold, with no heel height.
    - Chanel waistcoat and jeans aren't sold online.
    - The Chanel mini top-handle bag is linked only to a Fashionphile resale listing.
- **Private time or not tied to work:**
  - Mar 28 2026, Bird Streets Club (the outfit rewear, Chanel 25 Mini in Dark Burgundy)
  - Mar 20 2026, linen set with the Chanel flap
  - Feb 22 2026, Sydney airport (Beare Park set)
  - Feb 2026, Eurostar trip
  - May 5 2026, Chinatown
  - Summer 2026 Paris and St Tropez sightings
  - Jan 2026 Birkin and sneaker outings
  - Oct 2025 West Hollywood night out (Chloé, Bottega Veneta)
  - Sep 2025 JFK airport
  - Dec 2025 mesh-flats outing
  - 2024 errands and hotel exits (Camilla and Marc suit, Bottega Veneta)
- **Personal-life coverage:** 2024 maternity, Wimbledon and My Old Ass pieces.

## Doubts to check

- **Loulou colour:** Coveteur says "black strappy heeled sandals" for the Esber look. Who What Wear, Hello! and Footwear News all say brown/Cigar, so I went with Cigar.
- **Jessica McCormack hoops at Kimmel:** The Zoe Report says "diamond pavé hoops". Footwear News names the 7.50ct Pear-Shaped Diamond Gypset hoops. I used the Footwear News name; check against a photo.
- **The screening's Petar Petrov ID:** it rests on the Mar 28 rewear (Who What Wear) plus Marie Claire saying it was the same outfit.
- **Dates:**
  - **London photocall:** Bustle says Sep 10. Grazia's Getty caption and Footwear News ("Thursday") give Sep 11, which I used.
  - **London premiere:** Sep 11 (Grazia). Footwear News loosely calls it "one night later".
- **Venues:**
  - **1536:** the Ambassadors Theatre per Hello!.
  - **Screening:** Marie Claire says "The Grove's AMC". The step-1 map says AMC The Grove 14, which I didn't see on an opened page.
- **Prices:** "(Dec 2026)" prices are from brand pages seen in search results, not opened pages.
