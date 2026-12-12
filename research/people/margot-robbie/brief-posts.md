Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Margot Robbie (slug "margot-robbie"). Stylists: Andrew Mukamal.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Margot_Robbie_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-06-25|RH London, The Gallery in Mayfair unveiling": RH London, The Gallery in Mayfair unveiling, London (Mayfair), 2026-06-25 (event). All-black The Row look: a fitted Bastien jacket, cropped Kalyan shorts and the Elise bag, with pointed kitten heels. Pieces: The Row Bastien cotton jacket (Black); The Row Kalyan Short (Black); The Row Elise Bag (Black). Sources: https://www.womanandhome.com/us/fashion/fashion-news/margot-robbie-culottes-the-row/
- key "A|2026-05-12|1536 West End opening night": 1536 West End opening night, London (Ambassadors Theatre), 2026-05-12 (premiere). Cropped black McQueen military jacket with gold frogging over a black tee, low-rise McQueen trousers and a black Manta clutch. Pieces: McQueen Military jacket with embroidered frogging (Black and gold); McQueen Low-rise bumster trousers (Black); McQueen Manta Clutch (Black). Sources: https://www.wmagazine.com/fashion/margot-robbie-military-jacket-bumsters , https://www.womanandhome.com/us/fashion/fashion-news/margot-robbie-military-jacket-and-black-trousers/
- key "A|2026-03-16|Ready or Not 2: Here I Come screening": Ready or Not 2: Here I Come screening, Los Angeles (AMC at The Grove), 2026-03-16 (event). Strapless black With Jéan mini with a grommet belt, Khaite pointed ankle boots and a chestnut Petar Petrov leather bomber. Pieces: With Jéan Luca Dress (Black); Khaite Clive Ankle Boot (Black); Petar Petrov The Sentinel Jacket (Chestnut). Sources: https://www.wmagazine.com/fashion/margot-robbie-black-mini-dress-leather-jacket-boots-los-angeles , https://www.whowhatwear.com/fashion/celebrity-style/mini-dress-and-western-boots-outfit-margot-robbie
- key "A|2026-01-26|Jimmy Kimmel Live!": Jimmy Kimmel Live!, Los Angeles, 2026-01-26 (talk show). Sheer black McQueen spring 2026 lace minidress with McQueen horn-heel sandals, a black Manta clutch and Jessica McCormack diamond hoops. Pieces: McQueen Sheer lace minidress (Black); McQueen Horn-heel T-strap sandals (Black); McQueen Manta Clutch (Black); Jessica McCormack 7.50ct Pear-Shaped Diamond Gypset Hoop Earrings (Diamond). Sources: https://www.thezoereport.com/culture/margot-robbie-wuthering-heights-press-tour-looks , https://wwd.com/footwear-news/shoe-trends/margot-robbie-mcqueen-rosary-sandals-jimmy-kimmel-1238526909/
- key "A|2025-09-16|A Big Bold Beautiful Journey press tour, New York": A Big Bold Beautiful Journey press tour, New York, New York (SoHo), 2025-09-16 (press tour). Tobacco Christopher Esber Resort 2026 set of a strapless bustier and low-rise suede midi skirt with Khaite Loulou sandals. Pieces: Christopher Esber Strapless bustier (Tobacco); Christopher Esber Low-rise suede midi skirt (Tobacco); Khaite Loulou Sandal (Cigar). Sources: https://graziamagazine.com/articles/margot-robbie-a-big-bold-beautiful-journey-press-tour-outfits/ , https://www.whowhatwear.com/fashion/celebrity-style/suede-pencil-skirt-margot-robbie
- key "A|2025-09-11|A Big Bold Beautiful Journey UK premiere": A Big Bold Beautiful Journey UK premiere, London (Odeon Luxe Leicester Square), 2025-09-11 (premiere). Sheer beaded Armani Privé spring 2025 couture slip gown with silver crystal Aquazzura Love Struck sandals. Pieces: Armani Privé Beaded tulle slip gown (Silver); Aquazzura Love Struck Sandal 105 (Silver). Sources: https://graziamagazine.com/articles/margot-robbie-a-big-bold-beautiful-journey-press-tour-outfits/ , https://wwd.com/footwear-news/shoe-trends/margot-robbie-armani-prive-dress-aquazzura-sandals-london-1238144533/
- key "A|2025-09-11|A Big Bold Beautiful Journey London photocall": A Big Bold Beautiful Journey London photocall, London (The Corinthia), 2025-09-11 (photo call). Archival Mugler Fall 1998 cone bralette, high-slit pencil skirt and draped blush coat with blush Louboutin Iriza pumps. Pieces: Mugler Cone bralette (Blush pink); Mugler High-slit pencil skirt (Beige); Mugler Matching coat (Blush); Christian Louboutin Iriza 100 mm Pumps (Blush); Khaite x Oliver Peoples 1969C (Transparent). Sources: https://graziamagazine.com/articles/margot-robbie-a-big-bold-beautiful-journey-press-tour-outfits/ , https://coveteur.com/margot-robbie-a-big-bold-beautiful-journey-press-tour-looks , https://wwd.com/footwear-news/shoe-trends/margot-robbie-louboutin-big-bold-beautiful-journey-london-1238137019/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/margot-robbie/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/margot-robbie/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/margot-robbie/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
