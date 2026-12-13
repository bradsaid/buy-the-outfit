# Kaya Scodelario: on-screen notes (step 2)

Researched 2026-12-13. Title covered: The Gentlemen (Netflix), Susie Glass, seasons 1 and 2. Costume designer Loulou Bontemps.

Output: `on_screen.json`, with 3 looks and 7 pieces, all from season 2.
- **Status:** 3 confirmed and 4 identified.
  - Confirmed: the Planet Loving Company smoking jacket, trousers and cummerbund. The brand's own pages say so, and The Set Set's interview with Bontemps names the jacket.
  - Identified: by Woman & Home (2) and Hello! (2).
- **Links:** 4 pieces have a product_url, and none have alt_urls.
  - 2 are live: the PLC jacket and cummerbund.
  - 2 are unchecked_blocked: the Ralph Lauren blazer and the D&G earrings (on Saks).
  - 1 piece has a candidate_url only: the PLC trousers.
- **Season 1:** nothing recorded. No season 1 source names a model, so no season 1 look has anything to buy (see "Left out").

`node scripts/check-research.js` gives 0 errors and 3 warnings. Each warning is "no color" (the RL blazer, the RL Fair Isle vest and the D&G earrings), because the sources don't state one.

I checked every source_quote against the page text and each one is verbatim. The Set Set's link carries a screen-reader-only label (", opens in new tab"), which I left out because it isn't visible text.

Episode titles come from Wikipedia's The Gentlemen (2024 TV series) page, read through the API: S2E1 "The Road to Kingdom" and S2E2 "There's a Rat in the Kitchen".

## Sources used

- **The Set Set**, "The Women Of 'The Gentlemen' Are Dressed More Powerfully Than Ever In Season 2" (Eve Hagen Crosbie, 3 Sep 2026). An interview with Loulou Bontemps.
  - Names the Planet Loving Company oxblood velvet smoking jacket, "Susie wears in episode two". Its text link goes to planetlovingcompany.com/products/velvet-smoking-jacket.
  - Also names a "vibrant green Roberto Cavalli silk dress" (rehearsal dinner) and Hoorsenbuhs diamonds. Neither has a model, so neither is recorded.
- **Planet Loving Company, the maker's own pages.**
  - The product pages for the Velvet Smoking Jacket and the Reversible Velvet Cummerbund both say "As seen on Susie Glass (Kaya Scodelario) in The Gentlemen, season 2."
  - The "AS SEEN ON THE GENTLEMEN" collection page says: "Kaya Scodelario wears our Red Velvet Suit, including the Smoking jacket, Velvet Trousers and Cummerbund".
- **Woman & Home (US edition)**, "The Gentlemen season 2 has the ultimate country chic wardrobe" (Caroline Parr, 12 Sep 2026). Names:
  - the Ralph Lauren herringbone blazer, with a text link
  - the Ralph Lauren Fair Isle vest (sold out)
  - the Really Wild red check coat (sold out)
  - Fairfax & Favor's houndstooth cape and black leather jacket. Both links are doubtful (see below).
- **Hello!**, "The Gentlemen season 2 fashion: Where to shop Susie Glass' exact looks" (Carla Challis, 8 Sep 2026).
  - I used only sentences that say Susie wore the piece. The rest are lookalikes (White Stuff, Joules, & Other Stories, Karen Millen, Boden, Dune, H&M, Mint Velvet, Arms of Eve).
  - This is the source for episode one (shooting party), the leopard suit and the D&G earrings.
- **Hello!**, "Susie Glass: 5 Things you need to replicate Kaya Scodelario's wardrobe" (Becky Donaldson, 13 Mar 2024, season 1). It names brands but no models, so nothing from it is buyable.
- **Netflix Tudum**, "How to Dress Like The Gentlemen" (season 2 style feature).
  - The costume_source.
  - Kaya on Susie in Italy: "She's gone full Dolce & Gabbana", noted on the leopard suit.
  - Otherwise only a "Chanel towel" and "a Birkin within a Birkin".
- **Hello!, Katherine Parkinson / Rivals article** (Carla Challis, 12 Nov 2026). It says the PLC velvet suit "was also worn by Kaya Scodelario's character Susie Glass on The Gentlemen series 2". It corroborates the PLC pieces but isn't cited.
- **Opened, with no named Susie pieces:**
  - Country & Town House's Bontemps interview. It names Elizabeth Gage as a jeweller she uses "for Lady Sabrina, or for Susie Glass", but no piece.
  - What's on Netflix's Bontemps interview ("For Susie, it's not really about the brands").
  - Yahoo copy of The Telegraph, "old money look" (men only). I checked the publisher before reading.
  - Yahoo UK copy of The Guardian, "surge in sales". It mentions only "the red velvet suit worn by Susie Glass". I checked the publisher before reading.

## Sites that blocked me (not retried)

- **ralphlauren.com:** PerimeterX "Access to this page has been denied" (307 to a captcha). The blazer link is a URL seen in search results, and is recorded as unchecked_blocked.
- **saksfifthavenue.com:** 403 (DataDome). The earrings link is Hello!'s own text link, recorded as unchecked_blocked.
- **graziadaily.co.uk:** not tried. It refused step 1 with a 402.
  - It has a "kaya scodelario maya jama the gentlemen outfits" shopping piece that may name more pieces.
  - Search summaries hint that Grazia calls the season 1 red velvet suit Stella McCartney, and calls a Massimo Dutti coat an "exact match" for a white-coat look. I couldn't read either claim, and I didn't look for a copy.
- **aol.com:** the copy of "The Gentlemen Star Kaya Scodelario Would Rather Be a Mobster Than a Mob Wife" (Town & Country, per a search summary) returned 404. That's not a block. I didn't look for another copy.
- **RCFA:** I opened no RCFA pages. The only Yahoo pages I read were the Telegraph and Guardian copies above, and I checked each publisher first.

## Per-piece notes and doubts

- **Planet Loving Company store currency.**
  - Our script gets GBP by default (Shopify.country "GB", £695 for the jacket). The store's own country selector includes United States/USD, and `?country=US` serves the same page in USD: $917 jacket, $165 cummerbund, $429 trousers.
  - So the product URLs carry `?country=US`. The USD prices are the store's conversion (rate 1.318 on 2026-12-13) and may move.
  - Both linked pages are in stock (schema InStock) in their single colourway.
- **Velvet Smoking Jacket colour.** The Set Set says "oxblood". The brand sells one colourway, "Red Black", and its alt text says "in red". I used the brand's name, "Red Black".
- **The three PLC pieces in one look (S2E2).**
  - The brand says Kaya wears the "Red Velvet Suit, including the Smoking jacket, Velvet Trousers and Cummerbund". The Set Set places the jacket in episode two.
  - The brand gives no episode, so the trousers and cummerbund are placed in S2E2 because they are the same suit.
- **PLC "Velvet Trousers" (candidate_url only).**
  - The brand's text says "Velvet Trousers". The only velvet trousers in its Gentlemen collection is the "Velvet All-Day Suit Trousers" ($429, in stock, Red Black).
  - Under the strict name rule ("All-Day" isn't in the text), that page is candidate_url only and the piece has no product_url or price. A person could promote it.
  - The collection also lists a "Velvet All-Day Suit Jacket", but the brand doesn't say Kaya wears it, so it isn't recorded.
- **Ralph Lauren Single-Breasted Herringbone Blazer (S2E1 shooting party). Needs a person's check.**
  - Hello! says "Ralph Lauren tweed blazer" for the episode one shooting party. Its text link is ralphlauren.co.uk …/single-breasted-herringbone-blazer-638589.html.
  - Woman & Home says "Kaya's herringbone blazer is a £685 Ralph Lauren style". Its text link is …/single-breasted-herringbone-blazer-100099579.html, a different item number.
  - I found no page for 100099579. A search summary gives 638589 at £685 in the UK, which matches W&H's price, so I linked the US page for 638589 (seen in search results).
  - **Doubts:**
    - The global RL site's slug for 638589 is "herringbone-linen-blend-blazer". 100099579 might be a newer or different (wool) version.
    - The style comes in several colourways (Brown/Cream, Black/Cream, and blue per a search summary), and no source names Susie's colour. So the colour is null and photo is false.
    - A search summary says the US and UK sizes showed as unavailable. RL refuses our script, so this is unconfirmed (link_status unchecked_blocked).
    - If the blazer is sold out, this look has nothing to buy.
- **Ralph Lauren Fair Isle vest:** sold out per W&H, and no model is named. Hello! calls it a "cashmere knitted vest". It has no link and is recorded only to complete the shooting-party look.
- **Dolce & Gabbana Heart and Pearl Stud Earrings (leopard-suit look, Italy).**
  - Hello!'s text link goes to Saks item 0400021386649. Its slug reads "goldtone & imitation pearl heart clip-on earrings", so Saks calls them clip-ons while Hello! says "stud". The name follows Hello!'s words.
  - The colour is left null because the source text gives none (the Saks slug says goldtone).
  - Saks refused us (403). The page is unchecked and has no price.
- **Dolce & Gabbana leopard print suit:** no model named, so no link. The episode isn't stated. Hello! and Tudum place it in Italy, and The Set Set calls it her "bold leopard print look".

## Left out, and why

**Season 2**

- **Swarovski "Cat Eye Sunglasses"** (Hello!, "pearl encrusted").
  - Hello! links John Lewis p113102568, which is the SK7030 in Silver, GTIN 8056262454664, with a GBP price. Its US link is Amazon, which we can't use.
  - The model code SK7030 isn't in the text. Store listings also describe the SK7030 as a metal frame with strass, not pearls, which conflicts with "pearl encrusted".
  - This would be candidate_url only, so that look has nothing to buy and isn't recorded.
- **Gucci "Embroidered Multicolor Tweed Dress"** (Hello!). No product by that name turned up on Gucci or the major stores; it may be an older season. The same look's "red Hermes bag" and "black shades" have no model or brand. Nothing to buy, so not recorded.
- **Sandro studded denim two-piece** (Hello!): "long sold-out", no model named.
- **Fairfax & Favor black leather belted jacket.**
  - Hello! says "Susie's exact jacket is out of stock", and its link goes to the jackets category.
  - W&H's "black leather jacket" link goes to The Frances Jacket in tan suede, which doesn't match the colour or material.
  - Nothing to link. The scene is unknown.
- **Fairfax & Favor "monochrome houndstooth cape"** (W&H).
  - The link goes to "Sienna - Women's Cape - Taupe Herringbone Wool", which isn't monochrome houndstooth, and "Sienna" isn't in the text.
  - Not used. fairfaxandfavor.com also showed GBP to us.
- **Really Wild red check coat** (W&H, season 2 article): sold out, no model named.
  - Hello!'s season 1 article also names "A Really Wild red and white plaid coat she wears layered over a beige babydoll dress". It's unclear whether this is the same coat.
- **Roberto Cavalli green silk dress** (rehearsal dinner) and **Hoorsenbuhs diamonds** (The Set Set): no model named.
- **Chanel towel and Birkins** (Tudum): no model named.
- **W&H's beret, boots, blouse and trench picks:** lookalikes, or worn by other characters (the Holland Cooper Ariella Blouse is Maya Jama's).

**Season 1** (Hello!, Mar 2024): no models are named, so nothing is buyable and no look is recorded.
- Stella McCartney red velvet jacket, shirt and trouser combo
- Dolce and Gabbana pinstriped three-piece suit with waistcoat
- Marchesa emerald green gown with sheer bodice, and the gold ruby and emerald earrings worn with it
- Ralph Lauren Prince of Wales check coat and matching trousers, Hermès Birkin, Christian Louboutin heels and red beret (boxing gym and fish market)
- Carvela stud pumps
- Unbranded pieces: fur-collared camel overcoat, black trench, black leather and shearling coat, camel coat

**Other**

- **Search-only or banned:** Spotern's "Susie Glass Herringbone Blazer" and "Red Velvet Blazer" listings (banned site, not opened).
- **Not credible sources:** retailer and eyewear blogs (pretavoir, Banton Frameworks, Watchfinder's "gold Cartier Tank", Care of Carl) and thequalityedit.com, a blog.

## Other notes

- **Costume designers.** The Telegraph (Yahoo copy, Apr 2024) says season 1 was "Overseen by costume designers Loulou Bontemps and Carly Griffiths". The Telegraph isn't on the allowlist, so the titles record lists only Bontemps, sourced to Netflix Tudum. A person may want to add Carly Griffiths for season 1.
- **Allowlist:** no changes. The Set Set, Hello! and Woman & Home are already on it, and planetlovingcompany.com counts as the brand's own site.
