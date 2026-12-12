# Ariana Grande: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 3 appearances and 8 pieces, all "identified". 6 pieces have a product_url and 3 of those also have alt_urls. `node scripts/check-research.js` reports 0 errors and 0 warnings.

Overall: very little of what she wore in 2024–2026 can be bought. Almost every red carpet, premiere and talk-show look was custom, couture, archival or vintage, and many day looks are named only by brand ("Jimmy Choo pumps", "Saint Laurent suit") with no product name or color. That leaves three looks with at least one piece that is still sold.

**How this was researched**

- Article pages were fetched with curl, and only text from the article body was used. Widgets, carousels and "Shop the look" blocks were ignored.
- I made 30 web searches. The search tool rejected 2 of them because their domain filters included pagesix.com, usmagazine.com, harpersbazaar.com, elle.com or instyle.com, so 28 returned results.
- A product_url is only a page I opened, or a page that appeared in search results for that exact product and color.

## Sources used

- **Who What Wear.** Its "On Ariana Grande:" lines name products and link them inside the article text. I used three articles:
  - Fur-trimmed jacket, Nov 13 2026
  - Valentino Bowow pumps, Feb 20 2025
  - Collarless coats, Jan 31 2025
- **Footwear News / WWD.** wwd.com loaded normally for me; the profile step had hit a TollBit gate. Articles used:
  - Sandy Liang Ballet Pump 40, Nov 11 2026
  - So Kate at the London premiere, Nov 18 2026
  - Romy pumps on Fallon, Nov 19 2025
  - Cassia platforms, Nov 11 2025
  - Drag Race, Jun 2025
  - The Vampire's Wife look, Nov 2024
  - 2024 shoe gallery
  - 2024 Wicked press gallery
  - Other WWD pieces listed on its Ariana Grande tag pages
- **Marie Claire.** Ballet-pumps trend (Nov 11 2026), the Tokyo puffer coat (Feb 18 2025), the cherry-blossom bun at the Japan premiere (Feb 20 2025), the sleeping-bag coat (Dec 3 2024), and several more from its tag pages. Article bodies loaded in full this time.
- **Harper's Bazaar** (Nov 15 2024). Ariana's three pink looks on Nov 14 2024; it places the Leset coat at the Wicked NYC premiere after-party. I first read this through an AOL syndicated copy (not used as a source), then opened the original once.
- **Also read:**
  - W Magazine: the Wicked screening suit, the Sydney airport look, CinemaCon 2024, both Wicked press-tour roundups, the Focker NY premiere
  - The Zoe Report: the 2024 press-tour roundup, the Prada skirt set, the Focker NY premiere, the For Good premiere roundup
  - Bustle: WSJ Innovator Awards, SNL promo, Miu Miu flats, the Versace Medusa '95 bag
  - Fashion Week Daily: WSJ Innovator Awards

## Product links: how each was confirmed

- **2026-11-10 Focker In-Law press junket, NYC.**
  - Date: Footwear News says "between interviews in New York on Tuesday" (published Wed Nov 11), and the Getty caption on Who What Wear's photo says Nov 10. Who What Wear says she was "heading out of a press junket". Marie Claire says it was after a screening.
  - **Nour Hammour Sofie Shearling Jacket, black, $2,290: product_url null.**
    - Who What Wear links it at Net-a-Porter (en-us product 46376663163195240), but Net-a-Porter returned 403.
    - Search showed the Net-a-Porter US designer page listing "Sofie shearling jacket $2,290", but never the product page itself, so I left the link out.
    - Don't confuse it with the "Sofie cropped shearling-trimmed leather jacket" ($2,120, at Net-a-Porter, Mytheresa and FWRD) or Moda Operandi's "Exclusive Olympia Capsule Sofie Jacket". Both are different items.
    - Candidate for a human to check: https://www.net-a-porter.com/en-us/shop/product/nour-hammour/clothing/casual-jackets/sofie-shearling-jacket/46376663163195240
  - **Sandy Liang Ballet Pump 40, Optic White, $495.**
    - Footwear News names "the Sandy Liang Ballet Pump 40 in optic white" in patent leather at $495. Who What Wear links SSENSE's "White Ballet Pump 40 Heels" at $495.
    - The brand page appeared in search results, and Marie Claire's Aug 2026 text links the same URL. The brand site returned 429 when I tried to open it.
    - The SSENSE page appeared in search results; it returned 403 to me.
  - **The Row Parker Bag, black, $3,100.**
    - Who What Wear's text links The Row's own `parker-black-ans-1` page. Marie Claire also names the Parker Bag. The photos show a black strap, so the text and photo agree.
    - therow.com returned 429. In search results its page is titled "Parker Bag Black" and shows "Join the waitlist", so I put it in alt_urls only.
    - product_url is Neiman Marcus "The Row Parker Leather Tote Bag" (prod291260528). The search snippet says $3,100 with black in stock. Neiman returned 403 on other pages, so I haven't opened this one.
  - **Miu Miu Regard glasses, tortoiseshell, $520.**
    - Who What Wear calls them "Miu Regard Glasses" and links Net-a-Porter product 46376663162855579. Footwear News says "Miu Miu Regard glasses in brown"; Marie Claire says tortoiseshell.
    - That product ID appeared in search results on the en-es site ("Rectangular-frame tortoiseshell acetate optical glasses"). The US designer page snippet lists it at $520. I used the en-us form of the same product URL, the one Who What Wear links.
  - **Swarovski Matrix hoop earrings, white, rhodium plated, $179.**
    - Who What Wear links swarovski.com en-US p-M5709256 (Crystal pearl, round cut, white, rhodium plated). Marie Claire also says $179 Swarovski hoops; Footwear News says Swarovski Matrix hoops.
    - swarovski.com returned 403, so I couldn't open the brand page. Who What Wear's link: https://www.swarovski.com/en-US/p-M5709256/Matrix-hoop-earrings-Crystal-pearl-Round-cut-White-Rhodium-plated?variantID=5709256
    - product_url is Borsheims (opened). It shows model number 5709256, $179, InStock, and the brand's own description ("twist on the classic hoop style", alternating zirconia and crystal pearls).
    - Doubts about Borsheims: its title says "Drop Earrings", and the page also shows a "Due to manufacturer restrictions, we are unable to sell this item online… call to order" block next to "Add to Bag". If that is a problem, switch to the Swarovski link above.
  - **Not itemized:** blue jeans, white socks, gloves and the hair ribbon (no brand named).
- **2025-02-18 Haneda Airport arrival, Tokyo.**
  - The outfit articles don't say why she was in Tokyo. Marie Claire (Feb 20 2025) says she "touched down in Tokyo for her latest Wicked premiere". A search snippet (Oricon) dates the Japan premiere to Feb 19. That is the work link.
  - Date: Marie Claire, "On Feb. 18, Grande touched down in Japan".
  - **Valentino Garavani Bowow Pump in Kidskin 45mm, Ivory.**
    - Who What Wear links Valentino's page WS0LB5DDT_098 at $1,050. Marie Claire calls them "cream-colored", $1,050, linking Farfetch item 25713485.
    - Valentino US page opened: variant IVORY, $660, InStock. The JSON uses the brand's current price.
    - Farfetch returned 403. Search found no other store confirming ivory, so alt_urls is empty.
  - **Not itemized:** the black puffer coat and ivory lace tights (no brand).
- **2024-11-14 Wicked NYC premiere, after-party.**
  - Who What Wear (Jan 31 2025) says she wore Leset's pink satin Bobbi Coat to the premiere, with a S/S 98 Chanel dress and Jimmy Choo Romy 85 Suede Pumps. Harper's Bazaar (Nov 15 2024) puts the Leset coat at the after-party, over sheer black tights and "black leather pumps". She wore custom Louis Vuitton on the premiere red carpet itself, which is why the event is named "after-party".
  - **Leset Bobbi Coat, Desert Rose, $1,200: sold out, product_url null.**
    - Who What Wear's text links leset.com `bobbi-coat-desertrose` and said in Jan 2025 that it was "nearly sold out". leset.com returned 429.
    - A search shows Moda Operandi's listing ("Bobbi Satin Coat", designer color Desert Rose, Resort '25, $1,200) marked sold out.
  - **Jimmy Choo Romy 85 Suede Pumps, black, $720 (Jan 2025).**
    - Who What Wear links Mytheresa p00186384 (romy-85-suede-pumps-black). Mytheresa served a bot page.
    - product_url is Jimmy Choo US "Black Suede Pointed Pumps", ROMY85SUE010003, under the Romy 85 path. It was seen in search results (snippet $875); the brand site returned 403.
    - alt_urls are Nordstrom 5649797 and Saks 0400089892108. Both were seen in search, and the snippet gives black suede at $795 and $850. Saks returned 403. Nordstrom's page is a JavaScript shell, so I couldn't confirm the color from it.
    - Small doubt: Harper's Bazaar says "black leather pumps" and Who What Wear says suede. I treated suede as a kind of leather, so not a conflict.
  - **Vintage Chanel S/S 1998 dress:** in the summary only, because no source gives its color.

## Sites that blocked me

None of these was retried, and I didn't reach any of them another way.

- **403:** net-a-porter.com, ssense.com, swarovski.com, us.christianlouboutin.com ("Under maintenance"), us.jimmychoo.com, saksfifthavenue.com, neimanmarcus.com, versace.com, farfetch.com
- **429:** therow.com, sandyliang.info, leset.com
- **Bot page:** mytheresa.com
- **JavaScript shell:** nordstrom.com (loaded, but there was nothing to read)
- **Refused by the safety check:** a Shopify site-search JSON request to nourhammour.com and sandyliang.info. I didn't do that kind of lookup again.
- **Rejected as domain filters by the search tool:** pagesix.com, usmagazine.com, harpersbazaar.com, elle.com, instyle.com
- **Old footwearnews.com URLs** redirect to the FN homepage, so those articles weren't readable.

## Appearances left out, and why

- **2026-11-18 Focker In-Law London premiere.**
  - Custom Vivienne Westwood dress.
  - Christian Louboutin So Kate, which Footwear News describes as "smooth black leather… without being too glossy". FN then adds that the style "is available in black and nude patent leather", $945.
  - Search found only the patent So Kate 120 (3130694BK01), and the Louboutin site returned 403. Linking the patent pump would mean picking a variant the text says she didn't wear, so I left the look out.
  - Swarovski Stilla studs and Mesmera open ring are named, but with no color or size.
- **2026-11-11 Focker NY premiere.** Vintage 1990s Badgley Mischka and Swarovski Matrix hoops (variant not given). FN says her shoes were hidden.
- **2026-11-08 Tonight Show (Focker).** No brands named by a usable outlet.
- **2026 Golden Globes, Critics Choice, AFI:** custom or archival. She skipped the 2026 Actor Awards (Marie Claire) and the Met Gala.
- **2026 street sightings.** Aug 10 2026 NYC (Sandy Liang flats, polka-dot tote) and tour-city sightings were her own time between tour legs; no source ties them to work.
- **2025-12-20 SNL and 2025-12 Seth Meyers:** vintage, custom or Paolo Sebastian, with shoes unnamed.
- **2025-11-18 Tonight Show (Wicked: For Good).** 1930s vintage dress. FN names black suede Jimmy Choo Romy pumps but not the heel height (Romy comes in 60, 85 and 100), so I couldn't pick the product.
- **2025-11 Wicked: For Good premieres and after-parties (Paris, London, Singapore, NYC), Governors Awards.** All custom or vintage.
  - Shoes named without a usable variant: Balenciaga Knife pumps in Paris (no heel height), Louboutin Cassia Nodo Alta in London (no color; Louboutin blocked).
- **2025-11 NYC "promoting Wicked" street style (Who What Wear).** Only "S/S 26 Dior bag", no product name.
- **2025-10-27 For Good NYC screening.** Vivienne Westwood runway gown that Marie Claire says was unreleased.
- **2025-06 RuPaul's Drag Race All Stars.** A TV appearance as a judge, so it belongs to the on-screen step. FN names Jimmy Choo "The Crystal Slipper", a Balmain SS24 runway dress and white Swarovski Matrix hoops.
- **2025-04 CinemaCon.** Black strapless velvet dress, unnamed black pumps.
- **2025-03-02 Oscars and 2025-02 Actor Awards, BAFTAs:** custom, couture or Chaumet.
- **2025-02-09 SBIFF.** Armani couture. Her own Swarovski collab pieces are described only as "crystal-and-pearl hoops and an ear cuff".
- **2025-02-05 Jimmy Kimmel Live.** Celine babydoll dress with no product name; pumps unnamed.
- **2025-02-04 Wicked screening and Q&A with Billie Eilish.** Saint Laurent Spring 2025 tuxedo jacket and trousers with no product names. The brief lists this as "2025-02"; Marie Claire gives Feb 4.
- **2025-01-22 National Youth Theatre Q&A, London.** Pink cardigan, skirt and black pumps, none with a brand.
- **Late 2024 to early 2025 awards events:** Critics Choice, Palm Springs, Golden Globes, nominee luncheons, Academy Women's Luncheon. Couture, vintage, custom or Chanel, which isn't sold online.
- **2024-12-03 CBS Studios, NYC.**
  - Marie Claire names a Norma Kamali black sleeping-bag coat, Louboutin black satin ballet pumps and Gucci sunglasses, but gives no product names.
  - FN calls the shoes black Cassia Lace Up, with no height given.
  - A Yahoo piece links only a "similar" Kamali coat.
- **2024-11-12 NYC Wicked screening.** The Vampire's Wife dress (label closed May 2024), satin Jimmy Choo pumps (model not named) and a Vivienne Westwood Granny Frame bag (vintage per The Zoe Report; no color given).
- **2024-11-06 Sydney airport.** Loewe pink shirt, Toy pumps and a sequinned fruit-and-vegetable Squeeze bag (W). No variants given; probably 2024-season pieces.
- **2024-11-02 Sydney arrival.** The Zoe Report names Burberry's Medium Check Bowling Bag and Burberry rounded heels, but no color, so I couldn't choose a variant.
- **Wicked 2024 premieres (Sydney, LA, Mexico City, NYC red carpet, London) and the Nov 5 Sydney photo call:** custom or couture. The Manolo Blahnik bow pumps at the photo call are unnamed.
- **2024-10-29 WSJ. Innovator Awards.**
  - Vivienne Westwood Couture (Fashion Week Daily).
  - Manolo Blahnik white pointed pumps (Bustle; FN's caption says only "white pumps"), with no model given.
  - Swarovski choker, necklace and ring, with no product names.
- **2024-10-28 Broadway cast screening.**
  - Custom or Atelier Versace vest and skirt, plus Gianvito Rossi white pumps (no model).
  - Versace Medusa '95 Small Tote in white: Bustle's text names and links it (versace.com 1013169-1A10795_1W00P, $2,000 in Oct 2024).
  - versace.com returned 403, and search found no current official listing for the white small tote (only black/gold and red). I treated it as sold out.
  - Bustle dates this screening Oct 26; Marie Claire, WWD and The Zoe Report say Oct 28.
- **2024-10-10 SNL promo.** JW Anderson SS25 runway leather minidress. The Maison Margiela Tabi flats were in a backstage Instagram photo, not this promo look, and no variant is given.
- **2024-10 Sandy Liang gingham set.** From her own Instagram photo dump, not a public appearance.
- **2024-08-28 Prada studio photos.**
  - Instagram post. The Zoe Report's text names only the Prada nylonette bra and the matching skirt; the other pieces in profile.json came from its shopping widget.
  - Prada's bra page (P936M_15AD_F0011) now redirects to the Prada homepage, so it is sold out.
- **2024-07 Paris Olympics day look.** Attended gymnastics with her brother; personal, not work.
- **2024-06-06 Tonight Show.** Balmain SS24 runway look "reworked" for her, and white Jimmy Choo pumps with no model named.
- **2024-04-10 CinemaCon.** Oscar de la Renta petal mini dress. W links Moda Operandi only in its "Shop Ariana's Dress" card, and that page shows every size OutOfStock. Jimmy Choo pumps unnamed.
- **2024-03-10 Oscars.** Giambattista Valli couture. Jimmy Choo Romy in baby-pink satin, with no height given.

## Doubts

- **Jacket color.** "Black" comes from Footwear News ("Sofie shearling jacket in black"). The collar and cuffs are dark brown fur, but I kept the color the source gives.
- **Ballet Pump 40 color.** "Optic White" comes from Footwear News and the brand page. SSENSE calls the same shoe "White".
- **The Row bag.** It is the one item whose color comes only from the article's link (the `parker-black` slug and its search-result title "Parker Bag Black"), not from the article's wording. The photos show a black strap.
- **Two "en-us" product URLs** (Net-a-Porter glasses, Jimmy Choo) are the US form of product IDs that appeared in search results but that I couldn't open because of 403s. Please run `scripts/check-links.js` on them.
- **Valentino price.** $660 is the brand's live price in Dec 2026; the sources gave $1,050 in Feb 2025.

**Review (Dec 12, 2026):** the Swarovski hoops now link Swarovski's US page, the one Who What Wear's text links (5709256). Borsheims says it can't sell the piece online, so it isn't a store link.
