Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Nicole Kidman (slug "nicole-kidman"). Stylists: Jason Bolden.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Nicole_Kidman_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-07-29|Lioness season 3 New York premiere": Lioness season 3 New York premiere, New York, 2026-07-29 (premiere). Sheer beaded mesh top from Fendi's fall 2026 couture with pleated cream trousers and Roberto Coin jewelry, including a Cobra cuff bangle and ring. Pieces: Roberto Coin Snake Cuff Bangle and Ring (Yellow gold); Roberto Coin Classic Diamond ring (Rose gold); Roberto Coin Florentine diamond drop earrings (Rose gold); Fendi Beaded mesh top (Silver); Fendi Pleated trousers (Cream). Sources: https://us.robertocoin.com/blogs/stories/nicole-kidman-commands-the-red-carpet-in-roberto-coin-at-the-lioness-premiere-in-new-york , https://www.wmagazine.com/fashion/nicole-kidman-fendi-couture-chain-mail-lioness
- key "A|2025-03|Holland press, SXSW 2025": Holland press, SXSW 2025, Austin, Texas, 2025-03 (press tour). Black Jacquemus Agave trumpet skirt with a cropped white zip-up shirt and red strappy heels. Pieces: Jacquemus Agave Skirt (Black). Sources: https://www.whowhatwear.com/fashion/celebrity-style/nicole-kidman-jacquemus-trumpet-skirt
- key "A|2024-08-30|Babygirl photocall, 81st Venice International Film Festival": Babygirl photocall, 81st Venice International Film Festival, Venice, 2024-08-30 (photo call). Black Bottega Veneta A-line dress with puff sleeves, white Bottega Veneta heeled mules and Roberto Coin diamond earrings. Pieces: Bottega Veneta Fitted A-line dress with puff sleeves (Black); Bottega Veneta Heeled mules (White); Roberto Coin Diamond earrings (Rose gold). Sources: https://www.marieclaire.com/fashion/nicole-kidman-black-dress-2024-venice-film-festival
- key "A|2024-07-29|Omega "Her Time" event, Omega House Paris": Omega "Her Time" event, Omega House Paris, Paris, 2024-07-29 (event). White Valentino gabardine crop top and A-line midi skirt with Charles & Keith rose-heel slingbacks and an Omega De Ville Prestige watch. Pieces: Omega 34mm De Ville Prestige (Sedna gold); Valentino Top in Light Double Splittable Gabardine (White); Valentino Light Double Splittable Gabardine Midi Skirt (White); Charles & Keith Flor Rose-Heel Slingback Pumps (Chalk). Sources: https://www.whowhatwear.com/fashion/celebrity-style/nicole-kidman-a-line-skirt
- key "A|2024-04-27|49th AFI Life Achievement Award Gala": 49th AFI Life Achievement Award Gala, Dolby Theatre, Los Angeles, 2024-04-27 (award show). Custom gold-sequined Balenciaga gown with black Balenciaga pumps, Roberto Coin gold and diamond jewelry and a personalised Omega De Ville Mini Trésor. Pieces: Roberto Coin Love in Verona Diamond Open Frame Ring (Yellow gold); Roberto Coin Cobra Earrings (White gold); Roberto Coin Domino Ring (Yellow gold); Balenciaga Gold sequin gown (Gold); Balenciaga Black pumps (Black); Omega De Ville Mini Trésor 26 mm (Moonshine gold). Sources: https://us.robertocoin.com/blogs/stories/all-that-glitters-nicole-kidman-stuns-in-roberto-coin-at-afi-life-achievement-award-gala-in-los-angeles , https://uk.news.yahoo.com/nicole-kidman-channels-classic-hollywood-100352441.html , https://www.omegawatches.com/en-us/stories/celebrating-nicole-kidman-s-achievements
- key "L|babygirl|-|-|Romy Mathis|Romy's compass-and-locket charm necklace and drop earrings, worn through most of the film": Babygirl, as Romy Mathis: Romy's compass-and-locket charm necklace and drop earrings, worn through most of the film. Pieces: Monica Rich Kosann Adventure Compass and Anna Locket Charm Necklace (Yellow gold); Monica Rich Kosann Points North Drop Earrings. Sources: https://www.townandcountrymag.com/leisure/arts-and-culture/a63351574/baby-girl-nicole-kidman-monica-rich-kassan-necklace-meaning-explained/ , https://instoremag.com/nicole-kidman-wears-a-monica-rich-kosann-necklace-in-babygirl/
- key "L|the-undoing|-|-|Grace Fraser|Grace's stacked gold rings and Secret Woman earrings, worn throughout the series": The Undoing, as Grace Fraser: Grace's stacked gold rings and Secret Woman earrings, worn throughout the series. Pieces: Rebecca Elbek Fine Scarab Ring (Yellow gold); Rebecca Elbek Owl Ring (Gold); Rebecca Elbek The Secret Woman Earrings (Yellow gold); Rebecca Elbek Nomad Ring (Gold). Sources: https://rebeccaelbek.com/2021/04/07/hbo-2020-the-undoing/

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/nicole-kidman/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/nicole-kidman/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/nicole-kidman/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
