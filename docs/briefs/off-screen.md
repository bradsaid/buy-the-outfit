Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is {{TODAY}}.

Person: {{NAME}} (slug "{{SLUG}}"). This is step 3 of 3: outfits worn OFF SCREEN at public appearances. (Another researcher is doing on-screen outfits at the same time; don't do those.)

Stylists (identifications often come from them or their posts): {{STYLISTS}}

Appearances found in step 1 (a starting point, not the limit; find more, newest first):
{{APPEARANCES}}

Already on the site for this person (don't repeat these):
{{EXISTING}}

Work newest first, from now back to {{SINCE}}. For each appearance, find the pieces someone credible identified and where to buy each one. Prioritize appearances with buyable ready-to-wear pieces (press tours, talk shows, street style, daytime events and many premieres) over custom couture gowns that can't be bought; a red carpet look is worth recording only if at least one piece (shoes, jewelry, bag, the dress itself) is for sale. Aim for as many well-sourced, buyable appearances as exist; there is no cap.

Repairs: these pieces are already on the site but can't be promoted yet, because we have no store page we could check (most small brand stores refuse scripts, so we can't confirm the page or get its photo). For each, look for the same exact piece (same name and color) for sale at other stores, especially large ones, and give up to 3 store URLs. Skip any you can't find; never substitute a different piece.
Format: brand | name | color | where worn | problem
{{REPAIRS}}

{{RULES}}

Write JSON to {{OUT}}/off_screen.json in exactly this shape:
{
  "appearances": [{
    "celeb": "{{SLUG}}", "date": "2026-04-16", "event": "Challengers premiere", "place": "Los Angeles", "kind": "premiere",
    "summary": "One plain line describing the look",
    "items": [{
      "category": "dress", "brand": "Brand", "name": "Product name", "color": "Color",
      "price": "$1,290 (Apr 2026)", "product_url": "https://... or null", "alt_urls": ["https://..."],
      "status": "confirmed", "source": "https://...", "source_note": "Stylist X on Instagram, via Vogue, Apr 2026"
    }]
  }],
  "repairs": [{"brand": "Brand", "name": "Product name as listed above", "alt_urls": ["https://..."]}]
}
kind is one of: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call. Use the event's own name ("Met Gala 2026", "The Tonight Show Starring Jimmy Fallon", "Wicked press tour, London"). Date as YYYY-MM-DD, or YYYY-MM if the day isn't known. One appearance = one outfit; if the person changed outfits at one event, record each as its own appearance with a distinguishing event name ("Cannes 2026, Chopard dinner").
Also write {{OUT}}/off_screen_notes.md: sources used, sites that blocked you, appearances you left out and why (e.g. "all custom couture"), and anything doubtful.

Don't put any personal information about the operator in any request.

When done, reply in under 200 words: appearances and pieces found, pieces by status, how many have a product_url and how many also have alt_urls, and the best sources.
