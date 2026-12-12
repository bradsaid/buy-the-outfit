Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Jenna Ortega (slug "jenna-ortega").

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
Beetlejuice Beetlejuice, as Astrid Deetz: Astrid's Halloween costume as Marie Curie
- id "beetlejuice-beetlejuice#0.0": null | Marie Curie costume gown | color Silver | status custom | store none
  source https://www.refinery29.com/en-us/2024/09/11778397/beetlejuice-beetlejuice-fashion-costumes
  note: Colleen Atwood to Refinery29 (Irina Grechko), Sept 2024: 'I used a Japanese fabric that's got metal and nylon in it.' InStyle (Sept 12, 2024) also describes it as made by Atwood to look 'like it might be radioactive.'

Beetlejuice Beetlejuice, as Astrid Deetz: Astrid's date with Jeremy
- id "beetlejuice-beetlejuice#1.0": null | Small-floral chiffon dress | color Floral print | status custom | store none
  source https://au.lifestyle.yahoo.com/beetlejuice-beetlejuice-fashion-comes-alive-114500045.html
  note: InStyle (Christina Perrier) via Yahoo, Sept 12, 2024: Atwood made 'a chiffon frock covered in small sunflowers' for the date. Refinery29 quotes Atwood that Astrid's floral dress came from 'a really old fabric I've been carrying around forever' (R29 calls the print daisies).

Wednesday S1E4, as Wednesday Addams: The Rave'N school dance
- id "wednesday#0.0": Alaïa | Dress from the Fall 2021 collection | color Black | status vintage | store none
  source https://www.refinery29.com/en-gb/2022/12/11226701/netflix-wednesday-addams-fashion-outfits
  note: Costume designer Colleen Atwood to Refinery29 (Frances Solá-Santiago), Dec 2022: 'I saw that dress upstairs in the Alaïa store' (fall 2021 collection, found on London's Bond Street). Also told IndieWire and PEOPLE; Atwood modified the top. Past-season piece, no longer sold.

Wednesday S1, as Wednesday Addams: Her own version of the Nevermore Academy uniform (worn throughout season 1)
- id "wednesday#1.0": null | Nevermore uniform customized for Wednesday | color Black and gray | status custom | store none
  source https://uk.news.yahoo.com/wednesday-costume-designer-colleen-atwood-140000935.html
  note: Colleen Atwood to PEOPLE (Hedy Phillips), Dec 23, 2022: 'she gets her uniform, which is customized for her.' Netflix Tudum (Nov 23, 2022) notes she skips the purple-and-white striped version.

Wednesday S2, as Wednesday Addams: Season 2 Nevermore uniform with hand-printed stripes
- id "wednesday#2.0": null | Nevermore uniform with hand-printed stripes | color not given | status custom | store none
  source https://awardsfocus.com/awards/wednesday-costume-designers-colleen-atwood-and-mark-sutherland-on-evolving-nevermore-for-season-2/
  note: Atwood to Awards Focus (Ben Lei), June 10, 2026: 'We actually print them ourselves.' Co-costume designer Mark Sutherland to Coveteur (Sept 4, 2025): the stripes were made 'a hint stronger' to pop under her coat.

Wednesday S2, as Wednesday Addams: Staged break-in at the asylum
- id "wednesday#3.0": Adidas | Tearaway track pants | color not given | status identified | store none
  source https://coveteur.com/wednesday-season-2-costumes
  note: Coveteur (Marie Lodi), Sept 4, 2025, in an interview with Colleen Atwood and Mark Sutherland: 'she trades her scholarly pleats for Adidas tearaway track pants and a glossy black puffer vest.' The brand is in the writer's text; Sutherland is quoted on the snap-open sides.

Wednesday S2E7, as Wednesday Addams: The Venetian masquerade gala
- id "wednesday#4.0": null | Gala look with pannier skirt and sheer eye mask | color not given | status custom | store none
  source https://www.netflix.com/tudum/videos/wednesday-season-2-costumes-deep-dive-colleen-atwood
  note: Netflix Tudum season 2 costume video: Atwood says the principals' gala costumes were made by the team rather than rented, and 'we just did the sheer eye mask on her.' Coveteur (Sept 2025) describes the designed pannier silhouettes; Tudum's season 2 feature (Sept 8, 2025) places the gala in Episode 7.

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jenna-ortega/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/jenna-ortega/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
