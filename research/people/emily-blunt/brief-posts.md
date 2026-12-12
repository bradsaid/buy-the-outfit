Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Emily Blunt (slug "emily-blunt"). Stylists: Jessica Paster.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Emily_Blunt_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-04-24|The Devil Wears Prada 2 UK photocall": The Devil Wears Prada 2 UK photocall, V&A South Kensington, London, 2026-04-24 (photo call). Michael Kors Fall 2026 black turtleneck and red floral-appliqué skirt with red Valentino Rockstud sandals. Pieces: Michael Kors Fitted turtleneck (Black); Michael Kors High-waisted skirt with floral appliqués (Red floral); Valentino Garavani Rockstud Kidskin Sandal 100mm (Red). Sources: https://wwd.com/footwear-news/shoe-trends/emily-blunt-valentino-rockstud-sandals-devil-wears-prada-2-1238929510/
- key "A|2026-04-16|The Devil Wears Prada 2 press tour": The Devil Wears Prada 2 press tour, 2026-04-16 (press tour). Straight-leg jeans with Axel Arigato Dice T-Toe sneakers, a black Donna Karan satin tote. Pieces: Donna Karan Satin Oversized Tote (Black/Gold); Axel Arigato Dice T-Toe Sneakers (White). Sources: https://www.whowhatwear.com/fashion/celebrity-style/emily-blunt-wearing-designer-sneakers
- key "A|2024-04-29|Jimmy Kimmel Live!": Jimmy Kimmel Live!, Los Angeles, 2024-04-29 (talk show). All-black Louis Vuitton turtleneck and Stella McCartney satin trousers with a croc-print Cuyana Mini System Tote, Nike sneakers and Celine sunglasses. Pieces: Louis Vuitton Turtleneck (Black); Stella McCartney Satin trousers (Black); Cuyana Mini System Tote (Croco) (Black); Nike Dunk (Black and white); Celine Slender sunglasses (Black). Sources: https://www.marieclaire.com/fashion/emily-blunt-cuyana-system-tote/ , https://www.hellomagazine.com/hfm/fashion-trends/545858/emily-blunt-nike-trainers-it-shoe/
- key "A|2024-04-25|Tiffany & Co. Blue Book 2024 celebration": Tiffany & Co. Blue Book 2024 celebration, The Beverly Hills Estate, Beverly Hills, 2024-04-25 (event). Metallic silver Jimmy Choo Azia 95 sandals at Tiffany & Co.'s Blue Book 2024 party. Pieces: Jimmy Choo Azia 95 (Silver). Sources: https://www.yahoo.com/entertainment/emily-blunt-gleams-metallic-jimmy-202331246.html
- key "L|the-devil-wears-prada-2|-|-|Emily Charlton|Pinstripe corset over a white Dior logo shirt with pinstripe trousers and a black ribbon at the collar": The Devil Wears Prada 2, as Emily Charlton: Pinstripe corset over a white Dior logo shirt with pinstripe trousers and a black ribbon at the collar. Pieces: Dior DiorPacific B4I (Black); Dior Large D-Journey Bag (Black); Brandon Blackwood Paloma Sneaker Heel (Black mesh); Wiederhoeft Corset (Dark gray with white pinstripes); Dior Logo button-down shirt (White); Jean Paul Gaultier Pin-striped pants (Black-and-white pinstripe). Sources: https://www.hellomagazine.com/shopping/845722/the-devil-wears-prada-2-outfits-how-to-shop-fashion-looks , https://www.aol.com/defense-devil-wears-prada-2-180000123.html , https://www.thestar.com.my/lifestyle/style/2026/05/07/a-deep-dive-into-the-fabulous-fashion-behind-039the-devil-wears-prada-2039
- key "L|the-devil-wears-prada-2|-|-|Emily Charlton|Black-and-red striped Coach knit with red wide-leg trousers on the Upper East Side": The Devil Wears Prada 2, as Emily Charlton: Black-and-red striped Coach knit with red wide-leg trousers on the Upper East Side. Pieces: Dior DiorPacific B1U; Coach Striped knit with NY apple (Black and red striped); Prada Purse. Sources: https://www.womanandhome.com/us/fashion/fashion-news/emily-blunt-knitwear-with-tailoring/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emily-blunt/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emily-blunt/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/emily-blunt/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
