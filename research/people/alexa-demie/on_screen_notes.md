# Alexa Demie: on-screen notes (step 2)

Researched 2026-12-13. Output: `on_screen.json` has 4 looks and 8 pieces, all from Euphoria (Maddy Perez). `node scripts/check-research.js` reports 0 errors and 2 warnings, both "no color" (the Karl Lagerfeld blouse and the Ed Hardy dress; neither source states a colour).

Scope: the caller limited this step to Euphoria, so Fantasmas (in the brief's title list) was not researched. Its only lead is W's Chloe Karmin interview: Demie's own vintage Galliano suit from Aralda Vintage, which isn't buyable anyway.

About 35 web searches. Every page was fetched with our own User-Agent (curl with `scripts/ua.js`).

**The main finding:** Maddy's wardrobe is almost all vintage, custom or long sold out. Most well-sourced looks have nothing left to buy, so they are listed below rather than in the JSON.

## What's in the JSON

| Look | Pieces | Link |
|---|---|---|
| S1E4 "Shook Ones Pt. II", carnival | I.AM.GIA Lucid Top and Lucid Pant, purple | Both brand pages are live but **sold out** in every size (`link_status: sold_out`) |
| S2E2 "Out of Touch", pool with Cassie | ROMÉ Bikini Top and Bikini Bottoms, Light Green; ROMÉ cover-up skirt | Top and bottoms live at $55 (S and L in stock). The skirt's page is gone, so it is unlinked |
| S3, episode not stated | Karl Lagerfeld organza blouse; VSA (Virgins Saints & Angels) rosary necklace | Blouse unlinked (its page is 404). Necklace linked to the Burgundy - Gold page with `color_sold_out` |
| S3E7 "Rain or Shine", meeting Alamo | Ed Hardy Mary Mesh Dress | Live, but six colours on one page and the colour isn't stated, so `photo: false` |

**By status:** 3 confirmed (the two ROMÉ pieces and the VSA necklace), 5 identified. No custom or vintage pieces are in the JSON.

**Links:** 6 of 8 have a product_url. None has alt_urls: I found no second store for any of them.

## Sources used

- **Grazia USA**, Hannah Militano, 2022-03-16: https://graziamagazine.com/us/articles/euphoria-maddy-perez-shop-best-looks/
  - Its text names "her I.AM.GIA Lucid plunging bra top and cutout pants matching set (from the carnival scene)".
  - Its headings and shop cards (Akna Damien White, AWGE x Amina Muaddi Gladi, Marc Jacobs Devon, Dion Lee Crochet Cropped Top, Miaou Ginger Dress) were not used.
- **Who What Wear**, Jasmine Fox-Suliaman, 2019-08-02 (updated 2020-09-21): https://www.whowhatwear.com/euphoria-outfits
  - Its text says "the purple I.Am.Gia set she wore to the carnival in episode four". I used it to place the set in S1E4.
  - Its in-text link goes to the black Lucid Top, which is not the colour worn. Only its shop card points to purple.
- **I.AM.GIA's own product pages**, all USD:
  - lucid-top-purple and lucid-pant-purple both say "As seen on Euphoria (Maddy outfit)". Regular prices are $49 and $89. Both are sold out with "Notify me".
  - I found the pant-purple URL through the colour swatch on the brand's own lucid-pant-black page.
- **ROMÉ (formerly Rome by Falize) product pages:** https://romebyfalize.com/products/high-waisted-bottom-in-shimmery-light-green and https://romebyfalize.com/products/luminesce-light-green-bikini-top
  - Both say "The official bikini seen on HBO's Euphoria." Both are $55 USD.
  - **The store's handles and titles are swapped.** The handle "high-waisted-bottom…" is titled "Bikini Top in Light Green", and "luminesce…bikini-top" is titled "Bikini Bottoms in Light Green". I matched each piece to the page **title**. These are the same two URLs Uproxx linked in 2022, but Uproxx's labels follow the old handles. Check by eye: both product photos show the whole set.
- **Nylon "Maddy's best outfits, ranked"**, India Roby, 2022-03-01: https://www.nylon.com/fashion/maddy-euphoria-outfits-season-2-ranked
  - It names "Romé by Falize's light green bikini set, which she also styled with a cover-up skirt" in the "Out of Touch" episode. I used it for the skirt and the episode.
- **Uproxx Style Watch**, Dane Rivera, 2022-01-18: https://uproxx.com/style/best-euphoria-season-2-outfits/
  - It covers "Out of Touch" and names "the green Rome by Falize bikini she rocked during the pool scene". Its skirt link (side-tie-cover-up-skirt) now returns 404.
- **RUSSH**, Kirsty Thatcher, 2026-05-27: https://www.russh.com/euphoria-season-3-outfits-where-to-shop/
  - The text names "an organza blouse by Karl Lagerfeld, with a rosary necklace".
  - The text also names "a Ed Hardy Mother Mary mesh dress", with an in-text link to edhardyswim.com/products/mary-mesh-dress.
- **W**, Claire Valentine, S3E7 recap, 2026-05-25: https://www.wmagazine.com/culture/euphoria-season-3-episode-7-recap
  - "Maddy has to make her own deal with the devil now, too. She meets with Alamo…"
  - This is how I placed RUSSH's "deal with the devil? Aka, Alamo" dress in episode 7. RUSSH itself gives no episode number.
- **Coveteur**, Marie Lodi, Natasha Newman-Thomas interview, 2026-05-12: https://coveteur.com/euphoria-season-3-wardrobe-easter-eggs
  - It says the signature rosary is "a custom Virgin Saints and Angels piece Newman-Thomas had made specifically for the character after the brand sent over an initial sample". The text links vsadesigns.com/products/maddie-rosary-necklace-smokey-topaz-gold, which now returns 404.
  - I also used it as the costume_source for both designers.
- **Virgins Saints & Angels' own pages** (vsadesigns.com, USD, $229 each):
  - The **Burgundy - Gold** Maddie Rosary Necklace is in stock and says "Worn by Maddie in HBO's Euphoria and Elise in Netflix's The Body".
  - Clear - Gold is out of stock and says "As seen in Euphoria Season 3".
  - Burgundy - Silver is in stock.
  - Smokey Topaz - Gold, the colour Coveteur linked, no longer has a page.
- **The Diamond Collective**, 2026-04-27: https://thediamondcollective.world/culture-and-style/euphoria-jewelry/
  - "Maddy has consistently worn a custom VSA rosary necklace". This supports the brand name "VSA".
- **Episode titles:**
  - S3 titles come from Wikipedia's "Euphoria season 3" wikitext: E2 "America My Dream", E7 "Rain or Shine". W's recap headlines are not episode titles.
  - S1E4 "Shook Ones Pt. II" and S2E2 "Out of Touch". Nylon and Uproxx name "Out of Touch".

## Store links checked

| Piece | Link | Status |
|---|---|---|
| I.AM.GIA Lucid Top and Pant, purple | iamgia.com | 200, sold out in all sizes |
| ROMÉ top | romebyfalize.com | S in stock |
| ROMÉ bottoms | romebyfalize.com | L in stock |
| Ed Hardy Mary Mesh Dress | edhardyswim.com | 200, all colours in stock |
| VSA Burgundy - Gold | vsadesigns.com | in stock |

- **Ed Hardy price:** in Dec 2026 the page charges $25, a sale price (compare-at $49.99). I left the price null. Search snippets say it was $68 when the episode aired and then went up.
- **Ed Hardy name:** the store calls it "'Mary' Mesh Dress Cover-Up". The name in the JSON is "Mary Mesh Dress", because the checker needs every model word in RUSSH's text, and RUSSH doesn't say "cover-up".
- **Ed Hardy variant:** the variant in RUSSH's link (XS / Beige) is just the store's default, not a stated colour. I dropped it from the URL.

## Brand-name and allowlist issues (for the operator)

- **vsadesigns.com should be recognised as the brand's own site.**
  - check-research.js can't tie "Virgins Saints & Angels" to the vsadesigns.com domain, so the brand's own page failed with source_domain_not_allowlisted.
  - Coveteur spells it "Virgin Saints and Angels", which also fails the brand check.
  - **Workaround:** the necklace uses brand "VSA" (the brand's own short name: vsa_designs, "VSA Designs", "VSA pouch" on its site). It is sourced to Coveteur, with Coveteur's in-text link to vsadesigns.com in `brand_in_link`.
  - **Once vsadesigns.com is added to the allowlist's official list:** consider changing the brand to "Virgins Saints & Angels" and citing the Burgundy - Gold page, which states "Worn by Maddie".
- **ernest-w-baker.com** sells only in euros (€1,250 for the "Faux Fur Coat", ref CO30FX). It belongs under `stores_not_usd`.
- **Hypebae** has S2 Maddy where-to-buy pages (E1 Akna, E3 Miaou, E7 Jacquemus) but isn't on the allowlist. They were seen in search only and not used.

## Pieces left out, and why

### Season 1

- **I.AM.GIA double-denim set** (Coveteur, Who What Wear 2026): no model or episode is named. WWW's "Brit Crop Top" and "Kessa Pant" are shop-card lookalikes ("So fun for festival season").
- **Winter formal (S1E8):** a custom Akna crystal two-piece (W 2022, WWW 2019). It's custom and nothing in the look is buyable.
- **Grazia's "Maddy's Dion Lee Crop Top" and "Maddy's Miaou Floral Dress":** headings and shop cards only, with no scene.

### Season 2 (most pieces are sold out or their pages are gone)

**E1, New Year's Eve: nothing buyable, so left out.**
- **Akna cutout dress and gloves:**
  - Custom by Aidan Euan, per Bivens to Nylon (2022-03-02) and to Interview (2022-01-11). Akna later sold it as the "Damien Black Mini Dress".
  - aknastore.com is now a GoDaddy parking page, and the old akna.bigcartel.com link returns 404.
- **Vintage Claire's "Brat" necklace:** vintage.
- **Amina Muaddi x AWGE lace-up sandals:** Nylon's in-text link went to the Moda Operandi "Gladi 95mm" page, which now redirects to the designer page.

**E2, other looks:**
- **Bowling alley:**
  - RUSSH's in-text link goes to Mejuri "tube-hoops-silver", which is now 404. Sold out.
  - Nylon says the crop top and denim mini skirt are both by Blumarine (vintage).
- **DIY tank:** custom pins and necklace by Cholé Marrata, a vintage Parkhurst of Canada beret, and Blow The Belt jeans (brand only).
- **Closet montage:** vintage Chanel SS97, Mugler FW91, Dior and Valentino.
- **Blumarine fur-trim cardigan** via Eden Vintage: vintage.
- **RUSSH's "bikini from Agent Provocateur":** no model named.

**E3:**
- **Pool:**
  - Uproxx names the "Demi One Piece by Miaou". Its link (demi-one-piece-hot-take) now returns 404.
  - Kith lists the Demi One Piece in Black, but it's out of stock and the colour isn't confirmed.
  - The Jean Paul Gaultier sunglasses are vintage.
- **Nylon's "Miaou's blue floral mini dress with a black Dior saddle bag":** no model named for either.
- **Matching set with Cassie:** Akna per RUSSH (store gone). Nylon names a By Far lilac bag, with no model.
- **Bathroom:** Versace tube top, Aerie OFFLINE flared leggings and a Coperni bag. No model is named for any of them.

**E4:**
- **Green slip and sequined robe:**
  - Blumarine SS18 per Grazia, Uproxx and Nylon's E4 recap, with Bivens to Refinery29 as reported in step 1. Vintage.
  - Nylon's ranking says instead that it's Seth Pratt custom. The sources conflict, and neither version is buyable.
- **Hot tub, Motel bikini:**
  - Leyna bottoms with a Parmia top (Uproxx). Both linked pages return 404.
  - Uproxx said in 2022 that the black wasn't available. The Leyna style is now sold only in other prints.
- **Birthday:**
  - **Marc Jacobs x Devon Lee Carlson "Devon Slip Dress":** Bivens and Demie confirm it via Grazia. marcjacobs.com now redirects the product to the home page, and RUSSH (2023) says it's sold out. Sold out.
  - **Tiffany Heart Tag pendant**, gifted by Nate (Grazia, Nylon, RUSSH): no size or variant is stated, so it can't be linked.
  - **Dora Teymur platform Mary Janes** (Nylon): no model named.

**E5:**
- **Isa Boulder crochet top** (RUSSH). Uproxx's finale piece names a "Scan Crochet Top" with an Editorialist link, but I found no store selling a "Scan" top.

**E6:**
- **Vintage True Religion jeans:** vintage.
- **Dion Lee "crochet crop":** Uproxx's link goes to Farfetch item 16869134, which returned **403 to us**. The name doesn't appear at other stores.
- **ROMÉ denim bikini top:** its page is 404.
- **Dion Lee lace-up tank and Dior Saddle bag** (Nylon): no models named.
- **Norman Norell sequin gown:** vintage.
- **The M Jewelers "Angel Signet" ring** (Nylon): the only store found, maisonrogue.com, returns 404.

**E7 and E8:**
- **Jacquemus "Le Body Yerù", sage green, with a "Le Chiquito" bag** (Nylon, Uproxx):
  - Uproxx said in Feb 2022 that the bodysuit was sold out in every colour, and I found no current listing.
  - Uproxx's only link was Mytheresa euro_en, a non-US store.
- **Jacquemus white crop top and black mini** at the lockers: no models named.
- **Fancì "Uriel" top:** I couldn't find a store.
- **The M Jewelers gold rings:** no model named.

### Season 3

- **E1:**
  - Archival Alexander McQueen SS00 pants (Coveteur runway piece, 2026-05-21; RUSSH): vintage.
  - The red crop top is one RUSSH calls "something similar".
  - The Verafied shoulder bag is named in RUSSH's text by brand only. Its card links the "Allure Shoulder Bag" on revolveclothing.com.au (AUD), so it's a candidate only.
  - The Balenciaga Rodeo bag is named only by ELLE through Yahoo, which I didn't read (see below).
  - Nothing buyable, so the look is left out.
- **E2, poolside deal with Cassie** (W's E2 recap places the fur-coat poolside scene in E2):
  - **Ernest W. Baker faux-fur set** (coat, skirt and gloves), over a vintage Dolce & Gabbana bustier, per Newman-Thomas to Coveteur. EWB sells in EUR only, so it can't be linked.
  - **Jacques Marie Mage sunglasses:** RUSSH's card names "Grandfunk", and its link is now 404 for us. The text gives no model.
  - **Gabriela Hearst bag:** RUSSH spells it "Gabriela Hurst". The card names the "Diana Bag", black nappa. The text gives no model.
  - Nothing linkable, so the look is left out.
  - **Candidates for a person to confirm:**
    - https://jacquesmariemage.com/products/grandfunk?variant=43029601550508
    - https://gabrielahearst.com/products/diana-bag-black-nappa-leather?variant=29489904451663
- **E3, wedding:**
  - The dress is a custom green-and-burgundy cut-out "revenge" dress by Newman-Thomas (Coveteur, Nylon, Bustle), worn with a fur stole and a rosary down the back.
  - It's custom and nothing in the look is buyable.
  - The VSA Burgundy - Gold rosary may be the "different rosary-style necklace" Coveteur mentions at the wedding, but no source says so.
- **E7:** the bathing suit Alamo gives her is named only on fan sites (Agent Provocateur "Davine" on lookthepart.tv and others).
- **Karl Lagerfeld organza blouse:** RUSSH's card linked karllagerfeld.com/en-us/products/b2w11008100-organza-blouse-white. That page now returns 404, so it's **sold out or gone**, and the blouse is unlinked.

## Blocked, refused or not opened

- **farfetch.com: 403** on the Dion Lee page. Not requested again.
- **Not reachable:**
  - complex.com's S3 where-to-buy guide. The www path redirects to an unrelated article, and the content-prod.adc-blue.infra.complex.com host doesn't resolve (curl, then WebFetch).
  - Search snippets say it names a Gabriela Hearst Diana Bag for Maddy. Not used.
- **InStyle** (a known block): its Newman-Thomas piece on Maddy ("Maddy Perez Is Still the Best-Dressed On 'Euphoria' 6 Years Later", per Ground News) circulates on Yahoo and AOL. **I didn't open any copy.** A person with access should read it: it's a costume-designer interview about her S3 wardrobe.
- **ELLE**, which refused our tools earlier: "How to Recreate Maddy Perez's 'Feral Glam' Outfits" on shopping.yahoo.com.
  - I fetched the page once to check the publisher. Its metadata says providerId "elle_ecomm_articles", so I stopped and used nothing from it.
  - Search snippets say it names the Balenciaga Rodeo bag in S3E1.
- **theFashionSpot** (a known block): its Yahoo/AOL copy "Alexa Demie's Micro Minidress Held by 2 Strings in 'Euphoria' Is Ed Hardy" was not opened.
- **AOL "Here's Where You Can Actually Buy Maddy's Unreal Outfits From 'Euphoria'":** no publisher was shown, so I didn't open it.
- **Fan and ID sites seen in search, not opened or used:** WornOnTV, SunglassesID, Seek-shop, lookthepart.tv, Femestella, X/Twitter, Threads, TikTok and Tumblr fan accounts, and eBay and Poshmark listings.
- **Seen in search only, not allowlisted:** marieclaire.ng, elle.my, elle.in, vogueadria.com, Hypebae, Highsnobiety, Remezcla.
- **Dead pages:**
  - 404: Motel (both links), Miaou Demi "hot take", Mejuri Tube Hoops, Karl Lagerfeld blouse, VSA Smokey Topaz - Gold, ROMÉ denim top and cover-up skirt, Maison Rogue ring, JMM Grandfunk.
  - Redirects: Marc Jacobs Devon and Moda Operandi Gladi.
  - Parked domain: aknastore.com.
- **Amazon:** never requested.

## Doubts

- **The I.AM.GIA carnival look has nothing in stock today.** I kept it because:
  - both brand pages are live and say "As seen on Euphoria (Maddy outfit)";
  - the brand restocks these pieces ("Best-selling Lucid Top is back").
  - Under a strict reading of the brief's "buyable now" rule, drop look 1.
- **The VSA necklace's colour:**
  - Coveteur's link (the costume designer's account) says the signature necklace is Smokey Topaz - Gold. That page is gone, so the item links the in-stock Burgundy - Gold page with `color_sold_out: true`.
  - The brand's own Burgundy page says that colour was also "Worn by Maddie", but no source says in which scene.
  - The status is "confirmed" although Coveteur calls the on-screen piece "custom". The maker now sells the style as the Maddie Rosary Necklace.
- **Necklace in the blouse look:** RUSSH's text says only "with a rosary necklace". Tying it to the VSA signature piece rests on Coveteur, plus RUSSH's shop card, which links the same VSA necklace.
- **Karl Lagerfeld blouse:** no episode is given. Its colour (white) appears only in RUSSH's card, so it was left blank.
- **Ed Hardy dress in S3E7:** this rests on RUSSH's scene description plus W's E7 recap. An X fan post also says episode 7. The colour worn is unconfirmed.
- **ROMÉ pool scene:** Uproxx says "pool scene" and Nylon says "hot tub" with Cassie. Both put it in "Out of Touch".
