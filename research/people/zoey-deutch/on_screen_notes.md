# Zoey Deutch: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`, with 1 title (Voicemails for Isabelle), 3 looks and 3 pieces (2 identified, 1 confirmed). All 3 pieces have a product_url and 2 also have an alt_url. Not Okay has no recordable look.

`node scripts/check-research.js research/people/zoey-deutch/on_screen.json` reports no issues (0 errors, 0 warnings).

## Allowlist additions (data/source-allowlist.json)
- **harpersbazaar.my** (publications): Harper's Bazaar Malaysia, the licensed Malaysian edition of Harper's Bazaar. It writes its own identifications; the piece here has a byline (Syameen Salehaldin, Lifestyle Director). grazia.my is already on the list.
- **innovative-production.com** (official): the site of Innovative Artists, the agency that represents costume designer Carla Hetland. It reposts the full text of her WWD interview with a "Link to Article" back to wwd.com. I used it only for that repost, as instructed (source_where "costume_designer", original_publisher "WWD"). It is not a publication, so I put it under "official", not "publications". Please confirm that you want it there.

## Sources used
- **Harper's Bazaar Malaysia**, "Here's How You Can Recreate 'Voicemails For Isabelle' Outfits" (Syameen Salehaldin, 23 Jun 2026): https://harpersbazaar.my/fashion/heres-how-you-can-recreate-voicemails-for-isabelle-outfits/
  - Read with curl and our User-Agent.
  - Hetland's agency also reposted it, headed "Featuring Work by Costume Designer Carla Hetland": https://innovative-production.com/production/production-headlines/carla-hetland-harpers-bazar-vfi/
- **WWD**, "'Voicemails for Isabelle' Star Zoey Deutch Serves Up Relatable Fashion" (Rosemary Feitelberg, June 2026). Read in full on the agency repost: https://innovative-production.com/production/production-headlines/carla-hetland-wwd-vfi/
- **Brand page:** retrofete.com, for the Corralee product page, its price and its stock (Shopify product JSON).
- **Images:** I looked at the Netflix stills in the HB Malaysia article for three things only:
  - to check that the STAUD dress has a black ground with red tomatoes;
  - to see the jacket's colors;
  - to write the jacket look's scene line.

  I used no image to identify a piece.

## Notes on each piece
- **STAUD Lucca Mini Dress, On The Vine Black.**
  - **Color:** The article calls it "the STAUD Red Lucca mini dress adorned with tomato prints." STAUD's own description calls its tomato print "on the vine." The only Lucca mini I found in that print is FWRD's "Lucca Mini Dress in On The Vine Black." The article's still shows red tomatoes on a black ground, which matches. I found no red-ground colorway.
  - **Brand's page is gone:** staud.clothing/products/lucca-dress-on-the-vine-black now redirects to the clothing collection, and STAUD's site search shows no tomato Lucca. That page was the Lucca Dress, $395, not the mini.
  - **Status:** FWRD resets our script's connection (HTTP/2 INTERNAL_ERROR), so the link is `unchecked_blocked` and needs a person to check it in a browser.
  - **Price:** none recorded. The only price seen was FWRD's $222 (was $295), and FWRD is not the brand's page.
- **The North Face 1996 Retro Nuptse Jacket.**
  - **Color:** HB says "Her exact colourway has since sold out, but The North Face still offers the style in several other shades," so I set `color_sold_out: true`. "Green and black" comes from the article's still. No text names TNF's color.
  - **Links:** The product_url is the article's own link to thenorthface.com/en-us with `?color=F0I&fitType=Standard` removed, because F0I is not known to be her color. thenorthface.com returned 403 (Akamai) and the Dick's alt_url returned 403 "Site Unavailable", so both are unchecked. A person should confirm the stripped URL opens the women's 1996 Retro Nuptse.
  - **Scene:** taken from the still: on the phone outdoors, wearing a gray beanie.
- **Retrofête Corralee Dress, Geranium (wedding scene).**
  - **Brand page:** live, but every size is sold out. It shows $239, was $598, so `link_status` is `sold_out`.
  - **FWRD alt_url:** seen in search results at $407 (was $598). It can't be checked by script.
  - **Status:** I set it to "confirmed" as instructed for the agency repost. But the Corralee sentence is WWD's own narration in a story built on Hetland's interview; it is not a direct quote from her. If you want only her quoted words to count, change it to "identified".
  - **Another Retrofete dress:** WWD also mentions "a coral-colored dress from Retrofete." It may be the Corralee (Geranium is coral red), but the article doesn't say so, so I didn't record it.

## Pieces left out, and why
**Voicemails for Isabelle**
- **Polo Ralph Lauren Nautical-Motif Minidress** (tacos with Wes; HB Malaysia):
  - HB says "This exact piece is no longer available".
  - Its link goes to ralphlauren.com.my, and search found only the .com.sg and .ca pages (style 658812, all sizes unavailable). No US page was found.
  - ralphlauren.com answers our script with a PerimeterX captcha page, so I stopped.

  With nothing to buy, the look isn't recorded. Sold out.
- **Réalisation Par The Devon, 70s Floral** (HB Malaysia): HB says the print "is no longer available". There is no Devon product on the US store (realisationpar.com/the-devon-70s-floral/ is a 404, and the store search finds no Devon). Sold out.
- **Réalisation Par The Isabelli, Verona print** (HB Malaysia):
  - HB's link goes to int.realisationpar.com, the international store, which can't be linked.
  - The US store has no Isabelli Verona (/the-isabelli-verona/ is a 404 and the store search finds none).

  Not buyable from a US page.
- **Adidas Gazelle Indoor sneakers in green** (WWD/Hetland): the model is named but the colorway is not. adidas sells several green Gazelle Indoor colorways (for example Collegiate Green and Bold Green), so I did not choose one. The WWD article does not say which scene. Left out. A person who can see the WWD article's photos might find the colorway.
- **Floral Reformation dress** (WWD): no style name. It may be a mix-up with the Réalisation Par florals in HB Malaysia, which are also floral silk dresses, but that is a guess.
- **"No Doubt" T-shirt and Levi's cut-offs** (final scene; Hetland's favorite look; WWD): no maker for the tee and no model for the shorts.
  - A fan guide (wearingcelebtrends.com) names a Daydreamer "No Doubt Tour '97" tee. Fan sites are not allowed, so I didn't use it.
  - Daydreamer's own page exists (daydreamerla.com/products/no-doubt-tour-97-merch-tee), but nothing allowed ties it to the film.
- **"A few Doen dresses"** (WWD): no style names.
- **Cowboy boots, suede jacket, turquoise jewelry** (WWD): thrifted, and the jewelry is from Hetland's personal collection.
- **Fan and replica sites** turned up in search and were not used: Spotern, ShopYourMovies, jacketcraft, wonderjackets, hleatherjackets, thecaliforniaoutfits, wearingcelebtrends.

**Not Okay (2022)**
- **Costume Designers Guild page** (https://costumedesignersguild.com/press_news/reimagining-influencer-fashion/): an excerpt of Fashionista's feature. It names "a blue floral Reformation dress" and "a very on-the-nose red beret" for Danni's faked Paris trip. Neither has a style name or anything to buy. costumedesignersguild.com isn't on the allowlist, and I didn't add it, because it reprints Fashionista rather than writing its own identifications.
- **Prada Re-Edition 2005 Re-Nylon bag in soft gray:** search snippets of the Fashionista feature name it, with Laux saying Danni's parents gave it to her. This is a good, still-buyable lead, but:
  - Fashionista refused us (403, step 1).
  - Its Yahoo copy (yahoo.com/lifestyle/latest-challenge-costume-design-reimagining-120000795.html) is a copy of a refused story; step 1 found it removed, and I didn't reopen it.
  - Fashionista isn't on the allowlist.

  A person could check the Fashionista article in a browser.
- **Nylon BonBonWhims piece:** says only "pieces similar to" and "inspired by the ring Danni wears". Not an identification.
- **ET's "Shop 10 Pieces Inspired by":** lookalikes. Not used.
- **Variety review:** mentions Gloria Steinem-style oversized glasses with no brand.
- **Result:** with no buyable piece from an allowed source, there is no Not Okay look and no Not Okay title record.

## Sites that blocked us or that I left alone
- **wwd.com:** not opened (402 pay gateway in step 1).
  - ca.news.yahoo.com/voicemails-isabelle-star-zoey-deutch-143959671.html is a Yahoo copy of the same WWD story. It showed up in search, but I didn't open it because WWD refused us and the agency repost has the text.
- **Not opened at all:**
  - fashionista.com (403 in step 1).
  - hollywoodreporter.com (bot paywall).
- **Blocked by the search tool's domain filter:** vogue, elle, glamour, harpersbazaar.com, instyle, people, usmagazine, thecut, cosmopolitan, popsugar, townandcountrymag, vanityfair and nytimes. So I couldn't check those outlets for Voicemails for Isabelle coverage.
- **Store pages that refused our script:**
  - fwrd.com: HTTP/2 reset.
  - ralphlauren.com: PerimeterX captcha.
  - thenorthface.com: 403 Akamai.
  - dickssportinggoods.com: 403.
  - nordstrom.com: JS bot challenge.
- **Others:** staud.clothing, retrofete.com, realisationpar.com and harpersbazaar.my all answered normally.

## Doubtful, for a human check
- STAUD color: the article says "Red". The JSON uses FWRD's "On The Vine Black", because the still shows red tomatoes on black.
- TNF: whether the stripped product URL opens, and TNF's name for the green-and-black colorway.
- Retrofête: whether to count it as "confirmed" (see above).
