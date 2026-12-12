Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Tessa Thompson (slug "tessa-thompson"). Stylists: Karla Welch.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Tessa_Thompson_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-06-01|The Fear of 13 press day, ABC Studios": The Fear of 13 press day, ABC Studios, New York, 2026-06-01 (press tour). Giovanna Flores upcycled patchwork floral dress with white Jude Haze pumps and a cream Attersee satin bag. Pieces: Giovanna Flores Upcycled patchwork dress (Mixed floral print); Jude Haze Leather Pumps (White); Attersee The Brea Bag in Satin (Cream). Sources: https://www.wmagazine.com/fashion/tessa-thompson-mixed-floral-dress , https://www.whowhatwear.com/fashion/celebrity-style/satin-handbag-trend-tessa-thompson
- key "A|2026-03-17|Late Night with Seth Meyers": Late Night with Seth Meyers, New York, 2026-03-17 (talk show). Eckhaus Latta Gossamer top and skirt in Obsidian with black peep-toe heels. Pieces: Eckhaus Latta Gossamer Top (Obsidian); Eckhaus Latta Gossamer Skirt (Obsidian). Sources: https://wwd.com/pop-culture/celebrity-news/tessa-thompson-late-night-with-seth-meyers-outfit-1238682071/
- key "A|2026-03-02|New York Theatre Workshop Benefit Gala 2026": New York Theatre Workshop Benefit Gala 2026, Gotham Hall, New York, 2026-03-02 (event). Kallmeyer Fall 2026 black jacket over ivory silk and wide-leg trousers with black patent Louboutin Miss Z pumps. Pieces: Kallmeyer Silk-wrapped tailored jacket (Black and ivory); Kallmeyer Wide-leg trousers (Black); Christian Louboutin Miss Z 100 (Black patent). Sources: https://wwd.com/footwear-news/shoe-trends/tessa-thompson-louboutin-miss-z-pumps-nytw-benefit-gala-1238644044/
- key "A|2026-01-06|Golden Eve": Golden Eve, The Beverly Hilton, Beverly Hills, 2026-01-06 (event). Monse Pre-Fall 2026 strapless slate gray column gown with black patent Louboutin Miss Z pumps. Pieces: Monse Strapless column gown (Slate gray); Christian Louboutin Miss Z 100 (Black patent). Sources: https://wwd.com/footwear-news/shoe-trends/tessa-thompson-black-christian-louboutin-heels-golden-eve-1238439970/
- key "A|2026|His & Hers screening, SAG-AFTRA Foundation": His & Hers screening, SAG-AFTRA Foundation, New York, 2026 (event). All-black Vaquera cinch-waist double-breasted blazer and wide-leg trousers with black Tory Burch Pierced pumps. Pieces: Vaquera Black Double-Breasted Blazer (Black); Vaquera Black Wide-Leg Baby Trousers (Black); Tory Burch Pierced Pump (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/cinch-waist-blazer-big-pants-outfit-tessa-thompson
- key "L|his-and-hers|1|2|Anna Andrews|Embedded in Dahlonega in an all-green look: snakeskin trench, leather mini skirt and silk blouse": His & Hers S1E2, as Anna Andrews: Embedded in Dahlonega in an all-green look: snakeskin trench, leather mini skirt and silk blouse. Pieces: Los Angeles Apparel RLH3012 - Leather Mini Pencil Skirt (Sabal Green); Isabel Marant Snakeskin trench coat (Green); Vince Silk blouse (Green). Sources: https://thesetset.com/articles/his-and-hers-tessa-thompson-bold-wardrobe
- key "L|his-and-hers|1|-|Anna Andrews|Off air around town in a belted trench over an argyle crewneck, carrying a vintage Chanel tote": His & Hers S1, as Anna Andrews: Off air around town in a belted trench over an argyle crewneck, carrying a vintage Chanel tote. Pieces: Khaite Small Axel Belt (Natural); COS Trench coat; &Daughter Argyle Slouch Crewneck (Natural & Burgundy); Chanel Cerf tote. Sources: https://thesetset.com/articles/his-and-hers-tessa-thompson-bold-wardrobe
- key "L|his-and-hers|1|-|Anna Andrews|Heading into the finale, in a belted wine leather jacket over a persimmon sweater with dark-wash jeans": His & Hers S1, as Anna Andrews: Heading into the finale, in a belted wine leather jacket over a persimmon sweater with dark-wash jeans. Pieces: Khaite Benson High-Rise Wide-Leg Jeans (Dark wash); Sandy Liang Sweater (Persimmon). Sources: https://thesetset.com/articles/his-and-hers-tessa-thompson-bold-wardrobe

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/tessa-thompson/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/tessa-thompson/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/tessa-thompson/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
