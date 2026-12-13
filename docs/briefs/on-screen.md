Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is {{TODAY}}.

Person: {{NAME}} (slug "{{SLUG}}"). This is step 2 of 3: the outfits worn ON SCREEN. (Public appearances are a separate step; don't do those.)

Titles to cover, best documented first (from step 1; the articles listed are a starting point, not the limit):
{{TITLES}}

Slugs of titles already on the site (reuse them exactly): {{SITE_TITLES}}

Already on the site for this person (don't repeat these pieces; adding new pieces to these episodes is fine):
{{EXISTING}}

For each title, find every piece someone credible has identified, scene by scene or episode by episode, and where to buy it. Aim for as many well-sourced, buyable pieces as exist; there is no cap. Work through the titles in order and finish the best-documented ones fully before moving on. For a series, give season and episode only when the source states them or names the episode; otherwise null, and say what the source says in the scene ("in season 2").


{{RULES}}

Write JSON to {{OUT}}/on_screen.json in exactly this shape:
{
  "titles": [{"slug": "title-slug", "title": "Title", "type": "series", "years": "2024–", "network": "Netflix", "costume_designers": ["Name"], "costume_source": "https://..."}],
  "looks": [{
    "celeb": "{{SLUG}}", "title": "title-slug", "character": "Character name",
    "season": 1, "episode": 3, "episode_title": "Episode title", "scene": "One line on when the outfit is worn, no spoilers beyond the scene",
    "items": [{
      "category": "sweater", "brand": "Brand", "name": "Product name", "color": "Color",
      "price": "$298 (Oct 2025)", "product_url": "https://... or null", "alt_urls": ["https://..."],
      "status": "confirmed", "source": "https://...", "source_note": "Costume designer X to Vogue, Oct 2025",
      "source_quote": "The source's own sentence naming the piece, copied exactly", "source_where": "text", "sourced_on": "{{TODAY}}", "original_publisher": null
    }]
  }]
}
Include a "titles" record for every title you use, even if it's already on the site. One look = one outfit in one scene; several looks can share an episode.
Also write {{OUT}}/on_screen_notes.md: sources used, sites that blocked you, pieces you left out and why, and anything doubtful.

Don't put any personal information about the operator in any request.

When done, reply in under 200 words: looks and pieces per title, pieces by status, how many have a product_url and how many also have alt_urls, and the best sources.
