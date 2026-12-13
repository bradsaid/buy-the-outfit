Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is 2026-12-13.

Person: Michelle Pfeiffer (slug "michelle-pfeiffer"). This is step 3 of 3: outfits worn OFF SCREEN at public appearances. (On-screen outfits are a separate step; don't do those.)

Stylists (identifications often come from them or their posts): Samantha McMillen

Appearances found in step 1 (a starting point, not the limit; find more, newest first):
- 2026-08-20 The Tonight Show Starring Jimmy Fallon, New York (talk show; buyable likely): https://www.wmagazine.com/fashion/michelle-pfeiffer-velvet-fforme-margots-got-money-troubles , https://www.womanandhome.com/fashion/fashion-news/michelle-pfeiffer-velvet-co-ord/
- 2026-04 SiriusXM Front Row with the cast of Margo's Got Money Troubles, New York (press tour; buyable likely): https://www.aol.com/articles/elle-fanning-slouchy-straight-off-153930673.html
- 2026-03-12 Margo's Got Money Troubles premiere at SXSW, Paramount Theater, Austin (premiere; buyable likely): https://www.wmagazine.com/fashion/michelle-pfeiffer-best-red-carpet-style-dresses-photos , https://www.hellomagazine.com/fashion/celebrity-style/889249/demi-moore-and-michelle-pfeiffer-lead-best-dressed-at-sxsw-festival-2026/
- 2026-03-09 The Madison New York premiere, Jazz at Lincoln Center, New York (premiere; buyable likely): https://www.womanandhome.com/fashion/fashion-news/michelle-pfeiffer-double-leather-outfit/ , https://www.wmagazine.com/fashion/michelle-pfeiffer-best-red-carpet-style-dresses-photos , https://www.hellomagazine.com/fashion/celebrity-style/888455/michelle-pfeiffer-makes-rare-appearance-with-famous-husband-david-e-kelley/
- 2026-03-04 The Madison UK premiere, London (premiere; buyable likely): https://www.foxnews.com/entertainment/michelle-pfeiffer-67-has-social-media-buzzing-about-how-shes-still-incredibly-beautiful
- 2026-03-03 Saint Laurent Fall/Winter 2026 show, Paris Fashion Week, Paris (fashion show; buyable likely): https://www.yahoo.com/entertainment/celebrity/articles/best-celebrity-shoes-paris-fashion-215244543.html , https://www.hellomagazine.com/us/887398/michelle-pfeiffer-stuns-in-silky-ensemble-as-she-approaches-birthday/ , https://www.foxnews.com/entertainment/michelle-pfeiffer-67-has-social-media-buzzing-about-how-shes-still-incredibly-beautiful
- 2025-12-02 Oh. What. Fun. New York premiere, New York (premiere; buyable likely): https://www.wmagazine.com/fashion/michelle-pfeiffer-best-red-carpet-style-dresses-photos , https://www.womanandhome.com/fashion/fashion-news/michelle-pfeiffer-tailoring-trend-blazer-and-suit-trousers/ , https://www.hellomagazine.com/celebrities/870861/80s-movie-star-67-who-starred-opposite-al-pacino-looks-ageless-in-latest-appearance
- 2025-04-25 TCM hand and footprint ceremony, TCM Classic Film Festival, TCL Chinese Theatre, Los Angeles (event; buyable likely): https://www.women.com/2079659/michelle-pfeiffer-stunning-suiting-moments/
- 2026-11-12 18th annual Film Benefit presented by Chanel, Museum of Modern Art, New York (event; buyable unlikely): https://www.bustle.com/style/chanel-2026-moma-film-benefit-celebrity-outfits , https://www.hellomagazine.com/us/934764/michelle-pfeiffer-68-stuns-in-plunging-black-outfit-as-hollywood-stars-turn-out-for-glamorous-chanel-gala/
- 2026-09-14 78th Primetime Emmy Awards, Peacock Theater, Los Angeles (award show; buyable unlikely): https://www.hellomagazine.com/us/923937/michelle-pfeiffer-stuns-in-slinky-gown-and-larger-than-life-hoops/
- 2026-06-01 Gotham Television Awards, New York (award show; buyable unlikely): https://www.hellomagazine.com/us/904917/michelle-pfeiffer-68-looks-incredible-at-star-studded-awards/
- 2024-01-27 33rd EMA Awards Gala, Sunset Las Palmas Studios, Los Angeles (award show; buyable unlikely): https://www.green4ema.org/impact-network-blog/the-33rd-ema-awards-sustainable-fashion-roundup , https://www.women.com/2079659/michelle-pfeiffer-stunning-suiting-moments/

Already on the site for this person (don't repeat these):
- Nothing yet.

Work newest first, from now back to 2024-01. For each appearance, find the pieces someone credible identified and where to buy each one. Prioritize appearances with buyable ready-to-wear pieces (press tours, talk shows, street style, daytime events and many premieres) over custom couture gowns that can't be bought; a red carpet look is worth recording only if at least one piece (shoes, jewelry, bag, the dress itself) is for sale. Aim for as many well-sourced, buyable appearances as exist; there is no cap.


Rules for every outfit item:

Sources
- Good sources: costume designer or stylist interviews, the brand's own post or press release, studio or network press (Netflix Tudum, HBO, Apple TV), the person themself, and established fashion or entertainment outlets (Vogue, ELLE, Harper's Bazaar, InStyle, Who What Wear, Glamour, Marie Claire, People, Us Weekly, E! News, WWD, Hollywood Reporter, Variety, PopSugar, Today, Page Six Style, Footwear News).
- Never use fan outfit-ID sites, gossip sites or fan blogs as a source, and don't copy their data: WornOnTV, Spotern, ShopYourTV, TheTake, CelebMafia, Just Jared, Daily Mail, Tom & Lorenzo, Pinterest, Reddit, Instagram fan accounts. If an item is only identified there, skip it.
- The source's domain must be in data/source-allowlist.json (publications and official sites), or be the brand's own site. To use a new publication, add it there first; only add outlets that write their own identifications.
- Yahoo, AOL and MSN copies of another outlet's story are fine if you found them directly: record the outlet in original_publisher ("Elle", "People"). Don't go looking for a copy of a story whose own site refused you.
- Record who made the identification in source_note, e.g. "Stylist Law Roach to Vogue, May 2026" or "People, identified, March 2026".
- source_quote (required): the source's own sentence that names the piece, copied exactly. Join two sentences from the same page with " … " if the brand and the piece are in different sentences. It must contain the brand (or, for unbranded pieces, the name's words), every model word of the name, and the kind of garment. node scripts/check-research.js rejects the piece otherwise.
- source_where: where on the page the quote is: text (default), caption, credit_line ("On Lily Collins: Saint Laurent ..."), heading, brand (the brand's own page) or costume_designer. Shop boxes, product cards and "Get the look" lines are not sources (only_in_shop_widget).
- Hedged wording is not an identification: "appeared to be wearing", "seems to be", "what looks like", "a similar", "a dupe", "inspired by". If the wording only looks like a hedge (for example "the exact match is sold out, a similar one is on sale"), set hedge_ok to the reason.

Status
- confirmed: the costume designer, stylist, brand, studio or the person said it.
- identified: a reputable publication identified it.
- custom: made for the production or for the person (not sold). Record it only to complete a look that has buyable pieces.
- vintage: vintage or no longer made.

Where to buy (this matters most)
- The site promotes pieces people can buy, each shown with a product photo. A look is worth recording only if at least one of its pieces can be bought now; other pieces in that look can be recorded with product_url null.
- product_url: a live product page for the exact piece (same product name and color), on the brand's site or a major store. A product_url is only for a piece a source names, or links to, as that product; never match a described piece to a product yourself. Only URLs you opened or saw in search results for that exact product. Never a search page, a category page or a "similar" pick. A page for the exact color variant (?color=..., /black/) is fine.
- The name rule: the source text must name the model we link to. "A Khaite python belt" doesn't name the Axel belt: the piece is "Python belt", with no link. Keep the link you found in candidate_url (the site doesn't show it) so a person can confirm it later. If the article text says "this dress" and its own link goes to the brand's product page, record that link in brand_in_link.
- US store pages only, prices in US dollars. No /en-gb/, /ca/en/, en-int, .com.au, .co.uk or other-country pages; stores that only sell in pounds or euros go in data/source-allowlist.json under stores_not_usd and can't be linked.
- Links in "Shop the Look", "Get the look" or product-carousel boxes are not identifications: magazines fill them with lookalikes. Use a link only when the article's own text names that product as the one worn. If the text says "an Alaïa set" and the box links an Alaïa bodysuit, the bodysuit is not the piece.
- alt_urls: up to 2 more stores selling the same exact piece, so we can link to whichever store's page we can check. Large stores are best: Nordstrom, Net-a-Porter, Mr Porter, FWRD, Revolve, Shopbop, Saks, Bergdorf Goodman, Neiman Marcus, Ssense, Bloomingdale's, Mytheresa, Farfetch.
- Don't load amazon.com pages, and never use Amazon as product_url.
- Sold out everywhere? Keep the product_url if the page still exists and set "link_status": "sold_out"; the site greys the button and offers resale searches (The RealReal, Vestiaire, eBay) and the brand's shop. If the page is gone, product_url null and say "sold out" in your notes file.
- link_status: live, sold_out_color, sold_out, dead or unchecked_blocked (the store refuses our script; a person checks it in a browser). checked_on (YYYY-MM-DD) and checked_by (script, feed or human) record the last check. A person checking a page in their own browser is fine; a script never gets around a bot check.
- Still sold, but not in the color worn? Give the product page anyway and add "color_sold_out": true to the item, so the site links the style without showing a photo in the wrong color.
- One store page sells several colors or metals, and the same piece is worn in two of them (or you can't tell which the page's photo shows)? Add "photo": false to the item: the site keeps the link and shows no photo.

Fields
- category, one of: coat, jacket, blazer, suit, vest, sweater, cardigan, sweatshirt, shirt, polo, tee, top, pants, jeans, shorts, dress, skirt, jumpsuit, set, swimwear, shoes, boots, sneakers, bag, necklace, earrings, ring, bracelet, watch, jewelry, sunglasses, glasses, hat, belt, scarf, tie, gloves, tights, other.
- brand: the maker as the brand writes it ("Khaite", "Saint Laurent"). null for custom pieces with no maker named; never "Unknown".
- name: the product name as the brand sells it ("The Davin Sweater"). If the source gives only a description, use a short plain description in the source's own words ("Strapless silk midi dress"); don't add a material, shape or detail the source doesn't give.
- color: the brand's color name if known ("Zest"), else a plain color ("Butter yellow"). Include a pattern word when there is one (striped, plaid, floral, polka dot, leopard).
- price: only as stated in the source text or on the brand's own page, with the month: "$1,280 (Oct 2025)". Never from a shopping widget or carousel in an article, because those often show a similar piece.
- Keep name, color, scene and summary clean: no research notes or hedges like "(episode not specified)" or "possibly". Put doubts in the notes file.

Never invent anything: no brand, product name, price, date, episode or URL you didn't see. If unsure, leave it out or null.
Don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it. A block applies to every tool you have: don't open the same site through a second fetch tool, a different User-Agent or a cached copy after it has refused you.
If you fetch a page yourself (curl or a script) because your fetch tool cut it short, send our own User-Agent, never a browser's:
  curl -sL -A "$(node -p "require('/Users/bradsaid/Desktop/projects/buy-the-outfit/scripts/ua.js')")" <url>
If a site refuses that, the site has refused us: note it and move on.
No personal-life content: no relationships, family, health or home life, and nothing from private moments (paparazzi shots of the person at home, with family or with a partner). Public appearances only: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, and street style while working (on the way to a show taping or an event).

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/michelle-pfeiffer/off_screen.json in exactly this shape:
{
  "appearances": [{
    "celeb": "michelle-pfeiffer", "date": "2026-04-16", "event": "Challengers premiere", "place": "Los Angeles", "kind": "premiere",
    "summary": "One plain line describing the look",
    "items": [{
      "category": "dress", "brand": "Brand", "name": "Product name", "color": "Color",
      "price": "$1,290 (Apr 2026)", "product_url": "https://... or null", "alt_urls": ["https://..."],
      "status": "confirmed", "source": "https://...", "source_note": "Stylist X on Instagram, via Vogue, Apr 2026",
      "source_quote": "The source's own sentence naming the piece, copied exactly", "source_where": "text", "sourced_on": "2026-12-13", "original_publisher": null
    }]
  }]
}
kind is one of: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call. Use the event's own name ("Met Gala 2026", "The Tonight Show Starring Jimmy Fallon", "Wicked press tour, London"). Date as YYYY-MM-DD, or YYYY-MM if the day isn't known. One appearance = one outfit; if the person changed outfits at one event, record each as its own appearance with a distinguishing event name ("Cannes 2026, Chopard dinner").
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/michelle-pfeiffer/off_screen_notes.md: sources used, sites that blocked you, appearances you left out and why (e.g. "all custom couture"), and anything doubtful.

Don't put any personal information about the operator in any request.

When done, reply in under 200 words: appearances and pieces found, pieces by status, how many have a product_url and how many also have alt_urls, and the best sources.
