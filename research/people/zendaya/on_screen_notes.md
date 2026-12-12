# Zendaya: on-screen notes (step 2)

Researched 2026-12-11/12. Output: `on_screen.json`, with 5 looks and 8 pieces:

- **Euphoria:** 3 looks, 4 pieces.
- **Malcolm & Marie:** 2 looks, 4 pieces.
- **Challengers, The Drama, Spider-Man: Far From Home and Spider-Man: Homecoming:** nothing new. Every credible identification there is either already on the site or can't be bought (see below).

`node scripts/check-research.js` reports 0 errors and 1 warning: "no color" on the Wolford tights. That warning is correct, and I left it unfixed on purpose. Malcolm & Marie is shot in black and white, and no source gives the color of the tights. Refinery29 linked the style page, not a color. Shopbop shows Black in stock and Soft Cherry sold out. Check the color before showing a product photo.

**How this was researched:**

- Every article listed in the brief was opened directly with curl.
- About 22 web searches went to finding further articles and to confirming that product pages exist.
- Most Shopify stores returned HTTP 429, and several big brand sites returned 403 (listed below). For those, I relied on the product page appearing in search results under the exact product name, and I didn't retry with another tool.
- Prices are recorded only where the source text states them. I left out the prices I saw only in search-result summaries; they are listed further down.

## Sources used

**Euphoria**

- **The Hollywood Reporter** (Bronwyn Cosgrave), June 27, 2019, feature with Heidi Bivens.
  - Rue's "oversize burgundy Hanes hoodie", which Bivens calls her "hero piece".
  - Rue's "well-worn Converse Chuck Taylor All Star black high tops".
  - https://www.hollywoodreporter.com/lifestyle/style/euphoria-costume-designer-talks-shows-street-style-1221315/
- **Uproxx "Euphoria Style Watch"** (Dane Rivera), 2022: S2E2 and S2E3 (Jan 18 and 24), S2E6, and S2E7 (Feb 23). E7 is the source for the "Peels NYC Z Jacket With Custom Embroidery", which links peels.nyc/products/z-jacket.
- **NYLON S2 episode recaps** (India Roby):
  - E2 (Jan 18, 2022): a Peels Fall 2021 jacket, linked to the Z Jacket.
  - E7 (Feb 22, 2022): "a yellow top and a navy jacket by Peels NYC" in the bathroom scene.
  - E5 (Feb 7, 2022): a charcoal Andrew 2wo2imes tee.
  - E6 (Feb 14, 2022): a Mosquitohead Malcolm X tee.
- **RUSSH:**
  - S2 roundup: Peels for the play episode, Aries boxers, Mosquitohead.
  - S3 "where to shop" (Kirsty Thatcher, May 27, 2026): the Saint Michael x Shermer Academy Safari Jacket (S3E1 opening) and the Saint Michael Angel of Death hoodie (later in E1, "on a visit to Lexi").
- **Vanity Teen**, May 29, 2026: a multicolored Saint Michael safari jacket in the S3 opening scene.
- **Complex:**
  - Bivens interview, Aug 4, 2019: Gosha tie-dye tee in ep. 1, a thrifted Proenza Schouler tie-dye tee, a Peels button-up.
  - S2 guide, Feb 7, 2022: Online Ceramics Haunted Wagon sweatpants and Change Is Good tee, Andrew 2wo2imes tee (E5), Peels Z Jacket.
- **Coveteur** (May 12, 2026), **PinkNews** (Apr 14, 2026), **The FADER** (Apr 17, 2026): background on season 3 and the costume designer. PinkNews reports the Saint Michael patchwork jacket "originally cost $4,050, reduced to $2,835". That figure isn't from the brand, so I didn't record it.
- **Episode titles:** Wikipedia's "Euphoria season 2" and "Euphoria season 3" pages. S2E7 is "The Theater and Its Double" and S3E1 is "Ándale".

**Malcolm & Marie**

- **The Cut** (Sangeeta Singh-Kurtz), Feb 5, 2021, with Law Roach:
  - The custom pewter gown, made with Jason Rembert.
  - "The pantyhose are Wolford."
  - Custom Louboutin So Kates covered in black crystals.
  - A white tank and briefs.
  - A vintage kimono from Zendaya's own closet.
- **Refinery29** (Irina Grechko), Feb 4, 2021: Roach interview, with links to the Wolford back-seam tights (Shopbop) and the Aerie No BS Tank Top.
- **NYLON** (Jacquelyn Greenfield) and **The Zoe Report** (Marina Liao), Feb 18, 2021: Aliétte sells the gown as the "Zee Dress", $1,200.

## Store links: what was checked

- **Wolford Individual 10 Back Seam Tights:**
  - Shopbop page opened: Black in stock at $70, Soft Cherry sold out.
  - Bergdorf Goodman and Bloomingdale's pages seen in search, with Black in stock at Bergdorf.
  - The Bergdorf URL appeared in search as `/%70/`, which is an encoded `/p/`. I wrote it as `/p/`.
  - Saks showed it sold out, so I didn't use Saks.
- **Aliétte Zee Dress** (alietteny.com/products/zee-gown): returned 429.
  - Search shows the live page as "Zee Dress", $1,200, made to order.
  - Black Owned Everything also stocked it in 2021 (also 429), so I didn't add it as an alt URL.
- **Aerie No BS Tank Top:** ae.com returned 403.
  - Refinery29 linked style 0441_1839_100, a 2021 number.
  - Aerie now sells the same-named "Aerie No BS Tank Top" as style 0441_2469, in White (_100), Navy, Gray and True Black, per search.
  - **Doubt:** I've treated this as the same product under a new style number. Check that the cut matches before promoting.
- **Converse Chuck Taylor All Star High Top, black (M9160):** converse.com returned 403. The page and the Nordstrom page were seen in search. A search summary gave $65 on both; that price isn't recorded.
- **Peels Z Jacket:** peels.nyc returned 429. The page was seen in search with the title "Z Jacket". A search summary gave $120, made to order with custom embroidery; that price isn't recorded.
- **Saint Michael x Shermer Academy Safari Jacket - Multi** (feature.com, the link RUSSH used): returned 429.
  - The page appears in search, but no price or stock status was visible, so stock is unconfirmed.
  - I found no other store (Ssense, Farfetch, Mr Porter) carrying it.
  - Re-check before promoting; this may be sold out.

## Sites that blocked me

- **HTTP 429:** peels.nyc, andrewdowntown.com, online-ceramics.com, danielleguiziony.com, alietteny.com, blackownedeverything.co, feature.com, avantihawaii.com.
- **HTTP 403:**
  - Stores and brands: farfetch.com, cartier.com, ae.com, hanes.com, converse.com, ssense.com.
  - Publications: mrporter.com (its Journal piece on Euphoria season 3 style couldn't be read), vogue.sg, nytimes.com (Apr 12, 2026 Euphoria costumes story).
- **Unreachable or empty:** racked.com (Louise Frogley's 2017 Homecoming interview), editorialist.com (HTTP 202, empty).
- **Yahoo copies that returned 404:** two syndicated Bivens interviews, "Euphoria's Costume Designer 'Tried to Be Aware of What Is Heteronormative' When Dressing Rue" and "How Costume Designer Heidi Bivens Captured Gen-Z, Cool-Teen Style in 'Euphoria'".

## Left out, and why

**Euphoria: sold out, vintage or not matchable**

- **Andrew 2wo2imes Tee, Charcoal** (S2E5, Complex and NYLON): sold out. Andrew's site lists it as "Sold Out" ($42).
- **Online Ceramics, S2E3:**
  - Haunted Wagon sweatpants: no longer on the brand site. Uproxx pointed to resale even in 2022.
  - "Change Is Good" tie-dye tee: listed as sold out ($65).
- **Danielle Guizio Oversized Varsity Sweater** (S2E3, Uproxx): not found on the brand site, so treated as sold out. The brand has since rebranded.
- **Hanes hoodie, S2E3:** Uproxx says "a simple Hanes full-zip fleece" but links hanes.com style HP170, which doesn't appear on Hanes now. The link and the description don't agree, so I didn't attach a product.
- **Aries Tailored Column Jacquard Trousers** (S2E2, Uproxx, Farfetch $476 in Jan 2022): no current listing found, so sold out. Uproxx also mentions Vans socks and Converse Chuck Taylors in this look, with no models given.
- **Mosquitohead Malcolm X tee** (S2E6): vintage, made by a defunct brand.
- **Aries boxer shorts** (S2E4 and S2E7): no product named.
- **Season 1:**
  - Gosha Rubchinskiy tie-dye shirt (ep. 1): 2019 stock, gone.
  - Proenza Schouler tie-dye tee: thrifted.
  - Peels button-up: Refinery29 2022 calls it a navy embroidered short-sleeve shirt, with no product name.
  - Hanes boys' tank tops dyed for "Detective Rue" (EW, 2019): altered by the costume team.
- **Avanti Hawaii "Men's Wahine Aloha Shirt - Yellow"** (RUSSH, May 2026, season 3):
  - RUSSH writes "Very on theme for Rue's vintage androgynous style is this Hawaiian shirt", next to a still of Rue in a matching yellow print. The wording falls short of a clear "she wears this".
  - Avanti's listing showed sold out. Search gave $145.
  - Worth adding if it restocks, with that doubt noted.
- **Saint Michael patchwork jacket (PinkNews):** probably the same piece as the safari jacket above.
- **The Quality Edit's links** (Grailed listing for the hoodie, Kinn rings, Gap shorts): resale or "similar" picks, not used.
- **The List's "exact clothes Rue wears":** built on WornOnTV, which is banned. Not used.
- **Converse in S2 (Uproxx's "black Chuck Taylors" in E5):** no model named. I used the S1 THR identification, which names the high top, rather than matching the S2 shoes myself.

**Challengers: nothing new to buy**

- **Ray-Ban sunglasses in the final match** (Town & Country): no model named.
- **Cartier watch:**
  - Refinery29 says only "Cartier watch".
  - PhilSTAR Life photo captions call it a "Panthère watch" next to a "yellow gold Love bracelet". No size or metal is given for the watch, so I couldn't link an exact product.
- **Loewe bags** (Vogue Scandinavia, "most current season"): not named, apart from the Flamenco, which is already on the site.
- **Conflict:** Footwear News (via Yahoo) calls Tashi's courtside long-sleeve shirtdress Stella McCartney. Vogue Scandinavia and Cultured say Loewe, as the site already has. I didn't change it.
- **Loewe "I Told Ya" tee, already on the site:**
  - The grey tee's Loewe page (H526Y22XB7-1440) now returns 404, so it's sold out.
  - THR's $330 price stays as recorded.

**The Drama: nothing new to buy**

- **Elle UK via Elle India, Apr 9, 2026:** names only brands or generic pieces:
  - Agolde dark denim and crewnecks.
  - 6397 sweatshirts and striped tops.
  - Eres lingerie with a Harper's Magazine T-shirt.
  - A ribbed cropped tank at the dance rehearsal.
  - A trench, turtleneck and hiking shoe in the coffee-throwing scene.
  - An electric-orange puffer over the wedding dress.
- **Marie Claire on-set pieces (Nov 2024):** a gray oversized coat, black topcoat, cream roll-neck and suede bag, with no brands. Its Aritzia links are "similar" picks.
- **Marie Claire's "The Row" piece:** about promo and press styling by Law Roach, not on-screen costume.

**Spider-Man: Homecoming and Far From Home: nothing buyable**

- Syfy names only Converse high-tops (no model or color) and custom or licensed slogan tees: Sylvia Plath, Joan of Arc, "Votes for Women".
- MJ's black dahlia necklace is a prop.
- No other credible identifications found.

**Malcolm & Marie, also left out:**

- The white briefs: no brand.
- The vintage floral kimono or robe from Zendaya's own closet, worn over the tank for the last third: vintage, and a change of outfit within the scene.

## Doubtful, or worth a human look

- **Peels Z Jacket:**
  - The one record covers S2E7. It probably also appears in S2E2 (NYLON links the same product), so I mentioned that in source_note rather than repeating the piece.
  - "Navy" comes from NYLON's E7 caption.
  - Rue's jacket had custom embroidery, which the Z Jacket offers as an option.
- **Saint Michael naming:** I used "Saint Michael x Shermer Academy" as the brand and "Safari Jacket" as the name, matching how the site handles "MHL x Mizuno". The brand stylizes itself "SAINT Mxxxxxx".
- **Zee Dress status:** "confirmed". Roach confirmed that Aliétte and Jason Rembert made it, and Aliétte sells it under that name. It was custom-made for the film first.
- **Season 1 look:** episode null. THR describes the hoodie and Converse as Rue's uniform "for the first half of the series", not one scene.

## Possible fixes to pieces already on the site (not in the JSON)

- **Euphoria S3E1, Saint Michael "Angel of Death" hoodie:**
  - Coveteur and RUSSH both link Farfetch: https://www.farfetch.com/shopping/men/saint-mxxxxxx-logo-print-hoodie-item-25833150.aspx (403 to me, stock unverified).
  - RUSSH adds that it's blue and that she wears it "on a visit to Lexi" later in episode 1. The episode title is "Ándale".
- **The Drama, 6397 Gathered Skirt (black):** W Magazine links https://6397news.com/products/gathered-skirt-in-black.
- **The Drama, 6397 chartreuse fine-knit sweater:** W's product card under that paragraph is "Heirloom Elbow T" in asparagus (6397news.com/products/heirloom-elbow-t-asparagus). That's a widget, not a named identification, so it's still unconfirmed.
