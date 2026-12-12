Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Ana de Armas (slug "ana-de-armas"). Stylists: Samantha McMillen.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Ana_de_Armas_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2025-05-13|Ballerina 'Run x Lift: Fight Like a Ballerina' class at Barry's NoHo": Ballerina 'Run x Lift: Fight Like a Ballerina' class at Barry's NoHo, New York, 2025-05-13 (press tour). Celine ivory floral lace bolero over a Fleur du Mal ivory satin triangle bra, mid-blue Celine straight-leg jeans and black leather boots, with Louis Vuitton's black Speedy Cargo Vibe bag. Pieces: Celine Floral lace bolero (Ivory); Fleur du Mal Luxe Triangle Bra (Ivory); Celine Straight-leg high-rise jeans (Mid-blue wash); Louis Vuitton Speedy Cargo Vibe (Black). Sources: https://www.hellomagazine.com/hfm/fashion-trends/831927/ana-de-armas-bralette-lace-bolero/ , https://www.marieclaire.com/fashion/ana-de-armas-louis-vuitton-speedy-cargo-bag/
- key "L|blonde|-|-|Norma Jeane / Marilyn Monroe|Recreation of the subway-grate scene from The Seven Year Itch": Blonde, as Norma Jeane / Marilyn Monroe: Recreation of the subway-grate scene from The Seven Year Itch. Pieces: Re-creation of William Travilla's white pleated dress (White). Sources: https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview
- key "L|blonde|-|-|Norma Jeane / Marilyn Monroe|Recreation of a Some Like It Hot performance look": Blonde, as Norma Jeane / Marilyn Monroe: Recreation of a Some Like It Hot performance look. Pieces: Re-creation of Orry-Kelly's nude souffle and silk chiffon beaded dress (Nude). Sources: https://whowhatwear.com/blonde-movie-costume-designer-interview
- key "L|blonde|-|-|Norma Jeane / Marilyn Monroe|Recreation of 'Diamonds Are a Girl's Best Friend' from Gentlemen Prefer Blondes": Blonde, as Norma Jeane / Marilyn Monroe: Recreation of 'Diamonds Are a Girl's Best Friend' from Gentlemen Prefer Blondes. Pieces: Re-creation of the pink gown from Gentlemen Prefer Blondes (Pink); Fake jewelry. Sources: https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview , https://whowhatwear.com/blonde-movie-costume-designer-interview
- key "L|blonde|-|-|Norma Jeane / Marilyn Monroe|Recreation of a Niagara look": Blonde, as Norma Jeane / Marilyn Monroe: Recreation of a Niagara look. Pieces: Re-creation of the pink dress from Niagara (Pink). Sources: https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview
- key "L|blonde|-|-|Norma Jeane / Marilyn Monroe|Norma Jeane's everyday wardrobe": Blonde, as Norma Jeane / Marilyn Monroe: Norma Jeane's everyday wardrobe. Pieces: Capri pants. Sources: https://whowhatwear.com/blonde-movie-costume-designer-interview
- key "L|no-time-to-die|-|-|Paloma|The Cuba sequence: the SPECTRE party and the escape (her only sequence in the film)": No Time to Die, as Paloma: The Cuba sequence: the SPECTRE party and the escape (her only sequence in the film). Pieces: Michael Lo Sordo Alexandra gown (Navy); Jimmy Choo Vivien clutch in liquid velvet with crystal 'deco' detail (Blue); Aquazzura Strappy sandals (Silver); Blue velvet ammunition garter (Blue); Chopard Green Carpet Collection necklace, white gold and pear-shaped diamonds (White gold); Chopard Green Carpet Collection bracelet, white gold and diamonds (White gold); Chopard Green Carpet Collection earrings, white gold and pear-shaped diamonds (White gold). Sources: https://www.christies.com.cn/en/lot/lot-6385181 , https://www.jckonline.com/?p=138454

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ana-de-armas/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ana-de-armas/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ana-de-armas/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
