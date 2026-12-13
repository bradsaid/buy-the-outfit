# Sarah Pidgeon: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| Love Story (FX, 2026) | 5 | 10 | 5 |
| Tiny Beautiful Things, I Know What You Did Last Summer, The Friend, Lazareth, The Wilds | 0 | 0 | 0 |

- **By status:** 3 confirmed, 3 identified, 3 vintage, 1 custom.
- **Links:** 5 pieces have a product_url (J.Crew rollneck, Selima Optique Aldo, L.L.Bean Boat and Tote, and the Levi's 517 in two looks). None has alt_urls: J.Crew, Selima Optique and L.L.Bean sell these only on their own sites, and I didn't add stores for the 517 because no source gives the wash.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 7 warnings:
  - Six are "no color". No source states the color of the Aldo frames, the Birkin, the Boat and Tote, the 517s or the recreated loafers, so I left them null. The four linked pieces among them carry `"photo": false`.
  - One is "same piece already listed": the Levi's 517 appears in two different scenes (Hyannis Port and Ethel Kennedy's house), on purpose.
- **Code change:** To clear an error, I added one line to `scripts/lib/names.js` `BRAND_SPELLINGS`: `'l.l.bean': ['l.l. bean', 'll bean', 'l l bean']`. The brand writes its name "L.L.Bean", but Marie Claire writes "L.L. Bean", and the checker didn't match the two. `--data` still reports 0 errors.
- **Allowlist:** No additions. Every source is already allowlisted: thewrap.com, papermag.com, marieclaire.com and wmagazine.com.

## How I handled a 1990s period piece

Almost all of Carolyn's wardrobe is vintage, archive loans or made by the costume department (Rudy Mance to TheWrap, W, Town & Country, Cultured, Emmy magazine and the Who What Wear podcast). I recorded a look only if at least one piece can be bought now:

- **J.Crew 1988 Rollneck Sweater, E5:** a current product, and the brand confirmed it.
- **Selima Optique Aldo, E1:** the frame is still handmade in NYC. Who What Wear (March 2026) says the style "now comes in three sizes—Aldo, Carolyn, and CBK" and links /products/aldo in its text.
- **L.L.Bean Boat and Tote, E5:** still in L.L.Bean's line.
- **Levi's 517, E6 and Hyannis Port:** the costume designer names the model ("She wore 517's, which is their bootcut"), and Levi's still sells the 517 Bootcut.
  - The pairs on screen were vintage. TheWrap: "All of the jeans were vintage"; the Hyannis pair was dyed and airbrushed. The link goes to the current 517, not the pair worn.
  - Status is "confirmed" because the costume designer named the model.

The vintage, custom and archive pieces in those looks are recorded only to complete them.

## Sources used (all opened with the project User-Agent unless noted)

- **TheWrap, Missy Schwartz, "How Rudy Mance Captured Carolyn Bessette's Iconic Style," June 5, 2026.**
  - Source for the costume designer credit.
  - Hyannis Port look: vintage agnès b. turtleneck and vintage Levi's 517s.
  - Also covers the wedding pieces, the post-honeymoon head-to-toe Prada and the Etsy Prada bag.
- **TheWrap, Booth Moore, WrapStyle "The Verdict on Carolyn Bessette's 'Love Story' Style," Feb 12, 2026.** Opening look: black button-down shirt, flared khakis, oval sunglasses, "the exact beige Prada sandals she owned" and "a perfectly aged Birkin 40."
- **Paper, "Falling For CBK's Timeless Style in 'Love Story'," Feb 26, 2026 (author Joan Summers in the page data).** Opening of episode 1: "her signature Aldo glasses by Selima Salaun."
- **Marie Claire, Amy Mackelden, March 1, 2026.**
  - The J.Crew 1988 Rollneck in Mountain White, in episode 5. J.Crew's Olympia Gayot confirmed it in an Instagram Story.
  - The L.L. Bean Boat and Tote.
- **PureWow, Stephanie Maida, March 3, 2026.** Second source for the rollneck: $98, the men's version (item BW186), confirmed by Gayot, Mountain White.
- **W Magazine, Fawnia Soo Hoo, March 6, 2026 (episode 6).** At Ethel Kennedy's: black turtleneck knit, a recreation of her Prada snakeskin loafers, Levi's 517s and a black Miu Miu faux-fur coat. Also the green plaid Valentino coat from the archive, the pearls dinner and the wedding pieces.
- **Cultured, March 2, 2026.** Its captions give the episode titles "Pilot" (S1E1) and "Battery Park" (S1E5). The paywall on this page is a client-side meter, and the article text was in the page the server sent.
- **Episode 6 title "The Wedding":** Who What Wear (Ava Gilchrist) and People via AOL.
- **Opened for context; they name no buyable on-screen piece:**
  - Town & Country via AOL (Mance interview)
  - Emmy magazine, which mentions the men's Patagonia jacket and the tan Prada military coat
  - Who What Wear's Rudy Mance podcast page and its wedding-dress piece, which mentions Petit Bateau basics, a Yohji skirt-and-shirt set and a floral Chanel midi dress
  - Who What Wear's Selima Optique piece
  - Marie Claire's wedding-dress interview, its pre-production "controversy" piece and its leather-coats piece (off-screen)
  - Vogue's Pidgeon interview
  - Hello! (two pieces)
  - Marie Claire UK's outfit roundup, which only lists lookalikes
  - Coveteur
  - Out
  - The Contending
  - CNN's "The 'Love Story' costumes are great, actually!" via KRDO
  - AP via NBC New York
  - Istituto Marangoni
  - Who Australia
  - CFDA news
- **Product pages:**
  - jcrew.com BW186: opened. Live, with the Mountain White swatch at $98.
  - llbean.com item 33381: opened. Live.
  - selimaoptique.com: refused us. The URL comes from Who What Wear's in-text link and search results.
  - levi.com: refused us. The URL comes from search results.

## Sites that blocked or refused us

- **selimaoptique.com: HTTP 429** on /products/aldo, /products/carolyn and /products/cbk. I didn't retry, and I didn't use any other tool on it. Link status: unchecked_blocked.
- **levi.com: HTTP 403 "Access Denied."** Link status: unchecked_blocked.
- **A few AOL URLs returned 404 (expired copies):**
  - love-story-revealing-just-much-130334688
  - carolyn-bessette-kennedy-iconic-style-134536254
  - why-carolyn-bessette-kennedy-style-130000477
  - 5-essential-accessories-carolyn-bessette-140000777
  - exact-j-crew-rollneck-sweater-183200552
- **Known blocks, not tried:** wwd.com, Footwear News, instyle.com, parade.com, the Hollywood Reporter, Fashionista and thefashionspot.com.
  - The Hollywood Reporter's Pidgeon style interview came up in search; I didn't open it.
  - People's AOL copy refers to an InStyle wedding-dress interview; I didn't look for a copy of it.

## Doubts to check

- **Aldo vs. Carolyn frames.**
  - Paper names the Aldo for the episode 1 opening look. TheWrap only says "oval '90s sunglasses."
  - A search summary attributed the claim that Pidgeon wears the larger "Carolyn" model to "a sunglasses site", likely sunglassesid.com or pretavoir, which are fan or retail ID sites. I didn't use them.
  - Who What Wear says Selima eyewear is worn "in most if not every episode" but doesn't name the model.
  - The page sells the frame with several lens and color options, so the item has `"photo": false`. Worth a human look at the episode.
- **Opening-look shoes.** TheWrap says "beige Prada sandals", and Marie Claire UK also says sandals for the first scene. Paper says "trouser-loafer ensemble." I recorded TheWrap's Prada sandals as vintage ("the exact ... she owned").
- **Birkin 40.** TheWrap calls it "perfectly aged." Marie Claire's pre-production piece says a handbag expert was scuffing up a Birkin in the 40 size, so it may be a newer bag aged for the show. I marked it "identified" with no link (Hermès doesn't sell the Birkin online), not "vintage."
- **Levi's 517 link.**
  - Levi's sells the 517 Bootcut in many washes, each on its own page. No source states the wash worn: the Hyannis pair was "a little bit too light" and dyed.
  - I linked the standard 517 Bootcut page (005174891) from search results, with `"photo": false` and color null. A person may prefer a different wash page.
  - Levi's no longer makes a women's 517. The current 517 is sold as men's, which fits Mance's "517's, which is their bootcut".
- **Boat and Tote variant.** Marie Claire says only "L.L. Bean's Boat and Tote." I linked the Open-Top Boat and Tote, the original 1944 style, with `"photo": false` because no handle color or size is stated. L.L.Bean also sells a Zip-Top and a "Maine-Made" Boat and Tote. Marie Claire doesn't say which scene in episode 5 the tote appears in, so it is a look of its own.
- **Miu Miu faux-fur coat.** W doesn't call this particular coat vintage. W says Mance "hunted down pristine designer vintage matching the exact styles Bessette Kennedy wore," and the coat is a 1990s piece, so I marked it vintage.
- **Snakeskin loafers.** W calls them "a recreation of her Prada snakeskin loafers," so they are custom, with brand null rather than Prada.

## Looks left out (nothing buyable)

- **Wedding, E6:** recreated Narciso Rodriguez dress (custom; Anna Light made three), Manolo Blahnik archive pumps lent by the brand, and Wing & Weft gloves and veil remade from her original pattern (custom).
- **Rehearsal dinner, E6:** gold beaded slip dress (custom recreation).
- **Narciso fitting exit, E6:** green plaid Valentino coat from Valentino's archive.
- **Post-honeymoon Tribeca scene:**
  - vintage Prada menswear V-neck and camel pencil skirt
  - reconstructed brown leather boots
  - black Prada shoulder bag from Etsy
- **Tan Prada military coat, E7:** vintage.
- **Yohji Yamamoto skirt suit:** made by the costume department.
- **Battery Park fight, E5:** men's Patagonia jacket (vintage, from eBay Japan) and a bag from Etsy Croatia.
- **Ethel Kennedy dinner:** black sleeveless dress, pearls and pashmina, all unbranded.
- **E1 commute:** black turtleneck, capris and "square-toed shoes that Prada ... had just turned" (CNN). Vintage and unbranded.
- **Leopard coat:** found at a Los Angeles costume house.
- **White nightgown:** unbranded.
- **Calvin Klein strapless dress:** vintage. AP via NBC mentions it; NBC isn't allowlisted.
- **Unbranded pieces in the recorded looks, not listed as items:**
  - the black button-down and flared khakis in E1
  - the black turtleneck knit in E6
- **Mentions too general to record:** Paper's "J.Crew sweaters" in the early episodes and Who What Wear's "basics from Petit Bateau" name no product or scene.
- **Lookalikes only, not used:**
  - Hello!'s "Get the look" (Boden, Nobody's Child and others)
  - Marie Claire UK's recreation picks
  - Marie Claire's "Shop" carousels
  - Woman & Home's Le Specs sunglasses

## Other titles

- **I Know What You Did Last Summer, The Friend, Lazareth and The Wilds:** I found no coverage that names a piece Pidgeon wears on screen. Step 1 found none either, and one more search today for I Know What You Did Last Summer turned up only premiere coverage.
- **Tiny Beautiful Things:** a 1990s flashback wardrobe with no piece-level coverage, so it was skipped as in step 1.

## Personal content

None used. Coverage of Carolyn Bessette-Kennedy's real life and death, and the Kennedy family's history, was left out. The scene lines describe only the scene.

## Operator review (Dec 12)
- Levi's 517: Mance says all the jeans were vintage, and the link was Levi's current men's 517 bootcut, a choice no source makes (men's or women's, which wash). Moved to candidate_url; status vintage.
