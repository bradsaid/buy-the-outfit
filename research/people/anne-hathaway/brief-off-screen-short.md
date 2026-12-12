Research Anne Hathaway's public appearance outfits from 2024-01 to 2026-12-12 (newest first, up to 15 looks) for a celebrity fashion site. Public appearances only (premieres, red carpets, awards, press tours, talk shows, fashion shows, brand events, photo calls, working street style)—no personal life or private paparazzi shots.

Already on file (skip):
- Nothing yet.

Rules:
- Every URL will be auto-checked. Only include URLs you actually opened or saw in search results; otherwise use null. Never invent any detail. Don't bypass 403/429/paywalls—skip and note it.
- Credible sources only: stylist/costume designer, brand, studio, person, or established press (Vogue, ELLE, Harper's Bazaar, InStyle, Who What Wear, Glamour, Marie Claire, People, Us Weekly, E! News, WWD, THR, Variety, PopSugar, Today, Page Six Style, Footwear News). Official X/IG from those sources are OK. Never use fan/ID sites (WornOnTV, Spotern, ShopYourTV, TheTake, Pinterest, Reddit, fan IG).
- Include a look ONLY if at least 1 piece is for sale now (other pieces in that look may have product_url: null). Skip all-custom looks.
- product_url: live exact product page (same name + color) on brand site or major store, ONLY if a source names or links that exact product (never self-match descriptions). No Amazon, search, category, or "similar" pages. alt_urls: up to 2 more major stores (Nordstrom, Net-a-Porter, FWRD, Revolve, Shopbop, Saks, Bergdorf, Neiman Marcus, Ssense, Bloomingdale's, Mytheresa, Farfetch). If sold out everywhere: product_url: null (note "sold out" in Notes). If style is sold but worn color isn't: include URL + "color_sold_out": true.
- instagram: exact post URL (https://www.instagram.com/p/CODE/) by the person, stylist, brand, event, or established outlet showing this outfit, else null.
- status: confirmed (stylist/brand/studio/person) | identified (press) | custom | vintage.
- category: coat, jacket, blazer, suit, vest, sweater, cardigan, sweatshirt, shirt, polo, tee, top, pants, jeans, shorts, dress, skirt, jumpsuit, set, swimwear, shoes, boots, sneakers, bag, necklace, earrings, ring, bracelet, watch, jewelry, sunglasses, glasses, hat, belt, scarf, tie, gloves, tights, other.
- kind: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call.
- brand: as brand writes it (null for unnamed custom, never "Unknown"). name: exact product name, or short description using only the source's words. color: brand color or plain color (+ pattern if any). price: only from source text or brand page with month, e.g. "$1,280 (Oct 2025)" (never article shopping widgets), else null. Keep all JSON fields clean; put doubts in Notes.

Return one JSON block in this exact shape, then a short "Notes" list (blocked sites, skipped looks + why, doubts; end with "More available" if more exist):

{
  "appearances": [{
    "celeb": "anne-hathaway",
    "date": "YYYY-MM-DD or YYYY-MM",
    "event": "Event name",
    "place": "City",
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
      "source": "https://...",
      "source_note": "Stylist X on Instagram, via Vogue, Apr 2026"
    }]
  }]
}
