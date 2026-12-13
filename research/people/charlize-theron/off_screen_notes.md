# Charlize Theron: off-screen outfits, research notes (step 3)

Sourced 2026-12-13. Covers public working appearances from 2026-12-13 back to 2024-01. Output: `off_screen.json`, with 5 appearances and 17 pieces, all `identified`. check-research: 0 errors, 0 warnings. I checked every source_quote against the fetched page text with a script, and all of them match.

Summary: almost all of her 2024–2026 red carpet looks are runway or custom pieces (Givenchy by Sarah Burton, Tom Ford by Haider Ackermann, Dior, Schiaparelli, Celine, Louis Vuitton). The coverage names only brands and collections, never a product model, so I couldn't link any of them. The pieces I could link come from Who What Wear credit lines and from in-text links in Woman & Home and Harper's Bazaar.

Six pieces have a product_url, none has alt_urls, and one has a candidate_url:
- Chloé balloon jeans: live
- Bottega Veneta Small Veneta: live
- Bottega Veneta Large Andiamo: live, but not in the colour she wore (`color_sold_out`)
- Chloé Janis Pump (Moda Operandi): sold out
- Givenchy tee: `unchecked_blocked`
- Bottega Veneta Leather Brogues (Net-a-Porter): `unchecked_blocked`
- Blink Mule: candidate_url only

## Appearances recorded

1. **2026-07-08, The Odyssey press tour, Paris (leaving her hotel), street style.**
   - W (Jul 2026) dates the look and names Chloé pre-fall 2026 jeans and a Chloé cropped jacket with Guipure lace trim.
   - Who What Wear (Jul 11 2026) names "Chloé Wide-Leg Jeans (£1650)" in its text and links Chloé's page for item CH26ADP4690140C.
   - I found the US page for that item through Chloé's own US site search (it searches by code) and opened it: "High-rise balloon jeans in denim", Dusty Cobalt (the only colour), $2,190. Only size 25 is in stock; every other size shows "notify me".
   - **Doubt:** Who What Wear says she "stepped out in New York" that week, but W says Paris, July 8, leaving her hotel. The descriptions match (Chloé pre-fall 2026 balloon or drop-waist jeans, black cropped jacket, platform heels), so I think Who What Wear has the city wrong. I used W's date and place. A person should check the photo.
   - The jacket colour (black) comes from Who What Wear's text ("lightweight black jacket"). W gives no colour.
2. **2026-04-22, Apex press day (TODAY and SubwayTakes), New York, press tour.**
   - Who What Wear (Apr 22 2026, "this morning") credit line: "Bottega Veneta sweater, skirt, and Small Veneta Bag ($4300)". It links Bottega Veneta's US page for the Small Veneta in Fondant. I opened it: in stock, $5,100 now.
   - Who What Wear (Aug 30 2026) credit line for the SubwayTakes episode "back in April": "Bottega Veneta dress, coat, and Leather Brogues ($1250)". It links a Net-a-Porter en-us page.
     - Net-a-Porter returns 403 to our script, and a search didn't surface that product ID. So the brogues are `unchecked_blocked` and a person should open the page.
   - W describes the same look (all-white Bottega Veneta, gauzy sweater, asymmetric miniskirt, black mac coat, dark brown Intrecciato bag, subway social media appearances). Marie Claire places it on The TODAY Show and calls the shoes Bottega Veneta Fall 2026 white derby flats.
3. **2026-01-15, Palm Royale season 2 finale event, Los Angeles, red carpet.**
   - Woman & Home (Jan 23 2026) text: "sold-out Stella McCartney trousers", "the brand's white trainers" and "a boxy-cut tee from Givenchy". The tee is linked in the text to Givenchy's US page for the "Cocoon t-shirt in cotton with Archive print" (BW70FUP78W-100).
   - givenchy.com returns 403 to our script, so the link is `unchecked_blocked`.
   - A search result shows the same code on Givenchy's APAC site, described with an "unravelled print". That matches W's description ("The word 'unravelled' was printed up top"). The source doesn't say what colour she wore, so `photo: false`.
   - W gives the date ("last night", published Jan 16).
   - Woman & Home's Stella McCartney Loop trainers card is a shop widget, so it wasn't used.
4. **2025-06-24, Late Night with Seth Meyers, New York, talk show.**
   - Who What Wear (Jun 26 2025) credit line: "Chloé sweater and Janis Pumps ($1195); Dior sunglasses". The Janis link went to Chloé's US page for item CHC25A11COL647, which now returns 404, and Chloé's US site no longer lists the Janis.
   - Moda Operandi's US page "Janis Buckle-Strap Patent Leather Pumps" in red still exists but is sold out (soldOut true; $1,150, marked down to $690). It is the product_url with `link_status: sold_out`.
   - The colour name "Earthy Red" comes from Chloé's Canadian page for CHC25A11COL647, which I saw in search results.
   - The Zoe Report names the paisley jacquard Chloé mini skirt. It also calls the shoes "Biba pumps", which conflicts with Who What Wear's credit line ("Janis Pumps") and Chloé's own link. I followed Who What Wear.
   - Dior sunglasses: no colour or model given, so they aren't recorded.
5. **2025-06-24, The View, New York, talk show.**
   - Who What Wear (Jun 25 2025) credit line: "Bottega Veneta shirt, Andiamo Large Bag ($8400), and Blink Mules ($1100)". Harper's Bazaar via AOL also names "the brand's Large Andiamo woven tote bag".
   - **Large Andiamo:** Harper's Bazaar's link (Sapele colour, 766019VCPP12507) now redirects to the Large Andiamo in Black. Bottega Veneta offers only Black and Fondant now, so the page is the product_url with `color_sold_out: true`.
     - The colour worn is burgundy per W and The Zoe Report. Harper's Bazaar linked Sapele and Who What Wear linked a brown Mytheresa page.
     - The page shows $9,300 now. The JSON keeps the source price ($8,400, Jun 2025).
   - **Blink Mule:** Bottega Veneta sells the black Blink Mule in 8 cm (796455) and 5 cm (796464) heels. Who What Wear's link went to a Dark Barolo pair (813601138, now 404), and The Zoe Report and InStyle say black.
     - No source gives the heel height, so the 8 cm black page is only a candidate_url. Who What Wear's text says "high-heel sandals", which suggests 8 cm.
   - The Zoe Report's in-text links go to Crusset Studio's "The Punk" earrings and "The Punk Luxe" ring. crussetstudio.com charges only in EUR, and the ring URL now shows a "Halo Ring", so neither is recorded.

## Sources used
All fetched with curl and our own User-Agent (HTTP 200 unless noted):
- **W Magazine:**
  - Old Guard 2 premiere; khaki top / white pants (June 2025)
  - Palm Royale; Apex day; Paris photo call and jeans; London gloves; Seoul plastic skirt; Seoul Celine
  - amfAR; Governors Awards; Academy Museum gallery
  - Into the Fire; 2024 Block Party; Baby2Baby
  - Givenchy show PFW 2025; Dior sweater NYC (2023, out of range)
- **Who What Wear:**
  - loose white pants (Jun 2025); block heel (Jun 2025)
  - soft oxford US and UK (Apr 2026); balloon pants (Apr 2026); minimalist spring (UK)
  - H&M jazz shoe (Aug 2026)
  - satin shorts (Jul 2026); wide-leg jeans (Jul 2026); baby blue and mauve (Jul 2026); white lace-up boots (Aug 2026)
- **The Zoe Report** (June 2025 New York outfits)
- **Woman & Home:** pink shirt, June 2025; Palm Royale tee, Jan 2026; Alaïa denim jacket, May 2026; turn-up jeans, Apr 2026
- **Marie Claire:** Apex black-and-white; jazz shoe; ankle boots July 2026
- **Tatler Asia** (2026 style roundup)
- **Hello!:** Governors, Airbnb.org, Seoul, Beijing
- **Hola US** (Beijing)
- **CinemaBlend:** Apex premiere, London gloves, Seoul, Academy Museum
- **PureWow** (fishnet)
- **Bustle** (Critics Choice LGBTQ+)
- **Cultured** (Block Party 2024)
- **Schiaparelli's own news page** (Baby2Baby)
- **Syndicated copies, all found directly in search or given in the brief:**
  - Harper's Bazaar via AOL: style streak, June 2025 (used in the JSON)
  - InStyle via AOL: WWHL, Tonight Show 2025, Kimmel, "business look" shoe, Givenchy show
  - People via AOL: Givenchy show (read before People refused me; not used)
  - WWD via Yahoo AU: Into the Fire, Block Party 2024, Baby2Baby
- **Store pages opened with our script:**
  - bottegaveneta.com: Large Andiamo, Small Veneta, both Blink Mule pages, Blink search
  - chloe.com: jeans US page and search; the Janis 404
  - modaoperandi.com: Janis
  - us.jessicamccormack.com: Gypset collection and Spaghetti search
  - crussetstudio.com
  - alexandermcqueen.com: search, no damask results

## Blocked or unreadable (not retried, no copies sought)
- **Refused our script this session:**
  - Stores: givenchy.com (403), net-a-porter.com (403), saksfifthavenue.com (403), farfetch.com (403), neimanmarcus.com (403), bergdorfgoodman.com (403), ysl.com (403), dior.com (403), tomford.com (403), ssense.com (403), mytheresa.com (served a bot-check page)
  - Timed out: fwrd.com and alaia.com
  - Editorial and brand sites: people.com (402), purseblog.com (403), guzema.com (403, Guzema's own page about Theron)
- **Not tried (known blocks):** wwd.com, Footwear News, instyle.com, parade.com, THR, Fashionista, tFS. I skipped thefashionspot.com results.
- **Banned and skipped:** Tom & Lorenzo results (Apex press, Kimmel and Block Party 2025 posts).
- **Not on the allowlist and not used:** Realitytea, yournextshoes.com, comicbasics.com, fictionhorizon.com, archyde.com, entertainmentnow.com, Elle India (elle.in), Vogue Singapore, CNN Style and its local-news syndications.
  - Elle India names Bottega Veneta "Riva mules" for a New York Bottega day look, but it is not allowlisted and gets the London glove colour wrong.
  - Entertainment Now quotes Givenchy's Instagram naming the Airbnb.org gala sandals "Boudoir Pompom". I found no allowlisted source for that.
- **404s:** aol.com …vampy-glam-172818235; Chloé's US Janis page; Bottega Veneta's Blink Mule Dark Barolo page (813601138).

## Appearances left out, and why
- **Nothing buyable because every piece is runway, custom or not yet sold:**
  - Governors Awards (Tom Ford SS27 runway)
  - amfAR Dallas (Givenchy SS27)
  - Academy Museum Gala (Tom Ford; "Boucheron jewelry" with no model)
  - Airbnb.org Gala (Givenchy dress; sandal name only from an unallowlisted outlet)
  - The Odyssey premieres in London (custom Givenchy), Paris (reworked Dior), Seoul (custom Celine) and China (custom Louis Vuitton)
  - Beijing meet and greet (Givenchy FW26; Tiffany jewelry with no models)
  - Seoul press conference (Tom Ford FW26)
  - Paris photo call (Tom Ford shorts, blouse and blazer, Anita Ko rings; no models)
  - Apex premiere (Dior suit; "Dior Fine Jewelry" with no model)
  - Old Guard 2 LA premiere (Givenchy fishnet catsuit; no model)
  - Givenchy SS26 show (Sarah Burton jewel top; no models)
  - Baby2Baby 2024 (Schiaparelli SS25; the brand page names no buyable product and its shop is in EUR)
  - Critics Choice LGBTQ+ 2024 (Givenchy FW24 runway)
  - Kimmel, May 2025 (Oude Waag FW25; no models)
- **Pieces named, but none I could link:**
  - **TODAY show, 2025-06-23:**
    - Bottega Veneta "Blink Sandals" (Woman & Home; the link went to SSENSE, blocked). The shoe comes in two heel heights.
    - Jessica McCormack "Gypset diamond hoop earrings" and "Carmela Spaghetti hoops" (The Zoe Report). Jessica McCormack's US site sells dozens of Gypset hoops and eight Carmela spaghetti hoop variants, so I couldn't pick one.
    - Dior pink shirt: no model given.
  - **Tonight Show, 2025-06-23:** Givenchy "Twisted Ribbon sandals" (The Zoe Report). They come in flat, heeled-95 and studded versions in several colours, and none is named. Jessica McCormack Spaghetti hoops and ring: no model.
  - **Watch What Happens Live, 2025-06-23:** McQueen SS25 runway and caged sandals; no models.
  - **Drew Barrymore Show, 2026-04:** the "Saint Laurent Faille Overshirt" (Who What Wear UK) is sold out, I found no store page, and ysl.com is blocked. The Givenchy T-bar sandals have no model.
  - **Unnamed Apex press look, 2026-04:** Who What Wear UK names the "Dior Cigale Bag" in its text, says it has "sold out everywhere", and dior.com is blocked.
    - In the same article, a product card strapline says "I've been able to track down Charlize's exact blazer" and points to a Versace Satin Tailored Blazer on Farfetch UK. Product cards don't count as identifications, so it wasn't used. A person may want to confirm it.
  - **Apex Alaïa, Balmain and Givenchy (Tonight Show) looks, 2026-04-22:** brands only, no models.
  - **Good Morning America (The Odyssey), 2026-07:** Bottega Veneta shirt, trousers and fur clutch; no models.
  - **2024 Block Party:** WWD via Yahoo names "J'Adior slingbacks" and links one Dior US variant (6.5 cm, black technical fabric, size 38). The J'Adior comes in several heel heights and the text names none, so it is a candidate only, and dior.com is blocked.
    - Candidate, not recorded: https://www.dior.com/en_us/fashion/products/KCC200TFL_S900_T38-j'adior-slingback-pump
  - **Into the Fire screening, 2024-09-09:** WWD via Yahoo links a McQueen "damask jacquard denim shirt" on Farfetch's Philippines site. Farfetch is blocked and McQueen's US site returns no damask results. W's Net-a-Porter links are product cards.
- **Not a working appearance:** the Alaïa denim blouson jacket with white balloon pants and Saint Laurent sneakers in Midtown (late Apr 2026). Who What Wear names the "Alaïa Denim Blouson Jacket ($1700)", but neither it nor Woman & Home ties the outing to press ("a great look to emulate for a busy weekend"), and she wore a slogan cap. I left it out as a possible private outing. Woman & Home's turn-up jeans story (Apr 2026, "off-duty", "look like") was left out for the same reason.
- **Personal-life coverage:** The Odyssey New York premiere (centred on her daughters) and the Dior Fall 2024 show (centred on her daughter). I didn't use Hello! stories framed around her health or appearance.
- **Out of range:** Dior NYC event (Sept 2023), Breitling Navitimer launch (2023), CinemaCon (2019).

## Doubts and judgment calls
- **Names in source words:**
  - Chloé's jeans are named "Wide-Leg Jeans" because that is the source's wording and the check needs the quote to contain the name. Chloé sells them as "High-rise balloon jeans in denim".
  - The Givenchy tee is named "Boxy-cut tee" for the same reason. Givenchy sells it as "Cocoon t-shirt in cotton with Archive print".
- **Colours from a second source:** the Bottega Veneta coat (black) comes from W, while its source is Who What Wear's credit line. The Chloé jacket (black) comes from Who What Wear, while its source is W.
- **One Apex press look, not two:** Who What Wear's two Apex Bottega Veneta stories describe the outfit as "sweater, skirt" and "dress, coat". I treated them as the same look, along with W's and Marie Claire's descriptions. All are dated April 22 and mention white leather lace-up flats and a dark brown Intrecciato bag.
- **Net-a-Porter and Givenchy links:** both URLs come from the sources' own links, and both stores refuse our script. A person needs to open them in a browser to confirm the pages are live and the colours are right. The brogues page didn't come up in a search for its product ID, so it may be gone.
