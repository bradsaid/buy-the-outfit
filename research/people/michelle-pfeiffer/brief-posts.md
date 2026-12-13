Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Michelle Pfeiffer (slug "michelle-pfeiffer"). Stylists: Samantha McMillen.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Michelle_Pfeiffer_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-08-20|The Tonight Show Starring Jimmy Fallon": The Tonight Show Starring Jimmy Fallon, New York, 2026-08-20 (talk show). Raspberry Fforme Lola top and Cori skirt from the pre-spring 2027 collection, with reddish-brown Jimmy Choo heels. Pieces: Fforme Lola Top (Raspberry); Fforme Cori Skirt (Raspberry); Jimmy Choo Heels (Reddish-brown). Sources: https://www.wmagazine.com/fashion/michelle-pfeiffer-velvet-fforme-margots-got-money-troubles
- key "A|2026-04|SiriusXM Front Row, Margo's Got Money Troubles cast": SiriusXM Front Row, Margo's Got Money Troubles cast, 2026-04 (press tour). Silk Saint Laurent lavallière-collar blouse tucked into high-waisted navy trousers, with nude Manolo Blahnik pumps. Pieces: Saint Laurent Lavallière Blouse; Manolo Blahnik Pumps (Nude). Sources: https://www.harpersbazaar.com/celebrity/latest/a70952098/elle-fanning-pink-slouchy-silk-set-alberta-ferretti-fall-2026/
- key "A|2026-03-09|The Madison New York premiere": The Madison New York premiere, New York, 2026-03-09 (premiere). Tan belted Saint Laurent leather jacket over an olive A-line leather skirt by the same designer. Pieces: Saint Laurent Belted leather jacket (Tan); Saint Laurent A-line skirt (Olive). Sources: https://www.womanandhome.com/fashion/fashion-news/michelle-pfeiffer-double-leather-outfit/
- key "A|2026-03-03|Saint Laurent Fall/Winter 2026 show, Paris Fashion Week": Saint Laurent Fall/Winter 2026 show, Paris Fashion Week, Paris, 2026-03-03 (fashion show). Head-to-toe Saint Laurent: a black silk tailored suit with a slouchy blazer over a lace bra, and oil-green Guermantes patent slingback pumps. Pieces: Saint Laurent Guermantes Slingback Pumps (Oil green); Saint Laurent Silk tailored suit (Black). Sources: https://www.yahoo.com/entertainment/celebrity/articles/best-celebrity-shoes-paris-fashion-215244543.html , https://www.hellomagazine.com/us/887398/michelle-pfeiffer-stuns-in-silky-ensemble-as-she-approaches-birthday/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/michelle-pfeiffer/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/michelle-pfeiffer/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/michelle-pfeiffer/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
