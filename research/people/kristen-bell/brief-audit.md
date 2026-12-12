Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Kristen Bell (slug "kristen-bell").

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
Nobody Wants This S1E1, as Joanne: Arriving late to the dinner party where she meets Noah
- id "nobody-wants-this#0.0": null | Faux chinchilla coat | color not given | status custom | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Costume designer Negar Ali Kline to Marie Claire (Oct 2024): the team 'searched far and wide' for a faux chinchilla coat, then had it taken in at the waist. Netflix Tudum calls it a vintage chinchilla coat. The maker isn't named.
- id "nobody-wants-this#0.1": Abercrombie & Fitch | Long-Sleeve Mesh Foldover Bodysuit | color Black | status identified | store https://www.abercrombie.com/shop/us/p/long-sleeve-mesh-foldover-bodysuit-56290361
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire (Hanna Lustig), Oct 2024: off-the-shoulder black bodysuit from Abercrombie & Fitch. Hello! also credits A&F.
- id "nobody-wants-this#0.2": Khaite | The Bambi Leather Belt | color not given | status identified | store https://www.saksfifthavenue.com/product/khaite-the-bambi-leather-belt-0400020080560.html
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024: worn with black jeans. Hello! (2026) also lists the Khaite Bambi belt.

Nobody Wants This S1E1, as Joanne: Surprising Noah at temple in an all-red outfit (also seen in episode 2)
- id "nobody-wants-this#1.0": Reformation | Layla Skirt | color Poinsettia Red | status vintage | store https://www.thereformation.com/products/layla-skirt/1312501NCX.html
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024: Reformation Layla Skirt in 'Poinsettia Red', worn in episodes 1 and 2; that color was already sold out (other colors sold). Kline to Netflix Tudum (Apr 2025) and The Contending (Jun 2025) on why Joanne had to be in red.
- id "nobody-wants-this#1.1": null | Cropped fuzzy cardigan (vintage, re-cut for Joanne) | color Red | status custom | store none
  source https://thecontending.com/negar-ali-kline-on-putting-all-the-characters-out-there-with-the-costumes-for-nobody-wants-this/
  note: Kline to The Contending (Jun 2025): 'That cardigan was something vintage that we found, and we customized it for Joanne by cropping it and re-cutting it.' Marie Claire (Oct 2024) had credited the cardigan to Reformation; we follow the designer.
- id "nobody-wants-this#1.2": Adina Reyter | Groovy Diamond Initial Hinged Charm ('J') | color 14k yellow gold | status identified | store https://www.anthropologie.com/shop/hybrid/adina-reyter-groovy-diamond-initial-hinged-charm
  source https://www.purewow.com/fashion/kristen-bell-nobody-wants-this-necklace
  note: PureWow, Oct 2025: Joanne's exact 'J' initial charm, worn throughout seasons 1 and 2. Hello! also credits Adina Reyter. The Contending notes the J charm in this temple scene.

Nobody Wants This S1E5, as Joanne: In a navy pinstripe suit for a dinner meeting to pitch her podcast
- id "nobody-wants-this#2.0": Favorite Daughter | The Favorite Vest | color Navy pinstripe | status confirmed | store https://shopfavoritedaughter.com/products/the-favorite-vest-navy-pinstripe
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Show creator Erin Foster, co-owner of Favorite Daughter, to Marie Claire (Oct 2024): 'The suit was the perfect outfit for Joanne…' Marie Claire notes she wears the same suit for a later meeting with executives.
- id "nobody-wants-this#2.1": Favorite Daughter | The Favorite Pant | color Navy pinstripe | status confirmed | store https://shopfavoritedaughter.com/products/the-favorite-pant-navy-pinstripe
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Erin Foster to Marie Claire (Oct 2024).

Nobody Wants This S1E6, as Joanne: Casual daytime look in blue jeans and platform high-tops
- id "nobody-wants-this#3.0": Siedres | Ole Rugby Polo Sweater | color Striped | status identified | store none
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Carla Challis), roundup published Oct 2026 / updated Nov 2026: striped Siedres Ole rugby polo sweater, worn with blue jeans and Converse platform high-tops.

Nobody Wants This S1E7, as Joanne: Watching Noah play pickup basketball
- id "nobody-wants-this#4.0": Christopher Esber | Twisted cut-out top | color not given | status identified | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024: 'a twisted cut-out top from Christopher Esber… to watch Noah play basketball in episode seven.'
- id "nobody-wants-this#4.1": Aje x Outland | Light-wash wide-leg jeans | color Light wash | status identified | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024; tailored for Bell by the show's tailors at Fox.

Nobody Wants This S1, as Joanne: Huddling with her mom and sister in sailor pants and a striped knit
- id "nobody-wants-this#5.0": Jesse Kamm | Sailor Pants | color Olive | status identified | store https://jessekamm.world/products/sailor-pants-olive
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024.
- id "nobody-wants-this#5.1": A.L.C. | Striped sleeveless knit top | color Green stripe | status identified | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Marie Claire, Oct 2024 ('striped A.L.C. sleeveless knit'); a later Marie Claire piece calls it a green A.L.C. tank. Marie Claire's shop link is the A.L.C. Iris Top ($78, Shopbop); exact style not stated.

Nobody Wants This S1E10, as Joanne: Making her entrance at the bat mitzvah, then on the cold rooftop
- id "nobody-wants-this#6.0": Alex Perry | Strapless column midi dress | color Teal | status confirmed | store https://www.mytheresa.com/us/en/women/alex-perry-strapless-midi-dress-blue-p00887956
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Kline to Marie Claire (Oct 2024) on trying several Alex Perry options: 'she put that dress on and she shut it down.' Netflix Tudum (Apr 2025) also names Alex Perry. Hello! identifies the style as Alex Perry's strapless crepe midi dress (later sold in royal blue).
- id "nobody-wants-this#6.1": Saint Laurent | Cropped tuxedo jacket | color Black | status confirmed | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Kline to Marie Claire (Oct 2024): 'We had to add the Saint Laurent tuxedo jacket because it was so cold.'

Nobody Wants This S1, as Joanne: Getting ready to host Havdalah for Noah's family (the dress she changes out of)
- id "nobody-wants-this#7.0": Reformation | Navy polka-dot dress with ruffled collar | color Navy polka dot | status confirmed | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-outfits/
  note: Kline to Marie Claire (Oct 2024) calls it 'the discarded Reformation dress'. Marie Claire's shop link is the Reformation Edalene Dress ($278); exact style not confirmed.

Nobody Wants This S1, as Joanne: Coffee date with Noah
- id "nobody-wants-this#8.0": Maje | Short tweed jacket | color Bright red | status identified | store none
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026 roundup): 'a bright red Maje short tweed jacket while on a coffee date with Noah.' Exact style name not given.

Nobody Wants This S2E2, as Joanne: Cheering on Noah's basketball team in a denim midi skirt, striped halter and green cardigan
- id "nobody-wants-this#9.0": & Daughter | Ada Crewneck Cardigan | color Green | status identified | store https://www.and-daughter.com/collections/cardigans/products/ada-crewneck-cardigan-8024448827507
  source https://thegloss.ie/nobody-wants-this-a-shopping-list-of-viral-buys-from-season-two-of-the-rom-com/
  note: The Gloss (Oct 2025): green & Daughter crewneck wool cardigan, altered for Bell; the original green had sold out. Who What Wear UK and The Zoe Report also identify the green & Daughter cardigan in this episode.

Nobody Wants This S2E3, as Joanne: Butter-yellow knit with black barrel-leg jeans
- id "nobody-wants-this#10.0": Khaite | Davin Cashmere Sweater | color Butter yellow (Zest) | status identified | store https://www.fwrd.com/product-khaite-davin-cashmere-sweater-top-in-zest/KTAH-WK168/
  source https://www.marieclaire.com/fashion/celebrity-style/nobody-wants-this-season-2-outfits/
  note: Marie Claire (Oct 2025), interviewing Kline: a Khaite sweater worn in episode 3 'made Bell smile off-screen.' Who What Wear UK (Oct 2025) names it the Khaite Davin.

Nobody Wants This S2E3, as Joanne: Walking with Morgan in Diane Keaton-style layers: baby-blue shirt over a navy turtleneck with khaki pleated trousers
- id "nobody-wants-this#11.0": Reformation | Nell turtleneck | color Navy | status identified | store none
  source https://www.thezoereport.com/culture/nobody-wants-this-joanne-morgan-style
  note: The Zoe Report (Nov 2025): 'layering Reformation's Nell turtleneck under a baby blue button-down tucked into a belted pair of khaki pleated trousers.' Kline describes the Diane Keaton influence to Marie Claire.

Nobody Wants This S2E4, as Joanne: Casual look in a striped knit polo
- id "nobody-wants-this#12.0": Bally | Striped knitted polo shirt | color Red and yellow stripe | status identified | store none
  source https://www.marieclaire.com/fashion/celebrity-style/nobody-wants-this-season-2-outfits/
  note: Marie Claire (Oct 2025): Joanne wears a ribbed, striped Bally polo in episode 4; a later Marie Claire piece calls it red-and-yellow.

Nobody Wants This S2, as Joanne: Courtside in light-wash jeans and a studded belt
- id "nobody-wants-this#13.0": Khaite | The Benny Studded Leather Belt | color Black | status identified | store https://www.net-a-porter.com/en-gb/shop/product/khaite/accessories/skinny/the-benny-studded-leather-belt/1647597331540986
  source https://www.whowhatwear.com/fashion/celebrity-style/nobody-wants-this-kristen-bell-outfits
  note: Who What Wear UK (Oct 2025); also identified by The Gloss and Hello!. The tee in this look is credited differently by different outlets, so we left it out.

Nobody Wants This S2, as Joanne: Fitted polo knit with pleated trousers
- id "nobody-wants-this#14.0": Toteme | Jersey Polo Sweater | color Beige | status identified | store https://www.mytheresa.com/gb/en/women/toteme-jersey-polo-sweater-beige-p01040496
  source https://www.whowhatwear.com/fashion/celebrity-style/nobody-wants-this-kristen-bell-outfits
  note: Who What Wear UK (Oct 2025): 'The exact top worn by Bell on screen.' The Gloss (Oct 2025) also identifies the Toteme jersey polo sweater.

Nobody Wants This S2, as Joanne: Visiting influencer Abby Kaplan's home with a red shoulder bag (also in the season 2 trailer)
- id "nobody-wants-this#15.0": Mansur Gavriel | Gaia Shoulder Bag | color Flamma (tomato red) | status identified | store https://www.mansurgavriel.com/products/gaia-shoulder-bag-flamma
  source https://www.marieclaire.com/fashion/celebrity-style/nobody-wants-this-joanne-mansur-gavriel-bag-leighton-meester/
  note: Marie Claire (Sept 2025) identified the Gaia in 'Flamma' from the trailer; The Zoe Report places the red Mansur Gavriel bag at Abby Kaplan's home. The Gloss says the Gaia is now sold in claret.

Nobody Wants This S2, as Joanne: Wearing the name necklace Noah gives her
- id "nobody-wants-this#16.0": Jennifer Meyer | Engravable Nameplate Necklace | color Yellow gold | status identified | store https://jennifermeyer.com/collections/personalization/products/custom-yellow-gold-engravable-nameplate-necklace
  source https://www.purewow.com/fashion/kristen-bell-nobody-wants-this-necklace
  note: PureWow (Oct 2025) identifies the Jennifer Meyer nameplate necklace.

Nobody Wants This S2, as Joanne: Arriving at Morgan's wedding shower in white
- id "nobody-wants-this#17.0": New Arrivals | Halter-neck white dress | color White | status identified | store none
  source https://www.marieclaire.com/fashion/celebrity-style/nobody-wants-this-season-2-outfits/
  note: Marie Claire (Oct 2025), with Kline quoted that the white dress was scripted ('typically it's a faux pas'). Marie Claire's shop link is the New Arrivals Leia Jersey Maxi Dress ($950); exact style not confirmed.

Nobody Wants This S3, as Joanne: Her 'first day of school' outfit for her first conversion class: short-sleeved navy sweater and plaid pencil skirt
- id "nobody-wants-this#18.0": Prada | Plaid pencil skirt | color Plaid | status identified | store none
  source https://www.marieclaire.com/fashion/nobody-wants-this-season-3-outfits-costume-designer-negar-ali-kline/
  note: Marie Claire (Oct 22 2026), in its interview with Kline, who calls it a 'first day of school' outfit. Marie Claire's shop link is the Prada Plaid Cotton Button-Down Pencil Skirt ($2,150); exact style not confirmed. Sweater brand not given.

Nobody Wants This S3E4, as Joanne: Rushing to a private plane in an oversized sweatsuit and her leopard 'hero coat'
- id "nobody-wants-this#19.0": Arma | Mietta buttoned animal-print coat | color Leopard print | status identified | store https://www.farfetch.com/shopping/women/arma-mietta-buttoned-animal-print-coat-item-34417069.aspx
  source https://www.marieclaire.com/fashion/nobody-wants-this-season-3-outfits-costume-designer-negar-ali-kline/
  note: Marie Claire (Oct 2026) names the Amsterdam brand Arma and links the Mietta coat; Kline calls it Joanne's 'hero coat' (she pulled 15+ leopard coats). Kline told the Who What Wear Podcast (Nov 2026) the hero coat is in episode 4. Hello! guessed other brands; we follow Marie Claire.

Nobody Wants This S3, as Joanne: Pale pink polo sweater with brown corduroy trousers
- id "nobody-wants-this#20.0": Jil Sander | Virgin wool polo sweater | color Pale pink | status identified | store https://www.farfetch.com/shopping/women/jil-sander-wool-polo-sweater-item-32549311.aspx
  source https://www.marieclaire.com/fashion/nobody-wants-this-season-3-outfits-costume-designer-negar-ali-kline/
  note: Marie Claire (Oct 2026) pairs this still with the Jil Sander Wool Polo Sweater; Hello! (Oct/Nov 2026) separately identifies the pink Jil Sander virgin wool polo sweater.

Nobody Wants This S3, as Joanne: In a sheer blouse
- id "nobody-wants-this#21.0": Khaite | Fritz Top | color Dahlia | status identified | store https://www.fwrd.com/product-khaite-fritz-top-in-dahlia/KTAH-WS284/
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026): 'She wears the Khaite Fritz Top in Dahlia.'

Nobody Wants This S3, as Joanne: At a backyard party in a plaid halter dress
- id "nobody-wants-this#22.0": Rosie Assoulin | Halterneck checked midi dress | color Plaid | status identified | store https://www.farfetch.com/shopping/women/rosie-assoulin-halterneck-checked-midi-dress-item-34011546.aspx
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026).

Nobody Wants This S3, as Joanne: Carrying a brown leather bucket bag
- id "nobody-wants-this#23.0": Sézane | Farrow Bag | color Chocolate brown | status identified | store https://www.sezane.com/us-en/product/farrow-bag/glossy-chocolate
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026) IDs the Sézane Farrow bag in season 3; The Gloss (Oct 2025) also credits Joanne with the Farrow bucket bag in season 2.

Nobody Wants This S3, as Joanne: Faking a workout in her front yard in a matching blue set
- id "nobody-wants-this#24.0": SPANX | Medium Impact Sports Bra | color Deep Cove | status identified | store none
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026).
- id "nobody-wants-this#24.1": SPANX | Booty Boost 7/8 Leggings | color Deep Cove | status identified | store https://www.bloomingdales.com/shop/product/spanx-spanxshape-booty-boost-7-8-legging
  source https://www.hellomagazine.com/shopping/930684/kristen-bell-joanne-nobody-wants-this-outfits/
  note: Hello! (Oct/Nov 2026): matching leggings in the same deep cove blue.

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kristen-bell/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kristen-bell/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
