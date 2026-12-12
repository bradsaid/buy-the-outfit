Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is 2026-12-12.

Person: Ella Bright (slug "ella-bright"). This is step 3 of 3: outfits worn OFF SCREEN at public appearances. (On-screen outfits are a separate step; don't do those.)

Stylists (identifications often come from them or their posts): Aimée Croysdill

Appearances found in step 1 (a starting point, not the limit; find more, newest first):
- 2026-07-06 Dior Haute Couture Fall/Winter 2026–27 show, Paris (fashion show; buyable likely): https://www.purseblog.com/dior/the-best-bags-guests-carried-to-diors-fall-2026-couture-show/ , https://graziamagazine.com/es/articles/los-invitados-al-desfile-de-alta-costura-fw26-de-dior/
- 2026-05-21 New York Knicks game, courtside, during Off Campus promotion, New York (event; buyable likely): https://www.marieclaire.com/fashion/celebrity-style/ella-bright-off-campus-lemon-yellow-color-trend/ , https://shopping.yahoo.com/style/clothing/articles/off-campus-star-ella-brights-163439821.html , https://www.fashiontimes.com/lemon-yellow-celebrity-style-color-summer-2026-off-campus-star-ella-bright-says-yes-14356
- 2026-04-29 Off Campus premiere, Los Angeles (Linwood Dunn Theater) (premiere; buyable likely): https://www.nylon.com/nylon-nights/ella-bright-off-campus-premiere-getting-ready-grwm
- 2026 Coach Spring 2026 look after the Off Campus press junket, New York (street style; buyable likely): https://www.purseblog.com/coach/ella-bright-coach-tabby-bag/
- 2026-11-30 The Fashion Awards 2026, London (Royal Albert Hall) (award show; buyable unlikely): https://www.hellomagazine.com/fashion/celebrity-style/938101/fashion-awards-2026-best-dressed-guests/ , https://www.yahoo.com/entertainment/celebrity/fashion/articles/17-most-dazzling-daring-red-183745031.html
- 2026-09-27 2026 MTV Video Music Awards, Los Angeles (Peacock Theater) (award show; buyable unlikely): https://www.women.com/2271505/2026-mtv-vmas-looks-prove-this-neutral-is-exciting-again/ , https://www.wmagazine.com/fashion/mtv-vmas-2026-red-carpet-fashion-dresses-photos , https://www.thefashionspot.com/fashion-news/974327-ella-bright-curves-plunging-dress-roberto-cavalli-vmas/

Already on the site for this person (don't repeat these):
- Nothing yet.

Work newest first, from now back to 2024-01. For each appearance, find the pieces someone credible identified and where to buy each one. Prioritize appearances with buyable ready-to-wear pieces (press tours, talk shows, street style, daytime events and many premieres) over custom couture gowns that can't be bought; a red carpet look is worth recording only if at least one piece (shoes, jewelry, bag, the dress itself) is for sale. Aim for as many well-sourced, buyable appearances as exist; there is no cap.


Rules for every outfit item:

Sources
- Good sources: costume designer or stylist interviews, the brand's own post or press release, studio or network press (Netflix Tudum, HBO, Apple TV), the person themself, and established fashion or entertainment outlets (Vogue, ELLE, Harper's Bazaar, InStyle, Who What Wear, Glamour, Marie Claire, People, Us Weekly, E! News, WWD, Hollywood Reporter, Variety, PopSugar, Today, Page Six Style, Footwear News).
- Never use fan outfit-ID sites as a source, and don't copy their data: WornOnTV, Spotern, ShopYourTV, TheTake, Pinterest, Reddit, Instagram fan accounts. If an item is only identified there, skip it.
- Record who made the identification in source_note, e.g. "Stylist Law Roach to Vogue, May 2026" or "People, identified, March 2026".

Status
- confirmed: the costume designer, stylist, brand, studio or the person said it.
- identified: a reputable publication identified it.
- custom: made for the production or for the person (not sold). Record it only to complete a look that has buyable pieces.
- vintage: vintage or no longer made.

Where to buy (this matters most)
- The site promotes pieces people can buy, each shown with a product photo. A look is worth recording only if at least one of its pieces can be bought now; other pieces in that look can be recorded with product_url null.
- product_url: a live product page for the exact piece (same product name and color), on the brand's site or a major store. A product_url is only for a piece a source names, or links to, as that product; never match a described piece to a product yourself. Only URLs you opened or saw in search results for that exact product. Never a search page, a category page or a "similar" pick.
- Links in "Shop the Look", "Get the look" or product-carousel boxes are not identifications: magazines fill them with lookalikes. Use a link only when the article's own text names that product as the one worn. If the text says "an Alaïa set" and the box links an Alaïa bodysuit, the bodysuit is not the piece.
- alt_urls: up to 2 more stores selling the same exact piece, so we can link to whichever store's page we can check. Large stores are best: Nordstrom, Net-a-Porter, Mr Porter, FWRD, Revolve, Shopbop, Saks, Bergdorf Goodman, Neiman Marcus, Ssense, Bloomingdale's, Mytheresa, Farfetch.
- Don't load amazon.com pages, and never use Amazon as product_url.
- Sold out everywhere? Record product_url null and say "sold out" in your notes file, not in the item.
- Still sold, but not in the color worn? Give the product page anyway and add "color_sold_out": true to the item, so the site links the style without showing a photo in the wrong color.

Fields
- category, one of: coat, jacket, blazer, suit, vest, sweater, cardigan, sweatshirt, shirt, polo, tee, top, pants, jeans, shorts, dress, skirt, jumpsuit, set, swimwear, shoes, boots, sneakers, bag, necklace, earrings, ring, bracelet, watch, jewelry, sunglasses, glasses, hat, belt, scarf, tie, gloves, tights, other.
- brand: the maker as the brand writes it ("Khaite", "Saint Laurent"). null for custom pieces with no maker named; never "Unknown".
- name: the product name as the brand sells it ("The Davin Sweater"). If the source gives only a description, use a short plain description in the source's own words ("Strapless silk midi dress"); don't add a material, shape or detail the source doesn't give.
- color: the brand's color name if known ("Zest"), else a plain color ("Butter yellow"). Include a pattern word when there is one (striped, plaid, floral, polka dot, leopard).
- price: only as stated in the source text or on the brand's own page, with the month: "$1,280 (Oct 2025)". Never from a shopping widget or carousel in an article, because those often show a similar piece.
- Keep name, color, scene and summary clean: no research notes or hedges like "(episode not specified)" or "possibly". Put doubts in the notes file.

Never invent anything: no brand, product name, price, date, episode or URL you didn't see. If unsure, leave it out or null.
Don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it.
No personal-life content: no relationships, family, health or home life, and nothing from private moments (paparazzi shots of the person at home, with family or with a partner). Public appearances only: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, and street style while working (on the way to a show taping or an event).

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ella-bright/off_screen.json in exactly this shape:
{
  "appearances": [{
    "celeb": "ella-bright", "date": "2026-04-16", "event": "Challengers premiere", "place": "Los Angeles", "kind": "premiere",
    "summary": "One plain line describing the look",
    "items": [{
      "category": "dress", "brand": "Brand", "name": "Product name", "color": "Color",
      "price": "$1,290 (Apr 2026)", "product_url": "https://... or null", "alt_urls": ["https://..."],
      "status": "confirmed", "source": "https://...", "source_note": "Stylist X on Instagram, via Vogue, Apr 2026"
    }]
  }]
}
kind is one of: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call. Use the event's own name ("Met Gala 2026", "The Tonight Show Starring Jimmy Fallon", "Wicked press tour, London"). Date as YYYY-MM-DD, or YYYY-MM if the day isn't known. One appearance = one outfit; if the person changed outfits at one event, record each as its own appearance with a distinguishing event name ("Cannes 2026, Chopard dinner").
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ella-bright/off_screen_notes.md: sources used, sites that blocked you, appearances you left out and why (e.g. "all custom couture"), and anything doubtful.

Don't put any personal information about the operator in any request.

When done, reply in under 200 words: appearances and pieces found, pieces by status, how many have a product_url and how many also have alt_urls, and the best sources.
