# Emily Blunt: off-screen fill notes (Dec 22, 2026)

`off_screen_dec22.json` has 1 new appearance and 4 pieces. 3 pieces have a product_url that I opened and saw for sale in US dollars. Checker: 0 errors, 1 warning (the couture gown has no color).

## Recorded

**2026-04-20 The Devil Wears Prada 2 world premiere, Lincoln Center, New York**

Source: Marie Claire, Apr 21, 2026 (Meguire Hennes), an exclusive with stylist Jessica Paster and a statement from Blunt. The article text links each Mikimoto piece to its own page on mikimotoamerica.com (recorded in name_in_link). I opened all three pages on Dec 22: each returned 200 with an "Add to Bag" button and a USD price matching the article.

| Piece | Price | Status |
|---|---|---|
| Les Pétales Place Vendôme Roses Akoya choker necklace, 18K pink gold | $67,000 | confirmed (Paster and Blunt quoted) |
| Les Pétales Place Vendôme earrings, 18K pink gold | $13,000 | identified |
| Les Pétales Place Vendôme Roses triple Akoya bracelet, 18K pink gold | $33,000 | identified |
| Schiaparelli couture gown (spring 2026 couture, look 11) | none | identified, no link |

Doubts on this look:
- The Dec 12 run got a 406 from mikimotoamerica.com. Today the same pages answered 200 to our own User-Agent, three requests about 35 seconds apart.
- The earrings and bracelet quotes join two sentences from the same page so that the brand name is in the quote. The earrings sentence itself says only "matching, $13,000 stud earrings"; the model comes from the link.
- The gown has no color: Marie Claire calls the skirt ivory and W calls it champagne, so I left it blank.
- These are $13,000 to $67,000 pieces. They are for sale, but worth a thought before they lead the page.

## Leads that did not make the JSON

Each has a real source but no product_url that passes the rules.

- **2025-09-24 The Smashing Machine UK premiere, Calzedonia tights.** Who What Wear (Oct 24, 2025) says "crimson, polka-dotted Calzedonia tights" and has a heading "Shop Emily Blunt's Exact Calzedonia Tights" above a product card for Sheer Polka Dot Tights ($22). The model is named only in the card. I opened https://www.calzedonia.com/us/product/sheer_polka_dot_tights-LIC050.html: live, $22 USD, but the colors offered are Burgundy Polka Dots, Blue, Black, Pale Natural Dot and Mocha Brown. There is no red or crimson, so I did not pick one. Worth a look in a browser to see whether Burgundy Polka Dots is the pair.
- **2026-06-02 Disclosure Day Paris premiere, Marco Bicego.** The brand's own post (June 4, 2026) says she wore "Africa Alta diamond earrings and the matching Africa Alta diamond ring". Africa Alta is a collection with several earrings (chandelier, pavé studs, drops), and the post names none. marcobicego.com answered 429 on my second request, so I stopped. Source: https://marcobicego.com/blogs/news/emily-blunt-wearing-marco-bicego
- **2026-01-09 WWD Style Awards, Anita Ko.** InStore (Jan 18, 2026) names the Aria graduated diamond necklace, Large Marquise diamond choker, Baguette Zipper necklace, Maya drop earrings and a curved diamond ear cuff with a pearl center. No metal is stated. Search shows the Maya earrings only in 18K yellow gold ($9,850 at Zadok and Moda Operandi). I did not open those pages. Candidate: https://zadok.com/products/anita-ko-diamond-maya-earrings-18k-yellow-gold-akmya
- **2025-09-01 Venice photo call, Ysso.** InStore names Ysso's "Voyage chain earrings and Papyrus ring" with a baby-blue Schiaparelli gown. Net-a-Porter lists Voyage sterling silver earrings at $450, but the source states no metal and I did not open the page. No Papyrus ring turned up.
- **2026-04-22 DWP2 European premiere, Balenciaga.** Footwear News (Yahoo copy) says "Balenciaga's Duchesse pump in red calfskin". The only red Duchesse I found is Mytheresa's "Duchesse suede pumps" in red, which does not match "calfskin". Not opened.
- **2026-04-29 DWP2 New York screening, Ferragamo.** Footwear News (Yahoo copy, https://shopping.yahoo.com/style/shoes/articles/emily-blunt-backs-deep-vamp-183744678.html) says "Ferragamo's distinctive S-shaped mule heel in black patent leather", $1,150. It gives no model name and the article has no link. ferragamo.com returned 403 on Dec 12, so I did not request it.
- **2026-08-16 D23, Alexandre Birman.** Marie Claire says the white T-strap pair "aren't available anymore". The black Serena 100 is only in a shop card.
- **2026-12-10 Kirk Douglas Award, Santa Barbara (new since Dec 12).** Hello! describes a yellow satin halter-neck gown and names no brand. Haute Living's caption says Roberto Cavalli, but that site is not on the allowlist. No accessories named.
- **2025-11-16 Governors Awards.** Schiaparelli's own post names a red double-faced satin gown and a red leather Mouth clutch, with no links. Schiaparelli's shop was blocked on Dec 12.

## Left out by the rules
- Woman & Home's DeMellier New York Tote and Converse (May 2026): "off duty", out in New York. Private outing, and the links are UK stores.
- Who What Wear and Marie Claire airport sneakers: travel.
- 2026-04-20 after-party (Balmain Fall 2026 look 34), Disclosure Day London photocall (Erdem, Mikimoto unnamed), TIFF 2025 (Stella McCartney Spring 2025, FWRD top only in a shop card): no named buyable piece.
- 2024 Tiffany Blue Book dinner: Who What Wear names a Jean Schlumberger by Tiffany Floret Necklace (high jewelry, not sold online). The event is already on the site for the Jimmy Choo sandals.

## Sources opened
Marie Claire (Mikimoto exclusive, D23, TIFF, after-party), Who What Wear (tights, Blue Book), W (Erdem, DWP2 style), Hello! (Santa Barbara, Kelly Clarkson), InStore (two articles), Footwear News through Yahoo copies found in search (three articles), InStyle through one AOL copy, Woman & Home, Schiaparelli and Marco Bicego brand posts.

## Hosts that refused
- marcobicego.com: 429 on the second request (the blog post loaded first). No further requests.
- aol.com: six `/articles/` copies returned 404 (not a block; the pages are gone). One loaded.
- Not requested because of earlier blocks: ferragamo.com, net-a-porter.com, anitako.com, thefashionspot.com, wwd.com.
