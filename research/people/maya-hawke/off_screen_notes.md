# Maya Hawke: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 2 appearances and 3 pieces, all 3 "identified". 1 piece has a product_url, and no piece has alt_urls. 1 piece has a candidate_url only.

`node scripts/check-research.js` reports 0 errors and 1 warning. The warning is "nothing in this appearance can be bought" for the Inside Out 2 premiere: the sandals' only link is a candidate_url (see below). I checked every source_quote by script against the text of the page it came from.

Overall: she is a Prada ambassador, and outlets almost always write "in Prada", "Prada pumps" or "a Prada bag" without naming the model. Under the name and variant rules, almost nothing she wore can be linked. Only one piece since 2024 is named as a specific product by a credible outlet, and that outlet's text links it: the violet suede slingbacks at the Prada SS27 show.

## Appearances recorded

| Date | Appearance | Piece | Link |
|---|---|---|---|
| 2026-09-22 | Prada SS27 show, Milan | Prada Suede slingback pumps, violet | product_url, unchecked_blocked (prada.com refuses our script) |
| 2024-06-10 | Inside Out 2 world premiere, El Capitan | Prada satin sandals, black floral ($1,220) | candidate_url only (Saks, which blocks us) |

### Prada SS27 show (2026-09-22): how the link was tied to the source
- **Footwear News** (via Yahoo, provider "footwear_news_642", Karla Rodriguez, 22 Sep 2026): "She wore the Prada Suede slingback pumps in violet." In the same gallery, Uma Thurman wore "the black Prada Brushed Leather Slingback Pumps with a pointed toe, kitten heel and a subtle bow detail".
- **The Zoe Report** (22 Sep 2026): "A burst of color came from Prada's slingback pumps in a rich violet hue". In the text, "slingback pumps" links to prada.com/us/en/p/suede-slingback-pumps/1I675O_008_F0030_F_075. For Thurman's shoes it links the brushed-leather version of the same model (1I675O_055_F0002_F_075). I used Zoe's link as the product_url. It is the source's own text link, so it carries the variant: color code F0030, heel code 075.
- **W Magazine** says mother and daughter wore the same style: "Prada sling-back kitten heels with geometric straps and subtle bow details". Hello! calls them "purple kitten heel slingbacks".
- **Doubts, please check in a browser:**
  - FN's second roundup (shopping.yahoo.com, 23 Sep 2026) calls them "Prada Bow-Detail Suede Slingback Pumps in purple velvet". I found no Prada product with that name; it reads like FN describing the same shoe in its own words.
  - Prada's regional pages (seen only in search results) describe 1I675O as a suede slingback with a metal buckle and a 75 mm suede-covered heel. That is taller than the "kitten heel" W and FN describe.
  - I could not see Prada's color name for F0030, so the color is the sources' "Violet". There is no price, because no source gives one and prada.com refused us.
  - The US page itself never showed up in search results (only the it, fr, gb, ie, ww and other regional pages did), so it may not be sold in the US.
  - Italist sells a "prada slingback heel purple" (violet suede, 8 cm heel). It returned 429, so it isn't in alt_urls.
- Not recorded: the navy crewneck and sky-blue Bermuda shorts (no brand in W, Zoe, Hello! or Marie Claire), and the "black frame-structured satchel" (no brand; Zoe links it to its own trend story).

### Inside Out 2 premiere (2024-06-10)
- **Footwear News** (Yahoo copy found directly by step 1; provider "footwear_news_642", Jaden Thompson, 11 Jun 2024) says: "black satin Prada sandals", a 1.3-inch triangular heel with the Prada insignia, a colorful patterned band across the toes, an ankle strap, "They retail for $1,220 and are also available in a white floral pattern."
- Under a photo captioned "A closer look at Hawke's shoes", FN's product card links Saks's "Prada Satin Sandals" (0400021244490) at $1,220. The price matches the text. Product cards don't count as identifications, and saksfifthavenue.com returned 403 (bot check), so I put the link in candidate_url, not product_url. The style is 2.5 years old and may be gone.
- Harrods (GBP only, so not linkable) still lists Prada "Satin Floral Print Sandals 35" in colour F0002 (black) in search results. That fits FN's 1.3-inch heel, but it is my own match, so I didn't use it.
- **Conflict:** W's style-evolution caption says she paired the dress "with silver sandals". FN says black satin with a floral band. A photo check would settle it.
- The dress is recorded under FN's own words with no link. Step 1 saw search snippets (a ca.news.yahoo copy and WWD) calling the gown custom. I didn't open those, so the status stays "identified".

## Appearances left out, and why

- **2026-11-16, Hunger Games: Sunrise on the Reaping NY premiere:** custom Prada crop top and maxi skirt (Hello!). The Zoe Report describes a red tank and black pleated skirt with no brand. Nothing to buy.
- **2026-10-17, Academy Museum Gala:** Prada gown (Vogue: "crystal bejeweled Prada column gown"; W and Zoe say "in Prada"). No collection or product named; gala gown.
- **2026-06-03, Prada Mode opening, Hotel Chelsea (step 1 "likely"):**
  - W names "a small white version of the label's signature Galleria tote" and "black pumps from Prada's fall 2026 collection" with cobalt straps. The light-blue shirtdress and floral coat are tied to Prada only by "in true Prada fashion".
  - The Galleria is the only named model, but the size, material (Saffiano or patent) and exact color variant aren't stated. Prada uses one code (1BA896) under "small", "mini" and "large" slugs on different regional pages.
  - The white small Saffiano version (1BA896_NZV_F0009, an "FW26 Runway Pre-Order") showed up only on prada.com/es in search, never as a US page. So there's no link I could record. Left out as nothing buyable can be tied to the source. **A person could check prada.com/us for a white small Galleria and compare it with photos.**
- **2026-05-04, Met Gala 2026:** not recorded (designer conflict, Prada vs Dior; custom either way), as instructed.
- **2026-01-08, The Tonight Show (Hunger Games/Stranger Things press):** a black Prada suit, covered only by Tom & Lorenzo (banned) and realitytea.com (not credible). Skipped.
- **2026-01-18, Prada FW26 menswear show:** Hello! and E! describe a grey coat or jacket, mini skirt, socks and loafers with no brand or model. Skipped.
- **2026-03, Wishful Thinking SXSW premiere:** custom Prada gown (Hello!). E!'s story is framed around her husband. Skipped.
- **2025-12-18, arriving at Good Morning America (Stranger Things 5 press; step 1 "likely"):**
  - Vogue's best-dressed slideshow (21 Dec 2025) dates it from the Getty caption "Maya Hawke is seen arriving at 'Good Morning America' Show on December 18, 2025" and says she "shimmied on an animal-print Prada coat".
  - W names "satin lady pumps by Prada"; the burgundy crewneck and white flare skirt have no brand. Who What Wear's leopard-coat piece names no brands, and its shop links are lookalikes.
  - No model is named for any piece, so nothing can be linked.
- **2025-11-06, Stranger Things 5 premiere:** see-through lime-green Prada dress, reported as custom. Nothing to buy.
- **2025-06-02, Eurydice opening:** Prada dress and umbrella (W), no collection. The opening-night story is framed around her mother and sister. Skipped.
- **2025-05-05, Met Gala 2025:** custom Prada. Skipped.
- **2025-02-27, Prada FW25 show (step 1 "likely"):**
  - Who What Wear's credit line, "On Maya Hawke: Prada jacket, shirt, pants, bag, and shoes", has no links and no model names.
  - Harper's Bazaar India (harpersbazaar.in, not on the allowlist) adds only "pointed slingback heels and a white leather double-zip bag from Prada".
  - Nothing can be linked under the name rule.
- **2024-09-19, Prada SS25 show:** FN (Yahoo copy) says "classic black Mary Janes courtesy of Prada" with black velvet uppers, toe bows and buckles. No product card or model name, so skipped.
- **2024-06-13, Good Morning America (step 1 "likely"):**
  - W names the Conner Ives spring 2024 "Think Science" swan-print tee and slit maxi skirt.
  - connerives.com sells only in pounds, so I added it to `stores_not_usd` in data/source-allowlist.json.
  - These are upcycled 2024 runway pieces; I found no US store listing for either. The slingbacks and bag have no brand. Nothing buyable.
- **2024-02-28, The Tonight Show (step 1 "likely"):** FN (via Yahoo) says only "Dr. Martens Mary Janes", with no model, and Dr. Martens sells many Mary Janes. Nothing can be linked.
- **Other checks:**
  - W's "Prada shirt jacket" story (Time100 Next) and the Who What Wear "pants-less" story are 2023, before the cut-off.
  - FN's "Canadian tuxedo" Fallon story is 2022.
  - FN's Hunger Games press-tour shoe gallery doesn't describe her shoes in its text.
  - Marie Claire's belt-bag story (27 May 2025) and Who What Wear's colored-leggings story are private strolls with her partner, excluded as personal.
  - Who What Wear's woven-ballet-flats story (Dec 2025) shows her on a film set, with unbranded pieces.
  - Her wedding is excluded as private life.

## Sources used
- Footwear News through Yahoo copies (all provider "footwear_news_642"):
  - yahoo.com/entertainment/celebrity/articles/best-celebrity-shoes-front-row-182204894 (Prada SS27)
  - shopping.yahoo.com/style/shoes/articles/best-celebrity-shoes-milan-fashion-201242435 (MFW SS27)
  - yahoo.com/entertainment/maya-hawke-blooms-floral-prada-173248922 (Inside Out 2)
  - yahoo.com/entertainment/carey-mulligan-aespa-karina-nct-173651209 (Prada SS25)
  - sg.style.yahoo.com/maya-hawke-wears-classic-ballet-195000318 (Wildcat and Tonight Show)
  - I found all of them in search or in the brief. I never opened footwearnews.com or wwd.com.
- The Zoe Report: Prada SS27 front row (with its text links), the Hunger Games premiere and the Academy Museum Gala.
- W Magazine:
  - Prada SS27 (Thurman and Hawke)
  - Prada Mode shirtdress
  - cheetah coat (Dec 2025)
  - Conner Ives at GMA
  - style evolution
  - ST5 premiere
  - Eurydice
  - Academy Museum Gala
  - Prada shirt jacket (2023)
- Vogue (read directly with our User-Agent, using vogue.com's own search page): best-dressed of the week (21 Dec 2025), Academy Museum Gala best dressed (17 Oct 2026), "The Real Story Behind 'Drawing Prada'" (campaign; no event outfit).
- Who What Wear: red pants (FW25), leopard coat (Dec 2025), woven flats, the 2023 Prada story, designer shoes summer 2026 (no mention of her).
- Marie Claire: MFW 2026 roundup (no model named) and the belt-bag story (personal).
- Hello!: street-style roundup and the Hunger Games premiere story.
- Nylon: MFW FW25 roundup ("Maya Hawke at Prada" only).
- Harper's Bazaar India: FW25 (not allowlisted; notes only).

## Sites that blocked us or didn't respond
- prada.com: HTTP/2 stream reset (INTERNAL_ERROR) within 0.05 s on a product page and on the homepage, with our User-Agent. I treated it as a refusal and did not use any other tool on it. The product_url is marked unchecked_blocked.
- saksfifthavenue.com: 403 with a captcha page (DataDome). The candidate_url is unchecked.
- italist.com: 429 (WebFetch). Not retried.
- people.com: 402 (tag page).
- The search tool refuses vogue.com, harpersbazaar.com, elle.com, people.com, glamour.com, usmagazine.com, cosmopolitan.com, popsugar.com and vanityfair.com as domain filters.
  - Vogue, Harper's Bazaar and Elle answered direct requests. Their search and tag pages turned up only the Vogue items listed above and older HB and Elle stories.
  - The glamour.com tag URL returned 404.
- Known blocks I didn't try: WWD, Footwear News, InStyle, Parade, the Hollywood Reporter, Fashionista, thefashionspot.com.

## Banned or low-quality sources seen and not used
Tom & Lorenzo (Fallon Jan 2026, Prada FW26 menswear, Inside Out 2 premiere), the Red Carpet Fashion Awards Yahoo copy ("Prada's Front Row Has Something for Everyone", provider "red_carpet_fashion_awards_237"), WornOnTV (GMA 2024), realitytea.com, yournextshoes.com, comicbasics.com, fictionhorizon.com, entertainmentnow.com, purseblog.com, rain-mag.com, particl.com, fashionsizzle.com.

## Personal content
None used. Several sources frame her appearances around her mother, her siblings or her husband (W's SS27 and Eurydice stories, Hello!'s Hunger Games, SXSW and street-style stories, E!'s SXSW story). I kept only the outfit details from work events. The wedding, dog walks, private strolls and family events are left out.
