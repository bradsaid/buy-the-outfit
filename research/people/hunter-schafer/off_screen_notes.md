# Hunter Schafer: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 4 appearances and 7 pieces: 6 "identified" and 1 "custom".
- 1 piece has a product_url: the Prada pumps at the Challengers after-party. It is marked unchecked_blocked because Nordstrom refuses our script.
- No piece has alt_urls.
- 3 pieces have a candidate_url only: the Colleen Allen set, the Prada Wish Pouch and the Margiela Tabi heels.

`node scripts/check-research.js` reports 0 errors and 5 warnings:
- 3 × "nothing in this appearance can be bought": those looks' links are candidates only.
- 2 × "no color": no source gives a color for the Wish Pouch or the Steve O Smith dress.

Every source_quote was checked by script against the text of the page it came from.

Overall: she wears current runway pieces (Prada SS27, Marc Jacobs SS27, Vaquera SS27, NIHL SS27, Rick Owens FW26, Junya Watanabe FW26), archive pieces (Prada FW02, FW07 and SS13, Jil Sander FW12 and SS11, vintage Gaultier) and custom gowns. Outlets name these by collection, almost never by product.
- **SS27 pieces are not for sale yet.** I found no store page for any of them. Prada SS27 is not listed anywhere. For Marc Jacobs SS27, a WWD Japan search snippet says Bergdorf Goodman has US exclusivity, but nothing is listed.
- **The FW26 pieces have no US store page I could find** (except Colleen Allen's own store).
- **prada.com refused us.**

So most of the 17 appearances step 1 rated "likely" have nothing that can be linked today. Under the brief's rule ("a look is worth recording only if at least one of its pieces can be bought now"), I left out looks where I found no product page or candidate page at all. Every one is listed below with what each source named, so they can be added once the SS27 runway stock lands (usually Jan–Feb 2027).

## Appearances recorded

| Date | Appearance | Pieces | Link |
|---|---|---|---|
| 2026-11 | Blade Runner 2099 press tour (Colleen Allen set) | Colleen Allen skirt set, storm gray; Manolo Blahnik pumps | candidate_url (Colleen Allen's own store) |
| 2026-05-04 | Met Gala 2026, Saint Laurent after-party, People's Bar | Prada Wish Pouch; custom Steve O Smith mini dress | candidate_url (prada.com/us, variant unknown) |
| 2024-04-16 | Challengers LA premiere after-party, Funke | Prada Modellerie Pointed Toe Pump, moss green ($1,170); Prada mini Galleria bag, gray | product_url (Nordstrom, from the credit line; unchecked_blocked) |
| 2024-03-27 | THR Power Stylists event, Sunset Tower Hotel | Maison Margiela Tabi Patent heels, black | candidate_url (maisonmargiela.com/en-us) |

### 2026-11, Colleen Allen skirt set
- **W Magazine (2026-12-08)** names the piece: "A slim-fitting skirt set from emerging designer Colleen Allen … from Allen's fall 2026 collection … A sewn-in scarf draped elegantly along the neck". Schafer "opted for the storm gray version", with "tonal Manolo Blahnik pumps".
- **Nylon (2026-11-25):** "a rigid steel-gray Colleen Allen skirt suit".
- **Photos:** both come from stylist Dara Allen's Instagram, so the exact day, place and event are unknown. W puts it on the Blade Runner 2099 press tour. Nylon published it on Nov 25, so the date is "2026-11" and place is null.
- **Colleen Allen's own store** (USD, opened 2026-12-13) sells two FW26 pieces in Grey Melange, in stock in sizes 0–10. They match W's description (Italian wool, scarf collar, slim fit):
  - "Tailored Scarf Jacket", $2,280: https://colleenallen.com/products/tailored-scarf-jacket-grey-melange (the item's candidate_url)
  - "Tailored Panel Skirt", $1,520: https://colleenallen.com/products/tailored-panel-skirt-grey-melange
  - Both also come in black, which is what Sarah Pidgeon wore.
  - No source names either product, so both are candidates only. The item is one "Skirt set" because W's text never says "jacket". **A person could confirm the two pieces against the photos and split the item into the jacket and the skirt with these links.**
- Moda Operandi (USD, opened) sells the jacket as "Tailored Wool Scarf Jacket", Grey, FW26, $2,280: https://www.modaoperandi.com/women/p/colleen-allen/tailored-scarf-jacket/739188. It could become an alt_url once the jacket is confirmed.
- **Manolo Blahnik pumps:** no model named, so no link. "Gray" is from W's "tonal" (matching the storm-gray suit).

### 2026-05-04, Met Gala 2026 Saint Laurent after-party
- **Who What Wear (2026-05-20)** says she changed into "a custom dress by emerging British designer Steve O Smith and carried one particular accessory: Prada's Wish Pouch." The text says the Wish comes in silk, Re-Nylon and leather, and in many shades. It doesn't say which one she carried.
  - The article's "On Hunter Schafer" section has no credit line. Its shop box (Silk Duchesse $1,290, Re-Nylon $795) is not an identification.
- **Marie Claire (2026-05)** calls it "a custom mini dress from Steve O Smith" with "a splash of Spring 2026 color trends atop her drawstring Prada pouch" (no color named).
- **W, Zoe Report and Nylon** say only "In Steve O. Smith". Nylon puts it at the Saint Laurent after-party.
- **Colors from sources I couldn't use:**
  - Harper's Bazaar Singapore (search snippet; not on the allowlist) says "a yellow bag".
  - realitytea.com (not credible) says "a bright yellow handbag" and black Christian Louboutin pumps.
  - The pouch's color is left null.
- **candidate_url:** the US Silk Duchesse Wish pouch (1NK063_2G6B_F077G), seen in search results. I don't know what color F077G is, and prada.com refused us. **A person should match the material and color to the photo and swap in the right variant.**
- The date and the venue (People's) also appear in a Getty caption seen in search.

### 2024-04-16, Challengers LA premiere after-party at Funke
- **Who What Wear (2024-04-19):** "On Schafer's feet were Prada's green satin pumps from the S/S 24 show". The credit line reads "On Hunter Schafer: Prada bag and Modellerie Pointed Toe Pump ($1170)". The words "Modellerie Pointed Toe Pump" link to https://www.nordstrom.com/s/modellerie-pointed-toe-pump-women/7710375 (taken from the affiliate link's own destination).
- The same article says the pumps "aren't available yet in the moss green she's wearing but can be purchased in red and brown". So the item has color_sold_out: true.
- nordstrom.com answered our User-Agent with a scripted bot-check page, not the product page. So link_status is unchecked_blocked. The style is 2.5 years old and may be gone. **Please check it in a browser.**
- **The bag:** "a mini gray Galleria bag". Size and color are stated, the material is not, and the credit line ("Prada bag") has no link. No link recorded.
- The relaxed black suit has no brand, so it is not recorded.
- **Date:** Footwear News (Yahoo copy, 2024-04-17) dates it to Tuesday, and its Getty caption says April 16, 2024. FN calls the venue "Funke Restaurant in Los Angeles"; Who What Wear says Beverly Hills.

### 2024-03-27, The Hollywood Reporter Power Stylists event
- **Footwear News**, via a Yahoo copy I found directly in search. Its provider field reads "footwear_news_642", and I opened the copy only, never footwearnews.com.
  - Its text: "wearing black Maison Margiela Tabi Patent heels". Its "About the Shoes" section adds black patent calfskin, a pointed cleft toe and "a 3.75-inch stiletto heel".
  - She attended to support her stylist Dara Allen, who was in THR's Power Stylists issue. The date and venue come from FN's Getty captions (March 27, Sunset Tower Hotel).
- **candidate_url:** Maison Margiela's US "Tabi patent pump" page (S39WL0131P4347T4028), seen in search results. The search summary says the US page offers black and red, and the UK listing gives an 11 cm heel. That doesn't match FN's 3.75 inches.
  - maisonmargiela.com returned 403 to our script, so I couldn't check the color code or heel. Candidate only.
- No other piece of this outfit is identified by an allowed source.

## Appearances left out, and why

**2026**
- **2026-12-10, The Game Awards:** W names the Prada spring 2027 pink pleated skirt and jacket set. SS27 isn't in stores, and no shoes or bag are named.
- **2026-12-01, Today show (Midtown):**
  - W and Zoe Report name the Rick Owens fall 2026 goat-hair coat. Searches turned up runway coverage only, with no store page for the women's goat-hair coat. The Tower coats at HBX and Farfetch are wool or whipcord.
  - The cutoff denim shorts and the XL leather or cargo-pocket boots have no brand.
  - A CNN Style story (syndicated on keyt.com, not on the allowlist) and Grazia's shaggy-coat story (graziamagazine.com returned 404) add nothing usable.
- **2026-11-30, The Tonight Show:** Zoe Report says "Vaquera's Spring 2027 collection … cropped olive jacket … coordinating cargo trousers and Christian Louboutin cage wedges". The Vaquera pieces aren't in stores, and no Louboutin model is named.
- **2026-11-30, SiriusXM:** Zoe Report names "Junya Watanabe's Fall 2026 leather coat". I found no store page. The black tights and wedges have no brand.
- **2026-11-19, London photocall:** an archive Prada fall 2002 PVC raincoat (vintage), plus a turquoise bra and wrap skirt from Prada SS27 (not in stores).
  - Nylon's wording is "inspired by the Spring 2027 collection". That is a hedge, so W's wording would be the source if this is added later.
- **2026-11-17 London screening (custom Celine) and 2026-11-12 LA premiere (custom Prada corset and coat):** custom. Pumps and tights have no brand.
- **2026-11-04, WIRED World Fair, Miami:** NIHL spring 2027 sequined hoodie top and striped skirt. These are upcycled runway pieces with no store listing found. Tatler's lilac pointed pumps have no brand.
- **2026-10-10, NYCC:** Prada SS27 look 35 (W): a magenta pencil skirt and a turquoise striped bandeau, not in stores. Tatler's "black patent mules on curved block heels" have no brand.
- **2026-10, Academy Museum Gala:** custom Prada (Tatler).
- **2026-09-22, Prada SS27 show:**
  - W describes a black trench, a nude skirt and yellow-tinted sunglasses, but doesn't credit each piece to Prada.
  - Zoe Report names no brands.
  - Tatler's "compact Prada top-handle bag" has no model.
- **2026-07, San Diego Comic-Con:** a Marc Jacobs SS27 runway look (W and Nylon), with no store page found.
  - The colors differ between the two outlets (W: fuchsia bodysuit, crimson tights; Nylon: red bodysuit, orange tights, brown nylon shorts).
  - The Prada SS18 coat (her own archive) and the Jil Sander SS11 dress are archive pieces.
- **2026-06-03, Prada Mode, Hotel Chelsea:**
  - W: Prada fall 2026 peridot sequined shift dress, yellow knee-high satin boots with lemon-yellow floral beadwork, yellow silk pouch bag.
  - Nylon: "yellow brocade boots", a "Fall/Winter 2026 style".
  - No product names. Searches found no US store page for the boots or dress, and prada.com refused us.
  - **A person could look for these on prada.com/us in a browser.** Even then they'd be candidates unless a source names the product.
- **2026-05-04, Met Gala 2026 (red carpet):** custom Prada.
- **2026-04-07, Euphoria S3 premiere:**
  - W says "Part of Roberto Cavalli's spring 2026 collection". Search results (an AOL headline, and step 1's TheFashionSpot snippet) call it a custom Cavalli corset gown.
  - Following the instructions, I treated the gown as custom. Without a buyable piece (the brown pumps have no brand), the look is left out.
- **2026-02-01, Grammys after-party, Bar Marmont:** Who What Wear: "Custom Ludovic de Saint Sernin dress".
- **2026-12, airport, leaving New York:**
  - Who What Wear (2026-12-05) has the best-linked piece I found for her: "the celebrity-favorite Prada Route Bag in black". The credit line "On Hunter Schafer: Prada Route Bag ($5200)" links https://www.prada.com/us/en/p/prada-route-large-leather-tote-bag/1BG644_2G6F_F0002_V_OOO.
  - Left out: it is travel, not a working event (the article only says she was "catching a flight out of New York City"), and it is a Backgrid paparazzi photo.
  - **If you count press-tour travel as street style, this look can be added as is.** It also has an unbranded black wool coat, black sweatpants, flat suede boots and a printed scarf.
- **Not working events:** the Chateau Marmont night out in a coral minidress and purple capelet (W 2026-09-21), the Charli xcx concert (W) and the Chateau Marmont party with Lemaire shoes (W, 2025).

**2025**
- **2025-09-03, Gentle Monster Haus Nowhere Seoul:** archival Jil Sander FW12 dress. W's "techy Gentle Monster frames" names no model. The neon orange stilettos have no brand.
- **2025-05-05, Met Gala after-parties:** Dilara Findikoglu ivory corset dress, white shoulder bag, "peep-toe Louboutin heels" (W). No model is named for the heels or the dress, and I found no store page.
- **2025-05-05, Met Gala:** Prada tuxedo look, Met Gala custom.
- **2025-02-27, Prada FW25 show:** WWD via a Yahoo copy found in search (provider wwd_409; I never opened wwd.com). It names a satin coat, a pink top, satin micro shorts, gray knee socks, mules, and "one of the label's Saffiano handbags in the trendy shade of butter yellow". No model, and FW25 pieces are off sale.
- **2025-02-22, Independent Spirit Awards:** Prada SS25 floral dress with striped peep-toe heels (WWD, same story). Off-season, no model.
- **2025-01-29 and 2025-01-30, Paris Couture Week:**
  - Jean Paul Gaultier couture show (Marie Claire): lace peplum set, unbranded open-toe booties.
  - Dîner de la Mode (W): vintage Gaultier, "fluorescent yellow ballet heels" with no brand. A blog (yournextshoes.com) guesses Louboutin "Dolly" with a hedge; not usable.

**2024**
- **2024-05-18, Cannes photocall:** white Prada (reported custom) with pale blue satin pumps (no brand).
- **2024-05-17, Kinds of Kindness premiere:** custom Armani Privé. The sapphire and diamond jewelry has no brand.
- **2024-05-16, Nespresso x Brut party, Cannes** (step 1 called this the 17 May "premiere after-party"):
  - W, published May 17, says "last night" and calls it "a tea-length floral skirt and a matching corset … Vivienne Westwood pieces" with citrus-yellow peep-toe pumps.
  - The Zoe Report (May 17) says it was May 16, before the Nespresso x Brut party: "an off-the-shoulder floral midi dress courtesy of Vivienne Westwood", "a scarlet red Prada shoulder bag and pointy yellow kitten heels from Roger Vivier".
  - Zoe's text links the dress to Westwood's "Sleeveless CJ Midi Dress" in Folk Flower, but only on the en-gb page. Search shows it out of stock at €1,035, and I found no US page.
  - The Roger Vivier and Prada pieces have no model. The two outlets also disagree (dress vs skirt and corset). Nothing buyable.
- **2024-04-11, GQ Creativity Awards:** hand-painted Marni gown and custom Marni pumps (FN).
- **2024-03-14, SXSW Cuckoo premiere:** archive Prada FW07. FN's brown satin pumps have no brand.
- **2024-03-06, Vanities:** archive Prada SS13.
- **2024-02-22, Prada FW24 show:**
  - W: a Prada men's coat worn as a dress, a mini nylon bag with a Satyr-head clasp, sheer tights, pointed stilettos.
  - These 2024 pieces are off sale, and no model is named. Schafer's own quote is via Vogue, which I didn't open.
- **2024-02-16, Berlinale:**
  - Premiere: Margiela couture.
  - Daytime look: Acne Studios SS24 feathered dress (2024 runway, off sale), and "a velvet pair of Margiela's cult-favorite Tabi flats" (no color). Search shows Margiela's current velvet Tabi ballerina is a new pleated, distressed version on preorder, which I can't tie to the 2024 pair. maisonmargiela.com returned 403. Left out.
- **2024-01, Schiaparelli SS24 couture show** (FN says only "in January"):
  - Footwear News (same THR Yahoo story) says "a pair of Trompe-l'oeil mules in a black and gold colorway from Schiaparelli".
  - Schiaparelli's own product page (cs101001999) now returns 404, and the shop shows euro prices. Harrods (GBP, not linkable) lists them as out of stock.
  - No buyable US page. **If a US page turns up, this is a well-named piece.**
- **2024-01-07, Golden Globes:** custom Prada.

## Sources used
- **W Magazine:**
  - Game Awards, Today, raincoat/London photocall, Miami, Colleen Allen, NYCC, Prada trench, Marc Jacobs, Prada Mode, Euphoria, Met 2025 after-party, Cannes, Prada FW24, Berlinale
  - color-blocking (Chateau Marmont), LA premiere, Celine, Seoul, Paris (Dîner de la Mode), Met 2026 after-parties
- **The Zoe Report:** Blade Runner press looks, Prada SS27 front row, Met 2026 after-parties, Cannes off-duty (2024).
- **Nylon:** Nov 25 2026 press-tour story, June 4 2026, Comic-Con, Met 2026 after-parties, MFW SS27 front row, and a 2022 Prada story (out of range).
- **Tatler Asia:** Blade Runner style story.
- **Who What Wear:**
  - Challengers satin Prada heels, Prada Wish Pouch, airport flat-boots story
  - Met 2026 after-party and Grammys after-party roundups
  - the Fashion Awards and CFDA 2026 roundups (no Schafer)
- **Marie Claire:** tag page, Met 2026 after-parties, the Gaultier peplum story (2025-01-30).
- **Footwear News (Yahoo copies, provider footwear_news_642, found directly in search):**
  - THR Power Stylists (2024-03-28)
  - Funke "green statement" (2024-04-17)
  - 2021 stories, out of range
- **WWD (Yahoo copy, provider wwd_409):** Prada FW25 show (2025-02-27).
- **Stores opened with our User-Agent:** colleenallen.com (jacket, skirt, collections), modaoperandi.com (Colleen Allen jacket).

## Sites that blocked us or failed
- **prada.com:** connection reset (curl status 000) on the US homepage with our User-Agent. Treated as a refusal, not retried with any tool. Prada URLs in the JSON come from search results or an article's own link.
- **nordstrom.com:** returned a scripted bot-check page instead of the product page. Treated as a refusal, so the pump's link is marked unchecked_blocked.
- **maisonmargiela.com:** 403 on three US Tabi pages. Not retried.
- **graziamagazine.com/us** shaggy-coat article: 404, both the slug URL and the ?p= URL. Not a block.
- **schiaparelli.com** product cs101001999: 404.
- **Known blocks, not tried:** wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com.
- **Already refused this session, not tried:** mrporter.com, crew-united.com.
- Amazon was never loaded.

## Banned or low-quality sources seen and not used
- **Banned, never opened:** Tom & Lorenzo (2023 Tonight Show; Schiaparelli toe shoes), Spotern (Schiaparelli mules), theimpression.com (Rick Owens review).
- **Not credible, not used:** realitytea.com, comicbasics.com, epicstream.com, aceshowbiz.com, yournextshoes.com, fictionhorizon.com, sdpnoticias.com.
- **Not on the allowlist:** Harper's Bazaar Singapore (harpersbazaar.com.sg), Elle India (elle.in) and the CNN Style syndication on keyt.com/abc17news.com were seen in search only. I didn't add any of them.
- **AOL copies whose publisher wasn't shown, not opened:**
  - "Hunter Schafer Nails Sporty Dressing With a Feminine Twist"
  - "Hunter Schafer Gets a Head Start on Sundress Season in a Windswept Look"
  - "Hunter Schafer's Latest Look Is a Fashion Deep Cut"
  - "Hunter Schafer Dazzles in Completely Sheer Roberto Cavalli Corset Gown"
  - others

## Doubts for a person to check
- **Challengers pumps:** whether the Nordstrom page is still live, and whether it now offers the moss green.
- **Wish Pouch:** the material and color (yellow per HB Singapore, not citable). Swap the candidate variant.
- **Colleen Allen:** confirm the Tailored Scarf Jacket and Tailored Panel Skirt in Grey Melange against the photos (from @dara._ on Instagram).
- **Tabi heels:** FN's 3.75-inch heel vs Margiela's 11 cm listing, and which color code (T4028) the US page shows.
- **Euphoria S3 premiere gown:** W says collection, others say custom. Left out either way.

## Scratchpad note
I first saved downloaded pages and three helper scripts (`bin/fetch.sh`, `bin/paras.py`, `bin/text.py`) into the session scratchpad's shared `pages/` and `bin/` folders. Then I noticed that other runs use those folders, and moved my files into a private `hs3/` subfolder. I can't rule out that files with the same names existed there before and were overwritten. The files are temporary and none are project files.
