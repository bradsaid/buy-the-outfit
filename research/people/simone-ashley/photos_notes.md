# Simone Ashley: photo step notes (2026-12-13)

## Placed
- **Toteme Slingback Satin Mary Janes, Black.** Moda Operandi US: https://www.modaoperandi.com/women/p/toteme/slingback-mary-janes/708776. Our script prints "ok" (photo medium_toteme-black-slingback-mary-janes.jpg).
  - Moda's page title is "Slingback Mary Janes By Toteme", colour black.
  - The description reads "These flats have a rounded silhouette made from satin with a slingback and buckled Mary Jane strap." The composition is 87% recycled polyester and 13% polyethylene, made in Italy.
  - The price is $620, now $372 (40% off). That matches the satin pair's $620 list price and toteme.com's $372 sale price in off_screen_notes. Toteme's leather slingback Mary Janes list at $640 to $670.
  - Stock: IT 39 is in stock. IT 36, 37, 38, 40 and 41 are sold out.

## Not placed
- **Christian Louboutin Rosalie sandals, Blush: not placed.** The only US page I found in a store our script can read is sold out in every size of its only colour, and I couldn't confirm it matches Net-a-Porter's item.
  - Net-a-Porter product 36856120585577434, per search results only (not requested): "Rosalie 100 PVC-trimmed leather sandals", 100 mm stiletto, beige leather with a clear PVC strap, colour "neutral", $845.
  - The de-de snippet for the same ID called the leather black, which conflicts with the English page.
  - Selfridges US R03769362, "Rosalie 100 leather heeled sandals", colour BLUSH, heel 3.9 in, "100% calf leather" with no PVC mentioned, $815. Our script reads it ("ok"), but all 17 sizes are out of stock, the page says "this product is now out of stock", and Blush is its only colour. Not given, because the brief allows a sold-out colour only when other colours are for sale.
  - Other places I looked:
    - Louboutin's own Rosalie 100 Blush (ref 3210190PK1A, "Leather and PVC" on one regional page) is on us.christianlouboutin.com, which refuses our script. I didn't request it.
    - Harrods en-us "Rosalie Leather Sandals 100 PK1A" (harrods.com refuses our script).
    - Net-a-Porter's newer Rosalie 100 PVC-trimmed listing, 1647597325788319 (blocked, so not requested).
    - Mytheresa US "Rosalie leather sandals in beige" p00766651. Not requested: Mytheresa returned a bot-check shell in the earlier step.
    - Level Shoes US has only a pre-loved (resale) pair. Its new beige Rosalie 100 is on the UAE site only.
    - Saks, Neiman Marcus and Bergdorf Goodman show only black or silver Rosalie 100s.
    - Moda Operandi has only the embellished, star and patent Rosalie 100s.
    - Elyse Walker's Rosalie PVC 100 is black.

## Blocks and method
- toteme.com and net-a-porter.com were not requested (429 and 403 earlier).
- nordstrom.com returned a JavaScript bot-check shell for /s/slingback-mary-jane-flat-women/8842317 (our script: "FAIL no product photo"). I didn't request it again. Search snippets suggest that page is Toteme's leather flat ($640), not the satin one anyway.
- 24S's Toteme "Mary Jane slingbacks" (TOTDJ8XJ) is sheep leather, so it isn't this shoe.
- Each store page got one request: the `--try` run of scripts/fetch-product-images.js. A small preload saved that same response to the scratchpad so I could read the page without fetching it again. The preload doesn't change the request or the User-Agent.
