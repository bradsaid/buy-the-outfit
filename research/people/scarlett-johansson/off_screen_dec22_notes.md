# Scarlett Johansson: off-screen fill, 2026-12-22

Output: `off_screen_dec22.json` has 1 new appearance with 1 piece (status "identified"). It has a product_url that I opened and saw for sale in US dollars. `node scripts/check-research.js` reports 0 errors and 1 warning (no color, because the source states none).

This is a thin result. Her 2026 calendar was short (New York Film Festival, the two London premieres, a late-October press junket, TODAY on Nov 5), and she did not attend Cannes 2026. Outlets rarely name a model for what she wears.

## Recorded

- **2026-10 (late October), press junket, New York: adidas Samba Jane.**
  - Source: Grazia USA, published 2026-11-13, by "Grazia Staff". The quote is copied from the page text and checked by script.
  - **Doubts:** Grazia is the only outlet I found that covers this look. It gives no exact day, no film name and no color. The article also describes houndstooth wide-leg trousers, a long gray wool coat and a skull-print scarf, with no brands.
  - product_url is Foot Locker's page (opened with our UA, 200): "adidas Originals Samba Jane - Women's", 11 colorways, $100 to $110, all InStock. Because the color is unknown, the item has `"photo": false`. The URL carries the code of one colorway (JR1402, White/Alumina/Black); the page offers all of them.
  - candidate_url is adidas US (IH6484, seen in search at $110). adidas.com dropped one connection and then answered 403, so it was not opened.
  - Foot Locker's IH6484 page is 404.

## Best candidate for a person to check: Dune London Encourage clutch (not recorded)

- **Look:** 2025-09-23, Eleanor the Great press day, New York (InStyle via AOL dates her CBS Mornings appearance to Sept 23; Who What Wear says "While on her press tour for her directorial debut"). Brown leather blazer, black shirt, brown trousers, black woven clutch.
- **Sources, all opened:**
  - Hello! (2025-09-24): "Hollywood starlet Scarlett Johansson wore the Dune London 'Encourage' Woven Clutch Bag, $118 / £109 while out in NYC". Its "$118" link goes to Selfridges US.
  - Woman & Home (2025-09-25): "it turns out that Scarlett was carrying the Encourage bag by Dune London – yes, really!", linked to Dune's black product page.
  - Who What Wear (2025-09-24 and 09-25): credit lines "Dune London Encourage Woven Clutch With Cross Body Strap ($150)" and "Dune London clutch; BaubleBar necklace".
- **Why it is not in the JSON:** I could not open a US page selling the black bag.
  - Dune US black page (…black-0009511200008028.html) redirects to the clutch category.
  - Dune US now lists "Encourage Us" in brown and burgundy only. I opened the brown page: $150, InStock. The name and SKU family differ from the original Encourage, and Myer lists both as separate products, so I did not treat it as the same bag.
  - Selfridges US: 403. Next US (black, $198 in search): 403.
  - DSW lists "Dune London Encourage Clutch" at $149.99 in search (https://www.dsw.com/product/dune-london-encourage-clutch/623374). The page loads only as an empty script shell for us, so color and stock are unconfirmed. **If a person confirms black is in stock there, this look can be added.**
- The BaubleBar necklace has no model name in any source.

## Looked at and left out

- **2025-06-24 Tonight Show (already on the site):** INSTORE says "Johannson wore a pair of long earrings from Nikos Koulis's WISH collection." Collection only, no piece name; high jewelry with no US product page found. Could be added as an unlinked piece to the existing look.
- **2025-09-22 Late Show:** W and Hello! say a Balmain strapless knit midi dress ("$5,000" per Hello!) and a belt, with no model name. W mentions a gold herringbone necklace with no brand.
- **2025-06-23 JWR New York premiere:** Coveteur's getting-ready story names only the Givenchy gown.
- **2026-11-05 TODAY:** coverage is about the robe gag; no brands named.
- **The Outset brand shoots (Nov 2025, Jan and Feb 2026 posts):** InStyle names no brands for what she wore.
- **2026 Cannes:** she did not attend.
- **Out of range:** SNL, 2024-12-21 (WWD via Yahoo, no brands); AMNH Museum Gala, 2024-12-05 (W: Sabyasachi choker and earrings, no models).

## Hosts that refused us (no further requests sent)

- selfridges.com: 403
- next.us: 403
- adidas.com: one dropped connection, then 403
- finishline.com: 403
- dsw.com answered 200 but serves no product data without scripts (not a refusal; not readable).
- The search tool refuses elle.com.
- Six AOL article URLs from search returned 404 (163144674, 180627510, 235959893, 170655562, 212300681, 182327666, 164633389). Nothing from them is used.

## Sources opened

Grazia USA (Samba Jane; pink Prada bag story), Hello! (Dune clutch), Woman & Home (Dune clutch), Who What Wear (fall-jacket-trend, black-and-brown-outfit), W (Late Show; AMNH gala 2024), Coveteur (JWR NY premiere), INSTORE (Nikos Koulis), Hola (Nov 22 2026 birthday roundup: only "una creación de Prada"), InStyle via AOL (CBS Mornings; The Outset chainmail), WWD via Yahoo AU (SNL Dec 2024).
