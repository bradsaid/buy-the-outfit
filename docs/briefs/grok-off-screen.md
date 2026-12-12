I'm building a fashion site that lists what actors wore at public appearances, with a source for every identification and a link to buy each piece. Accuracy is the whole point. Today is {{TODAY}}.

Please research {{NAME}}'s outfits at public appearances from {{SINCE}} to today, newest first: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, photo calls, and street style while working.

What I need for each appearance: the pieces that a credible source identified, and where each can be bought now. A look is worth including only if at least one piece is for sale right now. Press tours, talk shows, street style and daytime events are usually best, because they are ready-to-wear; a custom couture gown can't be bought, so skip looks where nothing can be.

Important: every URL you give will be opened and checked automatically. A source page must name the brand, a product page must be that product, and an Instagram post must show this outfit. Anything that fails is thrown away, and a made-up URL costs more than a blank one. So give only URLs you actually opened or saw in search results, and use null when you don't have one.

Already on file (don't repeat these):
{{EXISTING}}

{{RULES}}

Also, for each appearance, an Instagram post showing {{NAME}} in that outfit, if you can find one: the post by the person, their stylist, the brand, the event or an established publication (stylists usually post each look, captioned like "Name x Brand"). Never a fan, repost, outfit-ID, paparazzi or photo-agency account. Give the post's own URL (https://www.instagram.com/p/CODE/), or null.

X (Twitter) posts are fine as a source only from the brand, the stylist, the person, or an established outlet. Fan and outfit-ID accounts are not sources.

Answer with one JSON code block in exactly this shape, then a short "Notes" list: sources that blocked you, appearances you left out and why, and anything you're unsure of (uncertainty goes in the notes, never in the JSON fields).

```json
{
  "appearances": [{
    "celeb": "{{SLUG}}",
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
