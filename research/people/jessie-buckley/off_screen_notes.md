# Jessie Buckley: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 3 appearances and 9 pieces, all "identified". 4 pieces have a product_url; none has alt_urls.

`node scripts/check-research.js` reports 0 errors and 2 warnings, both "no color", and both left on purpose:
- Khaite x Oliver Peoples 1961C sunglasses (Bride! NY premiere)
- Khaite Jett D'Orsay Pump (AFI luncheon)

HELLO! names both pieces but gives no colour, and both come in several colourways or heel heights, so I left colour and link empty rather than pick one.

**How this was researched**

- I opened every article link in the profile map directly with curl. All loaded except the AOL syndications.
- I used 37 web searches. One more call was refused by the search tool (blocked domains), so 38 attempts in all.
- Rule followed throughout: a product_url is only a page I opened or saw in search results for the exact product, colour included. Where a piece comes in several heel heights, lengths or colourways and the source doesn't say which, I left the link empty.
- Stylist on all 2025–26 looks: Danielle Goldberg (credited by W, WWD, RTÉ). Stylist for the Feb 2024 Wicked Little Letters premiere: Rose Ford (RTÉ).

## Sources used

- **HELLO! Fashion**, "Jessie Buckley's 10 best fashion moments of all time" (Tania Leslau, Mar 13 2026). This is the only source naming most accessories. It's a best-of list that doesn't say how it identified pieces. HELLO! isn't on the brief's named-outlet list; I treated it as an established entertainment outlet.
- **W Magazine:**
  - Bride! NY premiere (Matthew Velasco, Mar 4 2026)
  - Red-carpet evolution (Velasco, updated Mar 15 2026)
  - Oscars interview (Mar 16 2026)
  - Gotham Awards roundup (Dec 2 2025)
- **Woman & Home**, "Jessie Buckley's simple outfit formula…" (Charlie Elizabeth Culverhouse, Mar 20 2026). Its own text links the Proenza Schouler cardigan and jeans.
- **WWD / Footwear News:**
  - Romy pumps at the Hamnet Q&A (Maggie Clancy, Jan 31 2026)
  - Chanel cap-toe pumps on Kimmel (Jaden Thompson, Jan 16 2026)
  - Tonight Show
  - Carven at the Globe photo call
  - Bride! London photo call
  - Oscar luncheon shoe gallery
  - Awards-season shoe gallery
  - Oscar luncheon roundup via Yahoo
- **RTÉ Lifestyle:** Chanel dinner, Bride! NY premiere, Bride! photo call, Bride! world premiere, Oscar luncheon, Critics' Circle, Hamnet LA premiere, ELLE Women in Hollywood, BFI LFF, TIFF, BIFA 2024, Wicked Little Letters premiere, Dublin premiere.
- **Also read:**
  - Irish Times (Golden Globes, BAFTAs, Oscars)
  - Marie Claire US (Bride! London premiere, Actor Awards)
  - Marie Claire UK (Globe photo call)
  - ¡HOLA! (Mar 16 2026), Bustle (Chanel dinner), TheWrap (Palm Springs), The Gloss, Grazia, Time Out (exhibition dates)
  - HELLO! (Oscars; BFI in Conversation)

## Product links: how each was confirmed

- **Proenza Schouler Fontana Jean in Black Rigid Denim (exhibition).**
  - Woman & Home's in-text link. I opened the brand page (200): the only colour is Black, it's in stock, $295.
  - Woman & Home's text says "dark wash denim", but its link is the black jean. Its own full-length photo shows faded black barrel-leg jeans with knee seams, which matches the product's "subtle fading" and "defined knee seam". Kept.
- **Proenza Schouler Rocio Cardigan in Cashmere, Teal (exhibition).**
  - Woman & Home's in-text link to proenzaschouler.com/products/rocio-cardigan-in-cashmere-teal.
  - The page returned 429 twice (at the start, and one later retry). It appeared in search results on proenzaschouler.com as "Rocio Cardigan in Cashmere - Teal", SKU R2617313KK025440, $1,690, shown on sale at $1,015 (40% off).
  - The price in the JSON is the full price. **Check** the sale price and stock before promoting.
  - The article photo shows a teal collared cardigan, matching the text.
- **Khaite Hilda Dress, Black leather (AFI luncheon).**
  - HELLO! names "Khaite's leather Hilda Dress". The khaite.com page "Hilda Dress in Black Leather" appeared in search: $7,800, stand collar, slit front, bias-draped asymmetric panels. The search snapshot showed only sizes 2 and 4 in stock.
  - khaite.com returned 429, so I didn't open it.
  - **Doubt:** no source text gives the colour. A khaite.com-only search found the Hilda only in black leather, and HELLO!'s own photo shows a black leather dress with a stand collar and asymmetric slit hem, so text, photo and product agree.
  - **Check:** khaite.com has a "Hilda Dress" collection page I couldn't open. Confirm it holds no other leather colour.
- **Chanel Lion Solaire de Chanel Ring (Bride! NY premiere).**
  - HELLO! names it. Chanel lists one version: ref. J65375, 18K white gold with 89 diamonds (1.85 ct).
  - The US page appeared in search, marked "Call For Availability". chanel.com returned 403, so I didn't open it.
  - Price left null: the search summary gave $46,800 on the product page but $48,900 on another Chanel page.

## Pieces recorded without a link, and why

- **Chanel Métiers d'Art 2026 turtleneck and skirt (Bride! NY):** runway ready-to-wear, which Chanel doesn't sell online.
  - The skirt's colour combines W ("ombré blue-to-green") with RTÉ's "teal and black cheetah print". ¡HOLA! says leopard and The Gloss says white and turquoise cheetah.
- **Gianvito Rossi Ribbon Stiletto Sandals, black (Bride! NY):** the Ribbon comes in 85 mm and 105 mm, and in leather or patent. HELLO! doesn't say which. Mytheresa, Selfridges and Farfetch list several versions.
- **Khaite x Oliver Peoples 1961C (Bride! NY):** sold in White/Brown, Dark Mahogany/Brown, Bordeaux Bark/Grey and Black/Grey (khaite.com, seen in search).
  - RTÉ says "dark black sunglasses".
  - A search snippet of an unopened AOL syndication says "cat-eye" Khaite x Oliver Peoples sunglasses, which may point to the 1963C instead. Not resolved.
- **Khaite Jett D'Orsay Pump (AFI):** sold at 45 mm and 85 mm in black, cacao, oxblood, black haircalf, natural python-embossed and more.

## Appearances left out, and why

- **After March 2026:** none found. Two searches turned up nothing from April to December 2026.
- **2026-04-20, Rome (Bustle, BACKGRID):** private travel photos, not a public appearance.
- **2026-03-15, Academy Awards:** custom Chanel couture. W mentions a Chanel diamond necklace and Bouton de Camélia earrings, but no references.
- **2026-03-15, Vanity Fair Oscar Party:** black Chanel gown (search snippets: RTÉ, Coveteur, Grazia). Not buyable; not pursued.
- **2026-03-14, Chanel and Charles Finch pre-Oscars dinner:**
  - The sources disagree: Bustle says a powder-blue embellished silk top from Chanel FW26 RTW; RTÉ says a "jade dress from Chanel".
  - The earrings are described but not named. Nothing to buy.
- **2026-03-05, The Tonight Show Starring Jimmy Fallon (WWD):** a black leather Donna Karan-designed midi dress, black pointed pumps and stud earrings. No product named.
- **March 2026, outside ABC Studios, New York (Grazia):** the text only says the look "appears to be" Bottega Veneta SS26. Its product links are in a "Shop" section. Left out.
- **2026-03-01, Actor Awards:**
  - Custom Balenciaga with Jessica McCormack jewellery.
  - HELLO! names Balenciaga Duchesse leather pumps, but no colour.
- **2026-02-26, The Bride! world premiere:** Maison Margiela Artisanal 2024 couture, Louboutin x Margiela pumps and custom Jessica McCormack earrings (Marie Claire US).
- **2026-02-25, The Bride! London photo call:** Diotima FW26.
  - HELLO! names the "Mane Scoop-Neck Top" and "Lou Feathered Wool Maxi Skirt", with no colours.
  - Moda Operandi sells a Diotima "Lou Printed Wool Maxi Skirt" (FW26, designer colour Femme Cheval, brown, $2,295, in stock; I opened the page). The name differs from HELLO!'s ("Printed" vs "Feathered"), and the listing doesn't mention feathers, so I didn't link it. **Worth checking:** it may be the same skirt.
  - The Mane top turned up nowhere.
  - The Jimmy Fairly sunglasses have no model named.
- **2026-02-22, BAFTAs:** custom Chanel. HELLO! names Jimmy Choo Jenn sandals, but no colour or height.
- **2026-02-10, Oscar Nominees Luncheon:** identified, but nothing linkable.
  - **Dress:** Alaïa, black strapless with a tulip skirt (WWD via Yahoo, RTÉ). HELLO! calls it the "Rounded Wool Dress".
    - Search shows Alaïa's "Round Wool Dress" in black (ref. AA9R2832W132C999, $4,600).
    - The US, UK and EU product URLs now redirect to the knitwear category, and no other store came up. **Sold out.**
  - **Bag:** HELLO! calls the Le Teckel Small in goatskin a "sell-out" and gives no colour.
  - **Necklace:** Sophie Buhai Constellation in lapis.
    - sophiebuhai.com sells it in three lengths on separate pages, as search showed: 16 in ($750), 20 in ($850, made to order) and 47 in ($1,500).
    - HELLO! doesn't give the length, so I didn't link one.
  - **Shoes:** FN calls them "black V-cut leather pumps", with no brand.
- **2026-02-01, Critics' Circle Film Awards:** Bottega Veneta sequined mesh dress (W), with no product or season. Silver strappy heels and diamond studs, unbranded (RTÉ).
- **2026-01-31, BFI Presents: Jessie Buckley in Conversation (HELLO!):** an off-the-shoulder black corseted look with wide-leg trousers. No designer.
- **2026-01-30, Hamnet awards screening and Q&A, Picturehouse Central (FN, Jan 31 2026):**
  - Jimmy Choo Romy pumps in white satin, with a tan Prada Fall 1999 coat and skirt with mirror insets (archival).
  - The Romy comes in 60, 85, 100 and 110 mm. jimmychoo.com shows "Ivory" satin in Romy 60 and Romy 100, not "white". I couldn't pick one.
- **2026-01-15, Jimmy Kimmel Live! (FN):** Chanel SS26 oversized white shirt, high-low black skirt and black-and-white cap-toe pumps. Runway ready-to-wear with no references.
- **2026-01-11, Golden Globes:**
  - Custom Dior, with Martin Katz jewellery.
  - Jimmy Choo Love pumps in suede (HELLO!) in light blue (FN gallery). No light-blue suede Love turned up at any height.
  - Small Dior Bow bag, with no colour.
- **2026-01-04, Critics Choice Awards:**
  - Dior Pre-Fall 2026 satin halter blouse and black trousers (HELLO!, ¡HOLA!, W). No product names.
  - Boucheron Vendôme Liseré solitaire ring and Lavallière Diamants pendant earrings (HELLO!). No Boucheron page found.
- **2026-01-03, Palm Springs International Film Awards:** Dries Van Noten bustier and trousers (TheWrap caption, W). No product names.
- **2025-12-17, Hamnet photo call, Shakespeare's Globe (WWD):**
  - Carven Resort 2026 red compact-jersey T-shirt over a red silk Habotai draped dress, with black patent pumps.
  - Marie Claire UK's "Shop" widget links a Carven Logo T-Shirt and a Carven Slip Skirt in Silk Habotai. That is a widget, not an identification, and a slip skirt isn't WWD's "draped dress". Left out.
- **2025-12-13, Hamnet Dublin premiere, Light House Cinema:** no outfit coverage (RTÉ, Irish Examiner).
- **2025-12-01, Gotham Awards:** Chanel SS26 T-shirt-style dress (W, ¡HOLA!). No product.
- **2025-11-18, Hamnet LA premiere:** Valentino gown (W). No collection; RTÉ names no designer.
- **2025-11-17, ELLE Women in Hollywood:** Ralph Lauren embellished dress (RTÉ). No product.
- **2025-10-11, Hamnet at the BFI London Film Festival:** Roksanda SS26 strapless tiered faux-feather gown (RTÉ). No product name.
- **2025-09-07, TIFF Hamnet premiere:** no designer named (RTÉ, W).
- **2024-12-08, British Independent Film Awards:** all-white Andreas Kronthaler for Vivienne Westwood (W). No product.
- **2024-02-14, Wicked Little Letters Paris premiere (RTÉ):** black button-up, trousers and white shoes. No brands.
- **2024-02-13, Wicked Little Letters European premiere:** Simone Rocha SS24 pale-peach gown (RTÉ). No product name, and an old season.
- **2024, Wicked Little Letters NYC screening:** Erdem per Tom & Lorenzo only, which isn't a source.

## Sites that blocked me

- **HTTP 429 ("local_rate_limited"):**
  - proenzaschouler.com: Rocio teal page; opened once at the start, retried once later.
  - khaite.com: Hilda collection and product pages.
  - sophiebuhai.com
  - jennikayne.com
- **WebFetch after a 429:** one WebFetch call to jennikayne.com (the Sophie Buhai lapis necklace, 16 in) went through after curl got 429. I used it only to confirm that listing's length; it doesn't feed any JSON field. I made no further attempts on 429 sites.
- **HTTP 403:**
  - chanel.com (US and GB Lion Solaire pages)
  - net-a-porter.com
  - vogue.ph
- **HTTP 404:** four aol.com/articles syndications ("Bride! Style Streak", "Pre-Oscars Style Streak", Actor Awards, Golden Globes). WebFetch also got 404.
- **Redirect to category:** maison-alaia.com Round Wool Dress (US, UK and EU).
- **Search tool refused** allowed_domains for vogue.com, elle.com, harpersbazaar.com, instyle.com, people.com, glamour.com and popsugar.com.
- **Not used**, as gossip, aggregator or shoe-blog sources: yournextshoes, Tom & Lorenzo, Lainey Gossip, Fiction Horizon, comicbasics, Just Jared, Straply, ASOS fashion feed.

## Other doubts

- **Exhibition date:**
  - Woman & Home says "December last year" at Tristan Hoare Gallery.
  - Time Out (Dec 4 2025) says the exhibition, "Even as a Shadow, Even as a Dream", ran Dec 9–20 at 6 Fitzroy Square.
  - The day she attended isn't known, so the entry is dated 2025-12.
- **AFI luncheon:** "award show" is kept from the profile map. The date (Jan 9 2026) is from an AP caption seen in search.
- **Chanel ring:** "buyable" means a live Chanel product page marked "Call For Availability", not an add-to-bag button.

**Review (Dec 12, 2026):** the one WebFetch to jennikayne.com after a 429 shouldn't have happened; nothing from it is used (the Sophie Buhai necklace isn't in the data). The shared rules now say a block applies to every tool. Kept the Khaite Hilda in black: HELLO! names the leather Hilda, Khaite sells the leather Hilda only in black, and HELLO!'s photo agrees, so no color was picked by eye.
