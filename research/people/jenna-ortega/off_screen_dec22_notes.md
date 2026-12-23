# Jenna Ortega: off-screen research notes, Dec 22, 2026 (second pass)

4 new appearances, 14 pieces: 13 identified, 1 custom. 4 pieces have a product_url (3 opened and live, 1 unchecked_blocked); none has alt_urls. Nothing here repeats the "Already on the site" list. `node scripts/check-research.js` on off_screen_dec22.json: 0 errors, 3 warnings (no color on three unlinked pieces).

Every source_quote was cut by script from the page I fetched with the project User-Agent, so the characters match the page (including the double space in "ring by  UNOde50").

## Appearances recorded

### 2025-08-28 Wednesday season 2 "Graveyard Gala" (Netflix and Spotify), New York
- Source: Marie Claire, https://www.marieclaire.com/fashion/celebrity-style/jenna-ortega-gap-studio-t-shirt-gown (published Aug 29, 2025; "On August 28").
- GapStudio T-shirt gown by Zac Posen: custom, no link.
- Stand Oil Ringo Bag: https://standoil.global/products/ringo-bag-canvas-black, page live, schema says InStock.
  - **Check before publishing (1):** she carried the bag "outside New York's Bowery Hotel in the same GapStudio creation" once the event wrapped. I treated that as leaving the event in the event outfit, not a private outing. If you read it as "out and about", drop this appearance.
  - **Check (2):** the store answered our script in KRW (₩81,000, Shopify.country "KR"). The page lists a US market and Marie Claire gives $75, but I did not see a USD price myself. Price recorded is the article's "$75 (Aug 2025)". If the store can't be shown in USD it belongs under stores_not_usd and the link should come off.
  - **Check (3):** Marie Claire's text names the model ("The Ringo Bag", "by Stand Oil") but not the color; its link to the Canvas Black page is in a product card, not in a sentence. The color comes from The Zoe Report (https://www.thezoereport.com/fashion/korean-bag-brand-stand-oil, Mar 30, 2026): "Last summer, Jenna Ortega was seen leaving the Bowery Hotel with the brand’s $75 Ringo Reversible Black Tote." The store also sells Ringo in Canvas Cream and Raphia Brown. TZR said the style was sold out in March 2026; the page shows in stock now.

### 2025-08-05 Wednesday season 2 New York premiere screening, Paris Theater
- Sources: W Magazine (Aug 6, 2025) names Miista's "Shana" boots and $685; Marie Claire (Aug 6, 2025) names the Ann Demeulemeester Fall 2025 Look 4 slip dress and the Paris Theater; Bustle's sentence link goes to https://www.miista.com/en-US/product/shana-black-strech-lace-tall-boots.
- **Check (4):** miista.com answered 429 (Vercel security checkpoint) on the one request I sent, as it did on Dec 12. The link is recorded as unchecked_blocked; a person needs to open it in a browser and confirm the black Shana is still sold. If it isn't, this appearance has no buyable piece and should be dropped or marked sold_out.
- W says the dress is fall 2024; Marie Claire says Fall 2025 Look 4. I used Marie Claire's quote; the name is just "Slip dress".
- Hypebae lists a custom GapStudio dress for "the New York premiere"; that is the Aug 28 Graveyard Gala look, not this one.

### 2025-08-04 Good Morning America, New York
- Source: The Zoe Report, https://www.thezoereport.com/culture/jenna-ortega-aupen-celebrity-fans (Aug 5, 2025). Date backed by W and Marie Claire pieces published Aug 4 and Bustle ("Monday, Aug. 4").
- UNOde50 Ring with black murano glass (ANI0845_DORADO): TZR links the words "ring by UNOde50" to this US page (recorded in name_in_link). Page live, in stock, $185 USD on Dec 22, 2026.
- Christian Louboutin: TZR says "Cassia Nodo Alta satin platforms"; Marie Claire says "Cassia Pumps", $995; Bustle links a Nordstrom "cassia-square-toe-pump" page. The sources don't agree on the model, and Nordstrom returned an empty shell page to our script, so no product_url: the Nordstrom link is in candidate_url. No color in TZR's sentence.
- Dezi Sly sunglasses: TZR and Bustle link dezi.co/products/sly-1, which now redirects to dezi.co/products/sly ("DEZI EYEWEAR x LUV AJ - SLY", one variant, Black / Cognac, $95, sold out). I can't tell that this is the colorway worn, so it is in candidate_url only.
- Willy Chavarria Spring/Summer 2026 blazers and pencil skirt: runway, no link. The hat has no maker named and is left out.

### 2025-05-05 Met Gala 2025 after-party, New York
- Sources: Vogue Scandinavia (May 7, 2025) for the Ole Lynggaard pieces; Marie Claire (May 6, 2025) for the Balmain onesie; Who What Wear (May 6, 2025) credit line for Wolford tights.
- Ole Lynggaard Young Fish neck bangle, A3197-401: https://www.olelynggaard.com/p/young-fish-neck-bangle-a3197-401, live, "Add to bag", 18k gold, $10,100 USD on Dec 22, 2026. Vogue Scandinavia calls it "A simple gold choker, the Young Fish neck bangle", which matches the plain bangle (the other Young Fish neck bangles carry pendants and have other names).
- Shooting Stars earrings, Shooting Star ring, Wild Rose brooch: the brand sells several sizes of each and the article names none, so no links.
- Who What Wear also credits a "Heuer Pocket Chronograph circa 1914" (Vogue Scandinavia: "vintage 1914 Tag Heuer pocket watch"). Left out: vintage, not buyable, and the two outlets name the maker differently.
- **Check (5):** this is an after-party she arrived at with a friend (Sabrina Carpenter). It is a public, photographed event, and the pieces only describe the outfit, but you may prefer not to list after-parties.
- Getty captions quoted by Hola call it the "A$AP Rocky x Ray Ban Met Gala After Party"; I kept the plain event name.

## Hosts that blocked us this run (no further requests sent)
- miista.com: 429 (Vercel security checkpoint).
- gabrielny.com: "Just a moment…" JavaScript challenge page on both press pages.
- nordstrom.com: 200 with an empty shell page (no product data); not retried.
- aol.com: two article URLs returned 404 to our script; not retried and not read through another tool.
- Pages gone (404): hammitt.com Tom Zip Med Belted Suede, blacksuedestudio.com Brea Cappuccino, rainbowkjewelry.com Punk line pavé earring.
- Not opened at all: amazon.com, instyle.com, wwd.com, Footwear News, parade.com, Hollywood Reporter, versace.com, christianlouboutin.com, jimmychoo.com.

## Looked at and left out
- **2025-08-05 Late Night with Seth Meyers** (W: "Last night", published Aug 5, so the taping was Aug 4; TZR says "Tuesday"): Elena Velez dress not for sale, Aupen pochette one of one, Black Suede Studio Millie 100 no longer on the brand site, Rainbow K "pavé Punk earring" link dead and the brand sells several Punk earrings.
- **2025-08-05 New York press, daytime**: Hammitt's own blog names the Tom Zip Med in Belted Suede, but the product page is a 404; Brea mules 404; Dezi Sly sold out. Nothing buyable.
- **2025-10-23 InStyle Imagemaker Awards**: tacori.com/in-the-press has an "As seen on Jenna Ortega" block listing four Crescent Eclipse silver pieces, but its text is about Enrique Melendez accepting his award "wearing Tacori" and never says which pieces she wore or where. Not recorded. Worth a human look: if Tacori confirms, the four product pages are on the brand's US site.
- **2025-10-01 Dior show, Paris**: InStyle (via AOL) reportedly prices her Tacori jewels at about $26,000; InStyle is a known block and AOL returned 404, so I could not read it.
- **2025-07-31 Paris launch**: InStore names Bondeye's Aphrodite Diamond & Black Spinel Hoop Earrings ($2,850); I found no live product page.
- **2025-09-30 Paris (Hammitt Tom), 2025-11-11 New York (Roker pumps), Bowery Hotel/Old Navy tote, Vans sightings, Charli XCX concert (Hammitt Kyle)**: private or out-and-about; excluded by rule.
- **2026**: Klara and the Sun press (Oct 2026), Actor Awards (Mar 2026), FYSEE (May 2026, McQueen Pre-Fall 2026 suit), Marrakech (Nov 2025), FYC (Nov 2025): runway, custom or archival pieces with no product named by an allowed source. Actor Awards Jimmy Choo platforms and Tiffany necklace have no model in Marie Claire's text.
- **2025-04-01 CinemaCon**: Versace Gianni Ribbon sandals; versace.com was a block on Dec 12 and I did not retry.
