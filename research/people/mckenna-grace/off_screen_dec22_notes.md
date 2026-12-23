# Mckenna Grace: off-screen notes, Dec 22 top-up

Researched 2026-12-22. Output: `off_screen_dec22.json` (4 new appearances, 12 pieces). Nothing in `off_screen.json` or `data/` was changed. No allowlist changes were needed.

- **Status:** 9 confirmed (brand's own page), 2 identified, 1 custom.
- **Links:** 9 pieces have a `product_url` (8 opened and live, 1 `unchecked_blocked`). 1 more has a `candidate_url` only. No `alt_urls`.
- **Checker:** 0 errors, 2 warnings ("no color" on the two gowns, which the sources don't give).
- **Quotes:** every `source_quote` was checked by script as a verbatim substring of the page text I fetched.

## What was recorded

1. **2026-11-16, New York premiere.** Six Simon G. pieces, from Simon G.'s own article ("Styles worn" list, each linked to its product page), plus the custom Pamella Roland gown (National Jeweler) to complete the look.
2. **2026-11-15, New York press-tour street style.** Coach Tabby bag (Bustle).
3. **2026-10-28, London premiere.** Anabela Chan Canary Atlantis earrings (National Jeweler), plus the ALmée Couture dress (E! News caption), unlinked.
4. **2026-10-18, Newport Beach Film Festival Honors.** Angara stud earrings (linked) and emerald-cut ring (candidate link only), from Angara's own blog.

## Please check before publishing

- **Coach Tabby (Nov 15).**
  - Bustle's text says only "a chocolate suede Coach Tabby"; the model name "Tabby Shoulder Bag 26 With Quilting" comes from the article's own in-text link on "retails for $575" (recorded in `name_in_link`). The same product is also in the article's shop box.
  - coach.com answered 403, so I could not open the page: `unchecked_blocked`, `photo: false`. Confirm in a browser that colour code B4Z5D is the chocolate suede one and that the price is $575.
  - Bustle calls this "a Hunger Games: Sunrise on the Reaping outing in New York" the day before the premiere. I treated it as press-tour street style, like the Oct 9 look already on the site. If you read it as an ordinary out-and-about sighting, drop it.
- **Anabela Chan earrings (London).**
  - The store page loaded once (in stock) but shows £1,990 in GBP by default; its currency menu lists USD. The $2,985 price is National Jeweler's. A second request to check the USD view got a 429, so I stopped. Confirm the store charges in dollars for US visitors; if not, it belongs in `stores_not_usd` and the link must go.
  - The brand calls the product "Canary Atlantis Drop Earrings"; I used National Jeweler's wording ("Canary Atlantis" earrings).
  - National Jeweler says "late October"; the Oct 28 date is from E! News.
- **Angara (Newport Beach).**
  - Earrings: the linked page is the product Angara's post names and links. Grace's pair is the 8-carat version (the post's card shows $233,621); the page opens on a small default size at $1,259. No price recorded for that reason.
  - Ring: the post's body calls it "Solitaire Emerald-Cut Diamond Ring with Hidden Halo" and links the natural-diamond page (sr4956d, "…Diamond Engagement Ring with Hidden Halo"), but its FAQ calls it a "Lab-Grown Diamond Engagement Ring". Because the post contradicts itself on the stone, the link is in `candidate_url` only.
  - The Nicole + Felicia Couture gown is named only by Angara (not that brand's own site), so it is not an item.
- **Simon G. (New York premiere).**
  - LE4623 cuff: the page sells a regular ($990) and a Large ($1,430) size and the source doesn't say which, so no price and `photo: false`. Move the link to `candidate_url` if you want the strict reading of the variant rule.
  - LR3022-B band: sold in white and yellow gold on one page; `photo: false`.
  - "White gold" for all six comes from National Jeweler ("18-karat white gold") and the product pages; Simon G.'s list says only "18k Gold".
  - Prices are from the product pages on 2026-12-22.

## Useful for pieces already on the site (not recorded here)

- **Kate Spade bag, F1 Miami.** Marie Claire's "summer bag color trends" piece names it differently from the roundup used before: "Her Loop Shoulder Bag from Kate Spade New York sampled Daphne's signature lavender shade … Grace's exact shoulder style is on-sale for $250", with its product card pointing at katespade.com `loop-glazed-leather-shoulder-bag/KN293-501`. The site currently lists it as the Loop Glazed Crossbody (KN333). Worth a look in a browser. https://www.marieclaire.com/fashion/celebrity-style/summer-bag-color-trends/

## Left out, and why

- **Le Silla Amelia slingbacks, "La Revuelta", Madrid:** only seen in a search snippet of a Le Silla email archived on milled.com (403, and not the brand's site). Nothing on lesilla.com names her. Product page seen in search, for a person to confirm later: https://www.lesilla.com/en-us/collections/amelia
- **"Mariposa" lilac mini look (Tatler Asia):** Sophia Webster Vanessa sandals and Nicole Rose Jewelry are named, but no event or date, and no brand page I could find names her.
- **Coach Fall 2026 show (NYFW, Feb 2026):** Bustle mentions "a black version" of the Tabby; no model named. Vogue Scandinavia and an AOL roundup only caption her "at Coach".
- **Regretting You premieres (Berlin Oct 2025, Los Angeles Oct 20, 2025), Oscars 2026, THR Women in Entertainment (Dec 2, 2026):** the AOL/Parade and Hello! stories I opened name no brands.
- **Five Nights at Freddy's 2 premiere, Scream 7 premiere, Dior Addict party, Miu Miu show, Digger premiere, Sydney (Chopard):** brand credits appear only on sites that aren't allowed (yournextshoes, fictionhorizon, comicbasics, The Blast, Reality Tea, ssbcrack).
- **LoveShackFancy Cedra dress, Atlanta Film Festival:** still only The Fashion Spot (403) and Reality Tea.

## Hosts that refused us (no further requests sent)

- **coach.com:** 403.
- **milled.com:** 403.
- **anabelachan.com:** 429 on the second request (first loaded).
- Not tried, known blocks: wwd.com, thefashionspot.com, parade.com, instyle.com.
- Three aol.com article URLs and one ca.style.yahoo.com URL returned 404 (pages gone, not blocks).

## Sources opened

National Jeweler (Piece of the Week, Nov 20, 2026); simongjewelry.com article and six product pages; angara.com blog and two product pages; Bustle (Coach Tabby, Nov 18, 2026); E! News (London premiere, Oct 28, 2026); Marie Claire (Aurate collaboration; summer bag colours); Tatler Asia; CinemaBlend; Hello!; Vogue Scandinavia; AOL copies of Parade stories.
