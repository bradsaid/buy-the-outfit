Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Simone Ashley (slug "simone-ashley"). Stylists: Rebecca Corbin-Murray.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Simone_Ashley_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-05-13|Cannes Film Festival 2026, arrival at Hôtel Martinez": Cannes Film Festival 2026, arrival at Hôtel Martinez, Cannes, 2026-05-13 (street style). White Toteme knit mini dress and satin trench coat with black Toteme satin slingback Mary Janes and a Tod's T Timeless bag. Pieces: Toteme Slingback Satin Mary Janes (Black); Toteme Scoop-neck crinkled knit mini dress (White); Toteme Satin trench coat (White); Tod's T Timeless bag. Sources: https://www.marieclaire.com/fashion/celebrity-style/slingback-mary-janes-trend-simone-ashley-cannes-film-festival-2026/ , https://www.hellomagazine.com/hfm/fashion-trends/900853/cannes-film-festival-2026-best-dressed/
- key "A|2026-04-29|The Devil Wears Prada 2 press day, New York": The Devil Wears Prada 2 press day, New York, New York, 2026-04-29 (press tour). Gauchere Fall/Winter 2026 patchwork halter top with black leather pants, Gianvito Rossi pumps and a black Antonio Marras Caragol bag. Pieces: Gauchere Patchwork top (Black, white and mustard); Antonio Marras Caragol Bag (Black); Gianvito Rossi Pumps (Black). Sources: https://www.yahoo.com/entertainment/celebrity/articles/simone-ashley-champions-two-under-184406220.html
- key "A|2024-06-12|Bridgerton season 3 part 2 screening, London": Bridgerton season 3 part 2 screening, London, London, 2024-06-12 (premiere). Blush Del Core Fall/Winter 2024 sheer gown with an exposed bra bustier, Louboutin Rosalie sandals and Suzanne Kalan diamonds. Pieces: Del Core Sheer gown with exposed bra bustier top (Blush); Christian Louboutin Rosalie sandals (Blush); Suzanne Kalan Platinum diamond drop earrings (Platinum); Suzanne Kalan Platinum diamond band (Platinum). Sources: https://bustle.com/style/simone-ashley-exposed-bra-outfit-bridgerton-premiere
- key "A|2024-05-25|Cannes Film Festival 2024 closing ceremony": Cannes Film Festival 2024 closing ceremony, Cannes, 2024-05-25 (red carpet). Ruched black Stella McCartney dress with a long train, black suede Jimmy Choo Romy pumps and Chaumet jewelry. Pieces: Stella McCartney Ruched dress with long train (Black); Jimmy Choo Romy pumps (Black suede). Sources: https://www.yahoo.com/entertainment/simone-ashley-goes-dark-black-175659293.html
- key "A|2024-05-13|Good Morning America (Bridgerton season 3 press)": Good Morning America (Bridgerton season 3 press), New York, 2024-05-13 (talk show). Red trompe l'oeil Jacquemus Spring/Summer 2024 shirt with an embossed leather skirt, red slingback pumps and gold Missoma Ripple earrings. Pieces: Jacquemus Trompe l'oeil shirt (Red); Missoma Ripple Oversized Stud Earrings (Gold). Sources: https://www.marieclaire.com/fashion/simone-ashley-bridgerton-four-outfit-changes/ , https://hellomagazine.com/hfm/fashion-trends/709069/phoebe-dynevor-just-wore-these-affordable-editor-approved-earrings

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/simone-ashley/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/simone-ashley/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/simone-ashley/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
