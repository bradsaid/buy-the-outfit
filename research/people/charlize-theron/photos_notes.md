# Charlize Theron: photo step, research notes

Done 2026-12-13. Of the 2 pieces, 1 has a confirmed alternative store page (the Chloé jeans, at Moda Operandi). Our script can't use that page yet; see below. The Bottega Veneta brogues are not placed.

## Not placed

- **Bottega Veneta Leather Brogues (White):** I couldn't tie Net-a-Porter's "Leather brogues" listing to another store's page.
  - Where I looked: Bottega Veneta's US site, Moda Operandi, Mytheresa, Selfridges, FWRD, Ssense, Level Shoes, Nordstrom and Bloomingdale's, and searches for the Net-a-Porter product ID.
  - I didn't request Net-a-Porter, because it refused our script with 403 today.

## Details

### Chloé Wide-Leg Jeans (Dusty Cobalt): Moda Operandi

**The page:** https://www.modaoperandi.com/women/p/chloe/dp46-trouser/730814, opened once.

**What the page shows:**
- Name: "Rigid High-Rise Palazzo Jeans"
- Designer color: "Dusty Colbalt" (sic)
- Season: Pre-Fall '26
- Composition: 100% cotton
- Price: $2,190, in USD
- Stock: 1 left (size 27); Moda Operandi's own product code is 1080985.

**Why I think it's the same piece:**
- Chloé's item code is CH26ADP4690140C, and Moda Operandi's URL and photo filename use "dp46-trouser". Chloé's other jeans follow the same pattern: the Dusty Cobalt straight jean CH26UDP1115340C is DP11, and Moda Operandi lists a "dp11-trouser".
- The colour, season and price ($2,190) match Chloé's US page.
- I compared the two product photos side by side. Both show the same high-rise yoke with a dropped, gathered seam and very wide floor-length legs, in the same mid-indigo wash.

**What doesn't match:**
- Moda Operandi says "palazzo" where Chloé says "balloon".
- It says "Made in France" and "Dry clean only", which differs from what Chloé's regional pages show.
- Chloé's full code doesn't appear in the page text.

**Script result:** FAIL, because the title doesn't name the product.
- The title is "Rigid High-Rise Palazzo Jeans By Chloé | Moda Operandi". The only word the name check takes from "Wide-Leg Jeans" is "leg", because "wide" and "jeans" are on its stop list.
- Every other check passes: HTTP 200, and the page's JSON-LD names a packshot, https://cdn.modaoperandi.com/assets/images/products/1080985/730814/medium_chloe-blue-dp46-trouser.jpg?_v=1769020222 (320x512).
- To keep it to one request per page, I fetched it once with a one-request copy of `--try`. That copy uses the same headers and the same checks from scripts/fetch-product-images.js, and it also saves the HTML so I could read the page.

**Same check on Chloé's own page:**
- I opened Chloé's US page once: https://www.chloe.com/en-us/p/ready-to-wear-denim/trousers/CH26ADP4690140C.html
- It shows "High-rise balloon jeans in denim", Dusty Cobalt, $2,190. Only size 25 can be added to cart; every other size says "Notify me".
- It fails the name check for the same reason.
- Its JSON-LD image is a model shot that also shows the cropped jacket.
- Any store page for this item will fail unless its title contains "leg". To get a photo, a person could set the item's image_source to the Moda Operandi packshot above, or change the item name.

**Other stores:**

| Store | What I found |
| --- | --- |
| Mytheresa | Lists what looks like the same jean as "Pleated wide-leg jeans", Dusty Cobalt, £1,650. Drop waist, pleated, the same UK price as Chloé's UK page. I saw only the /gb/ page in search results (mytheresa.com/gb/en/women/chloe-pleated-denim-maxi-skirt-blue-p01167467) and never saw the US URL, so it isn't given. Mytheresa also serves our script a generic 10 KB page ("Women's Luxury Fashion & Designer Shopping"), as in earlier failures. |
| FWRD | The Chloé pants category returned no response (connection failed, not 403 or 429). I didn't retry. Search results show only a Chloé Straight Leg in Dusty Cobalt, a different jean. |
| Net-a-Porter | Not requested (403 to our script today). |
| Ssense, Bergdorf Goodman, Selfridges, Nordstrom, Bloomingdale's | Searches found no Chloé balloon or palazzo jean in Dusty Cobalt. |

### Bottega Veneta Leather Brogues (White)

**The source:**
- Who What Wear's credit line, "Leather Brogues ($1250)", links Net-a-Porter item 46376663163199086.
- The text calls them "a square-toe Bottega Veneta style".
- A "Shop More Jazz Shoes" card on the same page links a different Net-a-Porter "Leather Brogues" ID, 46376663163198736.
- Marie Claire calls them Fall 2026 "white derby flats", and W calls them "flat loafers".

**Bottega Veneta's US site:**
- I opened its women's "Loafers and lace-ups" category once. No product there is called a brogue.
- Its lace-ups are the Gino Lace-Up Shoe and the Glaston Lace-Up Shoe; the Romeo and the Ugo are loafers.

**The closest candidate:** Bottega Veneta's "Gino Lace-Up Shoe" in Alabaster.
- Page: https://www.bottegaveneta.com/en-us/gino-lace-up-shoe-alabaster-A007AFV3OA09117.html, opened once.
- It's a runway piece from the Fall 2026 collection, in lambskin nappa: "Soft leather supple lace-up shoe".
- Product code A007AFV3OA09117, $1,250, in stock only in size 39.
- There is also a Spring 2027 Alabaster Gino, A00EE2V3XZ09117.
- Ssense sells it as "White Gino Lace-Up Oxfords", $1,250 (search result only, not opened). FWRD calls the black one a "Gino Lace Up Loafer".
- The price ($1,250), white colour, square moc toe and Fall 2026 season fit the sources.

**Why I left it out:**
- Bottega Veneta doesn't call the Gino a brogue, and without opening Net-a-Porter I can't show that its "Leather brogues" listing is the Gino.
- The brief says not to substitute a derby or loafer sold under another name.
- Our script would also fail the name check: the title "Gino Lace-Up Shoe in lambskin Alabaster | Shoes | Women | Bottega Veneta® US" lacks "brogues". I checked that on the saved HTML, not with a second request.
- To settle it, a person should open the Net-a-Porter page in a browser. If it shows the Gino or code A007AFV3OA09117, the Bottega Veneta page above is the same piece.

**Not it:**
- Moda Operandi's "Romeo Lace-Up" in Alabaster ($1,250, hair calf, page /women/p/bottega-veneta/romeo-lace-up-shoe-crinkled-nappa/746021, search result only) is the Romeo line, which Bottega Veneta sells as a loafer.
- The BV Stilt at Selfridges is a chunky-heeled derby, and its results were only non-US pages.

## Requests made (each page once, our User-Agent)

- **Bottega Veneta:** the women's Gino category, the women's Loafers and lace-ups category, and the Gino Alabaster product page (all HTTP 200).
- **Moda Operandi:** the Chloé pants category and the DP46 product page (HTTP 200).
- **Chloé:** the US product page for CH26ADP4690140C (HTTP 200).
- **Mytheresa:** the US Chloé pants category (HTTP 200, but a generic page).
- **FWRD:** the Chloé pants category (no response).
- **Product photos, one each:** Chloé's first image and Moda Operandi's packshot, for comparison.
- **Who What Wear:** the jazz-shoe and soft-oxford articles, read with the web fetch tool.
