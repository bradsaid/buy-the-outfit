I'm building a fashion site that lists what actors wore at public appearances, with a source for every identification and a link to buy each piece. Accuracy is the whole point. Today is 2026-12-12.

Please research Anne Hathaway's outfits at public appearances from 2024-01 to today, newest first: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, photo calls, and street style while working.

What I need for each appearance: the pieces that a credible source identified, and where each can be bought now. A look is worth including only if at least one piece is for sale right now. Press tours, talk shows, street style and daytime events are usually best, because they are ready-to-wear; a custom couture gown can't be bought, so skip looks where nothing can be.

Important: every URL you give will be opened and checked automatically. A source page must name the brand, a product page must be that product, and an Instagram post must show this outfit. Anything that fails is thrown away, and a made-up URL costs more than a blank one. So give only URLs you actually opened or saw in search results, and use null when you don't have one.

Already on file (don't repeat these):
- Nothing yet.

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

Also, for each appearance, an Instagram post showing Anne Hathaway in that outfit, if you can find one: the post by the person, their stylist, the brand, the event or an established publication (stylists usually post each look, captioned like "Name x Brand"). Never a fan, repost, outfit-ID, paparazzi or photo-agency account. Give the post's own URL (https://www.instagram.com/p/CODE/), or null.

X (Twitter) posts are fine as a source only from the brand, the stylist, the person, or an established outlet. Fan and outfit-ID accounts are not sources.

Answer with one JSON code block in exactly this shape, then a short "Notes" list: sources that blocked you, appearances you left out and why, and anything you're unsure of (uncertainty goes in the notes, never in the JSON fields).

```json
{
  "appearances": [{
    "celeb": "anne-hathaway",
    "date": "2026-04-16",
    "event": "Challengers premiere",
    "place": "Los Angeles",
    "kind": "premiere",
    "summary": "One plain line describing the look",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "items": [{
      "category": "dress",
      "brand": "Brand",
      "name": "Product name",
      "color": "Color",
      "price": "$1,290 (Apr 2026) or null",
      "product_url": "https://... or null",
      "alt_urls": ["https://..."],
      "status": "confirmed",
      "source": "https://... the article or post that identifies it",
      "source_note": "Stylist X on Instagram, via Vogue, Apr 2026"
    }]
  }]
}
```

kind is one of: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call. Use the event's own name ("Met Gala 2026", "The Tonight Show Starring Jimmy Fallon", "Wicked press tour, London"). Date as YYYY-MM-DD, or YYYY-MM if the day isn't known. One appearance is one outfit; if the person changed outfits at one event, list each separately with a distinguishing event name.

Give up to 15 appearances. If there are more good ones, end the notes with "More available" and I'll ask you to continue.
