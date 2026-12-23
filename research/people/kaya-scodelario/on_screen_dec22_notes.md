# Kaya Scodelario: on-screen notes, second pass (2026-12-22)

Goal: more Susie Glass pieces for The Gentlemen, seasons 1 and 2. Output: `on_screen_dec22.json`.

Result: 1 new look, 1 new piece (Swarovski SK7030 sunglasses, season 2). `node scripts/check-research.js` gives 0 errors, 0 warnings.

The show is thinly documented at model level. Loulou Bontemps's interviews name almost no products for Susie ("For Susie, it's not really about the brands"; much of the wardrobe is vintage). I found no further piece that a source names and that can be bought.

## The one new piece: Swarovski SK7030 Cat Eye Sunglasses, Silver

- Source: Hello!, "The Gentlemen season 2 fashion: Where to shop Susie Glass' exact looks" (Carla Challis, 8 Sep 2026). I fetched the page and read the sentence: "Pearl encrusted sunglasses? Something we, and Susie Glass, all need! Hers are the Swarovski Cat Eye Sunglasses (shop here in the US)."
- The words "Swarovski Cat Eye Sunglasses" link (through an affiliate wrapper) to johnlewis.com/swarovski-sk7030-womens-cat-eye-sunglasses/p113102568. That is recorded as name_in_link, and supplies the model, SK7030.
- I fetched the John Lewis page: colour "Silver" (trueColour "Silver/Grey"), EAN 8056262454664, £195.50, in stock. It is a UK page in pounds, so it is not linked.
- product_url is Sunglass Hut US, sunglasshut.com/us/swarovski/sk7030-8056262454664, seen in search results as "Swarovski SK7030 XL (59 - 17) with Grey lenses and Silver frame". The EAN in its address is the one on the John Lewis page. Sunglass Hut answered 403, so it is `unchecked_blocked`: a person needs to open it and confirm it is live and in stock. No price recorded (none seen in USD).
- **Doubts to check before publishing:**
  - Hello! calls them "pearl encrusted". Store listings describe the SK7030 as a metal cat-eye frame with crystals, and the John Lewis page mentions no pearls. Hello! may have the wrong model, or a loose description. Compare the product photo with the still in the Hello! article.
  - The source text names no colour. Silver comes from the page Hello! links.
  - The episode is not stated by Hello!, so it is null.
- Hello!'s "shop here in the US" link is amazon.com/dp/B0DTRN2MRK. I did not open it. It is the source's own link, so the Amazon rule could allow it, but the seller is unread; a person should check it is sold by Swarovski or its official storefront before using it.
- Other US pages seen in search only, variant unknown, not recorded: neimanmarcus.com/p/swarovski-sk7030-cat-eye-crystalized-sunglasses-prod280180141 (a search summary says gold), eyebuydirect.com/sunglasses/frames/swarovski-sk7030-gold-l-32766 (gold).

## Hosts that blocked me (no further requests sent)

- sovajewels.com: 403
- fashioneyewear.com: 429
- sunglasshut.com: 403
- neimanmarcus.com: 403
- indiewire.com: redirects to its bot paywall (tollbit); not followed
- Not tried, because the earlier run recorded refusals: ralphlauren.com, saksfifthavenue.com, graziadaily.co.uk

fairfaxandfavor.com did not block: three product pages fetched about 35 seconds apart (one 200, two 404).

## Sources opened this pass

- Hello! season 2 and season 1 articles (fetched and read in full). Nothing new beyond the sunglasses; the season 1 article has no product links at all.
- Woman & Home season 2 article (read in full).
- The Set Set, Bontemps interview (read in full). Nothing new.
- Netflix Tudum season 2 style feature. Nothing new.
- Netflix Tudum, "Own a Piece of Your Favorite Show With As Seen on Netflix Auction and Store" (3 Oct 2024): "Susie Glass' Marni suit worn by Kaya Scodelario in The Gentlemen". Netflix's own statement, so it would be confirmed, but no model is named and nothing can be bought. Not recorded.
- Tudum Magazine on Substack, "The Costumes of The Gentlemen Season 2" (27 Sep 2026, © Netflix): Susie wears "a head-to-toe Dolce & Gabbana leopard-print pajama set, styled with a white bustier top, headscarf, and chunky jewelry" on the morning of the wedding. I read this through a summarising fetch, not the raw page, and substack.com is not on the allowlist. It is the leopard look already on the site, and suggests that piece is a pajama set, not a suit. Worth a person's look.
- Yahoo copies, publisher checked first, no Susie brands in any: Gold Derby (May 2024), WWD (Apr 2024), IndieWire (Mar 2024), Digital Spy (Mar 2024).
- Awards Focus, Bontemps interview (Jun 2024): no Susie brands.
- Something About Rocks (Sep 2026): says Susie wears "a couple of JLC Reverso's". The author's own call, no model, and the site is not on the allowlist. Not recorded.

## Left out, and why

- **SOVA ring, Rouge collection, season 2 finale.** UNITED24 Media (9 Sep 2026), citing the brand's press release: Susie "wears a ring from SOVA's Rouge collection", chosen with Loulou Bontemps. united24media.com is not on the allowlist, the brand's site refused us (403), and the Rouge collection has several rings with none named. Possible lead for a person: the brand's own announcement.
- **Fairfax & Favor Sienna cape, monochrome houndstooth** (Woman & Home: "Fairfax & Favor, such as Susie Glass' monochrome houndstooth cape"). W&H's link goes to the Sienna cape in Taupe Herringbone. The US page for the monochrome houndstooth colour (fairfaxandfavor.com/en-us/products/the-sienna-wool-cape-monochrome-houndstooth) returned 404 today: sold out, page gone. A search summary says the UK page calls it discontinued. Nothing to link.
- **Fairfax & Favor Frances Jacket, black leather** (W&H: "black leather jacket", linked to the Frances Jacket in tan suede; Hello!: "Susie's exact jacket is out of stock"). The US page (fairfaxandfavor.com/en-us/products/frances-jacket-black-leather) returned 404 today: sold out, page gone. A search summary says the UK page may still have some sizes, but that is a pounds page. Nothing to link.
  - If either F&F page comes back, both pieces can be recorded with name_in_link set to W&H's link. The F&F US site serves USD under /en-us/.
- Everything in the first pass's "Left out" list still stands (Gucci tweed dress, Sandro denim, Really Wild coat, Cavalli dress, Hoorsenbuhs, all season 1 pieces).
- Fan outfit-ID sites (Spotern, ShopYourTV and similar) appeared in search results. I opened none and used none of their data, including episode numbers.

## Season 1

Still nothing that can be bought. No source names a model for any season 1 piece.
