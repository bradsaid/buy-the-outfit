# Reese Witherspoon: off-screen notes (2026-12-12)

3 appearances, 5 pieces, all "identified". 4 pieces have a product_url, none has alt_urls.

**Every product_url here is unchecked.** Each store page refused us (details under "What blocked me"), so I couldn't confirm stock or price on any of them. All four URLs came from an article's paragraph link or a tied "exact bag" card, and three also show up in search results as live pages. Please check them before publishing.

## Sources used

Every outlet was fetched with WebFetch, or with curl using our User-Agent (HTTP 200).

- **Woman & Home**, "Reese Witherspoon just wore a dress from Victoria Beckham's line…" (Charlie Elizabeth Culverhouse, Nov 6, 2025)
  - The paragraph text names the "Eve midi dress by Victoria Beckham" in "the rich, fig colourway" for "her final day on tour". It links victoriabeckham.com/products/eve-midi-dress-in-fig.
  - The date comes from the Instagram post the article links (@reesewitherspoon, DQbtEx_jdjY). I opened it: it is dated Oct 30, 2025 and its caption begins "Wrapping up the book tour with @harlancoben".
  - No page names the city, so place is null. A Pakistani news site (thenews.com.pk, not used) says Nashville was the "last big tour stop", but it doesn't tie the dress to Nashville.
- **AOL Shopping**, "Reese Witherspoon was just spotted with this $595 bag…" (Sep 18, 2025). This is AOL's own shopping desk, not syndicated.
  - The text says she was "busy promoting season four of The Morning Show… running between talk shows" and was "just spotted in New York City wearing a tailored skirt set while clutching a $595 DeMellier London tote bag".
  - It links demellierlondon.com/products/the-midi-new-york-black-small-grain, and the next paragraph names the "Midi New York".
  - Backup: Marie Claire (Sep 9, 2025, "Katie Holmes and Princess Kate Can Both Vouch…") says that during the same press tour she carried the Midi New York in "Witherspoon's black" with a "small grain leather finish" ($575). It doesn't say whether this was the same day, so I used it only to confirm the color.
- **PureWow**, "Reese Witherspoon Totally Predicted Spring's Trendiest Color…" (Feb 27, 2025)
  - The text says she was "photographed outside of Good Morning America" at "the end of January" in a sky-blue suit with "wide-leg trousers", a camel overcoat, a chestnut handbag and white pointed-toe shoes.
  - It adds "The suit itself hails from Victoria Beckham's brand", linked in the paragraph to Net-a-Porter's VB "Twill blazer" (1647597357045888). Search snippets of that page give the designer color as "Bluebell".
- **Who What Wear**, "Reese Witherspoon Just Wore 2025's Next Designer Bag Infatuation" (Feb 3, 2025)
  - The text says she was "spotted leaving the set of Good Morning America" in "a sky-blue ensemble", carrying the "Celine Small Camille 16 Soft Bag". It also says "Keep scrolling to shop Witherspoon's exact Celine bag".
  - Under "Shop Reese Witherspoon's Exact Bag" there is exactly one card, linking celine.com/en-us/…/small-camille-16-soft-bag-in-smooth-calfskin-120693FX9.04LU.html.
- **ABC News / GMA** video page "Reese Witherspoon and Meredith Hagner talk new movie" is dated Jan 29, 2025. I used it for the GMA date (see Doubts).
- **Read but not used for an item**:
  - Marie Claire (Elle World, Cannes Lions, Harvard talk, Celine NoHo, fur coat, 2024 Emmys, pink sweater, wide-leg denim)
  - W Magazine (Elle World, TMS S4 premiere, CCA/Globes 2024, style evolution)
  - The Zoe Report (Elle premiere/pop-up)
  - Hello! (Tonight Show 2026, Amazon Upfront 2024)
  - Woman & Home (merlot, navy suit, F1 Academy, grey coat, Alessandra Rich, and many Instagram-only posts)
  - AOL Shopping (suits, Oct 17, 2025)
  - GMA (YCI NY screening)
  - ABC News (WSJ Innovator Awards)
  - Fox News (WSJ Innovator Awards)
  - PureWow (Elle premiere, Cannes LWD, Cuyana bag, cuffed jeans, heeled sandals)
  - Entertainment Now (Lucky premiere)

## What blocked me

I didn't retry any of these with another tool.

- **christianlouboutin.com**: HTTP 403 (Miss Z page).
- **net-a-porter.com**: HTTP 403. The VB Twill blazer URL comes from PureWow's link and search results only. A search snippet showed one size left on the US page with a markdown, but I couldn't confirm it is still live.
- **victoriabeckham.com**: HTTP 429. The Eve fig en-us URL comes from search results only.
- **altuzarra.com**: its search page loaded once, then HTTP 429 on the Astley Jacket Deep Cherry page.
- **celine.com**: HTTP 403. The en-us bag URL comes from Who What Wear's tied card. Search shows the same reference, 120693FX9.04LU, live on celine.com/en-nl, but I couldn't open the US page or learn the color name of 04LU, so color is null.
- **demellierlondon.com**: HTTP 429. Search results show the product page "The Midi New York" (black small grain) with a USD price. One cached copy says out of stock and another says in stock, so stock is unclear.
- **24s.com**: HTTP 403.
- **SheKnows**: redirects to tollbit.sheknows.com (bot paywall). Not followed.
- **mytheresa.com**: returns an empty page shell to both tools (HTTP 200, no product data). It isn't a refusal, but no Mytheresa product could be checked.
- **alexandermcqueen.com**: HTTP 404 on the wool silk mini dress page PureWow links. The product looks gone.
- **Slip to report**: I opened one AOL page (aol.com/articles/reese-witherspoon-embodies-elle-woods-140424637) to learn its publisher, and it turned out to be a Harper's Bazaar syndicated copy. I read only the byline and attribution, used nothing from it, and opened no other syndicated pages after that.
- Known-blocked sites (WWD/Footwear News, HB, Vogue, EW, InStyle, THR, RCFA, etc.) were not opened. Several Yahoo pages that are clearly syndicated from WWD, FN or RCFA were skipped for the same reason.

## Appearances left out, and why

- **2026-07-13 Lucky world premiere (Apple TV, DGA, Los Angeles)**: the Jason Wu SS26 mini dress and Giuseppe Zanotti heels are named only by blogs (Your Next Shoes on X, The Fashionista Stories). Entertainment Now names no brands.
- **2026-06-23 Elle premiere, New York**: the dress is custom Monse. PureWow links Monse's off-shoulder puff lace midi but calls Reese's dress "a variation" of it, so it isn't the piece. The Tiffany/Schlumberger jewelry is named only in blocked or syndicated coverage.
- **2026-06-22 Tonight Show**: Hello! names no brands. The WWD piece is blocked.
- **2026-06-22 Good Morning America**: the suit is vintage Chanel (1995). The Manolo Blahnik Callasli slingbacks and Vestirsi bag are named only by Your Next Shoes and FN/RCFA syndications.
- **2026-06-20 Elle World pop-up, Hall des Lumières**: Marie Claire names Louboutin Miss Z 100mm Laminated Calf Leather Pumps in Vintage Rose and says that shade is "no longer available". The Prada FW26 dress has no product name, and the satin clutch has no brand. Nothing is buyable in the colors worn.
- **2025-11-06 Harper's Bazaar Women of the Year, London**: the Givenchy SS26 dress (Louboutin shoes, Cartier jewelry) is named only by Tom and Lorenzo, X posts and a gossip site, with no product names. Dropped as the brief asked.
- **2025-11-04 Harvard Business School talk (Hello Sunshine)**: Marie Claire names no brands.
- **2025-10 merlot look (TMS S4 / book tour)**:
  - Woman & Home links Mytheresa GB's "Altuzarra Astley cropped tweed jacket, burgundy", and AOL says "$2,295 Altuzarra Astley jacket". No live listing turned up in search, so it's likely sold out. Altuzarra's own Astley colors don't include it by that name, and I didn't match one myself.
  - The Tory Burch cardigan and trousers appear only in "Exact Match" cards, which aren't identifications.
- **2025-09 navy Bottega Veneta skirt suit (Woman & Home, Sep 30)**:
  - The suit has no product name. The text names DeMellier's "Midi New York tote" but gives no color, and the color appears only in an "EXACT MATCH" card. The Midi New York comes in many colors and materials, so it isn't linked.
  - This may be the same outing as the AOL DeMellier appearance, but I didn't join them.
- **2025-09 Alessandra Rich bouclé jacket with jeans (Woman & Home, Sep 27, TMS promo)**: the link is Mytheresa GB p01051395, and no live listing turned up (sold out?). Who What Wear's Sep 18 piece on what looks like the same outfit doesn't tie it to work.
- **2025-09-09 TMS S4 premiere, MoMA**: W Magazine names a David Koma LBD with no product name.
- **2025-06-18 Cannes Lions, Hello Sunshine session**: the Alexander McQueen wool silk mini dress ($2,500) has a product link (PureWow), but alexandermcqueen.com returns 404 and search found no listing, so it's sold out. Marie Claire names the white suede Larroudé pumps with no model name.
- **2025-05 F1: The Academy screening, Miami**: Woman & Home links the Oscar de la Renta belted embellished cotton-blend tweed mini dress (ivory) at Net-a-Porter, which is blocked. Search found no listing under that ID or name, so it's likely sold out.
- **2025-01-28 You're Cordially Invited NY screening**: GMA names a Louis Vuitton set with no product names. The other sources (T&L, YNS) aren't allowed.
- **2025-01-23 YCI London screening**: Dolce & Gabbana and Jessica McCormack are named only by blogs and syndications.
- **2025-01 Cuyana Ola Bag, Midtown NYC (PureWow)**: PureWow's text doesn't tie this to a work appearance, and sources disagree on the color ("deep burgundy" vs "Cherry").
- **2024-10-29 WSJ. Magazine Innovator Awards, MoMA**:
  - Fox News says "black Maticevski Rhythm dress", and ABC says "one-shoulder black mid-length dress… ruffle details".
  - Maticevski sells several "Rhythm" dresses (Ruffled Rhythm Mini, Rhythm Midi, Rhythm Atone), so I can't tell which without matching it myself. Not linked.
- **2024-10-05 Shine Away (Hello Sunshine), Los Angeles**: the Chanel cruise pumps and Carolina Herrera dress are named only in FN-style syndications.
- **2024 award shows**: Emmys (Dior), SAG (Elie Saab couture; Aquazzura/Gianvito Rossi shoes only in FN syndications), CCA (Celine) and Globes (Monique Lhuillier; Jimmy Choo Anouk only from FN). Nothing buyable from an allowed source.
- **2024-05-14 Amazon Upfront**: the pink tweed suit has its brand named only in syndicated FN-type coverage. Hello! names no brands.
- **Not public appearances**: Instagram-only looks (book club videos, Draper James posts, holiday posts) are left for the posts step. Private or family outings are excluded: Thanksgiving 2026, NYU graduation 2026, a niece's graduation, the NoHo coffee run in Celine (Mar 2025), and the West Village snow walk (Feb 2026).

## Doubts

- **GMA date**:
  - PureWow says "the end of January" and Who What Wear says "leaving the set of Good Morning America". Neither gives a day.
  - The ABC GMA video of her promoting YCI is dated Jan 29, 2025, so I used 2025-01-29. If she was on GMA more than once that week, the day could be off. "2025-01" is the safe fallback.
- **Two sources joined**: the GMA appearance combines PureWow (VB suit) and Who What Wear (Celine bag). Each source's own text ties its piece to leaving GMA in a sky-blue look, so I treated them as one appearance. I took no color from one source for the other's piece: the bag's color stays null even though PureWow calls the handbag "chestnut".
- **Item names**:
  - "Twill blazer" is Net-a-Porter's product name; Victoria Beckham's own name for it may differ.
  - The trousers have no product link. "Wide-leg trousers" is PureWow's wording.
- **Book-tour date**: "2025-10" is inferred from her Oct 30 Instagram post, which Woman & Home links as the end of the tour.
