Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. We build one person at a time. Accuracy is the whole point: nothing is published without a source. Today is 2026-12-13.

Person: Kaya Scodelario (slug "kaya-scodelario").

This is step 1 of 3 for this person: a profile, film and TV credits, and a map of where outfit identifications for this person exist. Don't collect individual pieces yet; the next steps do that, using your map.

Find:
1. Bio: 2–3 sentences about the person's career, written in your own words: breakthrough role, best-known work, major awards. No relationships, family, health or personal life. One source URL (Wikipedia is fine).
2. Credits: notable film and TV roles, newest first, up to 25. For each: title, year (a film's release year, or a series' run like "2019–" or "2017–2021"), type ("film" or "series"), role (character name), network or studio. Leave out voice roles, uncredited cameos and one-episode guest spots unless notable. One source URL for the list (a Wikipedia filmography page is ideal). Take each network or studio from a page you opened (the filmography or the title's own page), not from memory.
3. Stylists: who dresses the person for red carpets and public appearances, now and in 2025–2026. Name and a source URL for each. Stylists are a main source of off-screen identifications. Name a stylist only when a page you opened says so; a search snippet is not enough.
4. On-screen map (titles already on the site must keep their slugs: anyone-but-you, babygirl, beetlejuice-beetlejuice, big-little-lies, blonde, challengers, do-revenge, emily-in-paris, euphoria, friends, his-and-hers, legally-blonde, love-story, malcolm-and-marie, materialists, murder-mystery-2, no-time-to-die, nobody-wants-this, obsession, only-murders-in-the-building, running-point, spider-man-homecoming, the-devil-wears-prada-2, the-drama, the-housemaid, the-idea-of-you, the-morning-show, the-undoing, the-white-lotus, voicemails-for-isabelle, wednesday, yellowstone): for each credit from 2015 on with a modern-day wardrobe (skip period, fantasy and superhero costumes unless modern scenes are covered), how well is the wardrobe documented? Give the costume designer(s) with a source, and up to 8 article URLs that identify specific, named pieces worn on screen (the next step opens these directly, so more good links mean a better result). Articles must come from credible outlets (fashion magazines, entertainment news, costume designer interviews, the studio or brand); never fan blogs, ranking listicles that cite nothing, or outfit-ID sites (WornOnTV, Spotern, ShopYourTV, TheTake, Pinterest, Reddit). Rate coverage "high" (several articles naming many pieces), "medium", "low" or "none".
5. Off-screen map: up to 30 public appearances from 2024-01 to now where articles identify the specific pieces worn: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, street style while working. For each: date (YYYY-MM-DD if known), event, place, kind (one of: red carpet, premiere, press tour, award show, talk show, event, fashion show, street style, photo call), up to 3 article URLs from credible outlets (same rule as above), and "buyable": "likely" if the pieces are ready-to-wear a shopper could buy, "unlikely" if custom couture or archive. Favor appearances with likely-buyable pieces and lots of coverage.

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kaya-scodelario/profile.json in exactly this shape:
{
  "celebs": [{
    "slug": "kaya-scodelario", "name": "Kaya Scodelario", "department": "women",
    "bio": "...", "bio_source": "https://...",
    "credits": [{"title": "Title", "year": "2024–", "type": "series", "role": "Character", "network": "Netflix"}],
    "credits_source": "https://...",
    "stylists": [{"name": "Name", "source": "https://..."}]
  }],
  "on_screen_map": [{
    "title": "Title", "slug": "title-slug", "type": "series", "years": "2024–", "network": "Netflix",
    "costume_designers": ["Name"], "costume_source": "https://...",
    "coverage": "high", "articles": ["https://..."]
  }],
  "off_screen_map": [{
    "date": "2026-05-04", "event": "Met Gala 2026", "place": "New York", "kind": "red carpet",
    "articles": ["https://..."], "buyable": "likely"
  }]
}
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kaya-scodelario/profile_notes.md: sources used, sites that blocked you, anything doubtful.

Rules:
- Only cite pages you actually opened or saw in search results. Never invent a title, year, role, date or URL.
- Don't load amazon.com pages, and don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it.
- A Yahoo, AOL or MSN copy of another outlet's story is fine if it turns up directly in a search (record the original outlet in your notes). A copy found directly in a search is fine even if the outlet's own site blocks us. What's not allowed is going looking for a copy of a specific story after that story's own page refused you, or using one you come across afterwards.
- Known blocks (don't try them): wwd.com and Footwear News (402), instyle.com (402), parade.com (403), the Hollywood Reporter (bot paywall), Fashionista (403).
- No personal-life content, and nothing from private moments.
- Don't put any personal information about the operator in any request.

When done, reply in under 200 words: number of credits, the on-screen titles rated high or medium, the number of off-screen appearances found and how many are likely buyable, and the stylist(s).
