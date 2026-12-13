# Sarah Pidgeon: off-screen outfits, research notes (step 3)

Sourced 2026-12-12. Covers public appearances from 2026-12-12 back to 2024-01. Output: `off_screen.json`, with 11 appearances and 32 pieces (31 identified, 1 custom). 18 pieces have a product_url (8 live, 10 unchecked_blocked) and none have alt_urls. check-research: 0 errors, 7 warnings (explained below).

## Sources used (all opened)
- Who What Wear credit lines and captions (the best source, because they name exact models and link the product):
  - ankle-boots-bootcut-jeans-outfit-elsa-hosk-sarah-pidgeon-2026 (Knicks game)
  - light-wash-jeans-metallic-heel-trend-sarah-pidgeon (ABC Studios)
  - sarah-pidgeon-airport-outfit-french-girl-jeans-and-flats (Gold Coast)
  - loewe-amazona-180-bag (Loewe show caption)
  - cognac-bag-color-trend-celebrities (PFW street style)
  - 90s-black-stovepipe-jeans-outfit-sarah-pidgeon (Milan)
- Marie Claire, fetched with curl and our own User-Agent (it worked; WebFetch cut the pages off):
  - Nike P-6000 / Brisbane
  - Vanity Fair Oscar Party
  - Chanel pre-Oscar slip dress
  - Chanel jeans/jewelry (Coco Crush dinner)
  - Milan Fashion Week 2026
  - Knicks leopard coat
  - strawberry pumps (ABC Studios)
  - high-vamp flats (Gold Coast)
  - Rodeo It bag (PFW)
- W Magazine: sarah-pidgeon-jeans-celebrity-style-red-carpet (both Apr 29 looks), plus the Loewe show piece.
- Bustle: leopard-print-bag-lazy-girl-hack-elevate-simple-jeans. Its text links the Chanel Maxi Flap Bag.
- Coveteur and Nylon were used only to confirm looks, not as item sources.
- AOL, a copy of Page Six ("Sarah Pidgeon pays homage to Carolyn Bessette Kennedy...", Mar 16, 2026): used only for the One Clutch's color, "silver". I found it directly in search.
- Brand and store pages checked by script on 2026-12-12:
  - shopcarelli.com/products/dolly-maxi: live. The default storefront is EUR, but it also sells in USD.
  - balenciaga.com/en-us: Le City medium black and Rodeo medium Tan Cowboy, both InStock.
  - aloyoga.com: Airbrush High-Waist Bootcut Legging, live, $128.
  - loewe.com/usa: Small Amazona 180 in suede, A039AS0X02-0090, "Oro/Chocolat", $4,550, in stock.
  - khaite.com: 1961C in black grey, live, $590.

## Blocked or unreadable (not retried, no copies sought)
- 403 for our script: chanel.com, saksfifthavenue.com, calvinklein.us, givenchy.com, farfetch.com. Their links carry link_status unchecked_blocked, for a person to check in a browser.
- Timed out (treated as blocked): prada.com, fwrd.com.
- Tom Ford product page for the Impossible Bipart Jumpsuit: 404. The page is gone.
- AOL "sarah-pidgeon-carried-timelessly-chic" story: 404.
- The L'Officiel USA gallery had no text. L'Officiel and Fashion Times aren't on the allowlist; I didn't add them or use them.
- I didn't try the known blocks (WWD, FN, InStyle, Parade, THR, Fashionista, tFS, Vogue PH/SG).

## Doubts and judgment calls
- **Apr 29, 2026 (two looks):** W says "On Tuesday evening" for the FYC screening and "Earlier that morning" for the ABC Studios look. W's photo alt text and Marie Claire both say April 29, which was a Wednesday, so I dated both 2026-04-29.
  - The jacket's color varies by outlet: "red leather jacket" (WWW), "tomato" (MC), "deep orange pleated silk jacket" (W) and a "vibrant orange top" (Bustle). I recorded "Red" from WWW, whose credit line names the maker.
- **Givenchy Voyou bucket (FYC):** W says only "a soft black Voyou bucket bag". Givenchy appears to make the Voyou bucket in one size only. Its US page BB518PB2AE gives a single 11.4 x 9.8 x 3.1 in size, and the one "Medium" label I saw had the same dimensions. On that basis I linked FWRD's "Small Voyou Bucket Bag in Black" (GIVE-WY1315). I saw it in search but couldn't open it because FWRD timed out. A person should confirm it.
- **Chanel Maxi Flap Bag:** Marie Claire said on Apr 29 that the bag wasn't on sale yet, and a resale blog says it was released in June 2026. The chanel.com link is the one Bustle's text gives, but I couldn't check whether it's live.
- **Chanel Rectangle Sunglasses:** the color "Black" comes from the page the credit line links (…/rectangle-sunglasses-black/). No article text states the color.
- **Rodeo color "Tan Cowboy"** (Gold Coast) comes from the credit line's link. The PFW credit line states it outright.
- **Balenciaga Le City Bag Medium:** the linked US page (8657602ACJX1629) is now titled "Le City Ultralight Bag Medium in Black". It's the same product reference the source linked, and still $3,550.
- **Loewe Small Amazona 180:**
  - The color "Oro/Chocolat" is Loewe's name for color code 0090, which the WWW caption links.
  - Marie Claire called the bag "ivory-and-brown".
  - The WWW photo alt text ("brown jacket, white trousers, black heels") matches Coveteur's and W's descriptions of her Loewe show look, so I placed it at the show (dated 2026-03-06).
- **PFW street style dated "2026-03":** WWW says she wore the outfit "on two occasions". MC dates the first one to March 5.
- **Khaite x Oliver Peoples 1961C:**
  - Both WWW credit lines link Shopbop's page (1571930680), which is now out of stock, so it isn't used.
  - The product_url is Khaite's own black/grey page, priced at $590 (WWW listed $556).
  - Marie Claire says the Milan pair was "cat-eye shades, still in black".
  - Oliver Peoples' UK page for this frame is out of stock, and its lens description (grey) differs from Khaite's (black).
- **Prada Leather Caban Jacket:** no source states its color, and I couldn't open Saks or prada.com. It's set to photo:false.
- **Calvin Klein The One Clutch:**
  - Marie Claire's text links calvinklein.us …/the-one-clutch/199155786904.html. A second US page (…/VY0434-8IR.html) also showed up in search, so the color the linked page shows is unknown, and it's set to photo:false.
  - The "Silver" color comes from Page Six (via AOL), not Marie Claire.
- **Chanel Coco Crush Earrings:**
  - The MC text names "the Coco Crush collection, including $7,150, diamond-encrusted hoop huggie earrings".
  - The Chanel link (J13710, which search shows as $7,150, 18K yellow gold with diamonds) sits in the article's shop card next to that text, not in the text itself.
  - The text doesn't state the metal, so color is null and photo is false.
  - A person may want to confirm that J13710 is the pair she wore.
- **Chanel Bouton de Camélia Ring:** MC's text links J13039. Chanel's US listing (seen in search) is 18K yellow gold with diamonds at $7,850. A white-gold version also exists, but the source linked the yellow-gold reference.
- **Brisbane, May 2026:** Marie Claire describes it as "during a break from filming". It's a street shot while she was on location for work, not at home, with family or with a partner, so I kept it. Drop it if you'd rather have stricter "working" street style.
- **ALO leggings:** no color is stated. The page sells several colors, so it's set to photo:false.
  - The MC sentence's "appeared to take style notes from Bieber" hedges the comparison with Hailey Bieber, not the identification, so I set hedge_ok on the ALO and Nike items.

## check-research warnings (reviewed, left as they are)
- No color on the ALO leggings, the Brisbane Rodeo, the Extrait de Camélia ring, the Prada Caban jacket and the Coco Crush earrings. No source states them, and filling them in would be guessing.
- "Same piece already listed": the Rodeo Medium in Tan Cowboy (Gold Coast and PFW) and the 1961C sunglasses (Milan and PFW). These are real repeat wears.

## Appearances left out, and why
- **2026-12-07, Vogue best-dressed party, Faux, Tribeca:** vintage Yohji Yamamoto dress only. Step 1's Balenciaga Glove Mules actually belong to the Tonight Show look.
- **2026-12-07, outing on the day of her Golden Globe nomination:** vintage Yohji Yamamoto; nothing buyable.
- **2026-11-30, Gotham Film Awards:** a Colleen Allen F/W 26 jacket and skirt (W calls it a "scarf suit"), but no source names the models. Candidate: colleenallen.com Tailored Scarf Jacket, black, $2,280 (not linked; a name-rule match would be mine).
- **2026-11-17, Chanel holiday dinner (W):** a Coco Crush supple necklace and a Première Galon watch. The metal and variant aren't stated.
- **2026-10-01, Balenciaga SS27 show:**
  - A Rodeo in chestnut suede, size not stated. Candidate: Rodeo Small Camel, waxed suede calfskin, $3,650, live.
  - Bootcut pants, no model named.
- **2026-09-14, Emmys:** custom Chanel, high jewelry, and Jimmy Choo shoes with no model named.
- **2026-08-19, street style:**
  - Khaite Astor dress in earthy brown. Khaite.com shows only black versions.
  - The Rodeo's color isn't stated.
  - The Khaite Colt Slip-On Loafer appears only in W's shop card.
- **2026-08-16, Televerse:** Balenciaga runway minidress.
- **2026-06-08, Chanel Tribeca dinner:** black leather minidress, no model named.
- **June 2026, The Tonight Show:** Yohji Yamamoto dress (no model named in the text) and Balenciaga Glove Mules (not found on balenciaga.com).
- **2026-06-02, Love Story FYC in Los Angeles:** Yohji Yamamoto dress. The only product link was in a shop card (theshopyohjiyamamoto.com "Ry Double Layer Gauze…", $2,080).
- **2026-06-01, Gotham TV Awards:**
  - Tom Ford Impossible Bipart Jumpsuit: **sold out**. The brand's page is gone (404), and FWRD only had a different Backless Bipart Jumpsuit, no longer available.
  - Belperron vintage torsade cuff ($650,000).
  - Nothing else was buyable.
- **2026-05-04, Met Gala:** custom Loewe.
- **2026-03-06, leaving her Paris hotel:** only a repeat of the 1961C sunglasses.
- **2026-03-01, Actor Awards:** Balenciaga runway gown; Rahaminov jewelry not specified.
- **2026-02-26, Prada show:** Prada Bonnie bag, size and color code unconfirmed (MC card only). prada.com timed out.
- **2026-02-14, Khaite show:** no brands named for her pieces.
- **2026-02-11, Good Morning America:** Calvin Klein runway Look 48.
- **2026-02-03, Love Story NY premiere:** Chanel Métiers d'Art runway look.
- **Feb 2026, Jimmy Choo sandals:** no model named.
- **Nov 2026, low-rise jeans with Tabi flats:** the text names no brand.
- **Mar 2026, Adam Lippes Margaux coat:** an Instagram post only, with no event, date or published identification.
- **2025 and 2024:**
  - IKWYDLS premiere: custom Prada.
  - Aquazzura boots: no model named.
  - 2024 Tony Awards: runway Balenciaga, vintage Fred Leighton, and Manolo Blahnik with no model.
  - Stereophonic events and Met Gala 2024: nothing buyable.
- **Pre-Oscar dinner extras:** I left out the Chanel couture two-tone pumps. The text gives only "two-tone pumps from Chanel's Spring/Summer 2026 Couture collection", with no color or model.
- **Vanity Fair Party extras:** I left out the De Beers diamond eternity band (Page Six via AOL). No model is named.
- **Coco Crush dinner extras:** I left out the Coco Crush bracelets ("with and without diamonds", no models named) and the jeans, which MC's text hedges ("might have been").
- **Personal content:** I didn't use a Marie Claire article about a relationship "soft launch".

## Allowlist
No additions. Every source is already on data/source-allowlist.json (whowhatwear.com, marieclaire.com, wmagazine.com, bustle.com, aol.com).

## Operator review (Dec 12)
- Coco Crush earrings: the J13710 link sits in the article's shop card, not its text, so it moves to candidate_url (name now in the source's words; the $7,150 price is in the text, so it stays).
- Givenchy Voyou bucket bag: W names no size, and the FWRD "Small" page was chosen by us; moved to candidate_url.
- Brisbane street style kept: on location for work.
