# Ella Beatty: off-screen notes (step 3)

Researched 2026-12-12. Output: `off_screen.json`, with 1 appearance and 2 pieces, both "identified". 1 piece (the Chanel mules) has a product_url; it has no alt_urls, because Chanel sells its shoes only through its own site and boutiques. chanel.com refuses our script, so the link is `unchecked_blocked`.

`node scripts/check-research.js research/people/ella-beatty/off_screen.json` reports no issues (0 errors, 0 warnings).

No allowlist changes. Glam, Entertainment Now and Fashion Times weren't added: none of them names a model that could be linked, so adding them would add no buyable piece, and their Beatty pages are roundups built from photo-agency pictures (Fashion Times' Monster premiere piece credits WWD for its identification).

Overall: coverage of what she wears off screen is thin. Most write-ups describe a look without naming a model, and most of her red-carpet looks are custom (Harbison Studio), vintage (Gucci by Tom Ford), or a bridal-label gown with no model name (LEIN). The only piece an allowlisted source names *and* links is the Chanel mule below.

## Sources used
- **Marie Claire** (Irina Grechko, 23 Sep 2026), "Hollywood's Most Stylish Women Gather in Chanel for Tribeca's Through Her Lens Luncheon": https://www.marieclaire.com/fashion/celebrity-style/best-chanel-outfits-through-her-lens-luncheon-2026/
  - Opened with our User-Agent. Its paragraph on Beatty names the jacket and the mules, and its text links "square-toe heeled mules" (an inline link in the paragraph, not a shop box) to chanel.com/us/fashion/p/G47606B26420UE414/mules-patent-calfskin/. The photo is credited to Chanel.
  - It also gives the date (September 22) and the venue (Locanda Verde).
- **W Magazine** (Carolyn Twersky Winkler, 22 Sep 2026), for the same event: https://www.wmagazine.com/culture/chanel-tribeca-film-festival-womens-luncheon-through-her-lens-2026
  - It confirms the date and the venue and says she "towered over the other guests, thanks in part to her square-toed heels". It names no brand, so I used it only to back up the date.
- **Search results showing Chanel's own listing** for the exact reference: "Mules - Patent Calfskin Black & White - reference: G47606B26420UE414". This is where the color comes from.
  - The same search showed the other colorways of style G47606 (Fall-Winter 2026/27). Patent calfskin also comes in burgundy & dark khaki (…UE417), and lambskin comes in black & white (…UE419) and dark burgundy & light green (…UE420).

## Notes on each piece
- **Chanel Patent Calfskin Mules, Black & White.**
  - Name and material come from the linked product page's URL ("mules-patent-calfskin") and Chanel's listing title. The source's own words are "the graphic square-toe heeled mules from the Fall 2026 collection".
  - **The color needs checking.** "Black & White" comes from Chanel's listing for reference G47606B26420UE414 as it appeared in search results; I couldn't open the page. Marie Claire's text gives no color, but "graphic" fits a two-tone shoe. Please confirm the color name and the photo on the US page in a browser.
  - **No price.** A search summary gave $1,450 for other G47606 colorways on the US site. I didn't see a price for this colorway on Chanel's page, so I left price null.
  - chanel.com returned 403 (Akamai "Access Denied") to our User-Agent, so the page is `unchecked_blocked`. I didn't retry with any other tool.
- **Chanel collarless leather jacket, black.**
  - Marie Claire names only "a collarless black leather jacket". It gives no model name and no link, so the jacket has no product_url and no candidate_url.
  - The sentence ends "…from the Fall 2026 collection", but it's unclear whether that phrase covers the jacket or only the mules. I didn't add a season.

## Sites that blocked us
- **chanel.com:** 403 to our User-Agent on the mule's product page.
- **The search tool's domain filter refused** thecut.com and cosmopolitan.com, so I searched without the filter. I didn't fetch either site.
- **Not tried, as instructed:** wwd.com, Footwear News, instyle.com, parade.com, The Hollywood Reporter, Fashionista, sheknows.com and hauteliving.com. I also didn't use the Yahoo copy of InStyle's October 2026 interview, the AOL/Yahoo copies of Parade's stories, or the Yahoo Canada copy of WWD's Feud premiere story (WWD has refused us).

## Appearances left out, and why (newest first)
- **2026-11-17 Chanel Watches & Fine Jewelry holiday dinner, HUMM, NYC: no piece named.**
  - W Magazine (18 Nov 2026) lists her as a guest. It names pieces only for Pidgeon, Rubin and Harlow.
  - Variety's November gallery and NYLON's party photos give the event only.
  - Coveteur ("best celebrity looks of the week", 11 Dec 2026) says she wore "a long white coat with fringe trim", with no brand.
  - Haute Living's "beige gold" line wasn't used because the site is blocked.
- **2026-11-14 Netflix FYSEE / Fall Edit event, Tudum Theater, LA:** this came up only in a search summary of Getty listings. I found no coverage of her outfit.
- **2026-10-15 InStyle Imagemaker Awards, LA: no allowed source.** The red Akris fringed dress is named only by InStyle (blocked; Yahoo copy excluded), Just Jared and CelebMafia (both banned), and a Yahoo gallery whose title matches Just Jared's. A retailer listing for an "Akris Strapless Bustier Fringed Gown" appeared in search, but nothing ties it to her, so I didn't record a candidate.
- **2026-09-30 Balmain Spring/Summer 2027 show, Paris:** Entertainment Now (not allowlisted) describes a "mustard mini-dress" with no brand.
- **2026-09-22 The Drew Barrymore Show and 2026-09-14 TODAY (3rd hour):** I found no outfit coverage. The TODAY appearance shows up only in a TVmaze listing and a Marie Claire quote.
- **2026-09-16 Monster: The Lizzie Borden Story NY premiere: custom.** The custom Harbison Studio gown is named by Entertainment Now and by Fashion Times citing WWD. No shoes or jewelry are named anywhere.
- **2026-06-10 Act One premiere, Tribeca: no model named.** Glam, women.com and Entertainment Now name "a white gown by Lein Studio" and an unbranded diamond necklace. LEIN sells made-to-order bridal gowns, and no source names the model.
- **2026-06-07 79th Tony Awards: vintage.** The gown is vintage Gucci by Tom Ford, Fall/Winter 1996 (Glam; Yahoo/Town & Country "In vintage Gucci by Tom Ford"). Glam notes no accessories.
- **2026-06-05 Through Her Lens luncheon, Greenwich Hotel: no piece named.** W's gallery has her photo, and Cultured lists her among the guests.
- **2026-03 Celine Fall/Winter 2026 show, Paris:** this came only from Parade (blocked; copies excluded). No brand was named.
- **2025-06-08 78th Tony Awards: no model named, and the sources conflict.** Glam calls it a head-to-toe Chanel gown. HOLA! US (opened) describes "a black outfit made up of a frilly top and pleated trousers" with no brand, and Vogue NL's caption says only "Chanel".
- **2025-06-06 Through Her Lens luncheon 2025: no model names.** Glam (not allowlisted) lists a white bouclé minidress, two-tone ballet flats and a small purse, "all by Chanel". W (opened) only lists her as a guest.
- **2024-01-23 Feud: Capote vs. The Swans premiere, MoMA:** a Ralph Lauren black velvet column gown and opera gloves, per Glam and Entertainment Now; WWD's copy is excluded. A Town & Country search snippet says only "a Ralph Lauren look". No model is named, and the gown is two seasons old.
- **2024 events covered only by Glam or Entertainment Now, all without brands:** the Chaplin Award Gala (Apr 29), the 77th Tony Awards (Jun 16), InStyle's 30th birthday (Sep), and the Holiday gala reception at Harry's Table by Cipriani (Oct).
- I found no other 2026 appearances with outfit coverage: Gotham Awards 2026 (W's roundup doesn't mention her), NYFW or PFW front rows (NYLON's roundups don't mention her), Met Gala.

## Doubtful / for a human to check
- The mules' color name "Black & White" (see above) and their US price.
- Whether the "Fall 2026 collection" phrase also covers the jacket.
