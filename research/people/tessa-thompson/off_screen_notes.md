# Tessa Thompson: off-screen notes (step 3)

Researched 2026-12-12, covering Dec 2026 back to Jan 2024. Stylist: Karla Welch.

off_screen.json has 6 appearances and 15 pieces. Every piece is "identified" (no confirmed, custom or vintage). 8 pieces have a product_url, and 2 of those also have an alt_url (the Louboutin Miss Z, which appears twice). `node scripts/check-research.js` reports 0 errors and 1 warning: the same Miss Z pump appears at both Golden Eve and the NYTW gala, which WWD confirms she wore twice.

I used 28 of the 45 allowed web searches.

## Sources used
- **WWD / Footwear News (wwd.com).** The best source. Articles name the model, color and price.
  - This time wwd.com served the full article pages directly (HTTP 200, no TollBit redirect), so I could read the three WWD links from the profile map.
  - Old footwearnews.com URLs redirect to the FN home page.
- **Who What Wear.** Its "On Tessa Thompson:" credit lines text-link the exact products (Attersee, Jude via Mytheresa, Vaquera, Tory Burch, Moncler, Public Laundry, The Row, Ugg, Toteme, Ami Paris).
- **W Magazine.** Text-links the Jude Haze pumps (Mytheresa) for Jun 1 2026. Other W pieces describe looks but name no products.
- **Brand pages I opened:**
  - eckhauslatta.com: Gossamer Top and Skirt, Obsidian, in stock. List $350 and $375, on sale at $260 and $280 in Dec 2026.
  - shopattersee.com: The Brea Bag in Satin, Cream, $395, in stock.
  - toryburch.com: Pierced Pump 166571, black (color 006). $279 in Dec 2026, a few sizes in stock. Who What Wear gave $319 in May 2026.
- **Schiaparelli press pages** (schiaparelli.com/blogs/news) for the Jan 8, Jan 10 and Dec 1 looks; see "Left out" below.
- Also read: Coveteur, Grazia USA and Marie Claire UK. W's Moncler Grenoble show story confirms she attended the Jan 31 2026 Aspen show.

## Sites that blocked me (not bypassed)
- **403:**
  - moncler.com (all pages)
  - net-a-porter.com
  - us.christianlouboutin.com ("Under maintenance" page)
  - ssense.com (Cloudflare)
  - solefeed.com (Cloudflare)
- **429:**
  - public-laundry.com (twice)
  - schiaparelli.com product page
  - mariamcmanus.com (after two searches)
  - shopattersee.com (once; it opened on the second try)
- **mytheresa.com:** returns HTTP 200 but only an empty shell with no product data. I couldn't read the Jude Haze page.
- **Farfetch:** not attempted, since earlier runs found it returns 403.
- **Search tool:** it can't reach vogue.com, elle.com, glamour.com, harpersbazaar.com, instyle.com, people.com or popsugar.com.

## Product links that need a browser check
- **Jude Haze pumps, Mytheresa US** (p01171550). W and Who What Wear both link this page. It appeared in search results; curl got an empty shell.
  - The search snippet gives the designer color as "Off White". The JSON says "White", following W, WWD and the URL.
  - WWD (Jun 2026) says Jude itself sells this style only in ivory, at $590. I didn't use that, since it's a different color.
- **Louboutin Miss Z 100, black patent.**
  - The US page (1250939B439) was seen in search results ("as low as $995", 100mm, patent calf) but returned 403 to curl.
  - The Harrods en-us alt (same B439 color code) was also seen only in search results. The snippet gave $895 there.
- **Moncler Devez jacket, olive green.**
  - Who What Wear's en-us link reads `...-olive-green-K209G1B00002599148892.html`. That code looks like a typo next to the pants' code pattern (…59914889).
  - Search showed the en-cz page `...-olive-green-K209G1B0000259914889.html`, which is what I used. It isn't a US page, and I couldn't confirm it's in stock.
  - The en-us page with the same code is likely, but I didn't see it, so it isn't in the JSON.
  - If neither page is live, drop the Aspen appearance: its pants link is null.

## Doubts
- **Aspen (Moncler).**
  - Who What Wear (Feb 7 2026) only says "recently … in chilly Aspen", so the date is given as "2026".
  - W confirms she attended the Moncler Grenoble FW26 show in Aspen on Jan 31 2026 (a different outfit, a long fur coat). The head-to-toe Moncler street look is very probably from that show weekend, but no source says so. Drop it if street style needs an explicit work context.
  - Pants: Who What Wear links `moncler.com/en-us/.../wool-gabardine-cargo-pants-olive-green-K209G2A0000159914889.html` ($1,560). It was 403, and search didn't show it, so product_url is null.
  - **Boots left out.** Who What Wear credits Envile Buckled Leather Combat Boots (NAP 1647597304187853, color not given, 403). The text says "head-to-toe green" while the photo shows black boots.
- **His & Hers screening, SAG-AFTRA Foundation (NYC).**
  - No date in the source (Who What Wear, May 13 2026), so the date is given as "2026". Search found no event date.
  - The Vaquera links (Farfetch 33942632, Ssense en-tw 19224571) were blocked and not found in search, so they're null.
- **Jun 1 2026.** Event named from WWD ("leaving ABC Studios" during The Fear of 13 promo). W doesn't say whether the Giovanna Flores upcycled dress is one of a kind; it's recorded as identified with no link.
- **NYTW gala date.** WWD (Mar 3) says "Monday night", which is Mar 2 2026.
- **Seth Meyers date.** WWD (Mar 18) says "Tuesday night", which is Mar 17 2026. WWD calls the pieces fall 2026, while Eckhaus Latta's image files say PF26.
- **Golden Eve.** The Golden Eve article itself hedges ("appeared to have opted for"). The later NYTW article states she wore the same patent Miss Z there.
- **Eckhaus Latta prices.** I used the list price; both pieces are currently on sale.

## Appearances left out
- **2026-11-15 Governors Awards.** Schiaparelli Haute Couture.
- **2026-06-13 stage door, James Earl Jones Theatre.** Vintage early-2000s Prada mules (WWD). The Tory Burch SS26 shell necklace isn't named.
- **2026-05-18 Lincoln Center Spring Gala.** Ferragamo FW26 cupro-linen brocade dress, gold twirl necklace and black satin/patent mule wedges (WWD). None is named.
- **2026-05-04 Met Gala.** Valentino dress (custom per search snippets) and Pandora jewelry, not named. The after-party look was Valentino Couture.
- **Apr 2026 Fear of 13 opening.** No designer in a usable source.
- **2026-03 Tory Burch FW26 red sweater and brown skirt.**
  - Who What Wear links Pierced XL Pump 90mm 178955 (color 200, "Brown"), but its own photo alt says "beige heels".
  - That product now redirects to the Tory Burch category page (discontinued). The sweater and skirt aren't named. Marie Claire UK calls the skirt patent.
- **2026-02-27 Fear of 13 press conference and photo call.** Jude Fame pumps in black patent, $630 (WWD). I found no retailer page for the black patent Fame: Mytheresa and NAP list black smooth or brushed leather. The same pair was worn to Puck's Stories of the Season (Nov 2025).
- **2026-02-16 Ami Paris Chez Balthazar.**
  - Who What Wear credits "90mm Ami Paris Two Tone Knee High Boots" ($577, Farfetch 30651013, not opened).
  - The worn pair is navy and light-blue two-tone (WWD and the photo). amiparis.com shows the bicolor knee-high boot only in black, burgundy and green, so I couldn't confirm the color.
- **2026-02-15 Spirit Awards.** Collina Strada FW26 dress and Rouvenat jewelry, not named.
- **2026-02-11 Tory Burch FW26 show.** Grass green Pierced pump, $500 (WWD). It's no longer on toryburch.com: the Pierced Pump family now has only black, dark brown suede and printed calf hair. Sold out.
- **2026-01-31 Moncler Grenoble show, Aspen.** Fur coat look with no items named.
- **2026-01-15 His & Hers promo.** The Acne Studios SS26 and Chanel SS26 looks aren't named. Chanel ready-to-wear isn't sold online.
- **2026-01-11 Golden Globes and Netflix after-party.**
  - Custom Balenciaga and Bulgari jewelry, not named.
  - The after-party Balenciaga SS26 floral leather mules aren't named either ("will soon be available").
- **2026-01-10 Vanity Fair x Amazon MGM party** (Schiaparelli press page, SS26 ready-to-wear). Leather top, white leather skirt and molded-mouth minaudière are described, not named.
- **2026-01-08 Los Angeles** (Schiaparelli press page; burgundy suit and Mini Secret Bijoux bag in black grained calfskin).
  - The page is fine. The Governors Awards headline step 1 saw is a "related posts" tile.
  - Both MINI SECRET BIJOUX BAG listings on schiaparelli.com (s1wll2s6ha0064bo9119179 and …023) show available: false, so it's sold out. The product page itself returned 429.
- **2025-12-09 CCA Celebration of Black Cinema & TV.**
  - Diotima SS26 "Lorraine" look; diotima.us is a parked domain.
  - Jude Sky mule in pink silk satin: the only listing is on solefeed.com (403, a marketplace, not a major store). Selfridges lists a Sky 110 satin mule, color unknown.
- **2025-12-01 Gotham Awards** (Schiaparelli SS26 silver satin top and skirt). Described only, not named.
- **2025-11-23 Franca Fund Gala, Doha.**
  - Custom Balenciaga dress.
  - Balenciaga Duchesse pumps in white calfskin (WWD): Mytheresa's white Duchesse (p01159696) is listed as nappa/lambskin, so I couldn't match it.
  - The Gala earrings aren't on a page I could find.
- **2025-11-06 WIF Honors Gala.**
  - Palomo SS26 skirt suit, not named.
  - Jude Fame pumps in white, $550 (WWD). The only white "Fame leather pumps" listing (Mytheresa p01171702) seen in search may be a different toe shape, and I couldn't open it.
- **2025-10-21 Hedda press day (three looks).**
  - Commission SS26: Who What Wear's "Birkin" link goes to a FWRD Renew resale listing, so I didn't use it.
  - Tory Burch SS26 russet chain pumps and the red skirt look: not named.
  - Willy Chavarria red satin: not named.
- **2025-10-20 Hedda screening, Museum of Arts and Design.**
  - Coveteur names the Maria McManus Flight Jacket in Champagne Silk and the Lace Tulip Skirt in Black Silk.
  - Neither appears in mariamcmanus.com search: only an Oversized Flight Jacket in Black and a Lace Tulip Skirt in White. Sold out in the worn colors.
- **2025-10-19 Newport Beach Honors.** Simone Rocha SS26, not named.
- **2025-10-18 Academy Museum Gala.** Balenciaga SS26 yellow dress, not named.
- **2025-10-11 BFI London Film Festival Academy Party.**
  - Saint Laurent Loulou patent slingbacks in Bordeaux and Ambre, $6,600 (WWD). Not found in search.
  - The Saint Laurent jacket and plaid dress aren't named.
- **Oct 2025 BFI screening.** Erdem SS26 white mini dress, not named.
- **Sep 2025 Film Independent screening of Hedda, West Hollywood.**
  - W's photo caption places the Khaite look here; Coveteur calls it an LA screening.
  - Khaite Quan Top in "deep red": not on khaite.com now, and the color name isn't given.
- **2025-09-18 Manhattan night out.**
  - Ugg Zora Leather Ballet Flats in black and the Toteme T-Lock Convertible Leather Clutch (Who What Wear, with links).
  - Left out because the source gives no work or event context ("out and about … last night"). Add it if that counts as public street style.
- **Sep 2025 New York.**
  - The Row Soft Leather Flat Loafers ($1,290, Neiman Marcus link, Who What Wear).
  - Left out for the same reason: a Backgrid photo with no event context.
- **Sep 2025 Tribeca Chanel Women's Filmmaker luncheon (arrival).**
  - Vintage Chanel jacket, bag and sunglasses, plus the Public Laundry Fiona Apple T-Shirt ($49, Who What Wear link public-laundry.com/products/fiona-apple-tee-copy).
  - The tee page returned 429 twice, search didn't show it, and the color isn't stated. Strong lead for a browser check: if the page is live, this look can be added.
- **2025-09-07 TIFF premiere.** Archival Chanel couture. Sep 10 Hedda NYC screening: archival Celine.
- **2025-05-05 Met Gala.** Custom Prabal Gurung.
- **2025-01-24 Sundance gala.** Pinstripe suit, no designer named (WWD).
- **2024-06-19 V&A Summer Party.**
  - Saint Laurent Yasmeen slingbacks in black silk satin (Footwear News, seen only in a search snippet; the FN URL redirects).
  - No current listing in black: Selfridges shows it out of stock with no color.
- **2024 otherwise:** nothing with named, buyable pieces found.

**Review (Dec 12, 2026):** dropped the Aspen Moncler look. Who What Wear ties it to no event (it may be a holiday), and its only link was a Czech page that search turned up, not the article's own link.
