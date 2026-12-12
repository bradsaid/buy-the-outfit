Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is 2026-12-12.

Person: Meryl Streep (slug "meryl-streep"). This is step 2 of 3: the outfits worn ON SCREEN. (Public appearances are a separate step; don't do those.)

Titles to cover, best documented first (from step 1; the articles listed are a starting point, not the limit):
- The Devil Wears Prada 2 (slug "the-devil-wears-prada-2"; 2026, film, 20th Century Studios), costume design Molly Rogers; coverage medium; articles: https://www.hellomagazine.com/celebrities/897632/exclusive-shoppers-fought-the-devil-wears-prada-2s-costumes/ , https://www.wmagazine.com/culture/the-devil-wears-prada-2-fashion-easter-eggs-designers-cameos-references , https://www.tatlerasia.com/style/fashion/devil-wears-prada-2-easter-eggs , https://www.nbcnewyork.com/entertainment/entertainment-news/devil-wears-prada-dolce-gabbana-runway-show-movie-sequel/6397170/ , https://www.dazeddigital.com/fashion/article/70154/1/the-devil-wears-prada-2-costume-designer-molly-rogers-interview-anna-wintour
- Only Murders in the Building (slug "only-murders-in-the-building"; 2021–, series, Hulu), costume design Dana Covarrubias; coverage low; articles: https://ca.news.yahoo.com/surprising-broadway-stories-behind-best-184252815.html
- The Prom (slug "the-prom"; 2020, film, Netflix), costume design Lou Eyrich; coverage low; articles: https://www.refinery29.com/en-us/2020/12/10217850/the-prom-costumes-bright-colors-sequins-fashion-broadway , https://www.marieclaire.com.au/life/the-prom-netflix-costumes-facts/
- Big Little Lies (slug "big-little-lies"; 2017–2019, series, HBO), costume design Alix Friedberg; coverage low; articles: https://www.bustle.com/p/how-the-big-little-lies-fashion-in-season-2-reflects-the-inner-turmoil-of-the-monterey-five-according-to-the-shows-costume-designer-18162122 , https://www.harpersbazaararabia.com/culture/the-best-costumes-from-big-little-lies-season-two-so-far

Slugs of titles already on the site (reuse them exactly): anyone-but-you, beetlejuice-beetlejuice, big-little-lies, blonde, challengers, emily-in-paris, euphoria, friends, his-and-hers, legally-blonde, malcolm-and-marie, murder-mystery-2, no-time-to-die, nobody-wants-this, obsession, only-murders-in-the-building, spider-man-homecoming, the-devil-wears-prada-2, the-drama, the-housemaid, the-idea-of-you, the-morning-show, the-white-lotus, wednesday

Already on the site for this person (don't repeat these pieces; adding new pieces to these episodes is fine):
- Nothing yet.

For each title, find every piece someone credible has identified, scene by scene or episode by episode, and where to buy it. Aim for as many well-sourced, buyable pieces as exist; there is no cap. Work through the titles in order and finish the best-documented ones fully before moving on. For a series, give season and episode only when the source states them or names the episode; otherwise null, and say what the source says in the scene ("in season 2").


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
Don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it. A block applies to every tool you have: don't open the same site through a second fetch tool, a different User-Agent or a cached copy after it has refused you.
No personal-life content: no relationships, family, health or home life, and nothing from private moments (paparazzi shots of the person at home, with family or with a partner). Public appearances only: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, and street style while working (on the way to a show taping or an event).

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/meryl-streep/on_screen.json in exactly this shape:
{
  "titles": [{"slug": "title-slug", "title": "Title", "type": "series", "years": "2024–", "network": "Netflix", "costume_designers": ["Name"], "costume_source": "https://..."}],
  "looks": [{
    "celeb": "meryl-streep", "title": "title-slug", "character": "Character name",
    "season": 1, "episode": 3, "episode_title": "Episode title", "scene": "One line on when the outfit is worn, no spoilers beyond the scene",
    "items": [{
      "category": "sweater", "brand": "Brand", "name": "Product name", "color": "Color",
      "price": "$298 (Oct 2025)", "product_url": "https://... or null", "alt_urls": ["https://..."],
      "status": "confirmed", "source": "https://...", "source_note": "Costume designer X to Vogue, Oct 2025"
    }]
  }]
}
Include a "titles" record for every title you use, even if it's already on the site. One look = one outfit in one scene; several looks can share an episode.
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/meryl-streep/on_screen_notes.md: sources used, sites that blocked you, pieces you left out and why, and anything doubtful.

Don't put any personal information about the operator in any request.

When done, reply in under 200 words: looks and pieces per title, pieces by status, how many have a product_url and how many also have alt_urls, and the best sources.
