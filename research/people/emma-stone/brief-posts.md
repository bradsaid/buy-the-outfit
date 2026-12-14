Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Emma Stone (slug "emma-stone"). Stylists: Petra Flannery.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Emma_Stone_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-05-20|Louis Vuitton Cruise 2027 show": Louis Vuitton Cruise 2027 show, New York, 2026-05-20 (fashion show). Black cardigan and trousers with a Louis Vuitton trunk-inspired bag. Pieces: Louis Vuitton Trunk PM. Sources: https://www.marieclaire.com/fashion/celebrity-style/emma-stone-louis-vuitton-cruise-2027-fashion-show-cardigan-set/
- key "A|2026-01-11|Golden Globes after-parties": Golden Globes after-parties, Los Angeles, 2026-01-11 (event). White cardigan and butter yellow skirt with a Louis Vuitton Pochette Métis bag. Pieces: Louis Vuitton Pochette Métis Bag. Sources: https://www.marieclaire.com/fashion/celebrity-style/best-golden-globes-after-party-2026-looks/
- key "A|2026-01-08|Louis Vuitton pre-Golden Globes dinner": Louis Vuitton pre-Golden Globes dinner, Beverly Hills, 2026-01-08 (event). White separates and a scarf coat with a monogram Alma Trunk PM. Pieces: Louis Vuitton Alma Trunk PM (Brown monogram). Sources: https://www.marieclaire.com/fashion/celebrity-style/emma-stone-louis-vuitton-monogram-bag/
- key "A|2025-10-22|The Late Show with Stephen Colbert": The Late Show with Stephen Colbert, New York, 2025-10-22 (talk show). Vintage green Donna Karan separates with black Manolo Blahnik Susa mules. Pieces: Manolo Blahnik Susa mules (Black). Sources: https://www.vogue.com/article/emma-stone-recreates-gwyneth-paltrow-great-expectations
- key "A|2025-10-20|Good Morning America": Good Morning America, New York, 2025-10-20 (talk show). Zest Khaite Davin sweater, ivory lace-trimmed skirt, beige trench and brown mesh heels. Pieces: Khaite Davin (Zest); Maria McManus Lace-trimmed slip skirt (Ivory); Gia Studios Trench (Beige); Aquazzura Love Affair heels (Chocolate brown). Sources: https://www.marieclaire.com/fashion/celebrity-style/emma-stone-mesh-heels-louis-vuitton-bag/ , https://www.harpersbazaar.com/uk/fashion/a69104772/emma-stone-trench-coat-outfit-autumn/
- key "A|2025-10-20|SiriusXM Town Hall for Bugonia": SiriusXM Town Hall for Bugonia, New York, 2025-10-20 (press tour). Brown suede Khaite Sue jacket and coordinating Loxley skirt. Pieces: Khaite Sue jacket (Toffee); Khaite Loxley skirt (Toffee). Sources: https://www.harpersbazaar.com/uk/fashion/a69104772/emma-stone-trench-coat-outfit-autumn/
- key "A|2025-08-28|Bugonia photocall at Venice Film Festival": Bugonia photocall at Venice Film Festival, Venice, 2025-08-28 (photo call). Black Louis Vuitton dress with an Express PM leather handbag. Pieces: Louis Vuitton Express PM. Sources: https://www.harpersbazaar.com/celebrity/latest/a65921134/emma-stone-venice-film-festival-bugonia-little-black-dress/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emma-stone/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emma-stone/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emma-stone/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
