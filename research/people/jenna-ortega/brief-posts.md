Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Jenna Ortega (slug "jenna-ortega"). Stylists: Enrique Melendez.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Jenna_Ortega_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-01-24|The Gallerist premiere, Sundance Film Festival": The Gallerist premiere, Sundance Film Festival, Park City, Utah, 2026-01-24 (premiere). Camel Mugler Spring 2026 skirt suit with a green JW Pei Carmen top-handle bag. Pieces: Mugler Skirt suit (Camel); JW Pei Carmen Top Handle Bag (Green). Sources: https://www.bustle.com/style/jenna-ortega-preppy-plaid-skirt-suit-sundance , https://www.purewow.com/fashion/jenna-ortega-jw-pei-carmen-bag-sundance
- key "A|2026-01-11|83rd Golden Globe Awards": 83rd Golden Globe Awards, The Beverly Hilton, Beverly Hills, 2026-01-11 (award show). Black Dilara Findikoglu Spring 2026 gown with Simone Jewels diamond earrings and Sumi rings. Pieces: Dilara Findikoglu Spring 2026 gown (Black); Simone Jewels Earrings from the Birds in Poetry collection (White gold); Simone Jewels Simone x Tomo Sumi Ring (Diamond) (White gold). Sources: https://www.marieclaire.com/fashion/celebrity-style/jenna-ortega-dilara-findikoglu-dress-golden-globes-red-carpet-2026/ , https://thediamondcollective.world/culture-and-style/golden-globes-2026/
- key "A|2025-09-14|Emmy Awards 2025": Emmy Awards 2025, Peacock Theater, Los Angeles, 2025-09-14 (award show). Givenchy top made of multicolored gems and crystals with a Pomellato Nudo prasiolite bracelet. Pieces: Givenchy Top made of multicolored gems and crystals (Multicolor); Pomellato Nudo Classic & Petit Bracelet (Rose gold with prasiolite). Sources: https://www.jckonline.com/editorial-article/2025-emmy-jewelry/
- key "A|2025-09|Wednesday season 2 press day": Wednesday season 2 press day, 2025-09 (press tour). Gabriel & Co. diamond stud earrings and a pavé signet ring in 14K white gold. Pieces: Gabriel & Co. 14K White Gold Three Bar Diamond Stud Earrings (White gold); Gabriel & Co. 14K White Gold Diamond Pave Signet Ring (White gold). Sources: https://www.gabrielny.com/press/celebs?pm_celebs_pub_year=2025&p=5
- key "A|2025-08-14|Wednesday season 2 fan event, Sydney": Wednesday season 2 fan event, Sydney, Sydney, 2025-08-14 (event). Valentino Resort 2026 fur coat with a black Valentino Panthea bag and black Miista lace-up boots. Pieces: Valentino Fur coat (Black and white); Valentino Garavani Panthea Shoulder Bag in Nappa Leather with Chevron Pattern (Black); Miista Lace-up boots (Black). Sources: https://www.marieclaire.com/fashion/jenna-ortega-rihanna-bella-hadid-valentino-panthea-bag/
- key "A|2024-08-30|Beetlejuice Beetlejuice photocall, London": Beetlejuice Beetlejuice photocall, London, One Marylebone, London, 2024-08-30 (photo call). Burgundy McQueen Resort 2025 double-breasted blazer with red Calzedonia tights and red Le Silla Uma slingbacks. Pieces: McQueen Double-breasted blazer (Burgundy); Calzedonia Tights (Red); Le Silla Uma Slingback 140 mm (Red). Sources: https://www.hellomagazine.com/hfm/fashion-trends/715728/jenna-ortegas-red-tights-and-no-trousers/ , https://www.marieclaire.com/fashion/jenna-ortega-beetlejuice-tux-tribute/
- key "L|beetlejuice-beetlejuice|-|-|Astrid Deetz|Astrid's Halloween costume as Marie Curie": Beetlejuice Beetlejuice, as Astrid Deetz: Astrid's Halloween costume as Marie Curie. Pieces: Marie Curie costume gown (Silver). Sources: https://www.refinery29.com/en-us/2024/09/11778397/beetlejuice-beetlejuice-fashion-costumes
- key "L|beetlejuice-beetlejuice|-|-|Astrid Deetz|Astrid's date with Jeremy": Beetlejuice Beetlejuice, as Astrid Deetz: Astrid's date with Jeremy. Pieces: Chiffon dress (Small sunflower print). Sources: https://au.lifestyle.yahoo.com/beetlejuice-beetlejuice-fashion-comes-alive-114500045.html
- key "L|wednesday|1|4|Wednesday Addams|The Rave'N school dance": Wednesday S1E4, as Wednesday Addams: The Rave'N school dance. Pieces: Alaïa Dress from the Fall 2021 collection (Black and brown tie-dye). Sources: https://www.refinery29.com/en-gb/2022/12/11226701/netflix-wednesday-addams-fashion-outfits
- key "L|wednesday|1|-|Wednesday Addams|Her own version of the Nevermore Academy uniform (worn throughout season 1)": Wednesday S1, as Wednesday Addams: Her own version of the Nevermore Academy uniform (worn throughout season 1). Pieces: Nevermore uniform customized for Wednesday (Black and gray). Sources: https://uk.news.yahoo.com/wednesday-costume-designer-colleen-atwood-140000935.html
- key "L|wednesday|2|-|Wednesday Addams|Season 2 Nevermore uniform with hand-printed stripes": Wednesday S2, as Wednesday Addams: Season 2 Nevermore uniform with hand-printed stripes. Pieces: Nevermore uniform with hand-printed stripes. Sources: https://awardsfocus.com/awards/wednesday-costume-designers-colleen-atwood-and-mark-sutherland-on-evolving-nevermore-for-season-2/
- key "L|wednesday|2|-|Wednesday Addams|Staged break-in at the asylum": Wednesday S2, as Wednesday Addams: Staged break-in at the asylum. Pieces: Adidas Tearaway track pants. Sources: https://coveteur.com/wednesday-season-2-costumes
- key "L|wednesday|2|7|Wednesday Addams|The Venetian masquerade gala": Wednesday S2E7, as Wednesday Addams: The Venetian masquerade gala. Pieces: Gala look with pannier skirt and sheer eye mask. Sources: https://www.netflix.com/tudum/videos/wednesday-season-2-costumes-deep-dive-colleen-atwood

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jenna-ortega/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jenna-ortega/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jenna-ortega/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
