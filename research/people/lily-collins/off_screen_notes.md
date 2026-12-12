# Lily Collins: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 10 appearances and 25 pieces. All 25 are `identified`; none are confirmed, custom or vintage. 13 pieces have a `product_url`. None has `alt_urls`.

`node scripts/check-research.js research/people/lily-collins/off_screen.json` gives 0 errors and 0 warnings.

**How this was researched**

- Every article was opened with curl and our User-Agent (`scripts/ua.js`). WebFetch was tried once, on a Mytheresa page that curl returned as an empty shell. It got no product data either.
- Articles were found through the tag pages for Marie Claire, WWD (which now hosts Footwear News) and HELLO!, through links inside articles, and through about 35 web searches.
- Searches were mostly used to confirm product pages on sites that refuse our User-Agent: YSL, McQueen, Jimmy Choo, Balenciaga and Cartier.
- Every `product_url` is a page I opened, or a page that search results showed for that exact product.
- Each `product_url` is for a piece the source names or links in its own text. Shop boxes, carousels and "Buy Now" boxes were not used for names, links or prices.

## Sources used

- **Marie Claire:** Valentino jacket at the carol concert (Meguire Hennes, Dec 3 2026); season 6 NY premiere (Dec 9 2026); Carolina Herrera at the King's Trust (May 11 2026); PaleyFest Balenciaga (Apr 11 2026); Birkin and jazz-shoe French Open pieces (Jun 2026), used for the Wimbledon 2025 shirt dress and the Souliers Martinez flats; LA photo call (Aug 14 2024); season 5 premieres (Dec 15 2025).
- **WWD / Footwear News:**
  - Paley Museum look (Julia Teti, Dec 11 2026).
  - King's Trust Jimmy Choo (Maggie Clancy, May 11 2026).
  - McQueen Country Check suit (Dec 14 2025).
  - Wimbledon Alaïa (Jul 6 2025) and Souliers Martinez (Jul 13 2025).
  - Also: Fendi on Fallon, Cavalli coat, season 5 Paris premiere shoes, DWP musical premiere, Smithsonian event.
- **The Zoe Report:** Paley Museum (Gabriella Onessimo, Dec 11 2026); NY press tour (Sep 17 2024).
- **Who What Wear:** Gare d'Austerlitz romper (Dec 15 2025); season 4 press tour credits (Eliza Huber, Aug 15 2024); oversized blazers (Sep 19 2024).
- **Grazia USA:** carol concert (Anna Maria Giano, Dec 5 2026).
- **Also used:**
  - W Magazine: romper (Dec 15 2025), crop tops (Sep 16 2024), sheer LBD (Sep 18 2024) and DWP musical.
  - HELLO!: McQueen suit (Dec 15 2025), Paris press wardrobe (Dec 17 2025), CK show (Feb 2026).
  - Bustle (Sep 2024, Dec 2025); Nylon (Aug 13 2024); Vogue Scandinavia (Aug 8 2024); the Schiaparelli blog (MaXXXine).
  - A Yahoo copy of a WWD piece.

## Blocked (403) or unreachable with our User-Agent; not retried with any other tool

- **Brands:** ysl.com, cartier.com, us.jimmychoo.com, balenciaga.com, alexandermcqueen.com, versace.com, dior.com, tiffany.com.
- **Stores:** saksfifthavenue.com, neimanmarcus.com, bergdorfgoodman.com, net-a-porter.com, farfetch.com, ssense.com, harrods.com, selfridges.com.
- **Other:** redcarpet-fashionawards.com returned 403. I did not open its Yahoo copy either. It is a blog, not a listed source.
- **No response (timed out):** fwrd.com and revolve.com.
- **Refused by the web search tool:** vogue.com, elle.com, harpersbazaar.com, instyle.com, people.com and glamour.com, so none of them was used.
- **Pages that loaded but returned no product data:** mytheresa.com and nordstrom.com.

## Product links: what was checked

- **Opened directly (HTTP 200, the product matches):**
  - **Ilkyaz Ozel Antoinette Mini Dress in Hocus Pocus:** €1,180, available. The brand now trades as Ilkyaz Ozel (formerly The New Arrivals).
  - **Gianvito Rossi Sofia Mule 95, Silver:** $945. The Zoe Report's own text link points to this silver variant. The style comes only in silver and pink, so no colour was guessed.
  - **Valentino Wool Crepe Jacket, Carmine Red/black (BCE6H09Q0_2NT):** $4,200, InStock.
    - Marie Claire's text links Saks, which refused us. Of Valentino's carmine "Wool Crepe Jacket" pages, this is the only one at $4,200 with a front bow and trim. Grazia's text describes black trim and a black bow.
    - The other carmine "Wool Crepe Jacket" (BCE6J09Q0_257, $5,600) has a high neck and a ruffled hem, so it is not the piece worn.
  - **Valentino Hypergoutte Brooch:** sold only in Gold/multicolor, $2,750, InStock. Marie Claire calls it "emerald green" (it has a green stone), and Grazia describes a deep green stone.
  - **Souliers Martinez Flamenca, White Leather:** €395, some sizes in stock.
  - **Alaïa gold Ballet Flats in Laminated Fishnet:** on Moda Operandi (665140), "Color—Gold", some sizes in stock. FN's text link redirects to this page.
  - **Alaïa black mesh flats:** on Moda Operandi (599068), "Color—Black", in stock. This is the link in Who What Wear's credit.
- **Confirmed only through search results (the site refuses our User-Agent):**
  - **YSL Laced Romper in Silk Crepe Muslin, Pink (en-us):** $6,500 in the search snippet.
  - **YSL Gio Belt (en-us):** $680 in the search snippet.
  - **YSL Pencil Skirt in Knit, 799280Y75YK2055:** only the en-fr page showed up for this colour code. The US page sells a different colour (Lilas).
  - **McQueen Country Check Waistcoat (en-us).**
  - **Balenciaga Duchesse Leather Pumps, black (Mytheresa US).**
  - **Jimmy Choo Jenn 100 in metallic gold (Net-a-Porter en-bh):** the only page for this exact product that search showed. It is not a US page, and the snippet showed only two sizes left. A Bloomingdale's UAE page also exists. No us.jimmychoo.com page for the gold Jenn 100 came up.

## Pieces recorded without a link, and why

- **Saint Laurent Trench Coat in Water-Repellent Cotton (Gare d'Austerlitz):** the US page could not be confirmed. A Canadian page shows "join the waitlist", so it is probably sold out.
- **Saint Laurent Cross-Back Bodysuit and Lee Slingback Pumps (LA photo call):** Who What Wear's links (801493Y7I182191, 813129441) did not appear in any search. Other Lee pump variants exist, but they weren't matched.
- **Cartier top-handle bag, small model (CRL1002323):** per search, Cartier's US page shows a notify-me or "unavailable online" state. Treated as sold out online.
- **No product name given:**
  - The Carolina Herrera Look 47 and the Balenciaga velvet dress are runway pieces.
  - The Stella Jean Colibrì dress could not be found anywhere.
  - The Calvin Klein shirt dress, the McQueen trousers and jacket, the Valentino Rockstud pumps and the Wolford tights have no exact product named.
  - Hello gives the trousers' exact name. McQueen's own "High-waisted Country Check tailored trousers" may be the same piece, but I didn't match them myself.
- **Carol concert trousers left out:** Marie Claire names "Pleated Tapered Trousers in a charcoal gray wool blend" but gives no brand.

## Appearances left out, and why

- **2026-12-08, Emily in Paris season 6 NY premiere:** Elie Saab Fall 2026 couture. Chopard earrings and rings were reported in a search snippet only, not on a page I opened.
- **Other Dec 2026 press-tour looks:** Drew Barrymore Show (Simone Rocha velvet), GMA (Mulberry by Christopher Kane SS27), SiriusXM (Simone Rocha SS27), a Saint Laurent suit at the junket, and a HubSpot event.
  - All were seen only in search snippets that trace to the RCFA blog or the Express Gazette. No accepted outlet I opened names a buyable product.
  - SS27 runway pieces are not in stores yet.
- **2026-12-07, Smithsonian donation event:** WWD covers hair and makeup only.
- **Couture or runway only:**
  - 2026-07-08 Balenciaga couture; 2026-02-13 Calvin Klein show; 2026-02-09 Maison Perrier party; 2025-09-12 Calvin Klein show (scaled top and skirt from Fall 2025, no product names).
  - 2025-12-12 Venice premiere (Alessandra Rich SS26 gown, no product name) and Venice photocall (Schiaparelli couture).
  - 2025-12-15 Paris premiere: Armani Privé couture. The Cartier Onja necklace and earrings weren't found for sale, and the "Aquazzura" or black patent peep-toe pumps had no model named.
  - 2024-12-01 DWP musical (Vivienne Westwood couture, Manolo sandals unnamed); 2024-09-10 Rome premiere; 2024-08-14 LA premiere (custom Armani Privé); 2024-06-03 Dior Cruise.
- **Product named but no longer sold:**
  - 2024-06-24 MaXXXine premiere: the Schiaparelli SS24 set; Who What Wear's Giuseppe Zanotti Intriigo link now redirects to a listing page.
  - 2024-09-16 GMA and The View: Nina Ricci FW24. Marie Claire says the Saint Laurent Calista slingbacks are "largely out of stock".
  - 2024-08-07 Copenhagen dinner: the MKDT Dasi Dress page returns 404.
    - The Cartier Trinity, Panthère ring and Love band pages couldn't be confirmed, because Cartier refuses us and search didn't show those en-us references.
    - Alaïa's mesh flats are named with no colour, so no colour was picked.
- **No listed product, archival, or no event or date named:**
  - 2025-12-09 Tonight Show (archival Fendi 1997, Fendi boots unnamed); 2025-12-10 NY street (vintage Cavalli coat, sequin Fendi Baguette, unnamed woven sandals).
  - Dec 2025 Paris press days, Balenciaga biker look (no product names); 2024-09-12 Paris photocall (Dior); 2024-09-17 Fallon and Paley (Versace, no product names).
  - Who What Wear's Celine looks: no event or date given. The Dinner Time Live look: no date on any page I opened.
- **Not work appearances, so skipped:**
  - French Open 2026 (May 31, Jun 1, Jun 7) and French Open 2025. These are spectator outings that no source ties to her work.
    - May 31 named a Saint Laurent Amalia Mini Hobo in "blanc vintage", but no page for that colour was found.
    - Jun 1: the Zara shoes were only "appear to be".
    - Jun 7: the watch is a $44,600 Panthère, but Cartier is blocked.
  - Monaco Grand Prix (Jun 4 2026) and the Greece, Rome and Venice sightings were filming, which belongs to on-screen.
  - The adidas sneakers walk in Rome was off-duty.

## Doubts

- **Gare d'Austerlitz:** Who What Wear calls this "a press event" at Gare d'Austerlitz, and W says she was "boarding the Orient Express train in Paris". The date (Dec 14 2025) comes from W's "yesterday" in a piece published Dec 15.
  - The McQueen look is also dated Dec 14 2025 (WWD: "in Paris on Sunday"), so these are two outfits on one day.
  - HELLO!'s URL says "new-york", but its text says Paris.
- **LA photo call:** Who What Wear calls the Saint Laurent look the "Los Angeles premiere". Marie Claire and Nylon say it was the Aug 13 photo call, and the record follows them.
- **Wimbledon, Jul 13 2025:** she attended with her husband. The summary leaves this out.
- **Valentino brooch:** the colour name is the brand's (Gold/multicolor), even though the sources say "emerald green".
- **Prices:**
  - Where the source gives one (Marie Claire, FN, Who What Wear credits), that price is used.
  - Gianvito Rossi, Valentino brooch, Ilkyaz Ozel and Souliers Martinez prices come from the brands' own pages (Dec 2026).
  - The Alaïa gold flats have no price, because FN's $970 appears only in a "Buy Now" box.
- **New stylist:** WWD credits stylist Brie Welch for the Dec 2026 Paley look. She is not on the brief's stylist list.
