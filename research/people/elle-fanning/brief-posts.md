Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Elle Fanning (slug "elle-fanning"). Stylists: Samantha McMillen.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Elle_Fanning_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-09-09|Coach Spring 2027 show, New York Fashion Week": Coach Spring 2027 show, New York Fashion Week, New York, 2026-09-09 (fashion show). Fuzzy Coach cheetah-print coat over a red leather skirt and pinstripe blouse, with a lacy Fleur du Mal bra, a black beret and a white star-studded Coach Tabby. Pieces: Coach Tabby (White); Coach Cheetah-print coat (Cheetah print); Coach Red leather skirt (Red); Coach Pinstripe blouse (Pinstripe); Coach Beret (Black); Fleur du Mal Lacy brassiere. Sources: https://www.bustle.com/style/coach-tabby-bag-gen-z-trend , https://www.wmagazine.com/fashion/elle-fanning-cheetah-print-coat-lingerie , https://www.marieclaire.com/fashion/celebrity-style/best-celebrity-looks-new-york-fashion-week-2026/
- key "A|2026-02-03|Apple TV press day, Margo's Got Money Troubles": Apple TV press day, Margo's Got Money Troubles, Los Angeles, 2026-02-03 (press tour). Oatmeal Vivienne Westwood Bea corset cardigan with the label's spring 2026 linen trousers and metallic Christian Louboutin heels. Pieces: Vivienne Westwood Bea Corset Cardigan (Oatmeal); Vivienne Westwood Linen trousers; Christian Louboutin Metallic heels (Metallic). Sources: https://www.wmagazine.com/fashion/elle-fanning-white-corset-cardigan-pants-los-angeles
- key "A|2025-11-11|Good Morning America (arrival)": Good Morning America (arrival), New York, 2025-11-11 (talk show). Bottega Veneta spring 2026 eggshell shoulder-padded coat and matching tapered trousers over a button-up shirt, with a chocolate-brown Bottega Veneta Small Veneta bag. Pieces: Bottega Veneta Small Veneta (Fondant); Bottega Veneta Shoulder-padded coat (Eggshell); Bottega Veneta Tapered trousers (Eggshell). Sources: https://www.whowhatwear.com/fashion/celebrity-style/all-ivory-outfit-elle-fanning , https://www.vogue.com/article/elle-fanning-louise-trotter-bottega-veneta
- key "A|2025-09-30|Sentimental Value premiere, 63rd New York Film Festival": Sentimental Value premiere, 63rd New York Film Festival, New York, 2025-09-30 (premiere). All-black The Row double-breasted suit over a Fleur du Mal satin bustier, with a black velvet ribbon choker. Pieces: Fleur du Mal Satin bustier (Black); The Row Double-breasted suit (Black). Sources: https://www.harpersbazaar.com/celebrity/latest/a68150768/elle-fanning-y2k-choker-suit-lingerie-new-york-film-festival/
- key "A|2025-05-21|Cannes Film Festival 2025, day look in custom Coach": Cannes Film Festival 2025, day look in custom Coach, Cannes, 2025-05-21 (street style). Custom aquamarine Coach silk chiffon drop-waist dress with a pastel-blue Coach Tabby and a pavé Cartier Baignoire watch. Pieces: Coach Tabby bag (Pastel blue); Coach Silk chiffon dress (Aquamarine blue); Cartier Baignoire Watch (Black). Sources: https://www.harpersbazaar.com/celebrity/latest/a64850343/elle-fanning-aqua-looks-2025-cannes-film-festival-red-carpet-photos/ , https://www.marieclaire.com/fashion/elle-fanning-kendall-jenner-cartier-watch-cannes-film-festival-2025/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/elle-fanning/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/elle-fanning/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/elle-fanning/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
