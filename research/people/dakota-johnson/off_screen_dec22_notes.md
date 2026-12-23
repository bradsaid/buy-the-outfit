# Dakota Johnson: off-screen fill, 2026-12-22

Focus: October to December 2026 appearances not already on the site. Result: 2 new appearances and 5 pieces in `off_screen_dec22.json`. 2 pieces have a product_url I opened and saw for sale in US dollars. `check-research.js`: 0 errors, 0 warnings.

## Recorded

1. **Late Night with Seth Meyers, 2026-10-01** (new, in the Oct–Dec window)
   - Roberto Coin Cobra Pavé Diamond Bracelet, confirmed by the brand's own story page (us.robertocoin.com, Oct 6, 2026): "an 18K gold and diamond Cobra bracelet ($55,910)". The page's "Featured in this article" card links `/products/cobra-pave-diamond-bracelet`, which I recorded as name_in_link and product_url.
   - Gia Studios little black dress, per Marie Claire's weekly roundup (Oct 3, 2026). No model named, so no link.
2. **TIME100 Gala, 2026-04-23** (outside the window, but new and buyable)
   - Valentino Garavani Coeur Vipère Kidskin Slide Sandal 105mm, Black/crystal. Footwear News names the model (Yahoo Shopping copy, found directly in search). Valentino US page opened: in stock, $750 (marked down from the $1,250 in the article).
   - Valentino gown and Roberto Coin diamond drop earrings from W Magazine, no links.

## Doubts to look at before publishing

- **Cobra bracelet variant.** The product page sells two widths (Classic 8mm, Wide 12mm) and several metals, starting at $39,950 in yellow gold. The brand post doesn't state the width. Its $55,910 price matches one variant on the page (SKU 8883629AYLBX, image described as a yellow gold bracelet), which is probably the Wide. I linked the base product page with `photo: false` and the post's price. The default variant is available for sale; I could not read the Wide variant's stock. If linking a multi-variant page is too loose, move the link to candidate_url, and the look then has nothing buyable.
- **name_in_link on the bracelet** comes from the product card under the brand's own post, not from linked words inside the sentence. It is the brand's own page, so I treated it as the brand's identification.
- **Late Night date and dress.** Marie Claire's sub-heading for the Gia Studios look reads "at the 'Verity' Premiere in NYC", but the body text and the intro both say it is her Late Night With Seth Meyers look. The Oct 1 date is from Roberto Coin's post.
- **Valentino gown quote** joins two W sentences: one names Valentino, the other describes the gown. W calls the gown white; a Yahoo copy of The Fashion Spot calls it dove-grey and Tatler Asia calls it pale mint-grey (Valentino Fall/Winter 2026 ready-to-wear).
- **FWRD alt_url** for the sandal was seen in search results only ($1,250, "VG Coeur Vipere 105 Mule in Nero & Crystal"). The one request I made to fwrd.com dropped the connection, so the page is unopened.

## Possible error in a look already on the site: SNL monologue, 2026-10-03

The site lists the Roberto Coin **Wide Cobra Collar** and **Cento Circle of Life Ring** (from Marie Claire). Roberto Coin's own post about that night names different pieces for the monologue:

> "marking the occasion in an extraordinary 18K white gold and diamond San Marco necklace ($170,000), Venetian Princess 18K gold and diamond drop earrings ($20,700), and a three-row diamond and ruby eternity band in 18K white gold from the Classic Diamond Collection ($57,910)."

Source: https://us.robertocoin.com/blogs/stories/global-ambassador-dakota-johnson-celebrates-her-birthday-in-roberto-coin-at-snl

- The post's card links the San Marco "Classic Collar Necklace | Pavé Diamond, Wide", $170,000, White Gold: https://us.robertocoin.com/products/san-marco-pave-diamond-necklace. The page is live in USD but not available for sale online ("Email Notify Me").
- The brand is the better authority here, so the two existing Roberto Coin items on that look probably need replacing. I did not touch `data/`.
- The same post says that for the SNL promo she wore "Roberto Coin's iconic double Zipper necklace ($88,280)". No product link is given.

## Left out of the JSON (nothing seen for sale)

- **Verity New York premiere, 2026-09-29.** Brand-confirmed by Roberto Coin (https://us.robertocoin.com/blogs/stories/global-ambassador-dakota-johnson-dazzles-in-roberto-coin-at-the-verity-premiere): "Johnson wore a spectacular 18K white gold diamond necklace ($55,000) and 18K white gold diamond hoop earrings ($7,800), both from the Cobra Collection. She completed the look with a three-row diamond and ruby eternity band in 18K white gold ($57,910) from the Classic Diamond Collection."
  - Card links: Cobra Narrow Collar Necklace, Pavé Diamond, $55,000 (`/products/cobra-narrow-pave-diamond-necklace`) and Cobra Hoop Earrings, Pavé Diamond, $7,800 (`/products/cobra-pave-diamond-hoop-earrings`).
  - Both pages are live in USD but not available for sale online ("Email Notify Me"), so under the fill rules the look stays here. It could be added with `link_status: sold_out` if that is wanted. The dress is a custom Calvin Klein Collection set (W, Tatler Asia).
- **Vogue World: Hollywood (2025-10-26) and Governors Awards (2025-11-16).** Marie Claire and Bustle describe Valentino peep-toe mules in pink mesh with a snake motif, but neither names the model. Candidate only: https://www.valentino.com/en-us/product-coeur-vip%C3%A8re-mesh-slide-sandal-105mm-WS0PD7QMA_AXB (seen in search at $750, not opened).
- **Valentino couture show, 2026-01-28.** Marie Claire names only the "Rockstud Stiletto" in black; the linked Rockstud pump is in a shop box. No model link.
- **Vogue World: Milano, 2026-09-22.** NYLON says "a black Spike bag" and links a category page. No size named.
- **Kering Caring for Women Dinner, 2026-09-10.** The Messika Wild Moon necklace is no longer sold; I found no US page for the Valentino Enigme Satin Pumps.
- **Zurich Film Festival 2025 and Karlovy Vary 2025.** Roberto Coin's posts name Haute Couture Collection pieces with no product pages.
- **Late Night dress model.** Search snippets from The Fashion Spot (a known block, not opened) and fan sites call it the Gia Studios "Delvey Halter Dress", $928. I did not open a source that says this and found no product page, so it is not recorded.

## Private outings, skipped

Nearly all of the October to December 2026 coverage is date nights, recording-studio visits and paparazzi shots (Marie Claire Nov 7, Nov 11, Nov 21, Nov 28, Dec 7; W Nov 6 and Dec 22 in Aspen). These include buyable pieces (Nour Hammour Dakota coat, The Row Zipped Boot, Toteme croc bag, Dr. Martens Adrian loafers) but fall under the private-life rule. The SNL after-party look is a vintage Dries Van Noten robe with unnamed accessories.

The only public appearances I found in the window are SNL (Oct 3, on the site), Late Night (Oct 1, added here) and Variety Hitmakers (Dec 5, on the site).

## Sources and hosts

- Opened: marieclaire.com, wmagazine.com, whowhatwear.com, thezoereport.com, nylon.com, bustle.com, tatlerasia.com, cinemablend.com, yahoo.com and shopping.yahoo.com (Footwear News, The Fashion Spot and Business Insider copies), aol.com, us.robertocoin.com, valentino.com.
- No host returned 403 or 429. fwrd.com dropped the connection once and I did not retry it. One aol.com article URL returned 404.
- Not tried (known blocks): wwd.com / Footwear News, thefashionspot.com, instyle.com.
- Product pages were checked by script with the project User-Agent on 2026-12-22.
- No allowlist additions needed.
