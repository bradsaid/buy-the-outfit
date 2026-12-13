# Kate Hudson: on-screen notes (step 2)

Researched 2026-12-13. Only title: Running Point (Netflix, 2025–), character Isla Gordon, seasons 1 and 2.

Output: `on_screen.json` has 1 title, 9 looks and 14 pieces.
- Season 1: 4 looks.
- Season 2: 1 look.
- Season not given: 4 single-piece jewelry looks.

`node scripts/check-research.js` gives 0 errors and 1 warning (the Schutz boots have no colour, because no source gives one).

Many season 1 pieces are identified only by brand, or their only store page is in the UK. The brief says a look goes in only if one of its pieces can be bought, so those looks are left out. They are listed under "Left out" below, with candidate links where I found any.

## Sources used

- **Netflix Tudum, 2025-02-28 (Tara Bitran).** Interview with costume designer Salvador Pérez.
  - Also the title's costume_source.
  - Confirms the Jacquemus yellow top and the borrowed yellow Birkin in the episode 3 look.
  - Brand-level confirmation for the Gabriela Hearst opening suit, the Sandro butter-yellow suit, the Seroya pink suit (first game), the Sasuphi pink suit and organza blouse (final game), and the Favorite Daughter cream suit and coat.
- **Harper's Bazaar UK, 2025-03-14 (Hannah Thompson).** I used the Yahoo NZ copy listed in the brief; original_publisher is "Harper's Bazaar UK".
  - In-text links identify the Gabriela Hearst blazer (Mytheresa "Angela wool blazer", black), the Jenny Bird link earrings (Revolve JENR-WL147, "in episode one") and the Sandro blazer (YOOX 49992410VN, "in episode three").
  - The photo captions (Netflix press captions) give episodes 101 and 103.
- **Hello!, 2025-03-31 (Hollie Brotherton).**
  - The Ulla Johnson crimson velvet dress: its in-text link is The Outnet's Cornelia Ruched Velvet Midi Dress.
  - Also supports the Gabriela Hearst opening-scene "black trouser suit", with an in-text link to Net-a-Porter's Angela double-breasted wool-crepe blazer.
  - Its text misspells the brand as "Gabriella Hearst", so the checker can't match it. I quoted Harper's Bazaar UK for that piece instead and named Hello! in source_note.
- **Marie Claire, 2025-02-27 (Hanna Lustig).** Used for the Schutz over-the-knee boots with the Ulla Johnson dress, and to support the episode 3 placement of the Sandro suit.
  - Its shop boxes and "Shop Isla Gordon's Wardrobe" carousel (Gestuz, Helmut Lang, Favorite Daughter Irene Dress, Meshki, Galvan Pandora, the Gabriela Hearst Vesta pants) are shop widgets. None was used as an identification.
- **Favorite Daughter's own newsletter, 2026-04-28.**
  - Headline: "Every Favorite Daughter Look Kate Hudson Wore in Running Point Season 2". Intro: "Here are the Favorite Daughter looks you can shop now from the show."
  - Because the brand itself says she wore these on screen, I counted them as confirmed, not as a bare "shop the look".
  - Used: The Favorite Blazer and The Favorite Pant, both linked by the brand in ivory. I checked the still in the post: an ivory single-button blazer, coffee in hand, at the office.
  - The captions give no episode, so the episode is null.
- **Hyperbole Accessories (the maker).** Its "As Seen On Celebrities" page and product pages say Kate Hudson wore four pieces in Running Point on Netflix:
  - Chunky Gold Hoops
  - Faceted Gold Hoops
  - Dew Drop Necklace
  - Gemma Ring (moonstone and labradorite)
  - Each piece has one variant and a USD price.
  - The page names no season, episode or scene, so each piece is its own look, with season and episode null.
  - The Faceted Gold Hoops product page says "these Chunky Gold Hoops" in its description, which looks like the brand's copy-paste slip. Its title and the celebrities page both say "Faceted Gold Hoops As Seen On Kate Hudson in Running Point". I quoted the celebrities page.
- **Glamour, Feb 2025, Pérez interview** (Yahoo copy, found directly in search). It names more pieces, all brand-level only (see "Left out"). No buyable piece came from it.
- **GMA, 2025-03-20.** Lori Bergamotto's Pérez interview. The products in it are all lookalikes (several on Amazon, not opened). One use: Pérez says the bright pink suit is from "the first episode".
- **InStyle via AOL, 2025-03-14.** Pérez quotes but no brands. It mentions "plunging pinstripes she wears in episode 4". Both the Seroya and the Ronny Kobo suits are pinstriped, so I didn't tie either to episode 4.
- **InStyle via AOL, 2026-03-26** (season 2 trailer) and **Elle via AOL, 2025-03-14** (lookalikes only): nothing used.
- **PureWow, 2025-03-12:** only the sold-out Seroya blazer and the sold-out Generation Love suit (brand only). The rest are lookalikes; nothing used.
- **Episode titles:** Wikipedia episode table (S1E1 "Pilot", S1E3 "The Travis Bugg Affair").

## Store links and checks (all 2026-12-13, our User-Agent)

- **Gabriela Hearst blazer.**
  - product_url is the brand's own "Angela Blazer in Black Wool" page: 100% wool, double-breasted, $2,280, some sizes in stock. The old handle angela-blazer-black-wool now redirects to angela-blazer-black-sportswear-wool.
  - The sources link Mytheresa's "Angela wool blazer" (black, p00756123) and Net-a-Porter's "Angela double-breasted wool-crepe blazer". Both are in alt_urls.
  - Mytheresa served a bot-check page and Net-a-Porter returned 403, so neither alt could be checked.
  - **Doubt:** the brand's current page may be a newer cloth ("sportswear wool") than the 2024 piece. It is the same model, colour and composition, but a person may want to confirm.
  - The item name is "Double-breasted blazer" (the source's heading), because the text never says "Angela". The model name comes only from the links.
- **Jenny Bird link earrings:** the Revolve link is the source's own. Revolve reset the connection (HTTP/2 INTERNAL_ERROR) for our User-Agent, so I treated that as a refusal: unchecked_blocked.
  - Its product name and current colour are unverified. The colour "Gold" comes from the article's heading "The gold earrings".
- **Sandro blazer:** YOOX US page for the item code in the source's link. I saw the US URL in Marie Claire's shop box for the same item code. YOOX returned 403: unchecked_blocked.
  - Marie Claire's shop box calls this item the "Sandro Marigold Blazer". That isn't used as the name, because shop boxes don't count.
- **Ulla Johnson dress:** Hello!'s Outnet link now returns 404.
  - Moda Operandi sells the same "Cornelia Ruched Velvet Midi Dress" (Resort '24, red, designer colour Carnelian). Its page is live but sold out in every size, so link_status is sold_out.
  - **Doubt:** the look has nothing in stock. I kept it because the page exists, but drop it if sold-out-only looks shouldn't go up.
- **Favorite Daughter.**
  - Every product page the newsletter links now returns 404 on shopfavoritedaughter.com: favorite blazer ivory, favorite pant ivory, phoebe bustier, phoebe blazer, cropped fiona pant.
  - Shopbop sells The Favorite Blazer in Ivory, live. Its page for The Favorite Pants in Ivory exists but is sold out. Prices are left null because neither is the brand's own page.
- **Hyperbole Accessories:** Chunky Gold Hoops $40, Dew Drop Necklace $120 and Gemma Ring $40 are in stock. Faceted Gold Hoops $35 is sold out (look kept with link_status sold_out).

## Left out (nothing buyable, or no US store page)

- **Seroya bright pink pinstripe suit**, first game. Episode 1 per Pérez to GMA ("the first episode").
  - Sources: Tudum (confirmed), Marie Claire, Hello! and PureWow (both say sold out).
  - Candidate only: SER.O.YA Natasha Blazer in pink/white stripe, https://seroya.nyc/products/natasha-blazer-pnkws (from search, not opened). No source names the Natasha.
- **Sasuphi pale pink suit and ivory organza blouse**, final game of season 1 (Tudum, confirmed; Harper's Bazaar UK).
  - Harper's Bazaar UK's link is Harrods en-gb (£1,550, "Virgin Wool Blazer 200 Light Pink"). I found no US store.
  - FASHION Magazine (not on the allowlist) puts it in the finale.
- **Favorite Daughter cream suit with matching coat**, the morning after the last game, in the finale (Tudum, confirmed). No product named.
  - Glamour adds that "towards the end of the season, all those fabulous suits are Favorite Daughter".
- **Ronny Kobo pinstripe suit with a Dion Lee corset top** (Marie Claire: Pérez quote and caption). Brand only; no model named. I found no brand post.
- **Jean Paul Gaultier "Tattoo iconic satin bra top"** with a black fine-knit cardigan and belted pencil skirt.
  - Harper's Bazaar UK names it in the text (Mytheresa gb link); Marie Claire also mentions it.
  - Every listing of the black Iconic Bra I could find is outside the US (Highsnobiety EU/CA, Slam Jam AU). The JPG site is rendered by script.
- **Galvan Santorini gown**, season 1 episode 5 ("Beshert"), the engagement party picked with Law Roach.
  - Sources: Harper's Bazaar UK's own article, 2025-03-10, read directly on harpersbazaar.com (satin-crepe, Outnet en-gb link "Santorini twisted halterneck satin-crepe gown"); Hello! ("silk halterneck Santorini gown", sold out); Marie Claire ("white silk Galvan halter dress").
  - Search showed no US Outnet page.
  - Candidate: https://www.modaoperandi.com/women/p/galvan/santorini-halter-gown/597176 ("Santorini Halter Gown", white, triacetate/polyester, "as featured in the bridal lookbook", sold out).
  - I can't confirm it's the same version (satin-crepe vs bridal satin vs "silk" in Hello!), so it's left out.
- **Acne Studios one-shoulder striped waistcoat** with leather trousers and white pumps.
  - Harper's Bazaar UK links Net-a-Porter en-gb (product 1647597326701913); Hello! links senser.net (a European store).
  - Search showed no US page.
- **Ganni black faux-leather mini shirt dress** (Harper's Bazaar UK; photo captioned episode 105). Its link is Outnet en-gb; I found no US page.
- **Generation Love navy tweed skirt suit.** Pérez (Glamour) names a "Generation Love tweed suit"; Hello! and PureWow say it's sold out.
  - Generation Love's own tweed-collection page says "Kate Hudson wore our Betsy Tweed Blazer in the hit series Running Pointe". That is a brand confirmation.
  - But its link (w01851133-betsy-buttoned-tweed-blazer) now redirects to the collection: gone, sold out.
  - Candidate only: Betsy Tweed Jacket in Navy/Gold, https://generationloveclothing.com/products/betsy-tweed-jacket-navy-gold-w03021133 ($435, in stock). It has a different style code, so it may not be the same piece.
  - Note that Hello! linked a Betsy blazer (w01921133) as a "similar" piece, so Betsy comes in several versions.
- **Paige ruffled chiffon blouse with a Victoria Beckham skirt** (Marie Claire caption; Hello! says the blouse is sold out). Brand only.
- **More brand-only pieces from Pérez to Glamour:** an Anine Bing black-and-white houndstooth piece, a Gabriela Hearst gray suit, and a Sergio Hudson jacket ("found that in a clearance rack at Neiman's").
- **Season 2: Favorite Daughter Phoebe Bustier, Phoebe Blazer and Cropped Fiona Pant in "Chesire Houndstooth"** (brand newsletter, confirmed).
  - The brand's pages are 404. Revolve refuses us.
  - Moda Operandi has houndstooth Fall/Winter '25 pages, both sold out, with colour shown only as "print"/"plaid":
    - Phoebe Bustier Top: https://www.modaoperandi.com/women/p/favorite-daughter/the-phoebe-bustier/696442
    - Cropped Houndstooth Fiona Trousers: https://www.modaoperandi.com/women/p/favorite-daughter/cropped-fiona-pant/696454
  - Moda's Phoebe Blazer page (706658) is Resort '26 grey, a different version.
  - I couldn't confirm the Cheshire colourway, so these are candidates only and the looks are left out.
  - The newsletter's three stills look like two scenes: a bustier at a desk, and the double-breasted blazer in a hallway.
- **Powder-blue pumps in episode 3:** no brand given anywhere.
- **Season 2 overall:** apart from the Favorite Daughter newsletter, I found no allowed outlet naming season 2 pieces. The episode guides are all outfit-ID or shopping sites:
  - WornOnTV (banned; it showed up in search results and was not opened)
  - Femestella, The Candidly, Seek: not used and not opened
- **Season 2 costume designer:** Seek's credit of Olga Mill is unconfirmed, and Tudum's season 2 pages name nobody. The title keeps Pérez (season 1, Tudum).

## Blocks and sites not used

- **Refused us this session (not retried by any tool):**
  - net-a-porter.com (403)
  - bergdorfgoodman.com (403)
  - yoox.com (403)
  - mytheresa.com (bot-check page)
  - revolve.com (connection reset)
- **Unusable:** nordstrom.com and nordstromrack.com returned script-only pages with no product data.
- **Not requested** (known blocks, or refused earlier in the session): Variety and its Yahoo/MSN copies, Grazia UK, IMDb, WWD, Footwear News, InStyle direct, Hollywood Reporter, Fashionista, theFashionSpot, Parade, Amazon.
- **Never opened** (banned or fan-ID sites): WornOnTV, Spotern, ShopYourTV, TheTake, CelebMafia, Just Jared, Daily Mail, Tom & Lorenzo, Red Carpet Fashion Awards, Pinterest, Reddit.
- **Off the allowlist, so not used:** FASHION Magazine (fashionmagazine.com), theeverygirl.com, fizzymag.com, heywhatevernevermind.substack (a Variety repackage), Zara Wong's Screenshot This newsletter.
  - I couldn't add any of these to data/source-allowlist.json, because this task may only change files in the person's folder.
