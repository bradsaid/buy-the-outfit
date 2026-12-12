Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Selena Gomez (slug "selena-gomez").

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
Only Murders in the Building S1E1, as Mabel Mora: Mabel's marigold faux-fur jacket look, walking the city in the series premiere
- id "only-murders-in-the-building#0.0": Michael Kors | Cropped faux fur jacket | color Marigold yellow | status confirmed | store none
  source https://www.yahoo.com/lifestyle/only-murders-costume-designer-dana-194400185.html
  note: Costume designer Dana Covarrubias names 'that marigold Michael Kors cropped jacket' in a Q&A with Cosmopolitan (Emma Baty), Aug 22, 2022; also confirmed in CinemaBlend (Sept 2023) and ELLE.com (Sept 6, 2023). Season 1 piece; current availability unknown.
- id "only-murders-in-the-building#0.1": Kurt Geiger | Boots | color not given | status identified | store none
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: ELLE.com (Lauren Puckett-Pope), syndicated on Yahoo, Sept 6, 2023: 'the coat is Michael Kors and the boots Kurt Geiger.'

Only Murders in the Building S1E4, as Mabel Mora: Mabel's luxe teddy coat in episode 4
- id "only-murders-in-the-building#1.0": Sies Marjan | Teddy coat | color not given | status vintage | store none
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: ELLE.com, Sept 6, 2023, with Covarrubias quoted on altering it (the team removed a noisy built-in lining). Sies Marjan ceased operations in 2020, so the coat is no longer sold.

Only Murders in the Building S2E3, as Mabel Mora: Mabel's lime-green checkerboard knit in episode 3
- id "only-murders-in-the-building#2.0": Lisa Says Gah | Checkered knit | color Lime green check | status identified | store none
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: ELLE.com, Sept 6, 2023: 'the eye-catching piece is undoubtedly the sweater from Lisa Says Gah.' ELLE's shop card for this look is a lookalike from another brand, not the exact piece.

Only Murders in the Building S3E5, as Mabel Mora: Mabel's 'platonic' date with Tobert
- id "only-murders-in-the-building#3.0": Farm Rio | Red mini dress | color Crimson | status identified | store none
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: ELLE.com, Sept 6, 2023: 'Mabel sports this rich crimson dress from Farm Rio, paired with a simple Zara pearl bag.' ELLE's shop card links Farm Rio's 'Red Shiny Flowers Mini Dress' ($206.50) but doesn't say it is the exact dress.
- id "only-murders-in-the-building#3.1": Zara | Pearl bag | color not given | status identified | store none
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: ELLE.com, Sept 6, 2023 (same sentence as the Farm Rio dress). No product link given.
- id "only-murders-in-the-building#3.2": Rellery | Marigold necklace | color Gold | status confirmed | store https://rellery.com/products/dainty-marigold-necklace
  source https://www.yahoo.com/lifestyle/where-shop-selena-gomezs-best-210000470.html
  note: Covarrubias told ELLE.com (Sept 6, 2023) she used Rellery marigold necklaces, which Gomez wears with multiple looks across seasons, including the season 1 premiere: 'Marigolds are very important in Mexican iconography and culture.' ELLE's card names it 'Marigold Initial Necklace'; the exact style per scene isn't specified. Also mentioned by E! News, Aug 2022.

Only Murders in the Building S3, as Mabel Mora: Mabel's oxford shoes, season 3
- id "only-murders-in-the-building#4.0": Angela Scott | Oxford shoes | color not given | status confirmed | store none
  source https://www.cinemablend.com/interviews/how-to-dress-like-selena-gomez-in-only-murders-in-the-building-costume-designer
  note: CinemaBlend (Riley Utley), Sept 28, 2023, interview with Covarrubias: many of the oxfords Mabel wears this season 'were by Angela Scott.' (Writer's paraphrase of the designer.)

Only Murders in the Building S4E1, as Mabel Mora: Hollywood Hills industry party during the trio's Los Angeles trip
- id "only-murders-in-the-building#5.0": Rotate Birger Christensen | Sequin-Embellished Mini Dress | color Teal green | status identified | store none
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine (Fawnia Soo Hoo), Sept 12, 2024: 'a glittering, sequin-covered teal green mini-dress by Rotate.' Covarrubias discusses the dress's Wizard of Oz inspiration in the same piece but the brand ID is the writer's.

Only Murders in the Building S4E1, as Mabel Mora: Meeting with Paramount executive Bev Melon in Los Angeles
- id "only-murders-in-the-building#6.0": Jacquemus | Liamo cropped linen jacket | color Khaki | status identified | store none
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine, Sept 12, 2024: 'a khaki Jacquemus cropped linen jacket' (W links the Liamo style).
- id "only-murders-in-the-building#6.1": Aritzia | Olive Micro Skirt | color not given | status identified | store https://www.aritzia.com/us/en/product/olive-micro-skirt/116002.html
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine, Sept 12, 2024: 'pleated Aritiza [sic] mini-skirt'; product name from W's link.
- id "only-murders-in-the-building#6.2": Helmut Lang | Turtleneck | color Black | status identified | store none
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine, Sept 12, 2024: 'a black Helmut Lang turtleneck sweater and thick Wolford tights.'

Only Murders in the Building S4E3, as Mabel Mora: At the Arconia murder board when the movie's actors come to study the trio
- id "only-murders-in-the-building#7.0": Akris Punto | Buffalo Check Wrap Miniskirt | color Black and white | status vintage | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: Identified by W Magazine (Sept 12, 2024) and ELLE.com (Erica Gonzales, Oct 29, 2024, via AOL). ELLE says the exact skirt is sold out.
- id "only-murders-in-the-building#7.1": Wilfred | Collared button-up jacket | color not given | status identified | store none
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine, Sept 12, 2024: 'buttoned-up and collared Wilfred jacket.'

Only Murders in the Building S4E4, as Mabel Mora: Patchwork coat in the final scene of episode 4
- id "only-murders-in-the-building#8.0": Rixo | Milly Patchwork Suede Coat | color Multicolor patchwork | status vintage | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com (Erica Gonzales), Oct 29, 2024, via AOL: the coat 'only appears in the last scene of episode 4'; 'the exact match from Rixo is sold out.'

Only Murders in the Building S4, as Mabel Mora: Detective-style pleated trench while working the season's case
- id "only-murders-in-the-building#9.0": Sandro | Vino Pleated Trench Coat | color not given | status identified | store none
  source https://www.wmagazine.com/culture/selena-gomez-outfits-only-murders-in-the-building-season-4
  note: W Magazine (Sept 12, 2024) and ELLE.com (Oct 29, 2024): 'This pleated version is by the French brand Sandro.'
- id "only-murders-in-the-building#9.1": Ganni | Argyle sweater | color not given | status identified | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com, Oct 29, 2024, via AOL: 'which pairs nicely with her Ganni argyle sweater.'

Only Murders in the Building S4E8, as Mabel Mora: Mabel's two-tone geometric top in episode 8
- id "only-murders-in-the-building#10.0": Simon Miller | Two-tone geometric print top | color not given | status identified | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com, Oct 29, 2024: 'In episode 8, she pops in a two-tone geometric print top by Simon Miller.' ELLE links Simon Miller's Wendel Geometric Mesh Top but doesn't say it's the exact style.

Only Murders in the Building S4E9, as Mabel Mora: Oxblood croc coat with a striped sweater and leather mini
- id "only-murders-in-the-building#11.0": Alohas | Blair two-tone ankle boots | color Black/cream | status identified | store https://alohas.com/en-us/products/blair-black-cream
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com, Oct 29, 2024: 'She completes the fall-appropriate ensemble with a striped sweater, leather mini skirt, and Alohas two-tone boots.' Style name from ELLE's link.

Only Murders in the Building S4, as Mabel Mora: Black shearling jacket with a contrast-stitch skirt
- id "only-murders-in-the-building#12.0": Cinq à Sept | Ciara Skirt | color Navy/white | status identified | store https://cinqasept.nyc/products/ciara-skirt-in-navy-white
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com, Oct 29, 2024: 'Mabel continues her chic skirt streak with this contrast-stitch number from Cinq à Sept.' Style name from ELLE's link.

Only Murders in the Building S4, as Mabel Mora: Two-tone coat over a bright top
- id "only-murders-in-the-building#13.0": Alice + Olivia | Nevada Trench Coat | color Two-tone | status vintage | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com, Oct 29, 2024: 'Mabel wraps her vibrant top with a two-tone coat by Alice & Olivia'; ELLE says the exact version is sold out.

Only Murders in the Building S4E10, as Mabel Mora: At the wedding in the season 4 finale
- id "only-murders-in-the-building#14.0": Rebecca Vallance | Puff-sleeve dress with side slits | color Barbie pink | status vintage | store none
  source https://www.aol.com/found-selena-gomez-outfits-only-163200868.html
  note: ELLE.com (Erica Gonzales), Oct 29, 2024: 'She wore a Barbie-pink Rebecca Valance [sic] puff sleeve dress with side slits'; exact style sold out.

Only Murders in the Building S5E4, as Mabel Mora: Cream pinstripe coat in episode 4
- id "only-murders-in-the-building#15.0": Favorite Daughter | The Charles Trench | color Warm sand pinstripe | status identified | store https://shopfavoritedaughter.com/products/the-charles-trench-warm-sand-pinstripe
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com (Erica Gonzales), Oct 28, 2025, via Yahoo: 'This cream pinstriped number by Favorite Daughter'; photo captioned with the episode. Style name from ELLE's shop link.

Only Murders in the Building S5E6, as Mabel Mora: Investigating in Flatbush with Charles and Detective Williams
- id "only-murders-in-the-building#16.0": Veronica Beard | Blue suit set | color Blue | status identified | store none
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com, Oct 28, 2025: 'she wears a blue Veronica beard set over a crisp, white button-down top.' ELLE's Veronica Beard shop cards are not confirmed as the exact pieces.

Only Murders in the Building S5E8, as Mabel Mora: Ladies' night at the Arconia's underground casino
- id "only-murders-in-the-building#17.0": Retrofête | Aura Dress | color Gold metallic | status identified | store https://retrofete.com/products/aura-dress-gld
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com, Oct 28, 2025: 'She wears a strapless metallic minidress by Retrofête, which you can shop below.'

Only Murders in the Building S5E9, as Mabel Mora: Denim trench layered over a darker-wash jean set
- id "only-murders-in-the-building#18.0": L'Agence | Denim trench coat | color Denim blue | status identified | store none
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com, Oct 28, 2025: 'a denim trench by L'Agence, layered over a darker wash jean set.' ELLE's card (Bradley Belted Cotton Denim Trench Coat, $402.50 at Saks) is not confirmed as the exact style.

Only Murders in the Building S5, as Mabel Mora: Cozy rainbow knit in a scene with Richard Kind
- id "only-murders-in-the-building#19.0": Mother | Ombré rainbow knit cardigan | color Rainbow ombré | status vintage | store none
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com, Oct 28, 2025: 'The exact cardigan from Mother is sold out.'

Only Murders in the Building S5, as Mabel Mora: Black sleeveless shift dress
- id "only-murders-in-the-building#20.0": Ramy Brook | Sleeveless shift dress with leather and silver buttons | color Black | status vintage | store none
  source https://www.yahoo.com/entertainment/celebrity/articles/selena-gomez-wearing-best-fall-185600470.html
  note: ELLE.com, Oct 28, 2025: 'The exact dress is sold out from Ramy Brook.'

Only Murders in the Building, as Mabel Mora: Recurring basics worn across seasons
- id "only-murders-in-the-building#21.0": Sheertex | Sheer tights | color not given | status confirmed | store none
  source https://www.cinemablend.com/interviews/how-to-dress-like-selena-gomez-in-only-murders-in-the-building-costume-designer
  note: Covarrubias to CinemaBlend, Sept 28, 2023: 'We always use Sheertex tights because she's running around.'
- id "only-murders-in-the-building#21.1": Jennifer Fisher | Hoop earrings (various styles) | color not given | status confirmed | store none
  source https://www.eonline.com/news/1341205/decoding-selena-gomezs-coats-and-more-only-murders-in-the-building-style-secrets
  note: E! News (Natalie Finn), Aug 10, 2022: Covarrubias describes Mabel's jewelry as 'including a variety of Jennifer Fisher hoops.'

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/selena-gomez/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/selena-gomez/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
