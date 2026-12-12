# Ana de Armas: off-screen notes (step 3, 2026-12-12)

Output: `off_screen.json` has 1 appearance with 4 pieces, all "identified". 2 have a product_url and none have alt_urls. `node scripts/check-research.js` reports no issues.

This is thin because nearly all of her appearances are custom or runway Louis Vuitton. louisvuitton.com refused our User-Agent (403), and the sources rarely name an exact LV product, a single color and a single size.

## Sources used (all opened with curl and our UA)
- Marie Claire, "Ana de Armas Breaks in Louis Vuitton's Newest Speedy Cargo Bag", May 14, 2025. This is the source for the bra and the Speedy. Both are in-text links in paragraph text, not cards.
- Hello!, 831927, May 14, 2025. It names Celine, Barry's NoHo and "Tuesday", which is May 13. It also gives the Speedy Cargo Vibe in "midnight black" at £2,890.
- Who What Wear, May 15, 2025. Its "On Ana de Armas" line gives a Celine top, the Fleur du Mal Luxe Triangle Bra ($98) linked to FWRD, and a Louis Vuitton bag.
- Also read, with nothing buyable: Hello! 934921, 938120, 934574, 930922, 929723 and 937169; W (Wiederhoeft); Hola 934766, 927220, 834755, 835988, 831850, 734757, 730278, 717484, 76777, 77001, 819219, 927465, 927581, 888531, 929719 and 721627; Hola US 877736, 819396, 823813, 730423, 360558 and 540974; TZR (LV SS27 front row); and Marie Claire's Paris premiere, Sneakerina, Samba, LV Fall 2025, Golden Globes after-party, LV Fall 2026 bags and gym-bags pieces.

## Product links
- **Fleur du Mal Luxe Triangle Bra, ivory.** I opened fleurdumal.com/products/luxe-triangle-bra-ivory. It is the ivory-only page, $98 and in stock (Dec 2026).
  - Marie Claire's text links Revolve (FLER-WI207) and WWW's links FWRD (FLEF-WI156). Both sites timed out with no response, so I tried each once and stopped.
  - Search didn't show either page, so I left alt_urls empty. Worth a browser check.
- **Louis Vuitton Speedy Cargo Vibe M12934.** This is the US page Marie Claire links in its text. louisvuitton.com returned 403, so I didn't open it with any tool.
  - The URL showed up in search results, where the summary called it the black version. Hello! independently says "midnight black".
  - The price is Hello!'s £2,890 (May 2025). Please check the page live in a browser.

## Blocked
- louisvuitton.com: 403.
- scmp.com: 403. This was a Multipass-bag article that might have covered the LV SS27 show.
- revolve.com and fwrd.com: no response (timeout).
- I didn't open any site on the refused list or a syndicated copy of one. That rules out the AOL copies, e.g. "Ana de Armas Makes the Bra-as-Top Trend Look So Coquette", whose origin I couldn't tell, and the CinemaCon roundup.

## Left out, and why
- **2026-11-12 Latin Grammys:** Elie Saab Spring 2027 runway gown. It isn't in stores and no product is named.
- **2026-11-11 Person of the Year Gala:** W and Hola name a Wiederhoeft corset dress, but nobody names the style, so I couldn't link it. The pointed heels have no brand.
- **2026-10-17 Academy Museum Gala:** custom LV and high jewelry. The satin sandals have no brand.
- **2026-10-06 LV SS27 show:** a runway leather blazer-dress and knee boots.
  - Hola says "bolso de piel marrón". The "burgundy Multipass Mini" appears only on blogs, so the sources disagree and I didn't use it.
- **2026-10-04 Paris street look:** Hola says only that she was talking to fans in the street, so it isn't tied to her work. The LV cardigan isn't named.
- **2026-03-10 LV Fall 2026 show:** white knit backless dress, no product named.
- **2026-01-11 Golden Globes:** custom LV.
- **Golden Globes after-party (Vas J. Morgan's party, Los Angeles):** custom LV lace gown, per Hola US.
  - Marie Claire's text links the LV Petite Malle in Monogram (M45943). Hola US says "Louis Vuitton Malle mini trunk in black".
  - The colors disagree, so it isn't linked.
- **2025-05-28 Paris premiere:** custom gown and high jewelry. The shoes disagree between sources (Marie Claire says Louboutin platform pumps, Hola says white sandals), so they aren't linked.
- **2025-05-12 Tribeca:** Hola says the press tour brought her to New York. The sighting itself is her getting out of a car.
  - The Around Me PM link in Marie Claire's text goes to the EU store. Search found no US page for M47117, only resale.
  - The Academy loafers aren't linked by any source.
  - I didn't record it.
- **2025-05-11 Sneakerina sighting:** no source ties it to her work, so I left it out.
- **2025-05 Berlin press:** Hola names Alessandra Rich FW25 with no style name. The suit has no brand.
- **2025-04-03 CinemaCon awards:** Hello! names a Rodarte dress and Aquazzura heels with no style names.
- **2025-04 CinemaCon press:** Marie Claire says "classic pair of black Adidas Samba", which isn't a specific product. The other pieces are unbranded.
  - The day is also unclear: Marie Claire published on Apr 1, so the photo could be Mar 31.
- **2025-04 CinemaCon State of the Industry, Lionsgate presentation (Hola US, Apr 1, 2025):** a black striped three-piece suit with no brand.
- **2025-03-10 LV Fall 2025 show:** Marie Claire's text says a black Biker bag, "the larger of the two available sizes".
  - Its LV Biker MM link (M14700) is only in a product card, with no "shop it below" line.
  - Search shows a second LV Biker MM reference (M14702). I didn't link it.
- **2024-12-08 CCXP São Paulo:** Proenza Schouler sheer midi dress with no style name. Hola says navy, and a Croatian outlet in search says black.
- **2024-11-14 LV 57th Street opening:** Hola ES says "ayer por la noche", in an article published Nov 15. No products are named.
- **2024-09-10 Fondation LV:** Hola says the FW24 coat wasn't yet in stores, and the other pieces aren't named.
- **2024-05-23 LV Cruise 2025 show:** no product names.
- **2024-03-05 LV Fall 2024 show:** Hola ES ("anoche", Mar 6, 2024; Cour Carrée du Louvre) names Silhouette ankle boots, €1,350, and a "Capucines East-West en versión mini y color negro", €5,900.
  - The boots' color isn't stated.
  - Search shows several black Capucines East-West Mini references (M29443, M23955, M23956 and others) with different hardware and leather, so I couldn't pick one.
- **2024-01 Australian Open:** LV pieces from 2023 collections, and the Silhouette boots' color isn't stated.
- **Not work appearances:** gym and errand sightings from Jan 2026 (Marie Claire, Who What Wear).

## Doubts
- The Barry's NoHo boots are "black leather" (Hello!) or "square-toe" (Marie Claire) with no brand. I mention them in the summary but didn't make them an item.
- The bolero is a "lace jacket" in Marie Claire and a "Celine top" in Who What Wear. I used Hello!'s "floral lace bolero".
