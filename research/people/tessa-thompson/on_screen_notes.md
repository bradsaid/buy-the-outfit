# Tessa Thompson: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| His & Hers | 3 | 9 | 3 |
| Sorry to Bother You | 0 | 0 | 0 |
| Creed III, Westworld, Men in Black: International | skipped (per instructions) | | |

- **Totals:** 3 looks, 9 pieces.
- **By status:** 7 confirmed, 1 custom, 1 vintage.
- **Links:** 3 pieces have a product_url (Los Angeles Apparel skirt, Khaite belt, Khaite jeans). None has alt_urls: every other store page I could find was either unreachable or not shown to be the same exact piece.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 3 warnings: episode 2 has no episode title (The Setup says "episode two" but names no title), and the COS trench and the Chanel Cerf tote have no color (no source gives one).
- **Searches:** 21 web searches.
- **New title slug:** `his-and-hers` (not on the site yet). Season is 1 on all three looks because His & Hers is a one-season limited series; only look 1 has an episode number from a source.

## Rules I applied

- Product links only from an article's own text links, and only for pages I opened or saw in search results for that exact product.
- **The costume designer's own Substack "Get the look" lists were not used as identifications.** They are lists of shopping links (go.shopmy.us), introduced as "Get some of the looks below". They clearly mix in substitutes:
  - The off-air list has a Miu Miu trench, though her own caption and The Setup say the trench is COS.
  - The green list has a Gucci blouse and Sergio Hudson leather pants. The Setup and ELLE give that outfit a Vince blouse and a Los Angeles Apparel mini skirt.
  - The Cerf tote and the vintage earrings link to random resale listings (eBay, TheRealReal).
  - I used only the Substack's captions and running text, as a second source.
- **No prices** except the Los Angeles Apparel skirt. I read $220 from the brand's own product data (losangelesapparel.net, Dec 2026). The Khaite belt's $980 appeared only in a search summary of khaite.com; I couldn't open the page, so I left it null.

## Sources used (His & Hers)

- **The Setup (thesetset.com), Fawnia Soo Hoo, Jan 16, 2026.** "Everyone's Talking About Tessa Thompson's Bold 'His & Hers' Wardrobe." Opened (three passes). Interview with costume designer Mirren Gordon-Crozier, and the main source for every look.
  - Sections: "Flashy" Designer Pieces; "Fierce" Snakeskin; Casual, But Still Elevated Hometown Looks; Code Red; Finale Orange.
- **Mirren Gordon-Crozier's Substack, "His & Hers (Netflix)", Accent Aigu (À La Mode), Jan 16, 2026.** https://mirrengordoncrozier.substack.com/p/his-and-hers-netflix. Opened. The designer's own post: captions name the Escada suit, the Dries Van Noten satin jacket, the custom faux-Versace shirt (episode 1), the Chanel Cerf tote, the Khaite snakeskin belt and the COS trench (camera test). See the note above on its shopping lists.
- **ELLE, Sarah Maberry, Jan 23, 2026.** "Why Tessa Thompson Only Wears One Color in 'His & Hers' Outfits." Read through the Yahoo Shopping syndication (https://shopping.yahoo.com/style/clothing/articles/why-tessa-thompson-only-wears-223400220.html). The AOL link from step 1 returns 404. Original URL: elle.com/fashion/shopping/a70077574/tessa-thompson-his-and-hers-outfits/.
- **PureWow, Courtney Mason, Jan 29, 2026.** Opened. Names the COS trench, &Daughter argyle, Khaite snakeskin belt and the Chanel Cerf tote. Almost all of its product cards are "similar" picks.
- **Netflix Tudum, Sarah Rodman, May 18, 2026.** Opened. Names no wardrobe pieces.
- **Grazia US, Oct 22, 2025.** Opened. It covers Hedda press, not the show.

## Pieces left out, and why (His & Hers)

### Looks dropped because nothing in them can be bought now

- **Opening teal look, episode 1** (anchoring in Atlanta and reporting from the murder scene). Every piece is unbuyable:
  - Custom teal faux-Versace shirt (Substack; The Setup).
  - Argent Soho Trouser in Seasonless Wool, Teal, with a tonal tuxedo stripe added by the costume department (The Setup and ELLE both link Argent's teal page). argentwork.com returned 404 for the teal product, and it isn't in Argent's live pants collection (Azure, Bordeaux and Rhoeas are still sold). A search summary still listed teal, but the live data didn't. ELLE's product card pointed to Bloomingdale's (ID 5836012), which returned 403. **Re-check Bloomingdale's by hand**; if it sells the teal, this look can go in.
  - Vintage patent Dolce & Gabbana coat.
- **Episode 3 flashback** (orange work outfit): a vintage Ralph Lauren leather blazer and an Essentiel Antwerp sleeveless top (The Setup; ELLE).
  - The Essentiel page ELLE links (essentiel-antwerp.com/us/p/brown-top-hoof) is live but marked OutOfStock, so it counts as sold out.
  - Doubt: that page calls it "Red sleeveless top", 100% viscose, $180. Both articles say silk, and the URL slug says brown.
- **Finale orange look:** a Dries Van Noten body-con dress (The Setup; ELLE). No source names the product. ELLE's Dries Van Noten product card is a coat, not the dress.
- **Town Hall (blue) looks:** a cobalt Escada suit and a Dries Van Noten satin jacket (Substack captions). The designer says the jacket is "not available anywhere anymore". No product is named for the suit.

### Pieces in recorded looks with no product link

- **&Daughter Argyle Slouch Crewneck, Natural & Burgundy.** The Setup's text link resolves to FWRD (https://www.fwrd.com/product-daughter-argyle-slouch-crewneck-in-natural-burgundy/AHTF-WK38/). fwrd.com timed out on every attempt, and the page doesn't appear in search, so I couldn't confirm it is live.
  - &Daughter's own site sells an "Ava Argyle Crewneck" in "Dark Natural with Burgundy", and an Otteny URL ("ava-argyle-slouch-natural-burgundy") suggests it is the same sweater. I didn't link it because the names differ and that would be my own match. **Worth a human check.**
- **Chanel Cerf tote.** It is the designer's own vintage bag ("my prized possession").
  - PureWow links a Fashionphile listing (chanel-cerf-executive-shopper-tote-black-54961). Fashionphile returned 429, and that item number doesn't appear in search (other black Cerf listings do), so it is most likely sold.
  - No source states the color, so the color is null.
- **Vince silk blouse.** ELLE and The Setup link two different Amazon listings (B0D85C2JP6 and B0D85B9PWF), which probably means different variants. Amazon can't be used, and no source names the color, so I didn't pick a variant. ELLE said it was "low in stock" in January.
- **COS trench.** No product name or link in any source.
- **Sandy Liang sweater.** Only "persimmon Sandy Liang sweater". No product named or linked.
- **Wine leather jacket in the finale look.** No brand from the designer, so it is not an item; it's mentioned in the scene line. ELLE only says it is "rumored" to be a sold-out Zara blazer, which is not an identification.

### Other pieces left out

- **Heaven Mayhem Wind Earrings.** ELLE says they are "seen throughout the series" but ties them to no single outfit and gives no color. They come in gold and silver. ELLE's only link is Amazon.
- **&Daughter Balla Crewneck.** ELLE calls it "Anna's exact &Daughter sweater" in its "A Bit of Wine" look (burgundy leather jacket, penultimate scene).
  - **Dropped:** The Setup's designer interview puts a persimmon Sandy Liang sweater under the wine leather jacket in the same late-series look, so the sources conflict.
  - The linked and-daughter.com page now returns 404.
- **Vintage red-and-blue striped Ralph Lauren Polo sweater** (The Setup). It is vintage, tied to no outfit, and has no link.
- **Dries Van Noten vs Isabel Marant snakeskin trench.** The Setup quotes the designer: Isabel Marant, custom-dyed green. Her Substack shop list has "Dries Van Noten Snakeskin Jacket", linked to a TheRealReal DVN animal-print trench. I went with The Setup's explicit statement and noted the conflict here.
- **Items found only on WornOnTV** (Zara trench, Ralph Lauren leather blazer, L'Agence jacket, Alice & Co earrings and others) were not used.

### Judgment calls to review

- **Look 1 (episode 2) is pieced together from three sources:**
  - The Setup names the Isabel Marant trench, the Los Angeles Apparel skirt and the Vince blouse in one episode-two green outfit.
  - ELLE names the same Vince blouse and Los Angeles Apparel skirt.
  - The skirt color: The Setup says the trench was dyed "the same green as" the skirt. ELLE's text link selects the Sabal Green variant, which is the only green the skirt comes in.
  - The Setup's own link carries a different option-value ID. I couldn't map that ID to a color (rate limit), so I went by the text.
- **Look 2 (hometown/off-air) is pieced together from three sources:**
  - The Setup: the Khaite python belt cinches the COS trench.
  - PureWow: an "original look" of COS trench, &Daughter argyle and Khaite snakeskin belt.
  - The designer's Substack caption: Cerf tote with the Khaite snakeskin belt in an off-air look.
  - No source gives an episode.
- **Khaite belt URL.** The khaite.com page came from search results (title "axel belt antique gold 20mm in natural"; the summary said python-embossed, "Small Axel Belt"). The direct fetch returned 429. The Setup's link to the same belt is FWRD KTAH-WA63, which timed out.
- **Khaite jeans URL.** The Setup links the Mytheresa Canada page. I used the US version of the same product ID (p01077546).
  - The US page returned only a script shell to my fetcher.
  - Search results show the product on Mytheresa's Austria page, and Mytheresa's US Khaite wide-leg category lists it at $640. That price comes from a store, not the brand, so it isn't in the JSON.
  - "Benson" appears to be Khaite's name for the wash; the color field uses the source's "Dark wash".

## Sorry to Bother You

No looks recorded, because I couldn't confirm that anything is buyable now.

- **Nylon, Taylor Bryant, Jul 5, 2018.** Opened. Costume designer Deirdra Govan sourced Detroit's "The future is female ejaculation" T-shirt from Otherwild, and Thompson brought the label to her. Text link: https://otherwild.com/products/the-future-is-female-ejaculation?variant=3392773390349.
- **Inverse, Corey Plante, Jul 4, 2018.** Opened. Thompson names Otherwild. The article also names a second Otherwild tee, the "Venus Tit Tee" (https://otherwild.com/collections/t-shirts/products/venus-tit-tee?variant=41216017485), but doesn't say which scenes the tees appear in.
- **Refinery29, Channing Hargrove, Jul 6, 2018.** Opened. The "Murder Murder Murder / Kill Kill Kill" earrings were sold on the film's merch store. store.sorrytobotheryou.movie now redirects to a parked domain, so they count as no longer sold.
- **Hypebae, Robyn Mowatt, Jul 13, 2018.** Opened. Names no pieces.
- **Not opened:** motionpictures.org.
- **Otherwild returned 429 to every fetch.** A search of otherwild.com didn't surface either tee. If a human can open those two Otherwild URLs and they are live, a look can be added with status confirmed (Nylon / Govan) for the first tee. The color/variant comes from the articles' own links.
- The other Detroit pieces Govan describes are custom: the electric-chair and penis earrings made in-house, and the performance-scene two-piece built from army-surplus gloves.

## Creed III, Westworld, Men in Black: International

Skipped as instructed (search budget focused on His & Hers). Step 1 leads, still unchecked:
- **Creed III:** Thebe Magugu Heirloom Blouse (The Citizen).
- **Westworld:** Armani gown and Alexander McQueen belt (W).
- **Men in Black: International:** Paul Smith "A Suit to Travel In" suit.

## Sites that blocked me or failed

- **429 (rate limited, not retried in a loop):**
  - and-daughter.com, argentwork.com, heavenmayhem.com, khaite.com, fashionphile.com and otherwild.com.
  - losangelesapparel.net, after one successful read.
  - The limit seemed to apply across all Shopify stores from this network.
- **403:** bloomingdales.com.
- **Timed out:** fwrd.com (two attempts).
- **404:** aol.com ELLE syndication (used Yahoo Shopping instead), the and-daughter.com Balla Crewneck page, and the argentwork.com teal Soho Trouser product data.
- **Script shell only, no product content:** mytheresa.com.
- **Amazon links not loaded:** the ELLE and The Setup links for the Vince blouse and the ELLE links for the Wind earrings.

**Review (Dec 12, 2026):** FWRD answered on a later try, so the &Daughter crewneck now links The Setup's own FWRD link (AHTF-WK38).
