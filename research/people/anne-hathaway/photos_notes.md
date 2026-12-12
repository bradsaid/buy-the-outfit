# Anne Hathaway: photo notes (photo step)

Researched 2026-12-12. I placed 3 of the 42 pieces in `photos.json`: the Coach Empire Carryall 34 (Bloomingdale's, FWRD), the Rabanne Nano 1969 (Shopbop, Selfridges) and the Alaïa Le Coeur bag (SSENSE, Net-a-Porter). Our `--try` check printed "ok" for all six links. I used 57 web searches.

**Script behaviour I found:**
- Zappos printed "ok" for the Coach bag, but the product is out of stock and the URL redirects to a search page (`oosRedirected=true`). Don't trust "ok" on Zappos.
- These printed FAIL:
  - next.co.uk: no product photo
  - aquazzura.com: 404 for the Gia Sling page that The Zoe Report links
  - fendi.com: 404 for W's Basket Forty8 link
  - shop.brunellocucinelli.com: redirects to New Arrivals
  - alexandermcqueen.com: the page title "Bustier Evening Dress in Lilac" doesn't contain our item name
- Bulgari (en-us/356916.html) returned 403 and Schiaparelli (www, shirt page) returned 429. Following your limit, I tested only one page on each.
- Net-a-Porter, Bloomingdale's and Selfridges refuse my own browser (403), and FWRD and Revolve time out, but our script reads all of them. Where I couldn't open a page, I opened the photo our script found and checked it.

## Pieces I couldn't place

**The Devil Wears Prada 2**
- **Khaite, Wes dress:** Moda Operandi's black Wes (616940; our script read it) is sold out in every size. Net-a-Porter's black Wes page returns 404, FWRD has only Bone, and khaite.com refuses scripts.
- **Aquazzura, Pumps with clear slingback straps:** Harper's Bazaar links Farfetch's V Plexi 90 slingback. Search found no black V Plexi 90 anywhere, only a sold-out V Plexi 85 at Simon.
- **Rabanne, Sparkling pleated dress:** no style name. W says resort 2026, but Grazia gives a Cruise 2025 metallic mesh midi in blue. Not placed.
- **Gabriela Hearst, Niki Patchwork Embroidered Maxi Dress:** Moda Operandi's Niki (672126) is sold out. Search found no other store.
- **Fendi, Basket Forty8:** W's fendi.com link now returns 404. Search found only resale (Fashionphile, Labellov) and luisaworld (Shopify).
- **Jemma Wynne, Forme toggle necklace:** search found no listing anywhere.
- **Marlo Laz, Squash Blossom Bead Choker:** Over the Moon (refuses scripts) and 1stDibs (marketplace) are the only listings. Moda Operandi's "Squash Blossom Bead Collar" is a differently named piece and is sold out.
- **Gabriela Hearst, Coleridge Vest:** Net-a-Porter's Coleridge vests are yellow, navy, checked, striped and camel. I viewed the photo for the plain $1,100 "Coleridge wool vest", and it's camel. No Bordeaux found.
- **Paris Texas, Stiletto Boot 85:**
  - Revolve's "Stiletto Boot 85 in Rouge Noir" (PRTX-WZ40) is sold out.
  - FWRD's croco Rouge Noir is the 105 and no longer available.
  - Selfridges' croc boot has a 4.1 in (105 mm) heel.
- **Sacai, Pleated Cargo Midi Skirt:** Nordstrom's page offers Khaki 501 ($715), but our script finds no photo there. Net-a-Porter lists a "Cargo pleated shell-twill midi skirt" ($790), but I couldn't get its URL or confirm it is the same skirt. SSENSE and Selfridges list different styles.
- **Sacai, White shirt:** no style name. Not searched.
- **Gabriela Hearst, Andres Braided Pump:** only gabrielahearst.com, which refuses scripts. Net-a-Porter shows "Andres woven" and "two-tone woven" pumps on sale pages, but I couldn't get a product URL or a colour.
- **Agolde, Della Denim Maxi Skirt:** the Della comes in Practice, Despair and Black. W's Saks link doesn't show which wash she wore, and Saks refuses scripts.
  - Revolve's Della in Practice reads fine with our script (AGOL-WQ47), but I left it out because the colour isn't confirmed.
  - Net-a-Porter's Della page returns 404.

**The Idea of You**
- **Alaïa, Strappy stilettos:** no style name or colour. Not searched.
- **Acne Studios, Pleated halter dress:** no style name, and it is a 2024 piece. Not searched.
- **Isabel Marant, Lispa suede knee boots:** Shopbop's two Lispa pages now redirect to its designer index. Net-a-Porter and Mytheresa list the Lispa only in tan/taupe, and Moda Operandi's is tan and sold out. I found no black Lispa.

**Public appearances**
- **McQueen, Strapless chiffon gown:** Complex links McQueen's own page: AW26 "Bustier Evening Dress in Lilac", A008HIQBABX5300. Net-a-Porter's two strapless McQueen chiffon gowns both show red in their photos, even though search calls one of them purple. No lilac found.
- **Aflalo, Pleated column dress:** Marie Claire offers the "Celestia" plissé-satin maxi as a shoppable match, but doesn't say it's the dress she wore. Editorialist (a reseller) is the only listing. Not placed.
- **Lein, Alexandra Top and Banks Trouser:** sold only on Lein Studio's own site, as preorders. No other store found.
- **Aquazzura, Gia Sling 105, bright pink:** aquazzura.com's Azalea Pink/Lipstick page (GGIHIGL0-SAT-AKL) is now 404. Net-a-Porter lists a "Gia 105 two-tone satin pumps" in search, but I couldn't get its URL or confirm the colour.
- **Stella McCartney, Striped column skirt:** Who What Wear and Marie Claire give no style name or link.
- **Brunello Cucinelli, Net knit blazer:** the brand's UK and US pages for 261MDV762116 redirect our script to New Arrivals. No other store found.
- **La Ligne, Wide-leg pants (white) and Trousers (red):** W, The Zoe Report and Woman & Home name no style for either.
- **Ashlyn, Ruffle-trimmed top and peplum jumpsuit:** no style names. Moda Operandi's Ashlyn pieces are other styles and sold out, and W's "jumpsuit" link goes to an unrelated fabric store.
- **Aquazzura, Bellini Beauty Sandals, red:** FWRD's Bellini Beauty 105 in Lipstick (AAZZ-WZ388) is no longer available. Net-a-Porter's is black and sold out.
- **JW Pei, Lucia Classic Top Handle Bag:** Shopbop's black faux-leather Lucia (JWPEI30082, $99) is sold out in its only colour. jwpei.com refuses scripts (429), and Revolve carries only the woven version.
- **Calvin Klein, Sheer knotted mesh dress:** Fall 2026 runway. Search found no product listing.
- **Valentino, Blazer:** no style name. Not searched.
- **Schiaparelli, Fringed Cowboy Shirt, Fringed Pencil Skirt and Eye Bijou Belt:** only schiaparelli.com sells them, and it returned 429. Harrods carries other Schiaparelli belts and skirts, not these.
- **Simkhai, Oakley ribbed mesh top:** The Zoe Report's Net-a-Porter link now returns 404. Moda Operandi's Oakley tanks are other colours and sold out.
- **Christian Louboutin, So Kate pumps, blue:** Footwear News says only "blue", with no shade, material or link, so I can't match an exact pair.
- **Patou, Baby doll mini dress:** an adaptation of an SS24 runway design. Not for sale.
- **Bulgari, Fiorever Ring, Fiorever Earrings and Serpenti Viper Bracelet:** sold only on bulgari.com, which returned 403. bulgari.com's search results show the Fiorever rings under other reference numbers (AN858138, AN858691), and I couldn't match 356916 to any of them.
