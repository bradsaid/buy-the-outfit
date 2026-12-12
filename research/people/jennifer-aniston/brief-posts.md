Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Jennifer Aniston (slug "jennifer-aniston"). Stylists: Ryan Hastings.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Jennifer_Aniston_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-06-07|The Morning Show season 4 Emmy FYC red carpet": The Morning Show season 4 Emmy FYC red carpet, Directors Guild of America theater, Los Angeles, 2026-06-07 (red carpet). Ruched Victoria Beckham Bela midi dress in deep forest green with simple black heeled sandals. Pieces: Victoria Beckham Bela Midi Dress. Sources: https://www.whowhatwear.com/fashion/celebrity-style/jennifer-aniston-victoria-beckham-midi-dress
- key "L|friends|5|2|Rachel Green|Out on a date in the famous yellow dress": Friends S5E2, as Rachel Green: Out on a date in the famous yellow dress. Pieces: Strapless embroidered midi dress (Yellow floral). Sources: https://www.thezoereport.com/culture/jennifer-aniston-favorite-rachel-green-outfit
- key "L|friends|7|23|Rachel Green|As a bridesmaid at Monica and Chandler's wedding": Friends S7E23, as Rachel Green: As a bridesmaid at Monica and Chandler's wedding. Pieces: Bridesmaid dress, bought at Neiman Marcus. Sources: https://www.theknot.com/content/friends-tv-show-wedding
- key "L|friends|10|12|Rachel Green|As a bridesmaid at Phoebe's wedding": Friends S10E12, as Rachel Green: As a bridesmaid at Phoebe's wedding. Pieces: Michael Kors Bridesmaid dress. Sources: https://www.theknot.com/content/friends-tv-show-wedding
- key "L|murder-mystery-2|-|-|Audrey Spitz|At the Maharajah's wedding festivities in India": Murder Mystery 2, as Audrey Spitz: At the Maharajah's wedding festivities in India. Pieces: Manish Malhotra Beaded lehenga (Cream). Sources: https://www.netflix.com/tudum/articles/adam-sandler-suit-sherwani-murder-mystery-2
- key "L|the-morning-show|1|1|Alex Levy|At the network throughout the premiere episode": The Morning Show S1E1, as Alex Levy: At the network throughout the premiere episode. Pieces: Chopard L.U.C Regulator, 43mm (Rose gold). Sources: https://timeandtidewatches.com/jennifer-aniston-has-a-far-better-watch-collection-then-you-do/
- key "L|the-morning-show|1|3|Alex Levy|At a journalism awards ceremony": The Morning Show S1E3, as Alex Levy: At a journalism awards ceremony. Pieces: Valentino Strapless jumpsuit, Fall/Winter 2018 collection (Red); Chopard L.U.C XPS, 40mm (Rose gold, red strap). Sources: https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
- key "L|the-morning-show|1|-|Alex Levy|Structured workwear at the network": The Morning Show S1, as Alex Levy: Structured workwear at the network. Pieces: Dior Bar jacket; Burberry Trench coat. Sources: https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
- key "L|the-morning-show|1|-|Alex Levy|Her rose-gold sports watch, later in season 1 and into season 2": The Morning Show S1, as Alex Levy: Her rose-gold sports watch, later in season 1 and into season 2. Pieces: Chopard Alpine Eagle (Rose gold). Sources: https://en.worldtempus.com/article/watches/trends-and-style/chopard-the-watches-of-the-morning-show-30825.html
- key "L|the-morning-show|3|-|Alex Levy|A strapless evening jumpsuit": The Morning Show S3, as Alex Levy: A strapless evening jumpsuit. Pieces: Khaite Strapless jumpsuit. Sources: https://www.wmagazine.com/culture/the-morning-show-costume-designers-interview-jennifer-aniston-reese-witherspoon
- key "L|the-morning-show|3|-|Alex Levy|Speaking at a podium in a pantsuit": The Morning Show S3, as Alex Levy: Speaking at a podium in a pantsuit. Pieces: Alexander McQueen Pantsuit. Sources: https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
- key "L|the-morning-show|3|-|Alex Levy|Her signature turtleneck": The Morning Show S3, as Alex Levy: Her signature turtleneck. Pieces: Saint Laurent Turtleneck. Sources: https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
- key "L|the-morning-show|3|-|Alex Levy|A body-skimming knit dress": The Morning Show S3, as Alex Levy: A body-skimming knit dress. Pieces: Jil Sander Sleeveless long knit dress (Nude). Sources: https://www.bustle.com/style/debra-mcguire-friends-jennifer-aniston-yellow-dress
- key "L|the-morning-show|3|7|Alex Levy|Making her entrance at the Valentino gala": The Morning Show S3E7, as Alex Levy: Making her entrance at the Valentino gala. Pieces: Valentino One-shoulder gown with a slit, a re-make of Aniston's 2010 Golden Globes gown (Black). Sources: https://www.marieclaire.com/celebrity/jennifer-aniston-valentino-gown-replica/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jennifer-aniston/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jennifer-aniston/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jennifer-aniston/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
