Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is 2026-12-12.

Person: Ana de Armas (slug "ana-de-armas").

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
Blonde, as Norma Jeane / Marilyn Monroe: Recreation of the subway-grate scene from The Seven Year Itch
- id "blonde#0.0": null | Re-creation of William Travilla's white pleated halter dress | color White | status custom | store none
  source https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview
  note: Costume designer Jennifer Johnson to A.frame (Academy), Sep 28, 2022; pleating laid out by Jose Bello per Who What Wear, Oct 2022.

Blonde, as Norma Jeane / Marilyn Monroe: Recreation of a Some Like It Hot performance look
- id "blonde#1.0": null | Re-creation of Orry-Kelly's beaded nude gown, made by Bill Hargate Costumes | color Nude | status custom | store none
  source https://whowhatwear.com/blonde-movie-costume-designer-interview
  note: Costume designer Jennifer Johnson to Who What Wear (Erin Fitzpatrick), Oct 2022.

Blonde, as Norma Jeane / Marilyn Monroe: Recreation of 'Diamonds Are a Girl's Best Friend' from Gentlemen Prefer Blondes
- id "blonde#2.0": null | Re-creation of the pink strapless gown with an oversized bow | color Pink | status custom | store none
  source https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview
  note: A.frame (Academy) interview with Jennifer Johnson, Sep 28, 2022, lists the Gentlemen Prefer Blondes pink gown among the recreations.
- id "blonde#2.1": null | Imitation diamond jewelry from the dealer House Fisher | color Silver | status vintage | store none
  source https://whowhatwear.com/blonde-movie-costume-designer-interview
  note: Jennifer Johnson to Who What Wear, Oct 2022: Chopard could not supply pieces, so fakes were sourced from David at House Fisher.

Blonde, as Norma Jeane / Marilyn Monroe: Recreation of a Niagara look
- id "blonde#3.0": null | Re-creation of the pink dress from Niagara | color Pink | status custom | store none
  source https://newsletter.oscars.org/features/blonde-costume-design-jennifer-johnson-interview
  note: Jennifer Johnson to A.frame, Sep 28, 2022 (describes the fitting; the article does not detail construction)

Blonde, as Norma Jeane / Marilyn Monroe: Everyday, off-set scenes
- id "blonde#4.0": null | Capri pants | color not given | status custom | store none
  source https://whowhatwear.com/blonde-movie-costume-designer-interview
  note: Costume designer Jennifer Johnson to Who What Wear, Oct 2022: 'the everyday uniforms of Capri pants', cut by cutter-fitter Lydia Jakubowski.

No Time to Die, as Paloma: The Santiago de Cuba party scene, where Paloma meets Bond (her only sequence in the film)
- id "no-time-to-die#0.0": Michael Lo Sordo | Alexandra gown | color Navy | status confirmed | store none
  source https://www.christies.com.cn/en/lot/lot-6385181
  note: Christie's lot 8 (sale 21364, consigned by EON Productions): 'Michael Lo Sordo Alexandra gown, worn by Ana de Armas as Paloma', one of four made. Refinery29 Australia (Nov 2021) reported the designer then sold it as the Bond 007 Paloma Maxi Dress.
- id "no-time-to-die#0.1": Jimmy Choo | Vivien clutch in liquid velvet with crystal 'deco' detail | color Blue | status confirmed | store none
  source https://www.christies.com.cn/en/lot/lot-6385181
  note: Christie's lot 8 description (EON Productions consignment), 2022.
- id "no-time-to-die#0.2": Aquazzura | Strappy sandals | color Silver | status confirmed | store none
  source https://www.christies.com.cn/en/lot/lot-6385181
  note: Christie's lot 8 description (EON Productions consignment), 2022.
- id "no-time-to-die#0.3": null | Blue velvet ammunition garter | color Blue | status custom | store none
  source https://www.christies.com.cn/en/lot/lot-6385181
  note: Christie's lot 8: 'designed and made by the costume department'
- id "no-time-to-die#0.4": Chopard | Green Carpet Collection necklace, white gold and pear-shaped diamonds (about 43 ct) | color White gold | status confirmed | store none
  source https://www.jckonline.com/?p=138454
  note: JCK (Karen Dybis), Oct 11, 2021, quoting Chopard co-president Caroline Scheufele on the pieces de Armas wore; Chopard was the film's official jewelry partner.
- id "no-time-to-die#0.5": Chopard | Green Carpet Collection bracelet, white gold and diamonds (about 82 ct) | color White gold | status confirmed | store none
  source https://www.jckonline.com/?p=138454
  note: JCK, Oct 11, 2021 (Chopard/Caroline Scheufele); also Tatler Asia, Sep 23, 2021.
- id "no-time-to-die#0.6": Chopard | Green Carpet Collection earrings, white gold and pear-shaped diamonds | color White gold | status confirmed | store none
  source https://www.jckonline.com/?p=138454
  note: JCK, Oct 11, 2021, quoting Chopard co-president Caroline Scheufele. JCK gives two different carat weights, so we leave it out.

Write your answer to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ana-de-armas/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/ana-de-armas/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
