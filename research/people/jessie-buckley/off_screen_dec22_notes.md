# Jessie Buckley: off-screen fill, Dec 22 2026

Output: `off_screen_dec22.json`. 2 new appearances, 3 pieces, all "confirmed" by the brand. All 3 have a product_url I opened on the brand's US store (USD, in stock). No alt_urls. `node scripts/check-research.js` on the file: 0 errors, 0 warnings.

## What was recorded

Source for all three: Otiumberg's own "Introducing Seen on" journal page, https://otiumberg.com/blogs/journal/spotted-on (opened with our User-Agent, 200). Each quote joins the page's intro sentence (which carries the brand name) to the card's own line with " … ".

- **Hamnet press, London (2025-12).** Card text: "Hamnet Press, London - Jessie wears our gold Lower Lobe Ear Cuff and Double Ear Cuff."
  - Lower Lobe Ear Cuff, gold vermeil. The card itself links to `/products/camilla-and-marc-x-otiumberg-lower-lobe-ear-cuff` (recorded in name_in_link). US page opened: "Lower Lobe Ear Cuff", 14kt gold vermeil, $220, in stock. The only other metal is sterling silver, on a separate page.
  - Double Ear Cuff, gold vermeil. The card has only one link (the Lower Lobe cuff), so I found this page myself: `/en-us/products/vermeil-double-ear-cuff`, "Double Ear Cuff", 14-karat yellow gold vermeil, $220, in stock.
- **Hamnet press, Los Angeles (2025-10).** Card text: "Hamnet Press, LA - Jessie is wearing our Roscida Drop Hoops"
  - Roscida Drop Hoops, silver. The card links to `/products/silver-roscida-drop-hoops` (name_in_link). US page opened: $235, in stock.

Product links use Otiumberg's `/en-us/` store, which prices in USD. The un-prefixed pages the card links to showed GBP to my request.

## Doubtful: look at these before publishing

- **Double Ear Cuff metal.** The sentence reads "our gold Lower Lobe Ear Cuff and Double Ear Cuff". I read "gold" as covering both cuffs, and the brand's photo shows two gold cuffs. The Double Ear Cuff is also sold silver plated, and in pavé versions in both metals; the brand calls the pavé one "Pavé Double Ear Cuff" elsewhere on the same page, so the plain one is what's named. If that reading of "gold" is too loose, move this link to candidate_url.
- **Roscida Drop Hoops metal.** The text names no metal. Silver comes from the card's own link, and the brand's photo shows silver hoops. The page says a gold vermeil version also exists.
- **Dates and event names.** The page gives no dates. "December 2025" and "October 2025" come from the brand's image file names (`..._Hamnet_Screening_London_December_2025_styled_by_Danielle_Goldberg...`, `..._Hamnet_Press_LA_October_2025_styled_by_Karla_Welch...`); the images were uploaded 2025-12-22 and 2025-10-06. Event names are the brand's wording.
  - London: the photo shows a red crew-neck jersey top, which fits the 2025-12-17 Hamnet photo call at Shakespeare's Globe (WWD described a red Carven T-shirt there, per the Dec 12 notes). That match is mine, not the source's, so the entry stays "Hamnet press, London", 2025-12. If a person confirms it, rename and date it.
  - Los Angeles: the photo backdrop reads like a film-festival step-and-repeat ("...TIVAL", "RAY...", "JAM..."), so "LA" may be loose. The file name credits Karla Welch as stylist, not Danielle Goldberg. I did not find which October 2025 event this was.
- **Summaries** ("red crew-neck top", "grey blazer over a white shirt") describe the brand's own photos; no source names those clothes.
- **Prices** are today's US-store prices, not prices at the time worn. A search snippet showed the Double Ear Cuff at half price and sold out on the GBP store earlier; the US page today says $220, in stock.

## Looked at and left out

- **2026-03-01 Actor Awards: Balenciaga Duchesse pumps.** HELLO! (opened): "a pair of Balenciaga Duchesse Leather Pumps", no colour. Balenciaga's US store has one black Duchesse Pump (https://www.balenciaga.com/en-us/duchesse-pump-black-869817WCB311080.html, opened: "Duchesse Pump 90mm in black suede goatskin", $1,190, in stock) and one in Azalee. Elle's story reportedly says "black Duchesse pumps", but I only saw that in a search summary: its AOL copy returned 404. HELLO! says leather, the store page says suede, and Balenciaga says the Duchesse comes with a 9 or 11 cm heel. Not recorded. The link above is a candidate for a person to check.
- **2026-04-20 Rome (Bustle):** travel photos, private. No brands named anyway.
- **Jan 2026, Chanel dipped-toe heels (Who What Wear, Jan 18 2026):** "Chanel's new dipped-toe heels", no model, no link, event not stated.
- **Still open from Dec 12, nothing new found:** Sophie Buhai Constellation necklace (length not stated), Alaïa Le Teckel bag (no colour), Diotima Lou skirt (name differs from the Moda Operandi listing), Jimmy Choo Romy / Love / Jenn (no height or colour), Jimmy Fairly sunglasses (no model), Boucheron high jewellery.
- **Hamnet Berlin premiere, Paris photo call, Dublin premiere (Dec 2025):** the only identifications found were Red Carpet Fashion Awards and Yahoo copies of it. Banned; not opened.
- **April to December 2026:** no public-appearance outfit coverage found.

## Blocks

- graziadaily.co.uk: 402 (one request, stopped).
- aol.com: 404 on the Elle Actor Awards copy (one request).
- No 403 or 429 from any host this run. otiumberg.com: 6 page requests and 2 images, spaced out. balenciaga.com: 2 requests.

## Other sources opened

HELLO! Fashion "10 best fashion moments" (re-read for exact wording), Tatler Asia Actor Awards best dressed (no shoes named), WWD via Yahoo Singapore "What the Winners Wore at the 2026 Actor Awards" (no shoes named), Bustle (Rome), Who What Wear (dipped-toe heels).
