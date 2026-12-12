Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Inde Navarrette (slug "inde-navarrette"). Stylists: Enrique Melendez.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Inde_Navarrette_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-11-30|Gotham Awards 2026": Gotham Awards 2026, New York, 2026-11-30 (award show). Butter-yellow Alaïa gown with two thigh-high slits, David Yurman Starburst ring and drop earrings, and Stuart Weitzman shoes. Pieces: Alaïa Double-slit gown (Butter yellow); David Yurman Starburst Bypass Ring in Sterling Silver with 18K Yellow Gold and Diamonds, 24.6mm (Sterling silver and 18K yellow gold); David Yurman Starburst Drop Earrings in Sterling Silver with Diamonds, 25mm (Sterling silver); Stuart Weitzman Shoes. Sources: https://www.wmagazine.com/fashion/gotham-film-awards-2026-best-looks-red-carpet-dresses , https://www.thefashionspot.com/fashion-news/989089-inde-navarrette-plain-high-slit-dress-david-yurman-jewelry , https://www.hola.com/us-es/moda/20261201938437/de-zoe-saldana-a-inde-navarrette-las-mejor-vestidas-de-los-premios-gotham-2026/
- key "A|2026-11-02|Street style after hosting Saturday Night Live": Street style after hosting Saturday Night Live, New York, 2026-11-02 (street style). Black-and-white Adidas Adisignature windbreaker kept zipped under a charcoal coat, black track shorts, Jimmy Choo Scarlett 95 pumps and a Dior Cigale bag. Pieces: Adidas adiSignature Vista Wind Track Jacket (Black and white); Adidas Track shorts with white trim (Black); Jimmy Choo Scarlett 95 Pumps (Black patent); Dior Cigale Bag. Sources: https://www.marieclaire.com/fashion/celebrity-style/inde-navarrette-adidas-tracksuit-windbreaker-shorts-heels/
- key "A|2026-09-12|TIFF Road to the Golden Globes party": TIFF Road to the Golden Globes party, Toronto, 2026-09-12 (event). Tiffany & Co. jewelry: an Apollo pendant in gold and platinum, a platinum Bird on a Rock Wings wide ring and Elsa Peretti High Tide gold earrings. Pieces: Tiffany & Co. Elsa Peretti High Tide Earrings (Gold); Tiffany & Co. Bird on a Rock by Tiffany Wings Wide Ring (Platinum); Tiffany & Co. Apollo by Tiffany Pendant (Gold and platinum). Sources: https://www.complex.com/style/a/jaelaniturnerwilliams/inde-navarrette-tiffany-tiff-golden-globes-party
- key "A|2026-06-29|Marc Jacobs Spring 2027 show": Marc Jacobs Spring 2027 show, New York, 2026-06-29 (fashion show). Marc Jacobs Spring 2026 cherry-print denim jacket and wide-leg jeans over a black bandeau top, with a wine-red Marc Jacobs Scene bag. Pieces: Marc Jacobs Scene Small Shoulder Bag (Wine red); Marc Jacobs Denim jacket (Cherry print); Marc Jacobs Wide-leg jeans (Cherry print). Sources: https://www.wmagazine.com/fashion/inde-navarette-marc-jacobs-fashion-show-cherry
- key "L|obsession|-|-|Nikki Freeman|At a party at a friend's house with Bear": Obsession, as Nikki Freeman: At a party at a friend's house with Bear. Pieces: Princess Polly Cielo Mesh Halter Top (Red zebra). Sources: https://www.complex.com/style/a/tracewilliamcowen/obsession-nikki-halloween-costume

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
