Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Sadie Sink (slug "sadie-sink"). Stylists: Molly Dickson.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Sadie_Sink_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-07-29|The Tonight Show Starring Jimmy Fallon": The Tonight Show Starring Jimmy Fallon, New York, 2026-07-29 (talk show). White Givenchy Sliced long dress in crepe cady with Givenchy Boudoir bow mules. Pieces: Givenchy Sliced long dress in crepe cady (Ivory); Givenchy Boudoir heeled mules in nappa leather with bow (Ivory). Sources: https://wwd.com/footwear-news/shoe-trends/sadie-sink-givenchy-boudoir-bow-sandals-fallon-1239087804/
- key "A|2026-04|Romeo & Juliet, leaving the Harold Pinter Theatre": Romeo & Juliet, leaving the Harold Pinter Theatre, London, 2026-04 (street style). Brown Prada shirt jacket over a white tank with light-wash bootcut jeans, black Prada loafers and a burgundy Paloma Wool bag. Pieces: Prada Gabardine Shirt Jacket (Brown); Prada Chocolate Brushed Leather Loafers (Black); Paloma Wool Soft Caye Bag (Burgundy). Sources: https://www.whowhatwear.com/fashion/celebrity-style/light-wash-bootcut-jeans-trend-sadie-sink
- key "A|2026-02-22|BAFTA Film Awards 2026": BAFTA Film Awards 2026, London, 2026-02-22 (award show). Custom green strapless satin Prada dress with silver Prada sandals and Bvlgari diamonds. Pieces: Prada Strapless satin dress (Green); Prada Metallic Leather High-heeled Sandals (Silver). Sources: https://wwd.com/footwear-news/shoe-trends/sadie-sink-prada-pointed-toe-shoes-2026-baftas-1238621275/
- key "A|2026-01-07|Live with Kelly and Mark": Live with Kelly and Mark, New York, 2026-01-07 (talk show). Dark gray sleeveless silk shift dress with red Prada patent leather slingback pumps. Pieces: Prada Patent Leather Slingback Pumps (Red). Sources: https://wwd.com/footwear-news/shoe-trends/sadie-sink-prada-slingbacks-red-live-with-kelly-and-mark-1238440500/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sadie-sink/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sadie-sink/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sadie-sink/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
