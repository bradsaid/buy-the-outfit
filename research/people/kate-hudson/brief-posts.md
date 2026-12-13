Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Kate Hudson (slug "kate-hudson"). Stylists: Rob Zangardi, Mariel Haenn, Sophie Lopez, Marc Eram.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Kate_Hudson_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-04-23|TIME100 Gala 2026": TIME100 Gala 2026, Jazz at Lincoln Center, New York, 2026-04-23 (red carpet). Black plunging Khaite fall 2026 gown with a sculptural cape, black leather gloves, a Khaite Blake clutch and Khaite Empire earrings. Pieces: Khaite Blake Clutch; Khaite Empire earrings; Khaite Plunging gown with cape (Black). Sources: https://www.aol.com/articles/kate-hudsons-daring-gown-features-152957000.html
- key "A|2026-04-21|SiriusXM, Running Point season 2 press": SiriusXM, Running Point season 2 press, SiriusXM, New York, 2026-04-21 (press tour). Teal sequin-embroidered Giorgio Armani bolero over a sheer beaded Armani top, dark wide-leg jeans and navy Jude pumps. Pieces: Giorgio Armani Embroidered linen and silk bolero (Teal); Giorgio Armani Sheer beaded top (Teal); Jude Fame Croc-Effect Leather Pumps (Navy). Sources: https://www.yahoo.com/entertainment/celebrity/articles/kate-hudson-layers-her-12-234555829.html , https://www.yahoo.com/entertainment/celebrity/articles/kate-hudson-fully-sheer-armani-050315241.html
- key "A|2026-04-15|Running Point season 2 premiere": Running Point season 2 premiere, Hollywood, Los Angeles, 2026-04-15 (premiere). Sleeveless white Brandon Maxwell fall 2026 gown with a high neck and draped asymmetric skirt, with Hoorsenbuhs rings. Pieces: Brandon Maxwell Sleeveless gown (White); Hoorsenbuhs Brute Phantom Ring; Hoorsenbuhs Classic Tri-Link Ring. Sources: https://www.hellomagazine.com/us/896067/kate-hudsons-ethereal-bridal-inspired-gown-nod-to-her-nuptials/ , https://www.yahoo.com/entertainment/celebrity/articles/kate-hudson-sleeveless-brandon-maxwell-150922959.html
- key "A|2026-02-10|Oscar Nominees Luncheon 2026": Oscar Nominees Luncheon 2026, The Beverly Hilton, Beverly Hills, 2026-02-10 (event). Red satin Lanvin pre-fall 2026 dress with a black belted waist, black leather opera gloves, black-and-white slingbacks and an amber David Webb cocktail ring. Pieces: David Webb Cocktail ring (Amber); Lanvin Sleeveless draped dress (Red). Sources: https://uk.news.yahoo.com/kate-hudson-pairs-her-dramatic-221125848.html , https://www.yahoo.com/entertainment/celebrity/articles/2026-oscar-nominees-wore-annual-144229163.html
- key "A|2025-12-17|Arriving at Late Night with Seth Meyers, Song Sung Blue press": Arriving at Late Night with Seth Meyers, Song Sung Blue press, 30 Rockefeller Plaza, New York, 2025-12-17 (street style). Full-length fur coat with dark chocolate Schutz croc-embossed knee boots and a suede shoulder bag. Pieces: Schutz Croc-embossed knee boots (Dark Chocolate). Sources: https://www.thezoereport.com/culture/kate-hudson-mob-wife-fur-coat
- key "A|2025-03-03|Late Night with Seth Meyers": Late Night with Seth Meyers, New York, 2025-03-03 (talk show). Silver sequin Roberto Cavalli minidress with René Caovilla Cleo sandals and Hearts On Fire diamond earrings. Pieces: René Caovilla Cleo sandals (Metallic silver); Roberto Cavalli Sequin minidress (Silver); Hearts On Fire Inside/Out diamond earrings. Sources: https://www.yahoo.com/entertainment/kate-hudson-shows-off-metallic-230420222.html , https://ca.news.yahoo.com/kate-hudson-shimmers-sequin-minidress-151852002.html
- key "A|2025-02-25|Arriving at Good Morning America, Running Point press": Arriving at Good Morning America, Running Point press, Times Square, New York, 2025-02-25 (street style). Taupe LilySilk satin trench coat over a sheer charcoal Etro print set, with black Bared Cacique knee-high boots. Pieces: Bared Cacique Knee High Boots (Black); Etro Baroque-print set (Charcoal gray); LilySilk Satin trench coat (Taupe). Sources: https://www.yahoo.com/entertainment/kate-hudson-chooses-popular-khaite-224825627.html , https://www.marieclaire.com/fashion/kate-hudson-satin-trench-knee-high-boots/
- key "A|2024-09-12|Shell world premiere, Toronto International Film Festival": Shell world premiere, Toronto International Film Festival, Toronto, 2024-09-12 (premiere). Pink structural Vivienne Westwood gown with a long train and a Tiffany & Co. Elsa Peretti scorpion necklace in yellow gold and pavé diamonds. Pieces: Tiffany & Co. Elsa Peretti Scorpion Necklace (Yellow gold). Sources: https://www.womanandhome.com/life/news-entertainment/kate-hudsons-best-looks/
- key "L|running-point|1|1|Isla Gordon|The opening sequence, as Isla introduces her family, in a black trouser suit": Running Point S1E1, as Isla Gordon: The opening sequence, as Isla introduces her family, in a black trouser suit. Pieces: Gabriela Hearst Double-breasted blazer (Black). Sources: https://nz.news.yahoo.com/shop-kate-hudsons-officewear-wardrobe-160100232.html
- key "L|running-point|1|1|Isla Gordon|Gold link earrings, worn with several of her outfits in the first episode": Running Point S1E1, as Isla Gordon: Gold link earrings, worn with several of her outfits in the first episode. Pieces: Jenny Bird Link earrings (Gold). Sources: https://nz.news.yahoo.com/shop-kate-hudsons-officewear-wardrobe-160100232.html
- key "L|running-point|1|3|Isla Gordon|Isla in a butter-yellow suit with a matching yellow top, blue pumps and a yellow Birkin": Running Point S1E3, as Isla Gordon: Isla in a butter-yellow suit with a matching yellow top, blue pumps and a yellow Birkin. Pieces: Sandro Blazer (Butter yellow); Sandro Matching trousers (Butter yellow); Jacquemus Matching top (Yellow); Hermès Birkin bag (Yellow). Sources: https://nz.news.yahoo.com/shop-kate-hudsons-officewear-wardrobe-160100232.html , https://www.netflix.com/tudum/articles/kate-hudson-running-point-fashion
- key "L|running-point|1|-|Isla Gordon|In a scene with Ali, in a crimson velvet dress and over-the-knee boots": Running Point S1, as Isla Gordon: In a scene with Ali, in a crimson velvet dress and over-the-knee boots. Pieces: Ulla Johnson Velvet dress (Carnelian); Schutz Over-the-knee boots. Sources: https://www.hellomagazine.com/shopping/817591/running-point-kate-hudson-outfits-fashion/ , https://www.marieclaire.com/fashion/running-point-netflix-isla-gordon-style/
- key "L|running-point|2|-|Isla Gordon|At the office with a coffee, in an ivory blazer and trousers": Running Point S2, as Isla Gordon: At the office with a coffee, in an ivory blazer and trousers. Pieces: Favorite Daughter The Favorite Blazer (Ivory); Favorite Daughter The Favorite Pant (Ivory). Sources: https://shopfavoritedaughter.substack.com/p/every-favorite-daughter-look-kate
- key "L|running-point|-|-|Isla Gordon|Isla in chunky gold hoop earrings": Running Point, as Isla Gordon: Isla in chunky gold hoop earrings. Pieces: Hyperbole Accessories Chunky Gold Hoops (Gold). Sources: https://hyperboleaccessories.com/pages/as-seen-on-celebrities
- key "L|running-point|-|-|Isla Gordon|Isla in faceted gold hoop earrings": Running Point, as Isla Gordon: Isla in faceted gold hoop earrings. Pieces: Hyperbole Accessories Faceted Gold Hoops (Gold). Sources: https://hyperboleaccessories.com/pages/as-seen-on-celebrities
- key "L|running-point|-|-|Isla Gordon|Isla in a gold dew-drop necklace": Running Point, as Isla Gordon: Isla in a gold dew-drop necklace. Pieces: Hyperbole Accessories Dew Drop Necklace (Gold). Sources: https://hyperboleaccessories.com/pages/as-seen-on-celebrities
- key "L|running-point|-|-|Isla Gordon|Isla in a two-stone moonstone and labradorite ring": Running Point, as Isla Gordon: Isla in a two-stone moonstone and labradorite ring. Pieces: Hyperbole Accessories Gemma Ring - Moonstone + Labradorite (Gold with moonstone and labradorite). Sources: https://hyperboleaccessories.com/pages/as-seen-on-celebrities

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
