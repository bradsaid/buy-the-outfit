Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Jessie Buckley (slug "jessie-buckley"). Stylists: Danielle Goldberg.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Jessie_Buckley_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-03-03|The Bride! New York premiere": The Bride! New York premiere, Rose Theater, Jazz at Lincoln Center, New York, 2026-03-03 (premiere). Chanel Métiers d'Art 2026 black turtleneck and tiered cheetah-print ballgown skirt, with black Gianvito Rossi sandals and Chanel's Lion Solaire ring. Pieces: Chanel Fitted turtleneck (Black); Chanel Tiered ballgown skirt (Blue-to-green ombré cheetah print); Gianvito Rossi Ribbon Stiletto Sandals (Black); Chanel Lion Solaire de Chanel Ring (White gold); Khaite x Oliver Peoples 1961C. Sources: https://www.wmagazine.com/fashion/jessie-buckley-black-top-blue-skirt-the-bride-new-york-premiere , https://www.hellomagazine.com/hfm/fashion-trends/889280/jessie-buckley-best-fashion-moments/
- key "A|2026-01-09|AFI Awards luncheon 2026": AFI Awards luncheon 2026, Four Seasons Hotel Los Angeles at Beverly Hills, 2026-01-09 (award show). Khaite leather Hilda dress with Khaite Jett d'Orsay pumps. Pieces: Khaite Hilda Dress (Black); Khaite Jett D'Orsay Pump. Sources: https://www.hellomagazine.com/hfm/fashion-trends/889280/jessie-buckley-best-fashion-moments/
- key "A|2025-12|Hamnet photography exhibition, Even as a Shadow, Even as a Dream": Hamnet photography exhibition, Even as a Shadow, Even as a Dream, Tristan Hoare Gallery, Fitzroy Square, London, 2025-12 (event). Proenza Schouler teal cashmere Rocio cardigan with black Fontana barrel-leg jeans. Pieces: Proenza Schouler Rocio Cardigan in Cashmere (Teal); Proenza Schouler Fontana Jean in Black Rigid Denim (Black). Sources: https://www.womanandhome.com/fashion/fashion-news/jessie-buckley-barrel-leg-jeans-teal-cardigan/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jessie-buckley/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jessie-buckley/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jessie-buckley/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
