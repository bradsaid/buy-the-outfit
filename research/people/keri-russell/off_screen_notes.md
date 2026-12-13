# Keri Russell: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 3 appearances with 5 pieces, all "identified":
- 2 pieces have a product_url (Barbour jacket, Saint Laurent belt); neither has alt_urls.
- 2 pieces have only a candidate_url (Boucheron ring and earrings), because the source doesn't give the metal.
- 1 piece is unlinked (Boucheron New Sarpech brooch, high jewelry).

`node scripts/check-research.js` reports 0 errors and 5 warnings: "no color" on 4 pieces (no source states a colour or metal), and "nothing in this appearance can be bought" for the 2026 Critics Choice look (candidate links only). I checked every source_quote by script against the text of the page it came from; all segments match exactly.

Overall: her red carpets are mostly couture or custom (Stéphane Rolland, Armani Privé, custom Louis Vuitton, custom Khaite) with high jewelry. Her press-tour and daytime looks are well covered by Marie Claire, but Marie Claire usually describes the pieces without naming brands. Very few credible sources name a buyable model.

Marie Claire: WebFetch got only headlines (as in step 1), but a plain fetch with our own User-Agent returned the full article text. Every Marie Claire detail below comes from full page text, not search snippets.

## Appearances recorded

### 2026-10-08, Barbour x Dean's event (West Village, New York)
- **Barbour Delilah Tartan Showerproof Jacket, Birchwood Dress.**
  - Source: Woman & Home (Molly Smith, 17 Oct 2026). It names "the Delilah tartan showerproof jacket" and its text links Barbour's own page for LSP0361BE52.
  - Woman & Home doesn't name the event ("spotted in New York"). Marie Claire (Meguire Hennes, 9 Oct 2026) supplies the date and event: "On Oct. 8 … To celebrate the collaboration between Barbour and Dean's … with Barbour's Delilah Checked Showerproof Jacket."
  - Marie Claire calls it "Checked"; Barbour's US site sells it as "Delilah Tartan Showerproof Jacket". It's the only checked Delilah on Barbour US; the other Delilah is plain (LSP0356).
  - **product_url:** barbour.com/us/…LSP0361BE52, fetched 2026-12-13. Colour "Birchwood Dress" (the only colour on the page), $325.00 USD. Schema says OutOfStock, and every size shows "Out of stock". So it's recorded with link_status "sold_out".
  - Marie Claire also says "Russell's endorsement sold out the exact jacket". Woman & Home's link goes to the GB page (£199), so I didn't use it.
  - **alt_urls:** none. I found no US store with the tartan version; Anthropologie, Public Lands and Nordstrom only list the plain Delilah or other Barbour coats.
  - **Doubt:** the two outlets describe her shoes differently: Woman & Home says "heeled black mules", Marie Claire says "strappy criss-cross sandals". Both use Getty photos, and the jacket is the same model either way.
  - I didn't record the light-wash jeans, white T-shirt or sandals; no source names a brand.

### 2026-01-04, 31st Critics Choice Awards (Santa Monica)
- **Source:** The Diamond Collective (thediamondcollective.world, the domain naturaldiamonds.com now redirects to), Hannah Militano, 4 Jan 2026: "Keri Russell suited up for the Critics Choice Awards 2026, wearing the Boucheron New Sarpech diamond brooch, set with a 6.26-carat emerald on her lapel, the Serpent Bohème XL diamond ring, as well as the Serpent Bohème XS and S motifs diamond stud earrings."
  - W Magazine's gallery: "In Tom Ford and Boucheron jewelry."
- **Metal not stated, so no product_url; please check in a browser:**
  - **Earrings:** Boucheron US sells several matching products:
    - Serpent Bohème Stud Earring S and XS Motifs, white gold JCO01426 ($6,900), and yellow gold JCO01425 ($6,250). The page text says "this ear stud", so it may be sold singly.
    - Asymmetrical stud earrings S XS motifs, yellow gold only, JCO01743 ($9,550).
    - Single stud earring S XS motifs, JCO01534 (not opened).
  - **Ring:** Serpent Bohème Ring XL Motif comes in yellow gold JRG03338 ($32,000) and white gold JRG03428 ($35,200). Both are paved with 46 diamonds (3.58 ct).
  - I chose the white gold pages as candidate_url only from the article's own photo (Getty, on the Diamond Collective page). It shows white-metal earrings: two drops on her right ear (the left of the photo), one on the other. The ring isn't visible in that photo. All of the above pages were fetched 2026-12-13 and show isProductSaleable true.
- **Brooch:** the New Sarpech is not on Boucheron's US e-shop (high jewelry). It's recorded unlinked to complete the look.
- **Not recorded:**
  - Tom Ford suit: W's line names no garment. Galerie Magazine (Amy Elliott, 9 Jan 2026) says "to her Tom Ford suit", but galeriemagazine.com isn't on the allowlist, and the suit has no model name anyway.
  - Who What Wear's live blog: "a sharply tailored suit … a beautiful brooch", with no brands.

### 2025-05-18, The Diplomat Netflix screening (place not confirmed)
- **Saint Laurent croc skin belt.**
  - Source: Marie Claire (Kelsey Stiegman, 19 May 2025): "The final addition was a glossy, croc skin belt emblazoned with the Saint Laurent logo—a $750 style that's still shoppable now." The caption says "a YSL belt".
  - The words "croc skin belt" in the text link to Neiman Marcus, "saint-laurent-croc-embossed-leather-square-buckle-belt-prod268810928". That link is used as product_url, because the article's text names the piece and links it as the product.
  - **Neiman Marcus refused our script (403, DataDome).** link_status is "unchecked_blocked".
  - "photo": false is set because no source gives the colour and I couldn't see whether the page sells more than one. A person should open the page and check that it still exists, the colour or colours, and the price; then drop "photo": false if it sells one colour.
  - The name stays in the source's words ("Croc skin belt"), not Neiman's "Croc-Embossed Leather Square Buckle Belt".
- **Place:** Marie Claire says only "Netflix's May 18 screening". Step 1's "Huntington Library, San Marino" isn't confirmed by any page I opened (searches found nothing), so place is null.
- **Not recorded:** the colorblock skirt suit, ivory blazer, black T-shirt, mule pumps, gold hoops and bangle. None has a brand.

## Appearances left out, and why

- **Nov 2026, The Diplomat FYC event (Netflix on Vine, LA):**
  - The only coverage I found was a Yahoo page ("Keri Russell Breaks Her All-Black Streak at 'The Diplomat' FYC Event"). Its search result didn't show the publisher.
  - On opening it, it turned out to be a Red Carpet Fashion Awards copy. I discarded it and took nothing from it.
- **Oct 2026, Diplomat season 4 press tour:**
  - Events: the Tonight Show (Oct 9), a screening in Washington, D.C. (Oct 15, per Netflix's about page snippet), PaleyFest NY, the Harvard IOP (Oct 26) and a SAG-AFTRA Foundation screening.
  - No allowed source I could read names pieces. The Vogue story "Keri Russell's Fall Tailoring Is a Who's Who of It Brands" appears only on milled.com (an aggregator), and vogue.com is refused to our search tool (see blocks), so I didn't use it.
  - Two Yahoo results looked like Red Carpet Fashion Awards copies, and I couldn't tell their publisher from search, so I didn't open them:
    - "Keri Russell Makes a Power Play in Givenchy Bra Top and Tailoring" (a season 4 screening)
    - Yahoo Australia's "Keri Russell's Saint Laurent Suited Moment Was All About Autumnal Tones"
- **2026-10-06, Louis Vuitton SS27 show, Paris:** coverage centres on her daughter (personal life). louisvuitton.com returned 403, and no source names a bag model.
- **2026-10-05, post-Paris Fashion Week party:** Marie Claire describes a cropped double-breasted blazer, cuffed light-wash jeans, a black clutch and slingback pumps. No brands are named.
- **2026-09-14, 78th Emmys:** nothing buyable.
  - The Khaite leather gown was custom.
  - Marie Claire names Buccellati "oval garnet-and-diamond Macri Color Button gold earrings" and a "tourmaline-and-diamond cocktail ring". I checked all 14 Macri Color earrings in Buccellati's US sitemap (aquamarine, amethyst, emerald/ruby, moonstone, jade, tanzanite, zircon); none is garnet or a button. The ring has no model name.
- **2026-09-13, Netflix pre-Emmys party (LA):**
  - Marie Claire: Khaite "Salm dress" (its text links khaite.com/products/salm-dress-in-black) and a "hardware-embellished clutch, also from the brand".
  - The Khaite page returns 404, and the Salm isn't in Khaite's product sitemap, so it's sold out or the page is gone.
  - Net-a-Porter (Salm, colour unknown) returned 403. FWRD didn't answer (connection failed).
  - The clutch has no model. Nothing buyable, so the look is left out.
- **2026-03-01, 32nd Actor Awards:** custom Louis Vuitton. The Buccellati diamond drop earrings are high jewelry with no model name. The black satin pumps have no brand.
- **2026-01-11, 83rd Golden Globes:** Stéphane Rolland couture. Tiffany & Co. black earrings, Saint Laurent stilettos and a satin clutch are named by brand only. WWD's jewelry roundup on Yahoo doesn't mention her.
- **2026-01, LAX (New Balance):** travel sighting, excluded per instructions.
- **2025-10-15/16, New York press day (Whitby Hotel, Marie Claire capri article):**
  - "pointiest slingback pumps from Saint Laurent": no model. The Amalia pump is only in the shop widget, so it isn't an identification.
  - Ray-Ban shades: no model. The photos are paparazzi.
- **2025-10-14, Diplomat S3 premiere, and 2025-10-06, Tonight Show:** Marie Claire describes a leather bomber, U-neck tank, gray pleated trousers (and a pencil skirt on Fallon), diamond dagger earrings and glasses. No brands.
  - **Premiere city not confirmed:** Marie Claire's capri article says "24 hours after the U.K. premiere" but names no city, and I found no other source.
- **Oct 2025, R13 Crossover Jeans:** Marie Claire's Barbour article says "Last year, while promoting The Diplomat, she … [wore] the Crossover Jeans from R13". It gives no date or event, and no wash (R13 sells many), so there's nothing to link.
- **2025-09-14, 77th Emmys:** Armani Privé couture and Sabyasachi pearl earrings.
- **2025-02-23, 31st SAG Awards:** Zuhair Murad FW24 ready-to-wear gown (no model named), Bucherer jewelry, and black slingbacks (W says Aquazzura; no model).
- **2025-02-07, 30th Critics Choice:** Chanel white tweed skirt suit (no model; Chanel doesn't sell ready-to-wear online).
- **2025-01-05, 82nd Golden Globes:** Stéphane Rolland couture. Aquazzura shoes and Lagos jewelry are named by brand only (Who What Wear). Lagos's own press release I found is for Diane Lane (2026).
- **Oct/Nov 2024, Good Morning America (S2 press):** Who What Wear, 1 Nov 2024: "On Keri Russell: Dior jacket and skirt". No model names.
- **2024-10-28, S2 premiere (The Plaza):** Just Jared only (banned).
- **2024-04-27, WHCD:** no designers named (step 1).
- **2024-01-15, 75th Emmys:** Alexandre Vauthier couture.
- **2024-01-14, 29th Critics Choice:** Stéphane Rolland couture. W names a Fernando Jorge necklace and a Tyler Ellis clutch, but no models. Tyler Ellis's sightings page doesn't list her.
- **2024-01-07, 81st Golden Globes:** Jil Sander SS24 fringe dress. The bag name ("Gogi Soft mini bag") is only in WWD (blocked; I saw a pressreader snippet, not used). Jacob & Co. jewelry is only on Just Jared or Katerina Perez.

## Sources used
- Woman & Home: womanandhome.com/fashion/fashion-news/keri-russell-checked-barbour-jacket/ (Barbour jacket).
- Marie Claire (full text): Barbour (9 Oct 2026), Emmys 2026 (14 Sep 2026), Globes 2026, Actor Awards 2026, S3 premiere, capri (Oct 2025), Emmys 2025, skirt suit (19 May 2025, belt), SAG 2025.
- The Diamond Collective: Critics Choice 2026 jewelry roundup.
- W Magazine: Critics Choice 2026 gallery.
- Who What Wear: GMA Dior piece (Nov 2024), Golden Globes 2025, Critics Choice 2026 live blog, Actor Awards 2026.
- The Zoe Report: Golden Globes 2025.
- Brand sites, fetched with our User-Agent:
  - barbour.com/us
  - boucheron.com/us: Serpent Bohème collection, product pages and product sitemap
  - buccellati.com/en_us: sitemap and Macri Color earrings pages
  - khaite.com: 404 for the Salm dress, plus the product sitemap
  - tylerellis.com sightings page

## Sites that blocked or failed (no further requests sent)
- **neimanmarcus.com:** 403 (DataDome) on the belt page. Recorded as unchecked_blocked.
- **net-a-porter.com:** 403 (Khaite Salm).
- **louisvuitton.com:** 403 (SS27 show article).
- **fwrd.com:** no response; the connection failed after 40 s. Treated as refused.
- **The search tool refuses these domains** ("not accessible to our user agent"): vogue.com, people.com, elle.com, glamour.com, harpersbazaar.com, popsugar.com, usmagazine.com. I didn't fetch them.
- **aol.com:** 404 on one jewelry roundup (a missing page, not a block).
- **Not tried (known blocks):** wwd.com, Footwear News, instyle.com, parade.com, Hollywood Reporter, Fashionista, thefashionspot.com.
- **Red Carpet Fashion Awards:** one Yahoo copy was opened unknowingly (FYC event, see above) and discarded.

## Doubtful, worth a human look
- **Boucheron earrings and ring:** confirm the metal (white or yellow gold) and which earring product from photos. Then move candidate_url to product_url, add the price for that variant, and set the colour.
- **Neiman Marcus belt page:** check that it still exists, the colour and the price; it may be gone (the article is from May 2025).
- **Barbour:** the jacket is sold out in every size on Barbour US. Check whether it comes back in stock.
