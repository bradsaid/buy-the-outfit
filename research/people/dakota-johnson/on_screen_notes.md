# Dakota Johnson: on-screen notes (step 2)

Researched 2026-12-13. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| Materialists (A24, 2025) | 4 | 14 | 5 |
| Verity, The Lost Daughter | 0 | 0 | 0 |
| The High Note, Fifty Shades Freed / Darker / of Grey | 0 | 0 | 0 |

- **By status:** 4 confirmed, 9 identified, 1 vintage, 0 custom.
- **Links:** 5 pieces have a product_url; 1 of them (Converse) also has an alt_url (Nike sells the same M9166 style).
  - Hereu Calella Distressed Leather Tote: Saint Bernard (US, USD) sells only the burgundy, so `color_sold_out: true`. Black was worn (W). Hereu's own site charges in euros.
  - Proenza Schouler Odette: Moda Operandi's page still exists, in blue, sold out in every size (`link_status: sold_out`).
  - Nili Lotan Joan Jean: live on nililotan.com, `photo: false` (no source gives the wash).
  - Reformation Nadira Dress and Converse Chuck Taylor: `unchecked_blocked` (both stores answer our script with 403), `photo: false` (no source text gives the print or the color).
- **Kept as candidate_url (not shown on the site):**
  - Wilfred Generation Blazer: the Aritzia page that Marie Claire's shop box links (403 to us). Who What Wear and Marie Claire say the suit sold out.
  - Paris Texas Anja: Italist's "Anja Boot 70". Marie Claire Australia names the Anja; the 70 mm heel comes only from links (Marie Claire's shop box and Grazia's text link), so I didn't pick it.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 4 warnings, all "no color":
  - Wolford tights: The Zoe Report says only "sheer tights". Bustle's set-photo piece says "sheer black tights", but that isn't the source of this piece.
  - Nili Lotan Joan, Loeffler Randall mules, Converse: no source states the color.
- **Every source_quote was checked against the saved page text**; all are verbatim.

## Allowlist changes (`data/source-allowlist.json`)

- **publications: added `thenodmag.com`.** The Nod is a digital fashion and culture magazine. Search results describe it as launched in May 2024 by The Right Side, Reliance's creative arm, and led by Priya Tanna, a former Vogue India editor. Its about page (`/about-us`) returned 404, so this comes from search results. It writes its own identifications. It is the only allowed source that spells the Hereu model "Calella" correctly: Marie Claire Australia has "Calellia" and Bustle has "Callela".
- **stores_not_usd: added `hereustudio.com`.** Hereu's Shopify store charged our US request in euros, and `/en-us/` returns 404.

## Sources used

- **The Zoe Report, Marie Lodi, 2025-06-13.** Interview with Katina Danabassis. Opening look: "Frankensteined" from a vintage Versace skirt, an oversized Aritzia blazer, a Banana Republic blouse, Wolford tights and Paris Texas boots. The Proenza dress with a silver Meuchner collar and Bottega Veneta heels, Zara jeans, Gucci shoes, Filippa K, and the Kamperett slip dress at the end credits. Also the costume-designer credit.
- **Refinery29, Fawnia Soo Hoo, 2025-06-12.** Danabassis walk-through:
  - Opening: Aritzia blazer, a black wide-striped mini skirt from a Versace suit, a white satin Banana Republic blouse
  - Wedding: peacock-blue Proenza Schouler dress, silver Bottega Veneta heels
  - Dinner dates: St. John blazer, Leset tank, Laundry by Shelly Segal halter dress
  - Penthouse: Simkhai sheer top, Only Hearts bra, vintage blazer, Another Tomorrow fringe skirt, Gucci shoes
  - Flashback: Dôen top, Nili Lotan jeans, Loeffler Randall mules, Spinelli Kilcollin rolo chain
  - Play night: vintage-style Coach leather jacket, MNG cami, Zara jeans
  - Upstate wedding: Dôen dress, black Nike sneakers
- **Marie Claire, Halie LeSavage, 2025-06-16** (fetched with the project User-Agent; WebFetch cut it off). Costume designer quotes: the "hero dress", Hereu tote, Simkhai and Nili Lotan, Dôen top plus Nili Lotan jeans, final outfit "a floral Reformation dress and Converse sneakers".
- **Marie Claire Australia, Kate Hassett, 2025-06-12.** The most model names:
  - Proenza Schouler Odette, Bottega Veneta Knot sandals, Meuchner Cascade Oval Hinge Collar
  - Aritzia Wilfred Generation blazer, Paris Texas Anja boots
  - Treasure & Bond Voile button-down, Nili Lotan Joan, Converse Chuck Taylors with the Reformation Nadira
  - Another Tomorrow ribbed tank, Gucci Horsebit loafers
- **Grazia UK, Emma Richardson and Marina Avraam, 2025-06-24** (updated Aug 2025). The old URL redirects to `/fashion/shopping/dakota-johnson-materialists-outfits/`.
  - Names "Bottega Veneta's Silver Knot Heel Sandals" and "the Reformation Nadira dress", both linked in its text.
  - Also names adidas Gazelles and Nike Cortez for set-photo looks.
  - It credits the heart ring to @dakotajohnsonscloset (a fan account), so I didn't use it.
- **Who What Wear (UK team), Marina Avraam, 2025-08-14.** "the Proenza Schouler's strapless Odette" is in its Style Notes text. Every other product it shows is a lookalike in a shop box.
- **The Nod, Shalini Shah, 2025-06-17.** "Lucy's $650 Calella distressed-leather tote from Hereu", seen from the opening scene.
- **PureWow, Rachel Bowie, 2025-06-24.** Names the Dôen Nevara (butter yellow, "past season") for the upstate wedding, and the Hereu distressed-leather tote.
- **Elle, Mekita Rivas, 2025-06-17** (the AOL copy and the Elle UK version were also opened). Captions name brands only. Its products are lookalikes: for example, a Stuart Weitzman Nudist is shown with the Proenza dress.
- **W, Carolyn Twersky Winkler, 2025-05-21 (shop piece) and Matthew Velasco (set-photo piece, 2024, updated 2025).** W is the source for the Hereu tote's color ("Hereu black leather tote") and for "low-top Converse".
- **Bustle, Alyssa Lapid, 2024-05-29.** From set photos: Bottega Veneta strappy sandals, Nike Cortez, and the Hereu tote (spelled "Callela").
- **Opened, nothing usable:** Harper's Bazaar India (brands only), Fizzy Mag, Esquire Australia, Tatler Asia (premiere looks only).
- **Verity:**
  - Marie Claire, Meguire Hennes, 2026-10-06, interview with Jacqueline Demeterio: Theory taupe cashmere coat, A.L.C. burnt-orange corduroys, black The Row boots, black Prada sunglasses, Levi's straight-leg jeans, and a red ribbed Versace dress.
  - The Nod, 2026-10-05.
  - Who What Wear, Ava Gilchrist, 2026-10-02: lookalikes only.
- **The Lost Daughter:**
  - Netflix Tudum, Anne Cohen, interview with Edward K. Gibbon: PCP cycling shorts, belly tops and tie-dye hoodie; Inamorata swimsuits; vintage Alexander McQueen lemon-yellow leather miniskirt; Gap hoodie; Havaianas flip-flops.
  - Awards Daily, 2022-01-17, Gibbon interview.
  - The Art of Costume, 2022-01-03.
  - Yahoo copy of a Jazz Tangcay story (likely Variety; not used).
- **Fifty Shades:** Brit + Co and CinemaBlend (underwear brands only). Their pieces are custom Monique Lhuillier gowns or brand-level underwear.

## Sites that blocked me (not retried with any other tool)

- **403:**
  - vogue.ph (Katina Danabassis profile)
  - ssense.com (Hereu tote list)
  - thereformation.com (Nadira)
  - converse.com (Chuck Taylor)
  - aritzia.com (Generation Blazer)
  - bergdorfgoodman.com (Hereu Calella)
- **429:** paristexasbrand.com (Anja collection data)
- **Gone:**
  - saksoff5th.com redirects to a "Site Offline" page (Odette).
  - bottegaveneta.com/en-us Knot Sandal Silver returns 404 (only Grazia's en-gb link existed).
  - shopdoen.com Nevara Citron Anemone Bloom returns 404. The Nevara looks discontinued: sold out.
- I didn't try the known blocks (WWD, Footwear News, InStyle, Parade, THR, Fashionista, thefashionspot).

## Left out, and why

- **Materialists looks with nothing buyable:**
  - Upstate wedding crash: the Dôen Nevara is discontinued (404), and the Nike sneakers have no model.
  - White shirt and jeans: Treasure & Bond "Voile button-down" (no matching product found), an old Zara style, Nike, Erin Meuchner earrings.
  - Play night: vintage Coach coat, MNG cami or Another Tomorrow ribbed tank (the sources disagree), Zara jeans, Gucci Horsebit loafers (no model).
  - All-black penthouse look: the Simkhai top is named "Oakley" only by Fizzy Mag (not an established outlet) and in W's shop box. Another Tomorrow skirt, Only Hearts bra and Gucci shoes are brand only. The Sophie Buhai earrings come in three sizes and no source gives one.
  - Dinner dates: St. John, Leset, Laundry by Shelli Segal, all brand only.
  - Trench and cap: W says the A.P.C. trench and Nike Daybreaks are no longer sold. W's other piece says Nike Cortez for the same look, so the sources conflict.
  - End-credits look: Kamperett silk slip dress and daisy mules, no model.
- **Opening look, also left out:**
  - The Sophie Buhai necklace and "Frame top" (W, May 2025). They conflict with the costume designer's Banana Republic blouse in The Zoe Report and Refinery29.
- **Wedding look, also left out:**
  - The Alexis Bittar necklace (W shop piece). The Zoe Report has the costume designer's "silver Meuchner collar", and Marie Claire Australia names the Meuchner Cascade Oval Hinge Collar.
  - The thrifted heart ring.
- **Verity:** every piece is brand-level only (Theory coat, A.L.C. corduroys, The Row boots, Prada sunglasses, Levi's jeans, Versace ribbed dress). None can be linked under the name rule, so there are no looks. The Nod names the boots "The Row Nobilis", but credits @dakotajohnsoncloset, a fan account, so I skipped it.
- **The Lost Daughter:** every piece is brand-level only (PCP, Inamorata, Gap, Havaianas), or vintage McQueen. No looks.
- **Low-coverage titles:**
  - The High Note: no brands.
  - Fifty Shades Freed: custom Monique Lhuillier wedding gown; Stella McCartney and Agent Provocateur underwear, brand only.
  - Fifty Shades Darker: custom Monique Lhuillier gown and capelet. The WWD story behind Brit + Co is a known block.
  - Fifty Shades of Grey: pieces designed by Mark Bridges.
  - Nothing buyable in any of these.

## Doubts for a person to check

- **Proenza Schouler Odette look (wedding):** the only linked piece is sold out. The Bottega Knot Sandal in silver has no US page, and no store for Meuchner turned up. I kept the look because it's the film's signature dress and the site shows sold-out pieces with resale searches. Drop it if a sold-out-only look shouldn't be on the site.
- **Reformation Nadira:** W (May 2025) and Marie Claire Australia (June 2025) said it was no longer available. Grazia linked the MAL colorway in August 2025, and that page was still in search results. Reformation refuses scripts, so a browser check is needed. The print worn isn't stated in any text, so `photo: false`.
- **Nili Lotan Joan:** Marie Claire Australia says "Joan cropped jeans". Nili Lotan launched a separate "Cropped Joan Jean" in October 2026, after the film, so I linked the Joan Jean with `photo: false`.
- **Hereu Calella color:** only W's text gives it ("Hereu black leather tote"). Marie Claire Australia's shop box also shows black.
- **Bottega Veneta Knot:** Grazia's text names it, but the brand's US page is gone. It may be discontinued: sold out.
- **Status calls:**
  - Refinery29 and The Zoe Report pieces are marked "confirmed": their text is the costume designer's walk-through, though written in the reporter's words.
  - Model names from Marie Claire Australia, Grazia, The Nod and Who What Wear are "identified".

## Operator review (Dec 13)
- Converse: "Chuck Taylors" and "low-top" don't say Chuck Taylor All Star vs Chuck 70, and M9166 is one color; moved to candidate_url.
- The Nod kept on the allowlist (edited digital magazine, writes its own identifications from the costume designer's interview).
- The wedding look stays: a sold-out piece shows with resale links, as the rules allow.
