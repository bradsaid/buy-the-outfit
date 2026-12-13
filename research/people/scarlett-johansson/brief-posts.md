Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Each outfit should show the person wearing it. We can't copy red-carpet, agency or paparazzi photos (agencies sue), so a photo of the person comes from one of two places only:

1. An Instagram post that shows the outfit, embedded with Instagram's own embed (nothing is copied).
2. A free-licensed photo on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain).

Today is 2026-12-13.

Person: Scarlett Johansson (slug "scarlett-johansson"). Stylists: Kate Young.

For each outfit below, find one post or photo that clearly shows this person in this exact outfit.

Where to look, best first:
- The source articles listed with each outfit. Fashion articles usually embed the stylist's, the person's or the brand's post. Open the article and look for instagram.com/p/... or /reel/... links in it. This costs no web searches.
- The stylist's posts. Stylists usually post each look, captioned "Name x Brand" with the event. The person's own posts, the brand's posts, and for shows and films the costume designer's or the show's official account.
- Wikimedia Commons, by its API, which costs no web searches:
  https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Scarlett_Johansson_in_2025&cmtype=file|subcat&cmlimit=500&format=json
  (try each year, and subcategories). A photo dated the same day at the same event is a match only if the outfit matches.
- Web searches last, for outfits with nothing above.

Which accounts are fine: the person, their stylist or glam team, the brand, the costume designer, the show, film, network or studio, the event's organizer, or an established publication (Vogue, W, Harper's Bazaar, Elle and the like). Never fan, repost or "outfit ID" accounts, and never a paparazzi or photo agency account. A publication's post is fine only when the picture is its own or the studio's: if the caption credits a photo agency (Getty, Backgrid, GC Images, Splash and the like), don't use it; our check prints a WARN for those. Skip posts whose caption is about the person's private life, even if the outfit matches. The picture must show the outfit itself: a face close-up that shows almost none of it doesn't count.

Check every post before you give it. Run
  node scripts/fetch-people-photos.js --check <post URL> [<post URL> ...]
from the project folder /Users/bradsaid/Desktop/projects/buy-the-outfit. It prints the account and caption and saves the post's picture to reports/instagram/<code>.jpg. Open that picture (with your file-reading tool, which shows images) and confirm it shows this person in this outfit: the pieces, colors and setting described. A carousel shows only its first picture there; if that picture is a different outfit, don't use the post. Never guess from a caption alone.

One post or photo per outfit is enough; prefer the one that shows the most of the outfit. If you find nothing that clearly matches, leave the outfit out. A wrong photo is much worse than none.

Outfits (the key is what you copy into your answer; then where, when, what was worn, and the source articles):
- key "A|2026-10-10|Ray Gunn gala, BFI London Film Festival": Ray Gunn gala, BFI London Film Festival, Royal Festival Hall, London, 2026-10-10 (premiere). Red strapless Hermès Resort 2027 dress with a sculptural skirt and red Manolo Blahnik Leva sandals. Pieces: Manolo Blahnik Leva (Red); Hermès Strapless dress (Red). Sources: https://www.hola.com/moda/20261011928421/scarlett-johansson-vestido-rojo-2006/ , https://www.yahoo.com/entertainment/celebrity/articles/scarlett-johansson-looks-ethereal-romantic-195932320.html
- key "A|2026-09-25|Paper Tiger premiere, New York Film Festival opening night": Paper Tiger premiere, New York Film Festival opening night, Alice Tully Hall, Lincoln Center, New York, 2026-09-25 (premiere). Onyx-gray sleeveless Prada minidress with a pink Prada Re-Edition 2005 mini bag. Pieces: Prada Re-Edition 2005 Re-Nylon and Saffiano Mini Bag (Pink); Prada Sleeveless mini dress (Onyx gray). Sources: https://www.whowhatwear.com/fashion/celebrity-style/scarlett-johansson-prada-bag-color-trend , https://www.yahoo.com/entertainment/celebrity/articles/scarlett-johansson-brings-italian-luxury-143321522.html
- key "A|2025-07-01|Jurassic World Rebirth photo call, Seoul": Jurassic World Rebirth photo call, Seoul, Seoul, 2025-07-01 (photo call). Black polka-dot silk chiffon Prada shirt dress with cherry-red Prada Saffiano patent slingback pumps. Pieces: Prada Polka-dot silk chiffon shirt dress (Black polka dot); Prada Saffiano patent leather slingback pumps (Cherry red). Sources: https://www.marieclaire.com/fashion/scarlett-johansson-polka-dot-prada-sheer-shirt-dress , https://www.yahoo.com/entertainment/articles/scarlett-johanssons-shoe-style-jurassic-193418106.html
- key "A|2025-06-25|The Julia Cunningham Show, SiriusXM (Jurassic World Rebirth press day)": The Julia Cunningham Show, SiriusXM (Jurassic World Rebirth press day), JW Marriott Essex House, New York, 2025-06-25 (press tour). Tan silk Giuliva Heritage Elvira shirt and Lena skirt with Jessica McCormack diamonds and cream Paris Texas Lidia mules. Pieces: Jessica McCormack Hex Diamond Ring (White and yellow gold); Jessica McCormack Moonshine Diamond Necklace (Yellow gold and blackened white gold); Giuliva Heritage Elvira silk shirt (Tan); Giuliva Heritage Lena skirt (Tan); Paris Texas Lidia mule (Cream). Sources: https://www.womanandhome.com/fashion/fashion-news/scarlett-johansson-warm-caramel-coord/ , https://www.yahoo.com/entertainment/articles/scarlett-johansson-does-quiet-luxury-161818045.html , https://www.yahoo.com/entertainment/articles/scarlett-johanssons-shoe-style-jurassic-193418106.html
- key "A|2025-06-24|The Tonight Show Starring Jimmy Fallon": The Tonight Show Starring Jimmy Fallon, New York, 2025-06-24 (talk show). Black Max Mara Veruska corset top and Fernet wide-leg pants with Paris Texas Lidia slingback pumps. Pieces: Max Mara Veruska Strapless Tie-Front Wool-Canvas Top (Black); Max Mara Fernet Embroidered Wool-Canvas Wide-Leg Pants (Black); Paris Texas Lidia Slingback Pumps. Sources: https://www.yahoo.com/entertainment/articles/scarlett-johanssons-shoe-style-jurassic-193418106.html
- key "A|2025-04-24|Time100 Gala 2025": Time100 Gala 2025, Jazz at Lincoln Center, New York, 2025-04-24 (event). Black Tom Ford plunge halter gown with a Roberto Coin Navarra collar necklace and gold-and-black Roberto Coin hoops. Pieces: Roberto Coin Navarra collar necklace (Yellow gold); Roberto Coin Geometric gold hoop earrings (Yellow gold and black); Tom Ford Plunge halter gown (Black). Sources: https://www.aol.com/scarlett-johansson-proves-little-black-170000172.html
- key "A|2024-07-08|Fly Me to the Moon premiere after-party": Fly Me to the Moon premiere after-party, New York, 2024-07-08 (event). Bright orange Patou halter-style satin minidress. Pieces: Patou Halter-style satin minidress (Bright orange). Sources: https://ca.news.yahoo.com/scarlett-johansson-swaps-gingham-look-165305768.html

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/scarlett-johansson/posts.json in exactly this shape:
{
  "posts": [{
    "key": "copied exactly from the list above",
    "instagram": "https://www.instagram.com/p/CODE/ or null",
    "photo": "https://commons.wikimedia.org/wiki/File:... or null",
    "account": "the posting account, or the Commons photographer",
    "note": "How you found it and what the picture shows, in one line"
  }]
}
Give instagram or photo for each (not both). Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/scarlett-johansson/posts_notes.md: for each outfit you couldn't match, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/scarlett-johansson/posts.json and fix anything it reports.

Don't log in anywhere, and don't try to get around a site that blocks you. Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many outfits you matched, by Instagram or Commons, which accounts, and which you couldn't match.
