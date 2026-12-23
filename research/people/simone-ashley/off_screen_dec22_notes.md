# Simone Ashley: off-screen notes, second pass (2026-12-22)

Output: `off_screen_dec22.json` has 2 new appearances and 4 pieces, all "identified". 2 pieces have a product_url (both opened today, both live and in stock). No alt_urls. `node scripts/check-research.js` reports 0 errors, 0 warnings.

Nothing here repeats the five appearances already on the site. I looked for more and found only two that pass the rules; the rest of her coverage names labels without models (see "Left out").

Every source_quote was copied by script from the saved page text and matches it character for character.

## Recorded

### 2026-04-17, The Devil Wears Prada 2 press day, New York (white minidress look)
- **DeMellier The New York Shoulder, Black Small Grain, $520.**
  - Who What Wear (Apr 22, 2026) photo caption: "Simone Ashley wearing the DeMellier New York Shoulder Bag in Black." The caption's own link goes to demellierlondon.com/products/the-new-york-shoulder-black-small-grain (recorded in name_in_link).
  - The caption does not say when the photo was taken. The occasion comes from Footwear News (Yahoo copy, provider `footwear_news_642`, Apr 18, 2026): at the Friday press day she "tucked a black DeMellier New York shoulder bag high under her arm". The Who What Wear photo shows the outfit FN describes (pale long-sleeved minidress with rolled hem and ties, black sandals), and the image file's EXIF date is 2026-04-17.
  - Product page opened today: "The New York Shoulder | Black Small Grain", InStock. Without a country it shows £395; with `?country=US` it shows $520 USD. I used the `?country=US` form, as the site already does for The Hudson.
  - **Doubt:** the bag also comes in Black Suede. The small-grain variant rests on Who What Wear's caption link, not on FN's text.
- **Christian Louboutin Miss Z sandals, black, no link.** FN names the model but not the heel height, and the Miss Z comes in several. FN's "$1,045" is in a product card, so no price is recorded. No candidate_url: I did not open or see a Louboutin page myself this run (the Dec 13 notes list one).
- The minidress has no brand in FN's text.
- The December 13 pass left this look out because it missed that "New York" is the bag's model name.

### 2025-05-23, Cannes Film Festival 2025, The Mastermind screening
- **Aquazzura Voile Pump, white, $1,160.**
  - Footwear News gallery "Celebrities Wearing Crispy White Shoes" (Yahoo copy, provider `footwear_news_642`, Mar 23, 2026), her slide: "Simone Ashley wore the Aquazzura Voile pump made of semi-sheer tulle to "The Mastermind" Premiere … on May 23, 2025".
  - Opened aquazzura.com/us_en/voile-pump-105-white-vlehigbr-tst-fff: "Voile Pump 105 | White tulle and satin pumps", $1,160 USD, InStock.
  - **Doubts:** (1) FN's sentence does not say "white"; the color comes from the gallery's title. (2) FN does not state the heel height. I found the Voile pump only at 105 mm (the 75 mm Voile is a mule, and Net-a-Porter also lists a pleated Voile 105), so I kept the link and named the piece "Voile Pump". If you read that as picking a variant, move the link to candidate_url.
- **Vivienne Westwood ivory gown (spring/summer 2025), no link.** Hello!, May 24, 2025. Runway piece, recorded to complete the look.

## Left out, and why

- **2026-04-17 press day, second look (FN via Yahoo):** Maccapani printed top, cutoff shorts, "a small black Balenciaga Le City bag", Puma Speedcat sneakers. No model or colorway that pins one product. Marie Claire (Aug 2026) says she wore Speedcats "in metallic silver" in April, but its Speedcat link is a product card. The Yahoo copy of the FN story is cut off after this look, so the other three looks are unread.
- **2026-11 Earthshot Prize, Mumbai:** custom Swadesh and Manish Malhotra (W, The Nod). Not buyable.
- **2026-11-18 Vogue India Forces of Fashion / 2026-11-23 Only Murders in London premiere:** vintage Galliano; archival Gucci dress and shoes (W). Not buyable.
- **2026-09-22 Vogue World 2026 Milano (Teen Vogue via Yahoo):** Tod's runway look, "suede bag, and loafers", no models.
- **2026-07-04 Wimbledon:** Who What Wear (Jul 6) says only "leather and mesh brogues"; its shoe links are lookalikes.
- **2026-02-23 Burberry AW26:** the AOL copies now return 404. Nylon gives only a photo caption.
- **2025-11-17 16Arlington x Antony Price salon show (Hello!):** no brands named.
- **2025-07 Ritz-Carlton yacht christening, Barcelona (Who What Wear):** "Raquel Diniz dress; Jude heels; Jennifer Fisher jewelry", no models.
- **Private or out-and-about, excluded under the rules:**
  - Nov 26, 2025, Lower East Side walk: Chloé herringbone blazer and Bracelet Bag (Hello!, W; Who What Wear calls the blazer "the exact piece worn by Simone Ashley").
  - Aug 23, 2026, Notting Hill date: brown Puma Speedcats (Marie Claire).
  - Dog walk in Dôen Iona Shorts and a Chanel 22 tote (Marie Claire).
  - Instagram snaps: Onar Studios jacket, Jimmy Choo boots, Burberry Lola bag (Hello!, Tatler Asia).
  - Jorts and Paris Texas boots in New York (Who What Wear).
- **Not usable as sources:**
  - Two Yahoo stories from provider `mandatory_995` (theFashionSpot rewrites, Feb 2025) name a Nour Hammour Kelsey jacket, Jimmy Choo Agathe Knee Boots, Missoma hoops, The Mannei Volta Jacket and more, but credit the fan account @SimoneAshleySty. A relayed fan ID is not an identification.
  - One Yahoo story turned out to be a Red Carpet Fashion Awards copy (provider `red_carpet_fashion_awards_237`, a night out in Marine Serre). I saw that only after opening it; nothing from it is used.
  - Tom & Lorenzo results (GMA, London photo call) were not opened.

## Sources opened
- whowhatwear.com, marieclaire.com, wmagazine.com, hellomagazine.com, tatlerasia.com, coveteur.com, nylon.com (all 200 with the project User-Agent).
- Yahoo copies found directly in search, provider checked in the page: Footwear News (`footwear_news_642`) x3, Teen Vogue (`teen_vogue_128`) x1.
- Stores: demellierlondon.com (2 requests, 200), aquazzura.com (1 request, 200).

## Blocks
- **vogue.ph:** 403 on the first request. Not contacted again.
- **aol.com:** three article URLs returned 404 (pages gone, not a refusal). Not contacted again.
- Search tool could not search elle.com, glamour.com, harpersbazaar.com, people.com, vogue.com, popsugar.com or townandcountrymag.com.
- Not tried (known blocks from the brief and the Dec 13 pass): wwd.com, footwearnews.com, instyle.com, thefashionspot.com, net-a-porter.com, us.jimmychoo.com, tods.com, mytheresa.com. No amazon.com page was opened.

Temporary files: /private/tmp/claude-501/s/275548468528/scratchpad/sa22/
