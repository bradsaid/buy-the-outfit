# Sadie Sink: off-screen notes, Dec 22 2026 pass

Output: `off_screen_dec22.json`. 1 appearance, 1 piece (identified), 1 product_url (not opened by me, see below). `node scripts/check-research.js` reports 0 errors, 0 warnings.

The goal was 3 to 8 new appearances. I found one that passes the rules. The rest of what exists is custom Prada, archival pieces, unnamed products, or private-life sightings.

## Recorded

**Prada Spring/Summer 2027 show, Milan, 2026-09-22: Prada Leather Slingback Pumps, White/Black**

- Source: ELLE UK, Naomi Pike, published 23 Sep 2026, opened and read: https://www.elle.com/uk/fashion/celebrity-style/a73848362/prada-slingback-heel-2026/
- The whole article is about this one shoe. Its text names Sink as a wearer, says it comes in "a dove grey and a white and black leather", and says "Sink chose the black to go with a halterneck white dress". The quote in the JSON joins three sentences from that page.
- The product name "Prada Leather Slingback Pumps" appears on the page only in the product card under the text, which links `prada.com/gb/en/p/leather-slingback-pumps/1I713O_P70_F0964_F_095` (£1,150). The article text itself says "slingback pumps" and "These Prada leather slingbacks".
- product_url is the US address of that same code. I saw it in web search results, but could not open it: prada.com dropped the connection twice, so I stopped sending requests. It is marked `unchecked_blocked`.
- Not verified: that code F0964 is the white/black colorway and not dove grey (the other code is F0277). I set `"photo": false` for that reason. No price is recorded, because the source's price is in pounds.
- Color "White/Black" is the name the Dec 12 notes read on Prada's site; ELLE UK says "white and black leather".
- The summary's dress, bag and sunglasses come from The Zoe Report's front-row piece, which names no products for them.

## Sources opened

- ELLE UK (above); elle.in copy of the same story (not allowlisted, not used)
- The Zoe Report: Prada SS27 front row, style evolution, Spider-Man premiere, low-knot ponytail, Ralph Lauren Fall 2025
- Who What Wear: tag page, stovepipe jeans story, Prada Bonnie and Prada Route bag stories
- Marie Claire: Prada Bonnie bag, Milan front rows (Sept 2025), Venice 2025, Romeo & Juliet, Stranger Things 5 premiere
- W Magazine: D23 McQueen, Romeo & Juliet, best red carpet, Calvin Klein interview
- Bustle, Hola, Tatler Asia, Nylon, HELLO!, CinemaBlend
- About 30 web searches

## Blocked or failed

- **prada.com**: connection dropped twice on the product page. No further requests sent.
- aol.com/articles/sadie-sink-revives-claire-danes-023852002.html: 404.
- Known blocks not tried: wwd.com, Footwear News, instyle.com.

## Left out, and why

Well sourced, but excluded by the private-life rule (worth a decision by a person):

- **NYC, 2026, Who What Wear** (stovepipe-blue-jeans-black-stiletto-pumps-outfit-trend). Credit line: "On Sadie Sink: The Frankie Shop Tina Faux Leather Trench Coat ($696); Prada Bonnie Leather Tote Bag ($4000)", each linked to its product page. The article says she was "photographed out and about in the city", so I left it out.
- **Milan, Sept 2025, Marie Claire** (prada-bonnie-bag-2026). Text says "the large Bonnie" carried "days before Prada's Spring 2026 show"; no event is named, and the product card under it is the Bonnie Leather Tote Bag, which doesn't match "large Bonnie".
- **London, Apr 2026, Who What Wear**: Miu Miu Nappa Leather Ballerinas, "spotted in London" (already left out on Dec 12).

No buyable named product:

- **Spider-Man NYC photocall, 2026-07-17**: Maison Margiela dress, "white Tabi pumps" / "white Tabi heels" (The Zoe Report). No model or heel height; rings by Spinelli Kilcollin not named.
- **Spider-Man LA premiere, 2026-07-27**: custom Prada, "matching platform sandals", Fred Leighton ring. Sites that call the sandals Prada satin platforms are not on the allowlist.
- **Ralph Lauren Fall 2025 show, 2025-04-17**: "Ralph Lauren RL 888 Bag" (The Zoe Report), no size or color.
- **Prada Spring 2026 show, 2025-09-25**: Marie Claire describes a black crewneck over a white collar, no products.
- **D23 2026**: archival McQueen, "mesh heels" unnamed. **Romeo & Juliet opening party**: custom Prada, Repossi unnamed. **Venice 2025**: Armani, Bulgari High Jewelry, no products.
- **Calvin Klein Collection SS27 show, 2026-09-11**: no allowed source names pieces. The Calvin Klein "Feel the Fit" denim campaign names jeans (Complex, W), but a campaign is not an appearance.
- Stranger Things 5 premieres, Tonys 2025, Met Gala 2025: custom Prada, nothing for sale named.

## Doubtful

- The Prada link's colorway and live status need a person to open it in a browser.
- The model name rests on the article's product card plus generic wording in the text. If that is too thin, move the link to candidate_url and rename the piece "Leather slingback pumps" with no link.
