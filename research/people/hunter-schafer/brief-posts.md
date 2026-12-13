Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Hunter Schafer (slug "hunter-schafer"). Stylists: Dara Allen.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Hunter_Schafer_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-11|Blade Runner 2099 press tour": Blade Runner 2099 press tour, 2026-11 (press tour). Storm-gray Colleen Allen fall 2026 wool skirt set with a sewn-in scarf at the neck, worn with tonal Manolo Blahnik pumps. Pieces: Colleen Allen Skirt set (Storm gray); Manolo Blahnik Pumps (Gray). Sources: https://www.wmagazine.com/fashion/colleen-allen-scarf-suit-hunter-schafer-sarah-pidgeon
- key "A|2026-05-04|Met Gala 2026, Saint Laurent after-party": Met Gala 2026, Saint Laurent after-party, People's Bar, New York, 2026-05-04 (event). Custom Steve O Smith mini dress with Prada's Wish Pouch. Pieces: Prada Wish Pouch; Steve O Smith Mini dress. Sources: https://www.whowhatwear.com/fashion/luxury/prada-wish-pouch-summer-2026 , https://www.marieclaire.com/fashion/celebrity-style/best-met-gala-after-party-looks-2026/
- key "A|2024-04-16|Challengers Los Angeles premiere after-party": Challengers Los Angeles premiere after-party, Funke, Beverly Hills, 2024-04-16 (event). Relaxed black suit with Prada's moss-green satin pumps from the spring 2024 show and a mini gray Galleria bag. Pieces: Prada Modellerie Pointed Toe Pump (Moss green); Prada Mini Galleria bag (Gray). Sources: https://www.whowhatwear.com/fashion/celebrity-style/hunter-schafer-satin-prada-heels
- key "A|2024-03-27|The Hollywood Reporter Power Stylists event 2024": The Hollywood Reporter Power Stylists event 2024, Sunset Tower Hotel, Los Angeles, 2024-03-27 (event). Black Maison Margiela Tabi patent heels. Pieces: Maison Margiela Tabi Patent heels (Black). Sources: https://www.yahoo.com/lifestyle/hunter-schafer-models-maison-margiela-204710881.html
- key "L|euphoria|2|4|Jules Vaughn|At the gas station picking up drinks, in an oversized hand-painted Utopia shirt and a beaded necklace": Euphoria S2E4, as Jules Vaughn: At the gas station picking up drinks, in an oversized hand-painted Utopia shirt and a beaded necklace. Pieces: Polite Worldwide Utopia Hand-painted Shirt (Cream with hand-painted mountain sunset print); Marland Backus Beaded necklace. Sources: https://www.politeworldwide.com/products/utopia-hand-painted-shirt , https://www.nylon.com/fashion/euphoria-season-2-outfits-episode-4
- key "L|euphoria|2|3|Jules Vaughn|Jules in baggy pants and a graphic sweatshirt with chunky black and pink skate shoes": Euphoria S2E3, as Jules Vaughn: Jules in baggy pants and a graphic sweatshirt with chunky black and pink skate shoes. Pieces: DC Shoes Court Graffik Shoes (Black and pink). Sources: https://www.thepinknews.com/2022/01/31/euphoria-hunter-schafer-outfits/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/hunter-schafer/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/hunter-schafer/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/hunter-schafer/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
