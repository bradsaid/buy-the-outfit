Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Mckenna Grace (slug "mckenna-grace"). Stylists: Molly Dickson, Sarah Slutsky.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Mckenna_Grace_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-11-10|Sunrise on the Reaping press tour, Los Angeles dinner": Sunrise on the Reaping press tour, Los Angeles dinner, Los Angeles, 2026-11-10 (event). Sheer black Annie's Ibiza mini dress with embellishments and a matching choker. Pieces: Annie's Ibiza Romantic mini dress (Black). Sources: https://www.cinemablend.com/movies/mckenna-grace-proved-sheer-little-black-dress-trends-go-together-hunger-games-sunrise-on-the-reaping
- key "A|2026-11|Formula 1 Las Vegas Grand Prix 2026": Formula 1 Las Vegas Grand Prix 2026, Las Vegas, 2026-11 (event). Helsa Little Teacup Dress with a structured corset and back cut-outs, semi-sheer socks and peep-toe platform pumps. Pieces: Helsa The Little Teacup Dress (Black). Sources: https://www.marieclaire.com/fashion/celebrity-style/formula-1-las-vegas-grand-prix-best-dressed-celebrities-2026/
- key "A|2026-10-26|Today": Today, New York, 2026-10-26 (talk show). Aqua vintage Betsey Johnson puff-sleeve minidress with Betsey Johnson Briar floral slingback pumps. Pieces: Betsey Johnson Minidress (Aqua); Betsey Johnson Briar slingback pumps (Pink Multi). Sources: https://www.aol.com/articles/mckenna-grace-sunrise-reaping-press-143755000.html , https://www.yahoo.com/entertainment/celebrity/articles/mckenna-grace-continues-her-hunger-180456043.html
- key "A|2026-10-26|Sunrise on the Reaping press tour, Madison Square Park": Sunrise on the Reaping press tour, Madison Square Park, New York, 2026-10-26 (street style). White Betsey Johnson spring 2011 high-low dress with black Aldo Carah heels, an Aldo Silvaax bag and a red scarf. Pieces: Betsey Johnson Spring 2011 dress (White); Aldo Carah heels (Black); Aldo Silvaax bag (Black). Sources: https://www.yahoo.com/entertainment/celebrity/articles/mckenna-grace-adds-120-aldo-150116475.html
- key "A|2026-10-23|Sunrise on the Reaping press tour, Midtown Manhattan": Sunrise on the Reaping press tour, Midtown Manhattan, New York, 2026-10-23 (street style). Archival Gucci sheer sequin midi dress in red, blue and gold geometric patterns with gold Larroudé x Nicolò B. Nana sandals. Pieces: Gucci Sequin midi dress (Red, blue and gold geometric); Larroudé Larroudé x Nicolò B. Nana Sandal (Gold Specchio). Sources: https://www.yahoo.com/entertainment/celebrity/articles/mckenna-grace-coordinates-gold-pairing-230124850.html
- key "A|2026-10-09|Sunrise on the Reaping press tour, New York street style": Sunrise on the Reaping press tour, New York street style, New York, 2026-10-09 (street style). Butter-yellow Asta Resort micro minidress with white Miu Miu platform sandals and a mini yellow Oscar de la Renta tote. Pieces: Asta Resort Micro minidress (Butter yellow); Miu Miu Platform Leather Sandals (White); Oscar de la Renta Mini tote (Yellow). Sources: https://www.tatlerasia.com/style/fashion/mckenna-grace-the-hunger-games-fashion , https://www.yahoo.com/entertainment/celebrity/articles/mckenna-grace-struts-nyc-miu-210926518.html
- key "A|2026-05-03|Formula 1 Miami Grand Prix 2026": Formula 1 Miami Grand Prix 2026, Miami, 2026-05-03 (event). Muted green Cult Gaia mini dress with floral cut-outs and a lavender Kate Spade New York Loop Glazed Crossbody bag. Pieces: Cult Gaia Mini dress (Muted green); Kate Spade New York Loop Glazed Crossbody Bag (Lavender). Sources: https://www.marieclaire.com/fashion/celebrity-style/formula-1-miami-grand-prix-best-dressed-2026/
- key "A|2026-05|Celebrity Friends for F1 Miami Grand Prix Qualifying Race, hosted by Raising Cane's": Celebrity Friends for F1 Miami Grand Prix Qualifying Race, hosted by Raising Cane's, Miami, 2026-05 (event). White vest crop top with a matching asymmetrical skirt, chunky heeled sandals and a light purple Kate Spade New York Loop Glazed Crossbody bag. Pieces: Kate Spade New York Loop Glazed Crossbody Bag (Light purple). Sources: https://www.marieclaire.com/fashion/celebrity-style/formula-1-miami-grand-prix-best-dressed-2026/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/mckenna-grace/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/mckenna-grace/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/mckenna-grace/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
