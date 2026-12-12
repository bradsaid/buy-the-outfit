# Sadie Sink: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 4 appearances and 7 pieces (6 identified, 1 custom). 5 pieces have a product_url and none have alt_urls.

`node scripts/check-research.js` first reported 2 warnings: no color on the Bvlgari earrings and the Bvlgari necklace at the BAFTAs. Footwear News names them but gives no metal or color, so I took both items out rather than invent a color. It now reports 0 errors and 0 warnings. The pieces are listed under the BAFTAs below.

**How this was researched**

- Every article link in the brief was fetched with curl. The pages that loaded are listed below.
- I used 41 web searches. Most went to finding more appearances and to confirming product pages.
- Rule followed throughout: a product_url is only a page I opened for the exact product and color. Shop-widget links were never used as identifications.

## Sources used

- **Footwear News / WWD**, the most useful source, because it names Prada and Givenchy shoes with prices. It covered:
  - Tonight Show, Jul 30 2026
  - BAFTAs, Feb 22 2026
  - Live with Kelly and Mark, Jan 7 2026
  - Prada SS27 front-row gallery, Sep 22 2026

  WWD's own pages also helped:
  - Spider-Man press tour round-up, Jul 31 2026
  - Claude Montana on Fallon, Jan 6 2026
  - D23 McQueen look, Aug 15 2026
  - Stranger Things 5 premiere, Romeo & Juliet party, Chanel couture 2024 and cruise 2024 scoops, Tony after-party

  The WWD tag page and RSS feed (wwd.com/tag/sadie-sink/) only list the three newest stories.
- **Who What Wear**, Apr 24 2026. Romeo & Juliet stage-door look, with an "On Sadie Sink:" line in the article text naming the Prada jacket, the Prada loafers and the Paloma Wool bag.
- **Also read:**
  - The Zoe Report: Prada SS27 front row, Spider-Man premiere, style evolution, Ralph Lauren Fall 2025, low-knot ponytail, Tonys 2025
  - Marie Claire: Venice 2025 Armani, Romeo & Juliet, Stranger Things 5 premiere
  - W Magazine: Ashi Studio, Romeo & Juliet, John Proctor opening, O'Dessa NYC, best red carpet
  - Bustle: Ralph Lauren, Stranger Things press
  - Tatler Asia, Harper's Bazaar SG (Chanel Cruise), HELLO!, AOL/Reality Tea (BAFTAs), t2online (LA premiere), Hola US, Footwear News via Yahoo SG (Ashi Studio)

## Product links: how each was confirmed

- **Givenchy Sliced long dress in crepe cady, Ivory (Tonight Show, 2026-07-29).**
  - FN names "a Givenchy Sliced long dress in crepe cady" and calls it white.
  - Givenchy's US site sells three products under that exact name: black, fuchsia and ivory. Ivory is the only white one.
  - Ivory page opened: $2,450, InStock. Its photo matches the thin-strap, square-neck dress in FN's photo.
  - The WWD round-up instead says the dress was "inspired by" Givenchy's spring 2026 collection. FN's product naming is the more specific of the two.
- **Givenchy Boudoir heeled mules in nappa leather with bow, Ivory.**
  - FN gives a 3.7-inch heel and $1,390, and says the style is "also available in black". Its text doesn't name the color worn.
  - FN's own article image pairs her photo with the ivory colorway: cream bow, yellow insole, yellow diamond tip. That is the same image as Givenchy's ivory product shot.
  - Givenchy US page BE30B7E2H6-105 opened: "ivory", heel 3.7 in., $1,390, InStock.
  - The brand site has other colors too: black, vermillon, and one I only saw as code 700. The 2.6-inch version is a different code, BE30CP.
- **Prada Chocolate Brushed Leather Loafers, Black (Romeo & Juliet stage door).**
  - Who What Wear's text links Prada's page for this style. The page opened: color "Black", $1,270, InStock.
  - The text says only "Prada leather loafers", so I checked the article's full-length photo and its alt text ("black"). The shoes are black.
- **Prada Gabardine Shirt Jacket, Brown: product_url null.**
  - Who What Wear names it at $3,450 and links Prada code P8011_17LL_F0324 (old-gabardine-cotton-shirt-jacket).
  - That page now redirects to the Prada homepage on the US, GB and WW sites. I treated it as sold out.
- **Paloma Wool Soft Caye Bag, Burgundy: product_url null.**
  - Who What Wear's text says "burgundy Paloma Wool shoulder bag", but its link goes to the dark-brown version (soft-caye-leather-bag-darkbrown, $440). The photo shows burgundy.
  - I didn't use the dark-brown link, and I left the price off because the $440 belongs to that link.
  - palomawool.com returned 429, so I couldn't find the burgundy page.
- **Prada Metallic Leather High-heeled Sandals, Silver (BAFTAs).**
  - FN names them, "which she wore in silver", at $1,290 in Feb 2026.
  - Prada US page 1X923M_3AU1_F0118_F_DD100 opened: color "Silver", now $1,390, InStock. The price in the JSON is the brand's current one.
  - The F_D100 US URL redirects to the homepage, so use the DD100 one.
- **Prada Patent Leather Slingback Pumps, Red (Live with Kelly and Mark): color_sold_out true.**
  - FN says the red pair is sold out on Prada's site and retailed for $1,200. It describes a 75mm heel and a 3D leather triangle logo, and says the style is still sold in burgundy and black patent.
  - The style is Prada 1I901M_XUW. Its US pages redirect to the homepage.
  - The Canada page (…F0GCM_F_DD75) opened: "Burgundy", CAD 1,750, InStock. That is the product_url, flagged color_sold_out.
- **No alt_urls anywhere.**
  - Net-a-Porter returned 403 on the Givenchy mules, and the search snippets didn't show an ivory version.
  - Mytheresa and Moda Operandi listings use different product names. I couldn't confirm they are the same pieces.

## Sites that blocked me or failed

- **maisonmargiela.com:** 403. This blocked checking the white Tabi pumps.
- **net-a-porter.com:** 403.
- **palomawool.com:** 429.
- **Mytheresa product page:** redirected to the homepage.
- **AOL BAFTA article** (aol.com/articles/sadie-sinks-sideless-backless-mint-192931592.html): 404. **Yahoo CA Chanel article:** 404. **AOL Ralph Lauren roundup:** 404.
- **Footwear News legacy gallery URLs** (Prada and Miu Miu SS25 front row): these now redirect to the FN homepage.
- **Prada US product pages** often redirect to the homepage when a style isn't sold in the US.

## Appearances left out, and why

- **Prada SS27 show, Milan, 2026-09-22.** This was the strongest lead without a product page.
  - FN's front-row gallery says she wore "Prada 95mm Rosette Distressed Leather Slingback Pumps in black".
  - Three searches found no product by that name on Prada or any store. The name reads like a department-store listing.
  - Prada sells a "Leather Slingback Pumps" style (1I713O, floral detail, shaded finish, 95), but only in Dove Gray and White/Black, and under a different name. Linking it would be my own match.
  - The white halter dress, bag and sunglasses are described with no product names.
- **Spider-Man: Brand New Day NYC photocall, 2026-07-17.**
  - The dress is burgundy Maison Margiela. The Zoe Report calls it Avant-Première, but WWD calls it a custom design.
  - The white Tabi pumps come in several heel heights, and no source gives one. margiela.com is blocked.
  - The Spinelli Kilcollin rings aren't named.
- **Calvin Klein Collection SS27 show, NYC, 2026-09-11:** she attended in Calvin Klein Collection, but no source names the pieces.
- **Spider-Man LA premiere (2026-07-27), D23 (2026-08-14), Romeo & Juliet opening night party (2026-03-31):**
  - LA premiere: custom Prada.
  - D23: archival McQueen 2004.
  - Romeo & Juliet: custom Prada with unnamed Repossi jewels.
  - The platform sandals, the gilded pumps and the Fred Leighton ring aren't named products.
- **BAFTAs jewelry:** FN names "Bvlgari Roman Wonders diamond earrings" and a "Bvlgari Wild Pop diamond necklace", but gives no colors. Wild Pop appears to be high jewelry. I removed both from the JSON, as above.
- **The Tonight Show, 2026-01-05:** vintage Claude Montana (WWD), with no buyable piece.
- **Live with Kelly and Mark, second look:** outside the studio she changed into a striped shirt, jeans and a navy coat, with a Miu Miu Club Hotel Regina tote and Prada PR B15S sunglasses (FN). No color is given for the sunglasses, and the tote looks like event merchandise, so I left the look out.
- **Denim bermuda shorts, London, Apr 2026:**
  - Who What Wear names Miu Miu Nappa Leather Ballerinas.
  - But it's a casual sighting ("spotted in London") with no work context. I treated it as private and left it out.
- **Stranger Things 5 premiere (2025-11-06), London screening (2025-11-13), Tonys (2025-06-08), Met Gala (2025-05-05):**
  - Premiere, London screening and Tonys: all custom Prada.
  - Met Gala: Chopard Haute Joaillerie earrings plus an unnamed Precious Lace ring (search snippet only).
  - Snippets mention Jimmy Choo shoes at the Stranger Things premiere, but no source I opened names them. WWD and Marie Claire say she wore no jewelry.
- **John Proctor opening (2025-04-14), O'Dessa NYC premiere (2025-03-11), O'Dessa SXSW (2025-03-08):**
  - John Proctor: archival Westwood and Fred Leighton.
  - O'Dessa NYC: archival Givenchy with unnamed Le Silla boots. The date comes from W's publish date ("last night").
  - O'Dessa SXSW: Prada organza, Tatler only.
- **Venice 2025 (Armani Beauty celebration):** Marie Claire names an Armani tuxedo shirt, cummerbund, trousers and jacket, plus Bulgari High Jewelry. No product names.
- **Ralph Lauren Fall 2025 show, 2025-04-17:**
  - The Zoe Report names a "Ralph Lauren RL 888 Bag" but no size or color.
  - The RL 888 Box bag in Bustle's text belongs to Ariana DeBose, not Sink.
- **Chanel FW24 couture (2024-06-25):** archival Chanel spring 2021 couture dress, with Chanel jewelry, sunglasses and shoes (Who What Wear, Jun 2024). chanel.com is 403, and Chanel doesn't sell these online.
- **Chanel Cruise, Marseille (2024-05):** look 10 of the FW24 pre-collection, with unspecified Coco Crush pieces.
- **Ashi Studio FW24 couture (2024-06-27):** no brands named for the set or the white square-toe shoes.

## Doubtful or worth a second look

- **Romeo & Juliet stage door:** the date is "2026-04" because Who What Wear (Apr 24, 2026) calls it her "most recent outfit" without a day. It's a stage-door exit after her show, which I treated as street style while working. Drop it if you'd rather not use stage-door shots.
- **Tonight Show dress color:** FN says white, and I recorded the brand's name, Ivory, because it is the only white colorway of that product.
- **Red Prada pumps:** the product_url is a Canadian page, because the US site doesn't currently list the style.
