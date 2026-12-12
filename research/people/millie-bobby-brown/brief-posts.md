Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Millie Bobby Brown (slug "millie-bobby-brown"). Stylists: Ryan Young.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Millie_Bobby_Brown_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-07-09|Blooms by Play-Doh launch": Blooms by Play-Doh launch, New York, 2026-07-09 (event). Donde Esteban off-the-shoulder floral silk chiffon gown with Schutz jelly thong wedge sandals. Pieces: Donde Esteban Flores Silk Chiffon Long Dress (Cream floral); Schutz Roslyn Wedge Sandals (Sugar White). Sources: https://wwd.com/footwear-news/shoe-trends/millie-bobby-brown-thong-wedge-sandals-1239062674/
- key "A|2026-06-25|Enola Holmes 3 world premiere after-party": Enola Holmes 3 world premiere after-party, New York, 2026-06-25 (event). Sheer nude Mirror Palais lace-appliqué top and skirt set with Studio Amelia strappy heels and an Epona Valley head scarf. Pieces: Mirror Palais Amantes Long Sleeve Top (Caramelo); Mirror Palais Amantes Lady Length Skirt (Caramelo); Studio Amelia Wishbone 90 Heel (Beige); Epona Valley Head scarf (Floral). Sources: https://www.marieclaire.com/fashion/celebrity-style/millie-bobby-brown-enola-holmes-3-after-party-naked-skirt-set/ , https://www.eonline.com/news/1433392/millie-bobby-brown-wears-daring-sheer-fashion-to-enola-holmes-3-party
- key "A|2025-12-07|The Tonight Show Starring Jimmy Fallon": The Tonight Show Starring Jimmy Fallon, New York, 2025-12-07 (talk show). Sheer black Manière De Voir pointelle knit jumpsuit with a belt, worn over black boy shorts with pointed black heels. Pieces: Manière De Voir Martine Pointelle Knit Bardot Jumpsuit with Belt (Black). Sources: https://www.harpersbazaar.com/celebrity/latest/a69675798/millie-bobby-brown-pointelle-catsuit-naked-dressing-streak-lily-allen/
- key "A|2025-11-11|Florence by Mills Stay Plush launch party": Florence by Mills Stay Plush launch party, Los Angeles, 2025-11-11 (event). Crimson Tiger Mist floral mini slip dress with silver peep-toe heels and a long black coat. Pieces: Tiger Mist Octavia Dress (Cherry Red). Sources: https://www.hellomagazine.com/hfm/fashion-trends/867085/millie-bobby-brown-red-hair-mini-dress-beauty-event

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/millie-bobby-brown/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/millie-bobby-brown/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/millie-bobby-brown/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
