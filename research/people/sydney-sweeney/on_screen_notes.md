# Sydney Sweeney: on-screen notes (step 2)

Researched 2026-12-11/12. Output: `on_screen.json` has 5 looks and 9 pieces, all from Euphoria. There are no repairs. `node scripts/check-research.js` reports 0 errors and 2 warnings. Both warnings are "no color" (the Balenciaga Hourglass XS and the vintage Dior sunglasses), because the sources don't give a color.

**Search budget:** the session's web-search limit (200, shared across agents) ran out partway through. After that, I could only open URLs I had already found. The research stopped there. More may exist for Euphoria seasons 1–3 and for Anyone but You.

## Sources used

- **The Zoe Report** (Valerie Stepanova), Feb 9, 2022: 437 Kenzie Top in Rose, S2E3 poolside. https://www.thezoereport.com/culture/sydney-sweeney-bikini-one-piece-swimsuits/amp
- **Uproxx "Style Watch"** (Dane Rivera):
  - S2E3, Jan 24, 2022: the Kenzie Top by 437, which Uproxx misspells "347".
  - S2E7, Feb 23, 2022: the Danielle Guizio knit set.
  - S2E8, Feb 28, 2022: repeats the Guizio set.
  - S2E4, Jan 31, 2022: NA-KD dress, which is sold out (see below).
- **Who What Wear** (Imani-Nia Francis-Tsolaki), Apr 13, 2026: "Shop Cassie's exact boots", the Whistles Stone Dahlia Lace Up Boot, £199.
- **Grazia USA** (Hannah Militano): For Love and Lemons Luella bustier with the Seth Pratt custom look. The article has no date; its embedded tweets are from Jan 24, 2022.
- **Nylon** (India Roby), Jan 24, 2022: the S2E3 recap names "Cassie's Oklahoma outfit". I used it to place the gingham/floral school-bathroom look in **S2E3**. The site's existing look for that scene has episode null and could be updated to S2E3.
- **RUSSH:**
  - Feb 15, 2022: S2 brands by episode, including the E7 Nodaleto pumps and Balenciaga Hourglass XS.
  - May 27, 2026: S3 Cassie section, including the Frankies Cola/Ghaia set and vintage Dior sunglasses.
- **Complex** (Trace William Cowen), Apr 13, 2026: SYRN Date Night Satin Corset in the S3 premiere, $269, linked to syrn.com/products/date-night-corset-satin-bts.
  - Reality Tea (Apr 14, 2026) relays Page Six Style for the "Bitter Sweet" shade. Page Six itself couldn't be fetched.
- **Episode titles:** Wikipedia's "Euphoria season 3" page gives E1 "Ándale". I used the standard season 2 titles.
- **Costume designers:** The FADER, Apr 17, 2026, gives Newman-Thomas for season 3, taking over from Bivens.

## Store links: what I could and couldn't check

- **Whistles:**
  - The UK and US product pages load.
  - The UK page shows Stone as "OUT OF STOCK" with "Notify me" and says "This is a pre-order style". The US page shows size 38 out of stock and $239 on sale.
  - John Lewis says the boot is no longer available.
  - Stock is doubtful. Re-check before promoting.
- **SYRN, 437 (shop437.com) and Danielle Guizio (danielleguiziony.com):** all returned HTTP 429, so I couldn't confirm them.
  - Each URL is the exact product page that the source article linked.
  - The Guizio set dates from 2022 and may be sold out. Guizio has since rebranded to "Guizio", and the old domain may redirect.
  - The Guizio top's name, "Scoop Neck Knit Top", comes from the URL handle. Uproxx calls it the "Knit Dual-Color top".
- **Revolve (revolve.com and revolveclothing.com.au):** timed out on every attempt.
  - The Frankies Cola top and Ghaia bottom URLs are the ones RUSSH linked, with tracking stripped.
  - The search engine didn't find these styles in Rosewater, so check that they're live.
- **For Love and Lemons Luella Bustier, Periwinkle:** forloveandlemons.com/products/luella-bustier-periwinkle returns 404. I treated it as sold out and recorded it with a null product_url.

## Sites that blocked me

- tollbit.hollywoodreporter.com: THR's Euphoria S2 shopping guide redirects to TollBit. Not used.
- pagesix.com: refused.
- thefashionspot.com: 403. I read its pieces through Reality Tea's syndicated copies.
- vogue.sg and fashionmagazine.com: 403.
- dior.com and astrthelabel.com: 403. houseofcb.com: 403.
- Shopify stores returned 429: syrn.com, shop437.com, danielleguiziony.com, homebodii.com (all regional subdomains), and frankiesbikinis.com in earlier notes.
- revolve.com, revolveclothing.com.au and asos.com: timed out.
- complex.com: the Euphoria S3 "where to buy" guide only shows up at an internal CDN hostname that doesn't resolve.
- thequalityedit.com: Anyone but You style guide returns 404.
- whowhatwear.com/euphoria-outfits-season-two and marieclaire.co.uk/fashion/shopping/euphoria-dresses-763565: page text cut off before the Cassie entries.

## Left out, and why

**Euphoria season 3: theFashionSpot leads.** I read these as Reality Tea syndications. They're left out because tFS openly sources its IDs from WornOnTV, StarStyle or fan Twitter/Instagram accounts, or doesn't say how it identified them. Use them as leads only if a stronger outlet confirms them.

- **E4 leopard catsuit:** custom Natasha Newman-Thomas x Victoria's Secret, with a Dior mini saddle bag in black grained calfskin (dior.com M0456CBAA_M900) and a Cartier Trinity necklace. No outlet other than tFS names the bag or necklace.
- **E4 red gingham set and accessories:** Beginning Boutique "What A Girl Wants" set, Reformation Clementine mules, Mondo Mondo Gold Lover earrings and a Cartier Trinity necklace. tFS credits these to WornOnTV and StarStyle, so they're excluded under the fan-site rule.
- **Blumarine butterfly denim top (E5) and Blumarine butterfly micro minidress:** the only sourcing is a fan tweet. I found no store page for the top; HBX lists a Blumarine "Jean Bodice Top" in Peacoat as sold out.
- **Pink Pucci set:**
  - RUSSH says "Cassie is wearing a pink Pucci set". tFS names it the Marmo Halterneck Silk Top ($750) and Marmo Print Silk Twill Mini Skirt.
  - The Marmo halterneck top is sold out at Mytheresa. I couldn't match the skirt colorway.
  - RUSSH's product links (Pucci Vivara top and skirt) are explicitly "something similar".
  - The Bottega Veneta Ellipse Small Earrings that RUSSH lists with this look may also be a "similar" pick, so they're left out.
- **Victoria's Secret pieces:** the "Pink Tulip Diamante Lace Lightly Lined Balcony Corset Top" and a vintage Chantal Thomass x VS slip minidress. tFS sourced both from fan accounts, and the VS dress is vintage, linked only to Depop.
- **Pristine "archive Romancer Slip" (E6, ivory with kiss print):**
  - Per tFS, Pristine's own Instagram post credited the costume designers, so this is brand-confirmed.
  - It's an archive piece and not buyable. The Cartier Trinity necklaces worn with it have no exact variant named.
- **Agent Provocateur blush pink robe (wedding planning):** RUSSH says it is sold out, and the product name isn't given.
- **Versace slip dress:** RUSSH links only a Vestiaire Collective resale listing.
- **Balenciaga Lingerie Dress in Lipstick Pink:** RUSSH lists it under Cassie (linked to GOAT resale). It's very likely the pink Balenciaga dress already on the site, so not repeated. RUSSH gives the exact style name, "Lingerie Dress, Lipstick Pink", if you want to update that entry.
- **Wedding (S3E3):**
  - Nylon mentions "Cartier jewelry" with no piece named.
  - No credible source names the Jimmy Choo model. The "Max" name comes from WornOnTV, so I didn't use it.
- **Complex S3 guide (search snippet only):**
  - Versace Cropped Checked Wool Blend Jacquard Cardigan, E4, Depop resale.
  - Tom Ford "Miranda" sunglasses, E1.
  - I couldn't open the page, so neither is used.

**Euphoria season 2:**

- **NA-KD Puff Sleeve Shirring Mini Dress, pink (E4):** Uproxx and RUSSH both name NA-KD. Sold out: the product URL now redirects to NA-KD's dress category.
- **ASTR the Label Tie Waist Wrap Sweater in Sage (E3):** from Hello!, Jan 28, 2022. The brand site returned 403, and I found no other store page. It's a 2022 sale item and probably sold out.
- **Nodaleto pumps (E7):** RUSSH gives no model or color.
- **Cosabella underwear (S2E1):** Bivens to Interview only says "I think they're Cosabella", which is a hedge.
- **Variety's Bershka "Ballerina Top":** a shopping pick, not stated as worn.
- **Season 1:** I found no credible-outlet IDs. The House of CB "Camilla" dress (1x08) is identified only by WornOnTV.

**Other titles: nothing new and buyable.**

- **Anyone but You:**
  - Every brand ID I found (Bamba Swim, Billabong, Heavy Manners, Nude Lucy, Zuhair Murad pink chiffon gown) comes from fan or blog sites: NetflixJunkie, Femestella, ShopYourMovies, Glamour & Gains, Elemental Spot. No established outlet or the costume designer confirms them.
  - The StyleCaster/Yahoo piece only says the blue dress was custom by Amelia Gebler, which is already on the site. Its other products are lookalikes.
- **The White Lotus:**
  - Glossy (Bovaird) confirms only the Frankies suit and the Givenchy slides, both already on the site.
  - Bovaird doesn't name Air Force 1s; she only says "a bunch of expensive sneakers". W says most of Olivia's clothes were vintage from LA shops.
- **The Housemaid:** nothing beyond Homebodii's own post about the Sian robe. Reviews only describe "casual mall chic".
- **Americana:** Jillian Bundrick (Awards Daily, May 23, 2023) names no brands for Penny Jo. Her clothes are thrifted, vintage or hand-embellished: two-toned cowboy boots, red bandanas, a star-charm necklace, a pink faux-fur jacket and rhinestone jeans.

## Repairs: none found

- **House of CB Ella, sky blue:**
  - The houseofcb.com URL linked by Uproxx returns 403.
  - The only other "Ella" listing found (Selfridges) doesn't match the print, and seek-shop.com looks like a copy shop.
  - It's a 2022 piece and probably discontinued.
- **Frankies Gemma Wrap One-Piece, Pink Punch:** found at no other store (Revolve, Shopbop, Nordstrom search results). It's a 2022 style. Hypebae (Feb 2, 2022) gives $180, which would be a usable price if the item gets a live link.
- **Jimmy Choo platform heels (S3E3):** no credible source names the model, so I can't match a store page.
- **Homebodii Sian Robe:**
  - Homebodii's blog says only "elegant white robe". The brand sells both "Sian Robe – White" and "Sian Robe – White with Blush Lace", so the exact color isn't confirmed.
  - The product is "sold exclusively by Homebodii". Its regional sites (us., eu., uk.) also return 429. No other store was found.
- **Frankies Cash Terry One-Piece, Summer Melon:** found at no other store. It's a 2021 style.
- **Givenchy logo slides:** no color or model in any source, so I can't match a specific piece.

## Doubts

- **Gingham look placed in S2E3:**
  - Nylon's episode 3 recap names "Cassie's Oklahoma outfit".
  - Grazia ties the custom Seth Pratt look to the "dressed for the Oklahoma! audition" bathroom exchange.
  - Who What Wear and Grazia themselves give no episode number.
- **Danielle Guizio top name:** taken from the URL handle. Uproxx calls it the "Knit Dual-Color top".
- **Frankies Cola/Ghaia in season 3:**
  - RUSSH puts them in the Cassie section with no episode.
  - One search snippet credited the Frankies set and Dior sunglasses to Rue, but the RUSSH page itself lists them under Cassie, and its Rue section is Saint Michael and Avanti only.
- **SYRN status:** recorded as "identified". SYRN is Sweeney's own brand, but I found no brand statement tying the corset to the episode. Page Six's "Bitter Sweet" shade comes through Reality Tea's summary, and the product URL handle ends in "-bts".
