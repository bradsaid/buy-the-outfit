Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Jennifer Aniston (slug "jennifer-aniston").

For every piece below, open its source page and decide:
- **keep**: the source names this piece (brand and product, or brand and an unmistakable description) for this character in this scene or episode, the color is the one the source gives or shows, and the store link is one the article itself links in its text, or the same product in the same color at another store.
- **unlink**: the identification holds, but the store link doesn't: it came from a "shop the look" widget, a carousel or an "exact match" card rather than the article's text; it's a different color or variant from the one worn; it's a "similar" pick; or the page is gone (404), redirects to a search page, or is sold out in that color everywhere you can see. Keep the piece, drop the link.
- **drop**: the source doesn't support the piece. It doesn't name it, names it for a different scene or character, offers it only as a "get the look" or "similar" pick, or its own photo contradicts its text. Also drop pieces whose only source is a fan ID site, an aggregator or a shopping blog (WornOnTV, Spotern, CelebMafia, Just Jared and the like).
- **fix**: the identification holds but a field is wrong (color, name, status, a better store link the article itself gives, a US page for the same product). Say exactly what to change.

If the source page won't open for you (403, 429, paywall, bot check), say **unchecked** and why. Don't reach it another way. A Yahoo, AOL or MSN copy of the same article published by the outlet itself is fine to read.

Status words: "confirmed" means the costume designer, the brand, the person or the production said so; "identified" means a credible fashion outlet named it; "custom" means made for the role; "vintage" means no longer sold new.

Rules for every outfit item:

Sources
- Good sources: costume designer or stylist interviews, the brand's own post or press release, studio or network press (Netflix Tudum, HBO, Apple TV), the person themself, and established fashion or entertainment outlets (Vogue, ELLE, Harper's Bazaar, InStyle, Who What Wear, Glamour, Marie Claire, People, Us Weekly, E! News, WWD, Hollywood Reporter, Variety, PopSugar, Today, Page Six Style, Footwear News).
- Never use fan outfit-ID sites as a source, and don't copy their data: WornOnTV, Spotern, ShopYourTV, TheTake, Pinterest, Reddit, Instagram fan accounts. If an item is only identified there, skip it.
- Record who made the identification in source_note, e.g. "Stylist Law Roach to Vogue, May 2026" or "People, identified, March 2026".

Status
- confirmed: the costume designer, stylist, brand, studio or the person said it.
- identified: a reputable publication identified it.
- custom: made for the production or for the person (not sold). Record it only to complete a look that has buyable pieces.
- vintage: vintage or no longer made.

Where to buy (this matters most)
- The site promotes pieces people can buy, each shown with a product photo. A look is worth recording only if at least one of its pieces can be bought now; other pieces in that look can be recorded with product_url null.
- product_url: a live product page for the exact piece (same product name and color), on the brand's site or a major store. A product_url is only for a piece a source names, or links to, as that product; never match a described piece to a product yourself. Only URLs you opened or saw in search results for that exact product. Never a search page, a category page or a "similar" pick.
- Links in "Shop the Look", "Get the look" or product-carousel boxes are not identifications: magazines fill them with lookalikes. Use a link only when the article's own text names that product as the one worn. If the text says "an Alaïa set" and the box links an Alaïa bodysuit, the bodysuit is not the piece.
- alt_urls: up to 2 more stores selling the same exact piece, so we can link to whichever store's page we can check. Large stores are best: Nordstrom, Net-a-Porter, Mr Porter, FWRD, Revolve, Shopbop, Saks, Bergdorf Goodman, Neiman Marcus, Ssense, Bloomingdale's, Mytheresa, Farfetch.
- Don't load amazon.com pages, and never use Amazon as product_url.
- Sold out everywhere? Record product_url null and say "sold out" in your notes file, not in the item.
- Still sold, but not in the color worn? Give the product page anyway and add "color_sold_out": true to the item, so the site links the style without showing a photo in the wrong color.
- One store page sells several colors or metals, and the same piece is worn in two of them (or you can't tell which the page's photo shows)? Add "photo": false to the item: the site keeps the link and shows no photo.

Fields
- category, one of: coat, jacket, blazer, suit, vest, sweater, cardigan, sweatshirt, shirt, polo, tee, top, pants, jeans, shorts, dress, skirt, jumpsuit, set, swimwear, shoes, boots, sneakers, bag, necklace, earrings, ring, bracelet, watch, jewelry, sunglasses, glasses, hat, belt, scarf, tie, gloves, tights, other.
- brand: the maker as the brand writes it ("Khaite", "Saint Laurent"). null for custom pieces with no maker named; never "Unknown".
- name: the product name as the brand sells it ("The Davin Sweater"). If the source gives only a description, use a short plain description in the source's own words ("Strapless silk midi dress"); don't add a material, shape or detail the source doesn't give.
- color: the brand's color name if known ("Zest"), else a plain color ("Butter yellow"). Include a pattern word when there is one (striped, plaid, floral, polka dot, leopard).
- price: only as stated in the source text or on the brand's own page, with the month: "$1,280 (Oct 2025)". Never from a shopping widget or carousel in an article, because those often show a similar piece.
- Keep name, color, scene and summary clean: no research notes or hedges like "(episode not specified)" or "possibly". Put doubts in the notes file.

Never invent anything: no brand, product name, price, date, episode or URL you didn't see. If unsure, leave it out or null.
Don't try to get around any site's bot protection, paywall, 403 or 429. If a site blocks you, move on and note it. A block applies to every tool you have: don't open the same site through a second fetch tool, a different User-Agent or a cached copy after it has refused you.
If you fetch a page yourself (curl or a script) because your fetch tool cut it short, send our own User-Agent, never a browser's:
  curl -sL -A "$(node -p "require('/Users/bradsaid/Desktop/projects/buy-the-outfit/scripts/ua.js')")" <url>
If a site refuses that, the site has refused us: note it and move on.
No personal-life content: no relationships, family, health or home life, and nothing from private moments (paparazzi shots of the person at home, with family or with a partner). Public appearances only: premieres, red carpets, award shows, press tours, talk shows, fashion shows, brand events, and street style while working (on the way to a show taping or an event).

Pieces to check (the id is what you copy into your answer):
Friends S5E2, as Rachel Green: Out on a date in the famous yellow dress
- id "friends#0.0": null | Strapless embroidered jacquard dress with a high slit, bought at the London boutique Idol | color Yellow | status vintage | store none
  source https://www.thezoereport.com/culture/jennifer-aniston-favorite-rachel-green-outfit
  note: Costume designer Debra McGuire to The Zoe Report (Oct 2019): bought at London boutique Idol, which has since closed; Aniston has named it her favorite Rachel outfit. McGuire repeats this to Nylon (Sept 2019) and Bustle (2023).

Friends S7E23, as Rachel Green: As a bridesmaid at Monica and Chandler's wedding
- id "friends#1.0": null | Bridesmaid dress, bought at Neiman Marcus | color not given | status vintage | store none
  source https://www.theknot.com/content/friends-tv-show-wedding
  note: McGuire to Racked (June 2017), quoted by The Knot: 'We bought them at Neiman Marcus… They weren't by a big name, just some random formalwear brand.' Brand not named; the dress McGuire says got the most enquiries.

Friends S10E12, as Rachel Green: As a bridesmaid at Phoebe's wedding
- id "friends#2.0": Michael Kors | Bridesmaid dress | color not given | status vintage | store none
  source https://www.theknot.com/content/friends-tv-show-wedding
  note: McGuire to Racked (June 2017), quoted by The Knot: 'Rachel and Monica wore Michael Kors dresses for Phoebe's ceremony,' each with her own coat.

Murder Mystery 2, as Audrey Spitz: At the Maharajah's wedding festivities in India
- id "murder-mystery-2#0.0": Manish Malhotra | Beaded lehenga (custom) | color Cream | status custom | store none
  source https://www.netflix.com/tudum/articles/adam-sandler-suit-sherwani-murder-mystery-2
  note: Netflix Tudum (Mar 2023): costume designer Debra McGuire 'commissioned a cream-colored lehenga covered with beadwork' from Manish Malhotra.

The Morning Show S1E1, as Alex Levy: At the network throughout the premiere episode
- id "the-morning-show#0.0": Chopard | L.U.C Regulator, 43mm | color Rose gold | status confirmed | store none
  source https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
  note: Stylists Nina and Clare Hallworth, who coordinated Aniston's season 1 looks, confirmed the two Chopard L.U.C watches to The Hollywood Reporter (Nov 2019); Chopard co-president Caroline Scheufele also commented.

The Morning Show S1E3, as Alex Levy: At a journalism awards ceremony
- id "the-morning-show#1.0": Valentino | Strapless jumpsuit, Fall/Winter 2018 collection | color Red | status vintage | store none
  source https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
  note: The Hollywood Reporter (Nov 2019): a strapless red jumpsuit from Pierpaolo Piccioli's Fall/Winter 2018 Valentino collection. Runway season, so no longer sold new.
- id "the-morning-show#1.1": Chopard | L.U.C XPS, 40mm | color Rose gold, red strap | status confirmed | store none
  source https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
  note: Hallworths and Chopard to The Hollywood Reporter: Chopard swapped the usual alligator strap for red fabric to match the Valentino jumpsuit.

The Morning Show S1, as Alex Levy: Structured workwear at the network
- id "the-morning-show#2.0": Dior | Bar jacket | color not given | status identified | store none
  source https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
  note: The Hollywood Reporter (Nov 2019) cites 'the crisp tailoring of a Dior Bar jacket' among Alex's season 1 looks. Episode not given.
- id "the-morning-show#2.1": Burberry | Trench coat | color not given | status identified | store none
  source https://www.hollywoodreporter.com/news/general-news/jennifer-aniston-morning-show-watch-brands-revealed-1257569/
  note: The Hollywood Reporter (Nov 2019) cites a Burberry trench among Alex's season 1 looks. Episode not given.

The Morning Show S1, as Alex Levy: Her rose-gold sports watch, later in season 1 and into season 2
- id "the-morning-show#3.0": Chopard | Alpine Eagle | color Rose gold | status identified | store none
  source https://en.worldtempus.com/article/watches/trends-and-style/chopard-the-watches-of-the-morning-show-30825.html
  note: WorldTempus reports Alex switches to an all-rose-gold Alpine Eagle later in season 1 and in season 2, on loan via the Hallworths; Harper's Bazaar UK (Nov 2023) also names it. Size not confirmed (Time+Tide suggests 41mm).

The Morning Show S3, as Alex Levy: A strapless evening jumpsuit
- id "the-morning-show#4.0": Khaite | Strapless jumpsuit | color not given | status confirmed | store none
  source https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
  note: Costume designer Debra McGuire to Harper's Bazaar (Sept 2023): 'Alex wears a Khaite jumpsuit that is strapless.' McGuire told Bustle Alex wears a strapless cape jumpsuit to an awards evening, possibly the same piece.

The Morning Show S3, as Alex Levy: Speaking at a podium in a pantsuit
- id "the-morning-show#5.0": Alexander McQueen | Pantsuit | color not given | status confirmed | store none
  source https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
  note: McGuire to Harper's Bazaar (Sept 2023): 'There is an Alexander McQueen pantsuit that is incredible.' W Magazine (Oct 2023) notes an Alexander McQueen look that 'gets hidden behind a podium'.

The Morning Show S3, as Alex Levy: Her signature turtleneck
- id "the-morning-show#6.0": Saint Laurent | Turtleneck | color not given | status confirmed | store none
  source https://www.harpersbazaar.com/culture/film-tv/a45138060/morning-show-season-3-costume-interview/
  note: McGuire to Harper's Bazaar (Sept 2023): 'when Alex wears a Saint Laurent turtleneck with anything, it's amazing.' She adds that some of Alex's pants and jewelry come from Aniston's own closet.

The Morning Show S3, as Alex Levy: A body-skimming knit dress
- id "the-morning-show#7.0": Jil Sander | Sleeveless long knit dress | color Nude | status confirmed | store none
  source https://www.bustle.com/style/debra-mcguire-friends-jennifer-aniston-yellow-dress
  note: McGuire to Bustle (Oct 2023): 'the Jil Sander — the sleeveless, nude knit long dress.'

The Morning Show S3E7, as Alex Levy: Making her entrance at the Valentino gala
- id "the-morning-show#8.0": Valentino | One-shoulder gown with a slit, a re-make of Aniston's 2010 Golden Globes gown | color Black | status custom | store none
  source https://www.marieclaire.com/celebrity/jennifer-aniston-valentino-gown-replica/
  note: Costume designer Debra McGuire to People (Oct 2023), quoted by Marie Claire: Aniston asked for her 2010 Golden Globes Valentino gown, and Valentino re-made it for the show.

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jennifer-aniston/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jennifer-aniston/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
