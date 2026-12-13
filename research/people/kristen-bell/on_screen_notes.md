# Kristen Bell on screen: notes (2026-12-12)

Run focus: Nobody Wants This (Joanne) season 3, then season 2 pieces not already on the site. The Good Place was skipped: no source named a piece still sold. I used 15 of the 20 web searches; one more was rejected with an error before it ran.

Result: 6 looks, 7 pieces, all `identified`. All 7 have a product_url; 1 also has an alt_url. Three looks are season 3 and three are season 2.

## Sources used

Every page was fetched with curl and our own User-Agent. I judged each link by where it sits in the HTML.

- **Hello!** (Carla Challis), updated Nov 6, 2026. All of its links sit in paragraph text. Used for the Loewe sweater, the Sézane Gabin bag and the LE JEAN shirt.
- **Grazia UK** (Hitanshi Kamdar and Marina Avraam), updated Nov 4, 2026. Each section is a paragraph followed by product cards. I used a card only when the paragraph points at it and no lookalike sits beside it:
  - Violante Nessi: the paragraph says "her co-ord from Violante Nessi is still available to shop", and the only two cards are the brand's top and skirt.
  - Loewe: the paragraph says "this navy wool jumper from Loewe", which backs up Hello!. The cards are a Loewe card and a Massimo Dutti lookalike.
- **Who What Wear** (Marina Avraam), Oct 2025. Its photo captions link products. Used for the Adina Reyter bracelet.
- **The Set Set**:
  - April Hollamby, Oct 28, 2025 (season 2). Its paragraph text links the Déhanche Hollyhock belt.
  - Eve Hagen Crosbie, Oct 24, 2026 (season 3, interview with Kline). Its "Shop Joanne's wardrobe" product row is cards, so I used none of it.
- **Marie Claire**:
  - Season 3 article (Oct 2026). For Joanne, its only paragraph product link is the Arma coat, which is already on the site. The Prada skirt link goes to a runway story, and every other product sits in a card.
  - "Guest In Residence" article (Oct 21, 2026). This is Bell off screen, in SoHo, so it is out of scope here.
  - Season 2 article. I used it only for the episode-3 placement of the Khaite sweater look.
- **Who What Wear podcast with Kline** (Oct 2026). She says: "the coat that you see Joanne wearing in episode 4 ... a hero coat for the season". Marie Claire also calls the Arma leopard coat her "hero coat". Together these settle the audit's open question: the existing S3E4 date for the Arma look holds.
- **Checked, nothing new:**
  - The Gloss: its season 2 pieces are all already on the site.
  - PureWow stripes article: everything is "inspired by".
  - Woman & Home rugby piece: season 1, sold out.
- **Skipped as non-sources:** Femestella, The Candidly, Her Campus, Stardom Jackets, Victoria Jacket, Apex and Fable, Fresh Pair of IIS and Wearing Celeb Trends. They are fan, dupe or replica sites.

## Links I could not open (checked against search results only)

- **Loewe** answered 404 to every page, including its US home page. I treat that as a refusal.
  - The Scarf sweater in wool URL (S359Y14KI6-5114) comes from search results, titled "Scarf sweater in wool Blue - LOEWE USA Official Website".
  - The other colorway is Beige (-2203), so navy maps to -5114.
  - Run check-links.js on it.
- **Sézane** returned 403 in the audit, so I did not open it. Hello!'s text links the Gabin Bag Chocolate page, and the same URL showed in search results. A search snippet gave $420, but I left the price null.
- **Nordstrom** served a JavaScript bot page. The LE JEAN alt_url is Hello!'s own text link and is unchecked.
- **Revolve** gave no response (curl error 92).

## Pieces with doubts

- **LE JEAN Martha Denim Shirt:**
  - Hello! gives no color. LE JEAN's page sells Rinse (in stock) and Eternal Love (sold out), so I set color null and `"photo": false`.
  - Hello! puts it in the same still and section as the Sézane Farrow bag, which is already on the site for S3. Merge it into that look.
  - Grazia describes the same still as "a cropped denim jacket" with "her Sézane bag".
- **Adina Reyter Chunky Rolo Chain Bracelet:**
  - The page's current photos were uploaded in Nov 2025.
  - The Wayback copy from Oct 7, 2025 shows the same SKU (B395ROCB-Y14), name and $2,498, so it is the same product Who What Wear linked.
  - Episode 3 comes from Marie Claire's placement of the Khaite sweater look, which is S2E3 on the site. Add the bracelet to that look.
- **Violante Nessi:**
  - The brand's only store is a GB Shopify store with prices in GBP; there is no /en-us store.
  - Marie Claire S2 says Joanne wears "a chocolate brown skirt set" in episode 1. It may be this co-ord, but no source says so, so the episode is null.
- **Loewe:** Hello! names it the "Scarf Jumper" and Loewe sells it as "Scarf sweater in wool". Grazia's card links a Net-a-Porter "tie-detail embroidered knitted top". The color is "navy" in both texts, and Loewe's page title says "Blue".

## Left out, and why

Season 3:

- **Altuzarra Marty Sweater, red fair isle:**
  - Hello! and Grazia both identify it, and both say the red one is sold out.
  - The style is live at altuzarra.com in Truffle and Moonlight ($895), so the link would be https://altuzarra.com/products/marty-sweater-truffle with color_sold_out.
  - Left out because this run needed a same-color page.
  - Hello!'s own link goes to Mytheresa's "blue" version, and Femestella (not a source) says navy.
- **Reformation Sacha Silk Dress:**
  - The Grazia paragraph says "this silk midi dress with embroidered details and subtle puff sleeves" above a single card that links 1319621GUT.
  - No text names the color, and Reformation refuses us.
  - The search result shows the page exists. Candidate if a color is confirmed.
- **Prada argyle cardigan:**
  - Hello! names a "Prada Jacquard Argyle Cardigan" and links Neiman Marcus, which I did not open. Grazia says grey.
  - prada.com has two grey argyle cashmere cardigans: P25N78 (slim, jacquard) and P25O48 (boxy, intarsia). Picking one would be my own match.
- **B Sides knitted jacket (yellow):**
  - Hello! links Net-a-Porter, which refuses us.
  - The brand's Zip Knit Jacket in Marigold Donegal is sold out in every size, and I can't confirm it is the same piece.
- **Sandro Floral jacquard maxi dress (green):** Hello! identifies it. Both US Sandro pages are gone (one redirects to the home page, one 404s), and Nordstrom blocks us.
- **BÉIS The Carry-On Roller:** Hello! says "her luggage? It's Beis" but gives no color, and BÉIS has a separate page for each color.
- **Yellow half-zip sweater:** the sources conflict. Hello! says Aflalo Ona Sweater in lemon yellow; Grazia says a Victoria Beckham quarter-zip, now sold out.
- **Alessandra Rich pleated wool flannel skirt (worn with that sweater):** Hello! links Net-a-Porter, and the brand's store (an Italian store in EUR) doesn't list it.
- **Grey sweatsuit in the S3E4 leopard-coat scene:** the brand is disputed. Kline, to The Set Set, says Hey Gang; Hello! says House of 29. No product name is given.
- **Named by Kline to The Set Set, with no product name in the text:**
  - Cobalt sweatpants from The Great and a Chloé Henley, in the cake-tasting scene.
  - Sleepy Jones striped pajama sets.
  - A Guest in Residence cashmere shirt.
  - An Anemos bikini.
- **Guest In Residence knitted raglan tee:** Grazia says it is out of stock.

Season 2:

- **Clare V Moyen messenger (bleu marine woven checker):** The Set Set's text link returns 404, so it is sold out.
- **Adina Reyter Bead Party boardwalk necklace:** Who What Wear's caption link now redirects to the home page, so it is sold out.
- **Good American tee:** Who What Wear's caption names it, but the colors disagree (Hello! says "baby blue", The Set Set "bright teal blue"). The Revolve link didn't respond, and the goodamerican.com page wasn't found.
- **Dôen striped cashmere top:** Who What Wear says it is sold out.
- **Saint Laurent burgundy cardigan:** Grazia says it is out of stock.
- **Adidas Samba (The Set Set links Revolve "night navy"):** Revolve gave no response.
- **Zara Marine jeans:** The Set Set says "varying shades", and the season is unclear (Who What Wear puts the viral jeans in season 1).
- **Flore Flore tee and Favorite Daughter pant:** Hello! only says "I expect". Those are guesses, not identifications.

## Season 1 rescues seen in passing (out of this run's focus)

- **Converse Chuck Taylor All Star Lift platform hi-top (560846F) in the ick-episode look:** Hello!'s US link and its UK link (white) may not be the same color, so check before linking.
- **Petit Moments Modern Rodeo Belt in cognac:** Hello! links it on Revolve.
- **By Far Mini Soho croc bag:** Hello! links it on Saks Off 5th.
