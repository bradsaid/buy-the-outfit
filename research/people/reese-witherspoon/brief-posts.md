Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Reese Witherspoon (slug "reese-witherspoon"). Stylists: Petra Flannery.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Reese_Witherspoon_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2025-10|Gone Before Goodbye book tour, final day": Gone Before Goodbye book tour, final day, 2025-10 (press tour). Fig Victoria Beckham Eve wool midi dress with a V-neck and gathered waist. Pieces: Victoria Beckham Eve Midi Dress (Fig). Sources: https://www.womanandhome.com/fashion/fashion-news/reese-witherspoon-victoria-beckham-midi-dress/
- key "A|2025-09|The Morning Show season 4 press tour": The Morning Show season 4 press tour, New York, 2025-09 (street style). Tailored skirt set with a black DeMellier Midi New York tote. Pieces: DeMellier The Midi New York (Black). Sources: https://www.aol.com/shopping/style/article/reese-witherspoon-demellier-bag-swap-183620305.html
- key "A|2025-01-29|Good Morning America": Good Morning America, New York, 2025-01-29 (talk show). Sky-blue Victoria Beckham suit with wide-leg trousers under a camel overcoat, with a Celine Small Camille 16 bag. Pieces: Victoria Beckham Twill blazer (Bluebell); Victoria Beckham Wide-leg trousers (Sky blue); Celine Small Camille 16 Soft Bag in Smooth Calfskin. Sources: https://www.purewow.com/fashion/reese-witherspoon-sky-blue-monochrome , https://www.whowhatwear.com/reese-witherspoon-celine-bag
- key "L|big-little-lies|1|1|Madeline Mackenzie|Kindergarten orientation on the first day of school": Big Little Lies S1E1, as Madeline Mackenzie: Kindergarten orientation on the first day of school. Pieces: Dolce & Gabbana Floral dress. Sources: https://www.wmagazine.com/story/big-little-lies-mommy-style-costume-designer-alix-friedberg
- key "L|big-little-lies|1|7|Madeline Mackenzie|Audrey Hepburn trivia night, dressed as Holly Golightly from Breakfast at Tiffany's": Big Little Lies S1E7, as Madeline Mackenzie: Audrey Hepburn trivia night, dressed as Holly Golightly from Breakfast at Tiffany's. Pieces: Céline Reworked shirt dress (White); Sleep mask with trim and eyelashes (Teal); Tassel earrings (Pink). Sources: https://www.cinemablend.com/television/2475368/reese-witherspoons-5-best-fashion-moments-on-big-little-lies
- key "L|big-little-lies|2|4|Madeline Mackenzie|At the '70s disco-themed birthday party": Big Little Lies S2E4, as Madeline Mackenzie: At the '70s disco-themed birthday party. Pieces: Vintage pants (Hot pink). Sources: https://www.bustle.com/p/how-the-big-little-lies-fashion-in-season-2-reflects-the-inner-turmoil-of-the-monterey-five-according-to-the-shows-costume-designer-18162122
- key "L|legally-blonde|-|-|Elle Woods|Arriving at a costume party in a pink bunny costume": Legally Blonde, as Elle Woods: Arriving at a costume party in a pink bunny costume. Pieces: Trashy Lingerie Bunny costume (Pink). Sources: https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume
- key "L|legally-blonde|-|-|Elle Woods|Her handbags throughout the film, with a scarf tied to the bag": Legally Blonde, as Elle Woods: Her handbags throughout the film, with a scarf tied to the bag. Pieces: Bottega Veneta Woven-leather handbag (Cherry red). Sources: https://www.elitedaily.com/entertainment/elle-legally-blonde-red-bag-easter-egg
- key "L|legally-blonde|-|-|Elle Woods|Signature accessories throughout the film": Legally Blonde, as Elle Woods: Signature accessories throughout the film. Pieces: Tiffany & Co. Heart-toggle necklace; Hermès Birkin. Sources: https://www.thezoereport.com/p/elle-woods-best-outfits-in-legally-blonde-include-these-underrated-pieces-you-may-not-have-noticed-22918350 , https://www.vogue.com/article/legally-blonde-20th-anniversary-costume-design
- key "L|the-morning-show|3|1|Bradley Jackson|Season 3 opener in a 'performative' light-blue two-piece": The Morning Show S3E1, as Bradley Jackson: Season 3 opener in a 'performative' light-blue two-piece. Pieces: David Koma Two-piece set (Light blue). Sources: https://www.marieclaire.com.au/fashion/morning-wars-fashion/
- key "L|the-morning-show|3|7|Bradley Jackson|Anchoring the evening news in a monochrome burgundy suit": The Morning Show S3E7, as Bradley Jackson: Anchoring the evening news in a monochrome burgundy suit. Pieces: Lafayette 148 New York Custom-made suit with wide-legged pant (Burgundy). Sources: https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume
- key "L|the-morning-show|3|9|Bradley Jackson|Anchoring in a custom navy suit": The Morning Show S3E9, as Bradley Jackson: Anchoring in a custom navy suit. Pieces: Lafayette 148 New York Custom navy suit (Navy). Sources: https://www.thezoereport.com/culture/the-morning-show-womens-suiting
- key "L|the-morning-show|3|-|Bradley Jackson|In a camel jacket": The Morning Show S3, as Bradley Jackson: In a camel jacket. Pieces: Lafayette 148 New York Custom camel jacket (Camel). Sources: https://www.wmagazine.com/culture/the-morning-show-costume-designers-interview-jennifer-aniston-reese-witherspoon
- key "L|the-morning-show|3|-|Bradley Jackson|Off duty in leather jeans and pumps": The Morning Show S3, as Bradley Jackson: Off duty in leather jeans and pumps. Pieces: FRAME Leather jeans. Sources: https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
- key "L|the-morning-show|2|-|Bradley Jackson|A deliberately ultra-feminine pink-and-black print dress": The Morning Show S2, as Bradley Jackson: A deliberately ultra-feminine pink-and-black print dress. Pieces: Diane von Furstenberg Print dress (Pink and black). Sources: https://www.bustle.com/entertainment/sophie-de-rakoff-legally-blonde-bunny-costume

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/reese-witherspoon/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/reese-witherspoon/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/reese-witherspoon/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
