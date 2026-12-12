# Ella Bright: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 2 appearances and 4 pieces (all 4 identified). 3 pieces have a product_url, and 1 of those also has an alt_url.

`node scripts/check-research.js` reports no issues.

**How this was researched**

- I started from the "Off-screen map" in `profile_notes.md` and checked every piece against its article.
- I used 28 web searches. Article pages were opened with curl where the site allowed it.
- Coverage is thin. She became famous in spring 2026, and I found no credible piece-level IDs before April 2026. Only two looks have a piece that a credible source names and that can be bought now.
- Rule followed throughout: a product_url is only a page the source named or linked as that product, and that I opened or saw in search results. I did not match described pieces to products myself.

## Sources used

- **Marie Claire US** (Meguire Hennes), May 22 2026, Knicks look. I read the original on marieclaire.com this time (full text), and also the Yahoo syndication. https://www.marieclaire.com/fashion/celebrity-style/ella-bright-off-campus-lemon-yellow-color-trend/
  - Text: "Croysdill sourced Emilia Wickstead ... a fitted, four-figure style sculpted from silky-smooth moiré fabric." The product link right under that paragraph is the Emilia Wickstead Neelam Dress in Lemon Moire Mikado. It matches every detail in the text (brand, moiré, lemon, four figures), so I used it.
  - Text: "patent leather, block-heel pumps, the matching Mini Charlie Crossbody Bag from Tory Burch, oversize hoop earrings, and slim sunglasses." The product links under it are the Tory Burch Mini Charlie and the Jimmy Choo Farren 85.
  - The product links sit in the body of the article. The lookalike section ("Shop Little Lemon Yellow Dresses Inspired by Ella Bright") comes later, and I used nothing from it.
- **Fashion Times** (Lara Galan), May 26 2026. Confirms the Emilia Wickstead moiré dress, black patent block-heel pumps and the Tory Burch Mini Charlie, and links the Mini Charlie in its text. It calls the outing a "promotional appearance" in New York. https://www.fashiontimes.com/lemon-yellow-celebrity-style-color-summer-2026-off-campus-star-ella-bright-says-yes-14356
- **Teen Vogue**, "50 Best Dressed of 2026" (Sara Delgado's entry), Dec 1 2026. It says she wore "Coach's uber-viral Tabby 36 bag" and links it in the text to the Tabby Shoulder Bag 36 In Repurposed Denim in B4/WT (Brass/White). It also mentions a Miu Miu pleated skirt and Saint Laurent sunglasses (the sunglasses were at the VMAs). https://www.teenvogue.com/story/best-dressed-2026 (also read on Yahoo).
- **PurseBlog**, "Off Campus Star Ella Bright Was Just Spotted Carrying This Coach Bag". It returns 403, so I saw it only in search summaries. They say she wore a full Coach Spring 2026 look after the cast "just finished a press junket" in New York, that Stuart Vevers posted photos of her in it, and that her Tabby was a white/chalk denim runway version "not currently available online". https://www.purseblog.com/coach/ella-bright-coach-tabby-bag/
- **Also read, no buyable piece named:** Nylon (premiere), HELLO! and InStyle via Yahoo (Fashion Awards), Women.com, W, Vogue, Teen Vogue and Cosmopolitan via Yahoo (VMAs), HELLO! couture-week roundups, Who What Wear's Dior video page and VMA after-party gallery, Vogue Scandinavia (Pandora at the Fashion Awards), ¡HOLA! (Spanish edition) and Vanidad.

## Product links: how each was confirmed

- **Tory Burch Mini Charlie Top-Handle Crossbody, black.** Marie Claire's link card is labelled "in White", but the URL it links carries `?color=001`. I opened that page: it is "Mini Charlie Top-Handle Crossbody in black", $375, in stock (Dec 2026). The text says "matching" black accessories, so the black page is correct. The white variant is `?color=100`; I did not use it.
  - No alt_url: the Nordstrom "Charlie leather top-handle bag" page that turned up in search isn't clearly the Mini in black.
- **Emilia Wickstead Neelam Dress in Lemon Moire Mikado.** The brand site and both boutiques returned 429 (rate limit), so I couldn't open them.
  - product_url is the brand page as it appeared in search results (Marie Claire links the en-us version of the same page).
  - Alt URL: Over the Moon's page for the same dress, also seen in search results. Elizabeth Anthony (Houston) also lists it.
  - Stock is unconfirmed. A search summary says the brand marks the style "Low Stock" and final sale. Check before publishing.
  - No price recorded. Marie Claire's card says $1418 and Over the Moon lists $1,418, but neither is the text or the brand page.
- **Jimmy Choo Farren 85: product_url null.**
  - The text never names Jimmy Choo. The brand comes only from Marie Claire's product link under the accessories paragraph.
  - The text says patent leather. The linked listing is "black soft spazzolato leather", in Jimmy Choo's sale section.
  - Harrods listings describe the black Farren 85 as lambskin with a block heel. I found no patent Farren 85. Per the rule against linking the wrong material, there's no link.
  - us.jimmychoo.com returned 403.
  - If you think the identification itself is too weak (the brand appears only in the link), drop this item. The look still has two buyable pieces.
- **Coach Tabby Shoulder Bag 36 In Repurposed Denim, Brass/White (CEM02 B4/WT).**
  - coach.com returned 403. The product_url is the US page as it appeared in search results.
  - The search summary of that page gives $750 in Brass/White and doesn't say it's sold out.
  - PurseBlog (around June 2026) said her white denim Tabby wasn't sold online. Teen Vogue's December link to this colorway suggests it was released later. Check the page before publishing.

## Doubtful

- **Coach appearance date and place.**
  - The date is recorded as "2026" because no source I could read gives it.
  - The search tool shows the PurseBlog post as about 182 days old, which is roughly mid-June 2026. The junket itself was probably in May 2026, around the show's May 13 launch, but that isn't confirmed.
  - "New York" also comes from a search summary only.
  - I couldn't tie Teen Vogue's photo (a New York street-style shot) to this look.
- **The Coach tee** (a short-sleeved pocket tee, $150) is mentioned only in PurseBlog's search summary. I don't have its exact name or color, so it isn't recorded.
- **Knicks look and The Tonight Show.** ¡HOLA! and Vanidad (Spanish) say she wore a yellow dress on The Tonight Show. Vanidad describes it with a black bag and sunglasses, which sounds like the Knicks look, but no source gives a date or brand. I kept the appearance as the Knicks game, as Marie Claire describes it.
- **Hoop earrings and sunglasses** at the Knicks game have no brand in any source, so I didn't record them.

## Appearances left out

- **2026-11-30 The Fashion Awards 2026, Royal Albert Hall.** Custom Richard Quinn gown and bespoke Pandora earrings. InStyle mentions "a statement ring and a trio of white gold rings" but names no Pandora product. Vogue Scandinavia's Pandora shopping piece doesn't include her. Nothing buyable.
- **2026-09-27 MTV VMAs.**
  - Archival/vintage Roberto Cavalli corset gown with a six-strand pearl choker (Vogue).
  - The sunglasses are Saint Laurent per Teen Vogue, but no model is named.
  - theFashionSpot (403) reportedly calls the choker Dior; I saw that only in a search summary.
  - Nylon's gallery reportedly credits "custom Saint Laurent". That conflicts with every other outlet, so I didn't use it.
  - Nothing buyable.
- **2026-09-27 VMAs after-party (Chateau Marmont).** Black satin gown. Who What Wear's after-party gallery shows her but names nothing, and CelebMafia isn't a source.
- **2026-07-06 Dior Haute Couture FW26-27 show, Paris.**
  - HELLO! says "a cracking set of staples ... teamed with Dior Fine Jewellery".
  - Who What Wear's video says denim with a blazer.
  - British Vogue (seen only via its X post) calls it a couture version of her jeans-and-tee uniform.
  - PurseBlog (403) says a Dior bag, with no model named.
  - No piece is named, so nothing can be linked.
- **2026-04-29 Off Campus premiere, Los Angeles.** Nylon names a black strapless Emilia Wickstead dress and Louboutins "that look like couture skates". Neither product is named, and searches found no other credible ID. Nothing linkable.
- **Seen only on CelebMafia or fan X accounts (not sources), no credible coverage found:**
  - The Kelly Clarkson Show, May 2026: black Alessandra Rich midi dress.
  - Paris street style, Oct 3 2026: cream cardigan and wide-leg jeans.
  - Season 2 filming outfits.
- **Press-tour looks in Vanidad:** a denim jacket with a polka-dot skirt, a white shirt with a camel mini skirt, and a brown suit. The article credits only Aimée Croysdill's Instagram for the images and links Pull&Bear, & Other Stories and Bershka lookalikes. No real pieces are named.
- **Before April 2026:** the Glamour EE Rising Star party (Feb 2026) has Getty captions only. No credible piece-level IDs.

## Sites that blocked me

- **403:**
  - purseblog.com
  - us.jimmychoo.com
  - coach.com
  - thefashionspot.com (per step 1, not retried)
- **429:** emiliawickstead.com, overthemoon.com, elizabethanthonyhouston.com. I didn't retry.
- **Not opened:** vogue.co.uk. The British Vogue article URL couldn't be found, and the search tool blocks that domain (per step 1).

**Review (Dec 12, 2026):** dropped the Jimmy Choo pumps (only Marie Claire's shop card names the brand, and in a different leather; the text says black patent pumps with no brand) and the Coach junket look (Teen Vogue names the Tabby 36 among things she carried "through her many appearances", tied to no event or date; the event rests on a PurseBlog search snippet).
