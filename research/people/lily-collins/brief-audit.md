Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Lily Collins (slug "lily-collins").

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
Emily in Paris S1, as Emily Cooper: Belted patchwork-dress look styled by Patricia Field
- id "emily-in-paris#0.0": Dope Tavio | Patchwork dress (re-cut to fit) | color Multicolor patchwork with white | status vintage | store none
  source https://www.papermag.com/patricia-field-emily-in-paris-costumes
  note: Patricia Field to Paper (Aaron Royce), Oct 2, 2020: a piece from her ARTFashion Gallery that was 'cut down to fit her.' One-of-a-kind; not available to buy.
- id "emily-in-paris#0.1": Chanel | Jacket | color not given | status confirmed | store none
  source https://www.papermag.com/patricia-field-emily-in-paris-costumes
  note: Paper, Oct 2, 2020: Field paired the belted patchwork dress with a Chanel jacket.
- id "emily-in-paris#0.2": Vivienne Westwood | White boots with deep scalloped trim | color White | status confirmed | store none
  source https://www.papermag.com/patricia-field-emily-in-paris-costumes
  note: Patricia Field to Paper, Oct 2, 2020: 'I teamed it up with a Vivienne Westwood white boot that has big, deep scallop finishes.'

Emily in Paris S1, as Emily Cooper: Night at the ballet/opera, an Audrey Hepburn homage
- id "emily-in-paris#1.0": Christian Siriano | Black tulle dress | color Black | status confirmed | store none
  source https://www.papermag.com/patricia-field-emily-in-paris-costumes
  note: Patricia Field to Paper, Oct 2, 2020: 'I used a beautiful black tulle dress by Christian Siriano.'

Emily in Paris S1, as Emily Cooper: Bright pink coat repeated across several season 1 outfits
- id "emily-in-paris#2.0": Kenzo | Pink coat | color Bright pink | status identified | store none
  source https://ca.news.yahoo.com/emily-paris-outfits-lily-collins-181330305.html
  note: PEOPLE (Kara Nesvig), syndicated on Yahoo News Canada, Dec 20, 2022: 'Emily's bright pink Kenzo coat was the centerpiece of several season 1 outfits.' Season 1 piece; likely no longer sold.

Emily in Paris S1E10, as Emily Cooper: Celebrating Pierre Cadault's Fashion Week show
- id "emily-in-paris#3.0": Off-White | Floral-print puffer coat (with matching skirt) | color Pink and yellow floral | status identified | store none
  source https://ca.news.yahoo.com/emily-paris-outfits-lily-collins-181330305.html
  note: PEOPLE, Dec 20, 2022: 'a pink-and-yellow floral-printed puffer coat'; the article says the matching skirt is also Off-White. Season 1 piece; likely no longer sold.

Emily in Paris S2E10, as Emily Cooper: Watching a runway show with Madeline
- id "emily-in-paris#4.0": Giambattista Valli x H&M | Red tulle gown | color Crimson red | status vintage | store none
  source https://ca.news.yahoo.com/emily-paris-outfits-lily-collins-181330305.html
  note: PEOPLE, Dec 20, 2022: 'a crimson red tulle gown from Giambattista Valli's H&M collaboration.' The collaboration was a limited 2019 release, so it is no longer sold new.

Emily in Paris S3E1, as Emily Cooper: Dream sequence at the Eiffel Tower in the season 3 premiere
- id "emily-in-paris#5.0": null | Pink-and-red feathered coat, designed by costume designer Marylin Fitoussi | color Pink and red | status custom | store none
  source https://www.today.com/popculture/tv/emily-in-paris-fashion-outfits-rcna61606
  note: Marylin Fitoussi to TODAY (Chrissy Callahan), Dec 21, 2022: she couldn't find a suitable piece, so she designed it and had it dyed pink and red to match Emily's dress. 'I wanted her to fall like a bird of paradise.'

Emily in Paris S4E3, as Emily Cooper: The black-and-white ball
- id "emily-in-paris#6.0": Nina Ricci | Striped jumpsuit | color Black and white | status identified | store none
  source https://www.aol.com/entertainment/emily-paris-costume-designer-shares-190319713.html
  note: Yahoo Entertainment (Philiana Ng), Sept 12, 2024, via AOL, in an interview with Marylin Fitoussi; the brand is named in the writer's text: 'Collins's striped Nina Ricci jumpsuit.'

Emily in Paris S4, as Emily Cooper: Early scooter ride with Marcello in Rome
- id "emily-in-paris#7.0": Vivienne Westwood | Polka-dot dress with petticoat | color Multicolor polka dot | status identified | store none
  source https://www.aol.com/entertainment/emily-paris-costume-designer-shares-190319713.html
  note: Yahoo Entertainment, Sept 12, 2024: 'a multicolored polka-dot Vivienne Westwood dress and petticoat'; Fitoussi discusses the look's Lollobrigida/Loren inspiration.

Emily in Paris S4, as Emily Cooper: Casual Rome look on Marcello's scooter
- id "emily-in-paris#8.0": null | Red butterfly backpack, custom-made by a German designer | color Fire-engine red | status custom | store none
  source https://www.aol.com/entertainment/emily-paris-costume-designer-shares-190319713.html
  note: Yahoo Entertainment, Sept 12, 2024: the backpack was 'custom-made by a German designer for the show'; worn with a blue off-the-shoulder polka-dot top.

Emily in Paris S4, as Emily Cooper: Black big-flower print look
- id "emily-in-paris#9.0": Balmain | Black outfit with a big-flower print | color Black floral | status confirmed | store none
  source https://www.bustle.com/style/emily-in-paris-season-4-costume-designer-marylin-fitoussi-interview
  note: Marylin Fitoussi to Bustle (Alyssa Lapid), Aug 15, 2024: 'She wears a beautiful Balmain outfit in a black pattern with big flowers.'

Emily in Paris S5E1, as Emily Cooper: Selfie-ready striped look in Rome in the season opener
- id "emily-in-paris#10.0": Sebline | Embroidered Smoking Jacket | color Green and white stripe | status identified | store https://sebline.fr/products/women-embroidered-smoking-jacket-green-and-white
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine (Carolyn Twersky Winkler), Oct 23, 2025, updated Dec 19, 2025: 'a green-and-white striped Sebline blazer and shirt.'
- id "emily-in-paris#10.1": Claudie Pierlot | Tie-Up Printed Shorts | color Green and white | status identified | store https://int.claudiepierlot.com/en/p/tie-up-printed-shorts/etincellee20/3609140371871.html
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'Claudie Pierlot green-and-white printed shorts.'

Emily in Paris S5E1, as Emily Cooper: At the agency office
- id "emily-in-paris#11.0": Bernadette | Bowery Dress | color Black floral (buttercups) | status identified | store https://bernadetteantwerp.com/en-us/products/dress-bowery-black-buttercups
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'a floral off-the-shoulder number from Bernadette.'

Emily in Paris S5E2, as Emily Cooper: Morning date with Marcello
- id "emily-in-paris#12.0": Diane von Furstenberg | Print jumpsuit | color Brown and white | status confirmed | store none
  source https://www.netflix.com/tudum/features/emily-in-paris-italian-costumes
  note: Netflix Tudum (Madeleine Saaf-Welsh), Apr 16, 2026, with Marylin Fitoussi: the 'brown-and-white print Diane von Furstenberg jumpsuit' at the end of Episode 2. Fitoussi: 'We love Diane.'

Emily in Paris S5E2, as Emily Cooper: Pitch meeting at Fendi
- id "emily-in-paris#13.0": Dolce & Gabbana | Roses Tie-Front Crop Shirt | color Red rose print | status identified | store none
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'a Dolce & Gabbana set.' Netflix Tudum (Apr 2026) describes the same red-rose print shirt and shorts at the Fendi pitch, without naming the brand.
- id "emily-in-paris#13.1": Dolce & Gabbana | Roses Fitted Shorts | color Red rose print | status identified | store none
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025 (same set).
- id "emily-in-paris#13.2": Fendi | Baguette-style bag made for the show | color Brown | status custom | store none
  source https://www.bustle.com/style/emily-in-paris-season-5-costume-designer-fake-fendi-bag
  note: Marylin Fitoussi to Bustle (Alyssa Lapid), Dec 18, 2025: she declined to make a fake ('It's piracy'), so the team asked Fendi to create the replica Baguette themselves, and the label agreed.

Emily in Paris S5E3, as Emily Cooper: Night out in Rome on cobblestone streets
- id "emily-in-paris#14.0": Huishan Zhang | Mirabel Double-Breasted Floral Jacquard Coat | color Jade/turquoise and gold jacquard | status confirmed | store https://huishanzhang.com/products/mirabel-coat-jade-jacuard-aw25-preorder
  source https://www.netflix.com/tudum/features/emily-in-paris-italian-costumes
  note: Netflix Tudum, Apr 16, 2026, with Fitoussi: the 'turquoise Huishan Zhang dress and coat in Episode 3.' Style names from W Magazine (Dec 2025).
- id "emily-in-paris#14.1": Huishan Zhang | Sidra Floral Jacquard Midi Dress | color Jade/turquoise jacquard | status confirmed | store https://huishanzhang.com/products/sidra-dress-jade-jacquard-aw25-preorder
  source https://www.netflix.com/tudum/features/emily-in-paris-italian-costumes
  note: Netflix Tudum, Apr 16, 2026 (matching dress). Style name from W Magazine (Dec 2025).
- id "emily-in-paris#14.2": Aquazzura | Heels | color not given | status confirmed | store none
  source https://www.netflix.com/tudum/features/emily-in-paris-italian-costumes
  note: Netflix Tudum, Apr 16, 2026: 'Collins opted for Aquazzura heels' for this look.

Emily in Paris S5E4, as Emily Cooper: Event in Solitano
- id "emily-in-paris#15.0": Antonio Marras | Bustier Dress Ibiscus Print | color Hibiscus print | status identified | store https://antoniomarras.com/products/ss25-women-bustier-dress-ibiscus-print
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'Emily wears an Antonio Marras dress, Fendi belt, and Malone Souliers raffia heels.'

Emily in Paris S5E5, as Emily Cooper: First day back at the Paris office
- id "emily-in-paris#16.0": Kate Barton | Goldfish Accessory Bag | color not given | status identified | store https://katebarton.com/products/goldfish-accessory-bag
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: worn with a floral Gucci blazer and pants and a Ganni shirt; '...and Kate Barton goldfish bag.'

Emily in Paris S5E7, as Emily Cooper: Gray suit for a team gathering
- id "emily-in-paris#17.0": John Galliano for Dior | Suit jacket and pencil skirt from 1997 | color Gray | status vintage | store none
  source https://www.thedailybeast.com/emily-in-paris-costume-designer-on-the-shows-iconic-looks
  note: Marylin Fitoussi to The Daily Beast (Marie M. Lodi), Dec 23, 2025: 'A beautiful John Galliano for Dior suit and pencil skirt from 1997.' Also confirmed to Bustle (Dec 18, 2025); episode placement from W Magazine.

Emily in Paris S5E8, as Emily Cooper: Night on the town
- id "emily-in-paris#18.0": Markgong | Bow Tie Bodice Top | color not given | status identified | store https://www.markgongstudio.com/products/bow-tie-bodice-top
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'Emily looks especially chic in a Markgong set with a silver clutch.'
- id "emily-in-paris#18.1": Markgong | Bow Tie Mini Skirt | color not given | status identified | store https://www.markgongstudio.com/products/bow-tie-mini-skirt
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025 (same set).

Emily in Paris S5E10, as Emily Cooper: Boat trip in Venice
- id "emily-in-paris#19.0": Stine Goya | Polka-dot set in a custom XXL print | color Polka dot | status custom | store none
  source https://www.bustle.com/style/emily-in-paris-season-5-costume-designer-fake-fendi-bag
  note: Marylin Fitoussi to Bustle (Alyssa Lapid), Dec 18, 2025, on Stine Goya: 'she did this XXL polka dot print custom-made for Lily.' W Magazine (Dec 2025) places 'a polka dot set from Stine Goya' on the Venice boat trip.

Emily in Paris S5E10, as Emily Cooper: Dinner in Venice (the red look Collins called 'one of my favorite looks')
- id "emily-in-paris#20.0": Marine Serre | Sheer patterned long-sleeve top, Fall/Winter 2024 | color Red | status identified | store none
  source https://www.yahoo.com/entertainment/tv/articles/lily-collins-shares-her-favorite-205041370.html
  note: Us Weekly (Samantha Benitz) via Yahoo, Dec 29, 2025, after Collins posted the look on Instagram calling it 'one of my favorite looks'; W Magazine (Dec 2025) also names Marine Serre.
- id "emily-in-paris#20.1": Paul Andrew | Glass pumps | color Tomato spazzolato | status identified | store none
  source https://www.yahoo.com/entertainment/tv/articles/lily-collins-shares-her-favorite-205041370.html
  note: Us Weekly via Yahoo, Dec 29, 2025: 'Glass' Paul Andrew pumps in 'tomato spazzolato' with a plexiglass heel.
- id "emily-in-paris#20.2": Mesh Mesh | Alhambra Bag | color Ruby | status identified | store https://mesh--mesh.com/products/alhambra-bag-in-ruby
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: '...with Paul Andrew pumps and a Mesh Mesh bag'; Us Weekly also names the 3D-printed Alhambra bag.

Emily in Paris S5E10, as Emily Cooper: Gondola ride in Venice
- id "emily-in-paris#21.0": Mary Katrantzou | Emile Dress | color Embroidered floral | status confirmed | store https://marykatrantzou.com/products/emile-dress-embroidered-farinifera
  source https://www.netflix.com/tudum/features/emily-in-paris-italian-costumes
  note: Netflix Tudum, Apr 16, 2026, with Fitoussi: 'the Mary Katrantzou floral dress on the Venetian gondola.' Style name and price from W Magazine.

Emily in Paris S5E10, as Emily Cooper: All-red suit in the season finale
- id "emily-in-paris#22.0": Barbara Bui | Suit jacket in red wool gabardine | color Red | status identified | store https://barbarabui.com/en-uk/products/veste-de-costume-en-gabardine-de-laine-rouge-e1210deg-23
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025: 'Emily, in an all-red Barbara Bui suit and L'Alingi bag.' Matching trousers (€470) and vest (€375) are also linked.
- id "emily-in-paris#22.1": L'Alingi | Silver Plated Metal Meleni Bag | color Silver | status identified | store https://www.lalingi.com/products/silver-metal-meleni-bag
  source https://www.wmagazine.com/culture/emily-in-paris-season-5-fashion-style-where-to-shop
  note: W Magazine, Dec 2025 (same sentence); style name from W's shop card.

Emily in Paris S5, as Emily Cooper: Casual orange hoodie look
- id "emily-in-paris#23.0": Not From Paris Madame | Hoodie | color Orange | status confirmed | store none
  source https://www.bustle.com/style/emily-in-paris-season-5-costume-designer-fake-fendi-bag
  note: Marylin Fitoussi to Bustle (Alyssa Lapid), Dec 18, 2025: 'It was just a simple orange hoodie from Not From Paris Madame.'

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/lily-collins/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/lily-collins/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
