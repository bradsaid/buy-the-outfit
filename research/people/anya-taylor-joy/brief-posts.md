Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Anya Taylor-Joy (slug "anya-taylor-joy"). Stylists: Law Roach, Ryan Hastings.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Anya_Taylor-Joy_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-12-07|Dune: Part Three Paris premiere": Dune: Part Three Paris premiere, Le Grand Rex, Paris, 2026-12-07 (premiere). Custom sheer white Robert Wun gown embroidered with red crystals, with Jimmy Choo Moza platform sandals. Pieces: Jimmy Choo Moza Platform Sandals (Red); Robert Wun Sheer sleeveless dress (White with red crystals). Sources: https://www.yahoo.com/entertainment/celebrity/fashion/articles/understated-shoes-anya-taylor-joy-222711163.html
- key "A|2025-02-04|The Gorge press day, New York (Celine Brompton set)": The Gorge press day, New York (Celine Brompton set), New York, 2025-02-04 (press tour). Gray Celine Brompton jacket in wool cloth with white trim and a matching skirt. Pieces: Celine Brompton jacket in wool cloth (Medium Grey); Celine Coordinated skirt (Gray). Sources: https://au.lifestyle.yahoo.com/anya-taylor-joy-gorge-promo-144535578.html
- key "A|2024-05-14|Cannes Film Festival 2024, Furiosa press day": Cannes Film Festival 2024, Furiosa press day, Cannes, 2024-05-14 (press tour). Sheer strapless white Jacquemus bustier gown with a flat-brimmed Jacquemus straw hat and white Aquazzura heels. Pieces: Jacquemus Strapless bustier gown (White); Jacquemus Le Chapeau (Straw with black ribbon); Aquazzura Heels (White). Sources: https://www.wmagazine.com/fashion/anya-taylor-joy-sheer-white-dress-cannes , https://www.marieclaire.com/fashion/anya-taylor-joy-cannes-sunhat-jacquemus-outfits/ , https://www.bustle.com/style/anya-taylor-joy-cannes-film-festival-outfits-eurocore
- key "A|2024-05-13|Cannes Film Festival 2024 arrival, Hôtel Martinez": Cannes Film Festival 2024 arrival, Hôtel Martinez, Hôtel Martinez, Cannes, 2024-05-13 (street style). Orange strapless Atlein dress under Jacquemus's oversized Le Chapeau Bomba straw hat, with strappy Jimmy Choo heels and Oliver Peoples sunglasses. Pieces: Jacquemus Le Chapeau Bomba (Beige); Atlein Strapless dress (Coppery orange); Jimmy Choo Strappy heels (Light brown); Oliver Peoples Sunglasses. Sources: https://www.yahoo.com/lifestyle/anya-taylor-joy-astronomically-large-163500410.html , https://www.whowhatwear.com/anya-taylor-joy-cannes , https://www.bustle.com/style/anya-taylor-joy-cannes-film-festival-outfits-eurocore
- key "A|2024-05-02|Furiosa: A Mad Max Saga Australian premiere": Furiosa: A Mad Max Saga Australian premiere, State Theatre, Sydney, 2024-05-02 (premiere). Vintage Paco Rabanne spring 1996 couture chainmail dress with clear Aquazzura So Nude Plexi 105 sandals. Pieces: Aquazzura So Nude Plexi 105 Sandal (Silver); Paco Rabanne Chainmail dress (Silver and gold). Sources: https://sg.news.yahoo.com/anya-taylor-joy-pays-homage-154619342.html , https://www.wmagazine.com/fashion/anya-taylor-joy-chainmail-dress-furiosa-australia-premiere

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/anya-taylor-joy/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/anya-taylor-joy/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/anya-taylor-joy/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
