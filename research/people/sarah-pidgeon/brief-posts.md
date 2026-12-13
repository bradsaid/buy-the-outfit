Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-12.

Person: Sarah Pidgeon (slug "sarah-pidgeon"). Stylists: Emma Jade Morrison.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Sarah_Pidgeon_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-11-25|New York Knicks game": New York Knicks game, Madison Square Garden, New York, 2026-11-25 (event). Fur-trimmed leopard-print Carelli maxi coat over light-wash bootcut jeans and black ankle boots, with Balenciaga's Le City bag. Pieces: Carelli Dolly Maxi Coat (Leopard print); Balenciaga Le City Bag Medium (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/ankle-boots-bootcut-jeans-outfit-elsa-hosk-sarah-pidgeon-2026
- key "A|2026-05|Street style during filming in Brisbane": Street style during filming in Brisbane, Brisbane, Australia, 2026-05 (street style). Athleisure: ALO bootcut leggings, black and silver Nike P-6000 sneakers, an oversize gray zip hoodie and a Balenciaga Rodeo bag. Pieces: ALO Airbrush High-Waist Bootcut Legging; Nike P-6000 (Black and silver); Balenciaga Rodeo Bag. Sources: https://www.marieclaire.com/fashion/celebrity-style/sarah-pidgeon-nike-p-6000-sneakers-balenciaga-rodeo-bag/
- key "A|2026-04-29|Love Story FYC screening": Love Story FYC screening, New York, 2026-04-29 (event). Givenchy by Sarah Burton black jacket worn without a shirt, paneled wide-leg jeans, red pointed-toe pumps, a black leather neck scarf and a black Voyou bucket bag. Pieces: Givenchy Voyou bucket bag (Black); Givenchy Jacket (Black); Givenchy Pointed-toe pumps (Glossy red); Givenchy Leather neck scarf (Black). Sources: https://www.wmagazine.com/fashion/sarah-pidgeon-jeans-celebrity-style-red-carpet
- key "A|2026-04-29|Love Story cast at ABC Studios": Love Story cast at ABC Studios, ABC Studios, New York, 2026-04-29 (press tour). Red Zoe Gustavia Anna Whalen jacket over a white tank and light-wash straight-leg jeans, with Chanel's leopard-print Métiers d'Art flap bag, rectangle sunglasses and metallic gold cap-toe pumps. Pieces: Chanel Maxi Flap Bag (Leopard print); Chanel Rectangle Sunglasses (Black); Zoe Gustavia Anna Whalen Leather jacket (Red); Chanel Cap-toed pumps (Metallic gold and black). Sources: https://www.bustle.com/style/leopard-print-bag-lazy-girl-hack-elevate-simple-jeans , https://www.whowhatwear.com/fashion/celebrity-style/light-wash-jeans-metallic-heel-trend-sarah-pidgeon , https://www.wmagazine.com/fashion/sarah-pidgeon-jeans-celebrity-style-red-carpet
- key "A|2026-04-20|Departing Gold Coast Airport": Departing Gold Coast Airport, Gold Coast Airport, Australia, 2026-04-20 (street style). Travel look of jeans and black high-vamp ballet flats with Balenciaga's medium Rodeo bag in Tan Cowboy. Pieces: Balenciaga Rodeo Handbag Medium (Tan Cowboy). Sources: https://www.whowhatwear.com/fashion/airport-style/sarah-pidgeon-airport-outfit-french-girl-jeans-and-flats
- key "A|2026-03-15|Vanity Fair Oscar Party 2026": Vanity Fair Oscar Party 2026, Los Angeles, 2026-03-15 (event). Custom platinum crystal and sequin Calvin Klein Collection column gown with white Stuart Weitzman sandals and Calvin Klein's CK One-shaped The One Clutch. Pieces: Calvin Klein Collection The One Clutch (Silver); Calvin Klein Collection Crystal and sequin-encrusted floor-length gown (Platinum); Stuart Weitzman Sandals (Stark white). Sources: https://www.marieclaire.com/fashion/celebrity-style/sarah-pidgeon-vanity-fair-oscar-after-party-2026-calvin-klein-dress/
- key "A|2026-03-14|Chanel and Charles Finch Pre-Oscar Dinner": Chanel and Charles Finch Pre-Oscar Dinner, Polo Lounge, The Beverly Hills Hotel, Beverly Hills, 2026-03-14 (event). Light pistachio Chanel Métiers d'Art lace slip dress with a crystal Chanel evening bag and Chanel Camélia rings. Pieces: Chanel Evening Bag (Crystal); Chanel Bouton de Camélia Ring (18K yellow gold); Chanel Extrait de Camélia Transformable Ring; Chanel Lacy slip dress (Light pistachio). Sources: https://www.marieclaire.com/fashion/celebrity-style/sarah-pidgeon-chanel-90s-lace-slip-dress-trend-carolyn-bessette-kennedy/
- key "A|2026-03-06|Loewe Fall/Winter 2026 show, Paris Fashion Week": Loewe Fall/Winter 2026 show, Paris Fashion Week, Paris, 2026-03-06 (fashion show). Brown leather jacket and matching kerchief with white textured trousers, pointy black mules and Loewe's small Amazona 180 bag. Pieces: Loewe Small Amazona 180 Bag (Oro/Chocolat). Sources: https://www.whowhatwear.com/fashion/handbags/loewe-amazona-180-bag
- key "A|2026-03|Paris Fashion Week street style": Paris Fashion Week street style, Paris, 2026-03 (street style). Light-wash jeans with black Aquazzura ankle boots, Khaite x Oliver Peoples sunglasses and Balenciaga's Rodeo bag in Tan Cowboy. Pieces: Balenciaga Rodeo Handbag Medium (Tan Cowboy); Khaite x Oliver Peoples 1961C Sunglasses (Black and grey); Aquazzura Francoise Boots (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/cognac-bag-color-trend-celebrities
- key "A|2026-02-25|Milan Fashion Week street style": Milan Fashion Week street style, Milan, 2026-02-25 (street style). Prada button-front leather jacket with a sweater over the shoulders, white top, black straight-leg Prada jeans, black block-heel boots and Khaite x Oliver Peoples sunglasses. Pieces: Prada Leather Caban Jacket; Khaite x Oliver Peoples 1961C Sunglasses (Black and grey); Prada Straight-leg jeans (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/90s-black-stovepipe-jeans-outfit-sarah-pidgeon , https://www.marieclaire.com/fashion/celebrity-style/sarah-pidgeon-carolyn-bessette-kennedy-milan-fashion-week-2026/
- key "A|2026-01-07|Chanel Coco Crush fragrance dinner": Chanel Coco Crush fragrance dinner, Chateau Marmont, Los Angeles, 2026-01-07 (event). Head-to-toe Chanel: two-tone khaki leather jacket, black acid-wash jeans, black cap-toe pumps with white toes, Coco Crush huggie earrings and the Première Ribbon Red watch. Pieces: Chanel Première Ribbon Red Watch (Red); Chanel Coco Crush diamond hoop huggie earrings; Chanel Two-tone leather jacket (Khaki and black); Chanel Cap-toe pumps (Black with white toe). Sources: https://www.marieclaire.com/fashion/celebrity-style/sarah-pidgeon-chanel-jeans-jewelry/
- key "L|love-story|1|1|Carolyn Bessette|The opening look: a black button-down shirt and trousers with oval sunglasses": Love Story S1E1, as Carolyn Bessette: The opening look: a black button-down shirt and trousers with oval sunglasses. Pieces: Selima Optique Aldo; Prada Sandals (Beige); Hermès Birkin 40. Sources: https://www.papermag.com/carolyn-bessett-kennedy-love-story , https://www.thewrap.com/culture-lifestyle/fashion/wrapstyle-carolyn-bessette-love-story-ryan-murphy-fx/
- key "L|love-story|1|5|Carolyn Bessette|Talking with John about their future while watching TV in bed": Love Story S1E5, as Carolyn Bessette: Talking with John about their future while watching TV in bed. Pieces: J.Crew 1988 Rollneck Sweater in Cotton (Mountain White). Sources: https://www.marieclaire.com/fashion/celebrity-style/carolyn-bessette-kennedy-love-story-j-crew-rollneck-sweater-ll-bean-boat-and-tote/
- key "L|love-story|1|5|Carolyn Bessette|Carrying L.L. Bean's Boat and Tote": Love Story S1E5, as Carolyn Bessette: Carrying L.L. Bean's Boat and Tote. Pieces: L.L.Bean Boat and Tote. Sources: https://www.marieclaire.com/fashion/celebrity-style/carolyn-bessette-kennedy-love-story-j-crew-rollneck-sweater-ll-bean-boat-and-tote/
- key "L|love-story|1|6|Carolyn Bessette|Visiting Ethel Kennedy's home after the couple's public fight": Love Story S1E6, as Carolyn Bessette: Visiting Ethel Kennedy's home after the couple's public fight. Pieces: Levi's 517 Jeans; Miu Miu Faux-fur coat (Black); Snakeskin loafers. Sources: https://www.wmagazine.com/culture/love-story-carolyn-bessette-kennedy-wedding-dress-rudy-mance
- key "L|love-story|1|-|Carolyn Bessette|First visit to the Kennedy compound in Hyannis Port": Love Story S1, as Carolyn Bessette: First visit to the Kennedy compound in Hyannis Port. Pieces: Levi's 517 Jeans; agnès b. Wool turtleneck (Black). Sources: https://www.thewrap.com/industry-news/awards/love-story-costumes-jfk-jr-carolyn-bessette-rudy-mance-interview/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
