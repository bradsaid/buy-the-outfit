Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Charlize Theron (slug "charlize-theron"). Stylists: Leslie Fremar.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Charlize_Theron_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-07-08|The Odyssey press tour, Paris (leaving her hotel)": The Odyssey press tour, Paris (leaving her hotel), Paris, 2026-07-08 (street style). Chloé pre-fall 2026 balloon-leg jeans with a cropped Chloé jacket trimmed in Guipure lace and platform heels. Pieces: Chloé Wide-Leg Jeans (Dusty Cobalt); Chloé Cropped jacket with Guipure lace trim (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/wide-leg-jeans-heels-outfit-charlize-theron-2026 , https://www.wmagazine.com/fashion/charlize-theron-no-pants-trend-baggy-jeans-the-odyssey
- key "A|2026-04-22|Apex press day (TODAY and SubwayTakes)": Apex press day (TODAY and SubwayTakes), New York, 2026-04-22 (press tour). All-white Bottega Veneta sweater and asymmetric miniskirt with a black coat, white leather brogues and a Fondant Small Veneta bag. Pieces: Bottega Veneta Gauzy sweater (White); Bottega Veneta Asymmetric miniskirt (White); Bottega Veneta Coat (Black); Bottega Veneta Small Veneta (Fondant); Bottega Veneta Leather Brogues (White). Sources: https://www.wmagazine.com/fashion/charlize-theron-apex-red-carpet-celebrity-style , https://www.whowhatwear.com/fashion/shoes/hm-jazz-shoe-trend-2026 , https://www.whowhatwear.com/fashion/celebrity-style/soft-oxford-flat-shoe-trend-charlize-theron
- key "A|2026-01-15|Palm Royale season 2 finale event": Palm Royale season 2 finale event, Los Angeles, 2026-01-15 (red carpet). Boxy Givenchy graphic tee with low-slung Stella McCartney pinstripe trousers and white Stella McCartney trainers. Pieces: Givenchy Boxy-cut tee; Stella McCartney Trousers (Pinstripe); Stella McCartney Trainers (White). Sources: https://www.womanandhome.com/fashion/fashion-news/charlize-theron-pinstripe-trouser-graphic-tee/
- key "A|2025-06-24|Late Night with Seth Meyers": Late Night with Seth Meyers, New York, 2025-06-24 (talk show). Navy Chloé sweater over a paisley jacquard Chloé mini skirt with red patent Chloé Janis Mary Jane pumps. Pieces: Chloé Sweater (Navy); Chloé Paisley jacquard mini skirt (Multicolor paisley); Chloé Janis Pump (Earthy Red). Sources: https://www.whowhatwear.com/fashion/celebrity-style/block-heel-shoe-trend-charlize-theron , https://www.thezoereport.com/culture/charlize-theron-new-york-outfits
- key "A|2025-06-24|The View": The View, New York, 2025-06-24 (talk show). Head-to-toe Bottega Veneta: a khaki trench-style shirt tucked into white wide-leg trousers, a burgundy Large Andiamo bag and black Blink mules. Pieces: Bottega Veneta Trench-style shirt (Khaki); Bottega Veneta Wide-leg pants (White); Bottega Veneta Large Andiamo (Burgundy); Bottega Veneta Blink Mule (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/loose-white-pant-trend-charlize-theron , https://www.aol.com/articles/charlize-therons-style-streak-masterclass-163400963.html

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/charlize-theron/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/charlize-theron/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/charlize-theron/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
