# Lily Collins on screen, step 2 notes (2026-12-12)

The run produced 8 new looks with 20 pieces, all from Emily in Paris:

| Season | Looks | Pieces | Linked |
|---|---|---|---|
| S2 | 1 | 4 | 1 |
| S3 | 2 | 3 | 3 |
| S4 | 2 | 10 | 2 |
| Season not stated | 3 | 3 | 3 |

- **By status:** 5 confirmed, 14 identified, 1 vintage, 0 custom.
- **Store links:** 9 pieces have a `product_url`. None has `alt_urls`.
- **Nothing recorded** for season 6 or Windfall. The reasons are below.
- **Checker:** `check-research.js` gives 0 errors and 6 warnings.
  - Two warnings are for an episode number with no episode title. In both cases the source gives the episode: Variety says "Episode 4", and Marie Claire UK says "the first episode". Neither names the episode.
  - Four warnings are for pieces with no color, because the sources don't give one.
- **Searches:** about 22 web searches. I opened every page with curl and our User-Agent (`scripts/ua.js`). WebFetch was used once, on Tudum's season 6 photo article.

## Season 6: what is published, and why nothing was recorded

Season 6 premieres Dec 24. Three sources name Emily's season 6 pieces so far:
- W Magazine (Carolyn Twersky Winkler, Sep 1, 2026), captions on Netflix first-look stills.
- RUSSH (Kirsty Thatcher, Aug 27, 2026).
- Marie Claire (Meguire Hennes, May 21, 2026), on Collins's Santorini set photos.

Netflix Tudum's photo article (Brookie McIlvaine, Aug 27, 2026) names no brands. None of the sources gives an episode.

Not one season 6 piece is both named as a product and on sale, so by the buyable-first rule no season 6 look was recorded. What the sources say, kept for a run after Dec 24:

### Beach in Greece
W says "Ermanno Scervino top and Maje shorts". The still shows a white shirt with red embroidery and red-and-white shorts.
- **Ermanno Scervino shirt:** Marie Claire's text names "a cotton muslin shirt from Ermanno Scervino" with "Manjaro" embroidery. That matches the brand's "Cotton Muslin Shirt with Manjaro Embroidery", and it is the one piece that could have been linked. But the brand's product page is gone: both the en-us link Marie Claire gives and the international page redirect to the shirts category. A search found no other store.
- **Maje shorts:** Marie Claire says sold out.
- **Tommy Hilfiger espadrilles:** Marie Claire says "Collins's exact sandals sold out". The shop card under that text (Slingback Wedge Espadrille Sandal) is a lookalike.
- **Aquazzura cat-eye sunglasses:** no product named.

### Reunion with Mindy (W)
W lists a "psychedelic Alémais top worn as a dress, burgundy Carel pumps, Swarovski earrings, and a metal mesh Jerome Dreyfuss bag".
- **The product cards are not used.** W's cards ("Joanna Top", "Cherry Mary Jane Pumps", "Gema Drop Earrings") are not identifications.
- **RUSSH links only the matching pants.** Its link is the Alémais Joanna wide-leg pants, which Emily doesn't wear. It calls the shoes "two-toned Mary Janes" from "Carrel".
- **No brand posts found.** Searches for Alémais, Jerome Dreyfuss and Swarovski posts tying these pieces to the show found nothing.

### Ladies' night in Greece (W)
W lists a "giraffe print Alexandre Vauthier dress, Jimmy Choo heels, and Vanrycke earrings".
- **The dress is a few seasons old:** RUSSH says so and points to The RealReal.
- **The Vanrycke earrings can't be named yet:**
  - W's card says "Coachella Single Earring".
  - Vanrycke opened its own "Emily in Paris" collection on Dec 3, 2026, and it includes the Coachella single earring (€2,450). But the brand doesn't say who wore it or when, and W's text doesn't name it. Matching the two would be our own match, so it's left out.
  - Worth rechecking after release.

### Agence Grateau office (W)
W lists a PH5 top and Casadei heels. No product is named.

### Night selfie (W)
W lists a "Carolina Herrera spring 2026 dress" with the Casadei heels.
- W's still shows a gold brocade coat over a black dress with a gold floral print. The coat is not named anywhere.
- Tudum's alt text agrees: a gold coat and black dress.

## Windfall

Netflix Tudum's interview with costume designer Megan Gray (Mar 2022) gives:
- Wife's single look: a black silk patterned blouse, a beige blazer and black jeans. The jeans are linked only to the B Sides homepage, not a product.
- Bottega Veneta square-toe flats, linked in the text to a Bloomingdale's product page. Bloomingdale's returned 403 ("Access Denied") to our User-Agent, so I couldn't check it. I didn't try any other tool.

The flats are a 2022 piece, and no other store page was checked. Nothing recorded.

## Sources used, by look

### S2E4
- **Variety** (Wyatte Grantham-Philips, Feb 19, 2022), Patricia Field's five favorite season 2 looks.
  - Its text links "Vassilis Zoulias cape" to the brand's Vertigo short jacket. The link sits in the brand's own "Emily in Paris" collection, whose description reads "Spotted on Emily in the Netflix sensation Emily in Paris".
  - Variety's still (EIP_204) shows the yellow, black-and-white floral jacket. It matches the brand's product photo.
  - The page sells one variant at €520 and is in stock.
- **Bustle** (Avery Matera, Dec 23, 2021) names Mary Katrantzou and Maison Skorpios for the same look.

### S3 morning jog
- **Bustle** (Dominique Norman, Dec 22, 2022). The text links "La DoubleJ anorak-jacket-black-cherries" (pid 111100000322504).
- That link now redirects to an en-us page whose default photo shows a different print, a brown and cream floral. The page's own "also comes in" link goes to `DOW0009FAI001CHY0003`, whose color is "Black Cherries": $1,150, in stock (1 left). That is the URL used.
- Bustle's still shows the black and red cherry print, which matches the CHY0003 product photo.

### S3 Messika
- **JCK** (Karen Dybis, Dec 21, 2022), written before the season aired: "Emily Cooper will wear the Lucky Move PM necklace and the Glam'Azone double pavé ring". Both are linked in the text.
- **Messika US pages:** both read "out of stock on our website, but may be available in our network". Each also says "Your piece is available … You can order it online through this dedicated process", so they count as buyable.
- **Doubt:** JCK gives no scene. I put both pieces in one look ("Messika diamond jewelry Emily wears in season 3"), but they may come from different scenes. Split them if a still turns up.

### S4E1 all-yellow look
- **FashionUnited** (Julia Garel, Aug 23, 2024) names "the Sabadell Waxy leather jacket by Parisian brand Possery".
- **Possery's own page** says the Sabadell Waxy was "vue dans la série 'Emily in Paris' en coloris jaune". The jaune color is in stock at €987.
- **The page sells 8 colors** and its default photo is Sésame, so the item has `"photo": false`. The page sells the jaune color as option `?variant=60438455714137`.
- **W** (June 5, 2024) gives the rest of the look. W's still shows the yellow leather shirt-jacket, which agrees.
- **Marie Claire UK** (Penny Goldstone, Aug 21, 2024) says "Emily wore the colour head-to-toe in the first episode".
- **Spelling:** W writes "Marlene Birger". The brand is By Malene Birger, and RUSSH writes "Malene Birger". I used the brand's own name.

### S4 office look
- **RUSSH** (Cassandra Dimitroff, Sep 16, 2024) links "Ozias bag" in its text to The Panther.
- **W's text:** "fur-lined shoulder bag from Ozias". **Marie Claire UK:** "black Ozias handbag".
- **Photos agree:** W's still and Marie Claire UK's still are the same frame, and they match the Ozias product photo (padded black patent with black faux fur and the logo). €1,490, in stock.
- **Doubt:** Marie Claire UK calls the red piece a "red leather coat"; W calls it a "Miu Miu red leather jacket". I kept W's wording.

### Ottoman Hands earrings, season not stated
- **Ottoman Hands' own pages.** The Aristea page says "As worn by Lily Collins on Netflix's Emily in Paris". All three sit in the brand's "Emily in Paris Jewellery" collection.
- **HELLO!** (Dulcie Troup, Jan 27, 2023, updated Mar 6, 2023). The article is marked "written in partnership with our chosen advertiser", so read it as the brand's own claim. I set the status to confirmed on that basis.
- **No season or episode anywhere.** The scenes describe what HELLO!'s stills show: the striped top, the green printed bomber, and the green blazer with a raised glass.
- **Prices are in GBP.** The store has no US version (the en-us path returns 404).

## Pieces left out, and why

- **Season 4, from W's and RUSSH's text:**
  - The travel/Megève look: Isabel Marant Étoile coat, Christian Louboutin over-the-knee boots, Soeur bag, Maison Michel sailor cap, Rimowa case.
    - RUSSH's Soeur link is 404.
    - Rimowa refused us (403).
    - The Revolve page failed to connect.
    - Mytheresa served an empty script shell, so nothing could be read.
    - Maison Michel's New Abby page is live (black wool, €490). But the cap in W's still looks navy, and no text gives a color, so I didn't link it.
  - Philosophy di Lorenzo Serafini bustier and shorts, Jacquemus "La Maille Pralu" cropped cardigan, Kate Spade gingham tote:
    - Russh's Outnet cardigan link is 404 (sold out).
    - Marie Claire UK says the tote is "sold out in the green colourway".
    - Mytheresa's cardigan page gave nothing readable.
  - Barbara Bui electric blue suit, Rabanne boots, Pierre Hardy bag:
    - The suit is only linked in Marie Claire UK's product cards, which are not identifications.
    - RUSSH marks the Pierre Hardy bag out of stock.
  - Saint Laurent Mini Manon raffia bag: Net-a-Porter refused us (403).
  - Roger Vivier satin bag: rogervivier.com refused us (403).
  - Les Néréides lemon earrings: the AU store page is out of stock.
  - The Vivienne Westwood polka-dot blouse for the Rome arrival: RUSSH's link is Mytheresa, which gave nothing readable.
  - Lisou polo-match set: RUSSH links only the homepage, and lisou.co.uk returned 402.
  - Nue Fine Jewellery, from Tatler Asia (Amrita Katara, Aug 15, 2024): Megara Anicia earrings, Bella Grace necklace, Radiance climbers.
    - No Nue product page was found.
    - A "Radiance climbers earrings" page at The Future Rocks redirects to its homepage. I couldn't tell whether that brand is Nue.
- **Season 3:**
  - Vanrycke "E" initial necklace (Marie Claire UK, Jan 19, 2023: "by french label Vanrycke Paris, … upwards of £500"). Vanrycke's "Emily in Paris" collection holds two versions, without and with a diamond (€890 and €990). The text names neither, so choosing one would be a variant pick.
  - From the Marie Claire SCAD FASH feature, Fitoussi's own words: the green Miu Miu coat with an Ungaro polka-dot skirt, a Jean-Charles de Castelbajac T-shirt, Christian Louboutin heeled loafers and Simone Wild velvet knee socks. No products are named.
  - From Bustle S3: a Giuseppe Di Morabito dress, Miu Miu, a Junya Watanabe blazer and a ROTATE set. No products are named.
- **Season 2:**
  - Bustle S2: Rianna + Nina caftan, Marimekko hat, Louboutin bag, Self-Portrait, Zara, Anouki, Seymoure gloves.
  - S2E10: Tana Chung earrings and Vanrycke necklaces. These would join the existing gown look.
  - The National (Dec 28, 2021): Rotate, Magali Pascal, Carel bag, Elie Saab coat, AZ Factory.
  - SCAD FASH: the Rotate B dress and one-of-a-kind green kimono.
  - No products are named, and most are 2021 pieces.
  - The Shein hat in S2E4 is named by Variety's link, but us.shein.com sent our request to a captcha ("risk/challenge"), so I left its `product_url` null.
- **Season 5, new and buyable only:**
  - Marie Claire (Fitoussi, S5):
    - A white Moschino polka-dot set in Rome with AGL shoes, an Alameda Turquesa bag and Carolina Herrera sunglasses.
    - The S5E8 party look: Barbara Bui navy jacket and culotte shorts, an Essentiel Antwerp blouse, a Pierre Hardy bag and Valentino shoes.
    - Ridhi Asrani earrings with the S5E10 Stine Goya set.
    - No product names.
  - Katerina Perez, a jewellery journalist, interviewed Fitoussi. Her captions name:
    - Guzema Tetra Flat and Chainfall earrings.
    - Aurelie Bidermann Positano hoops and Miki Malachite drops.
    - NeverNot Grab N Go rings.
    - A SICIS Trinity set.
  - Guzema sells the Tetra Flat in white gold on three separate pages (6, 8 and 10 mm), so I couldn't pick one. I didn't chase the others, given the season 5 rule.
- **Windfall:** see above.

## Sites that refused us or couldn't be read

None of these was retried with any other tool:
- **Refused:**
  - bloomingdales.com: 403
  - net-a-porter.com: 403
  - rogervivier.com: 403
  - rimowa.com: 403 "Access Blocked"
  - vogue.ph: 403
  - us.shein.com: redirected to a captcha
  - lisou.co.uk: 402
- **Couldn't be read:**
  - revolve.com: connection failed (curl 000).
  - mytheresa.com: served an empty script shell, about 10 KB, to two product URLs. It didn't refuse; there was just nothing to read.
- **Gone:**
  - au.soeur.fr Bellissima: 404
  - theoutnet.com Jacquemus cardigan: 404
  - Ermanno Scervino shirt: redirects to a category page
  - thefuturerocks.com Radiance climbers: redirects to the homepage

## Doubts and source errors worth knowing

- **RUSSH S4 gets things wrong.** It credits Emily with Camille's Frankie Shop coat and Moncler boots, and links a tech-shell trench for a "wool coat". Several of its links are the same ones in W's product cards. I used one RUSSH link (Ozias) only because two other texts and the still all agree with it.
- **The gondola finale dress (S5E10) may be wrong in our file.** Katerina Perez quotes Fitoussi: the SICIS set is why "I designed the dress for the big finale on the gondola". Our file (look 21, "Gondola ride in Venice") credits a Mary Katrantzou floral dress from W. These may be different scenes, but check before the audit's next pass.
- **Repair for the photos step: the butterfly backpack (existing S4 piece).**
  - Refinery29 quotes Fitoussi: "Peter and James Atelier butterfly backpack". W's text and RUSSH say the same.
  - Our file says custom, made by a German designer (from Yahoo).
  - Peter & James sells "The Butterfly Bag" at peterandjames.com/products/emily-butterfly-bag-8. It is live, in stock, CHF 3,039.
  - Check the color and settle the custom-or-sold question before linking it.
- **Spelling errors in the sources:**
  - Bustle writes "Le Double J" for La DoubleJ.
  - Variety writes "Marie Katrantzou" and "Scorpios".
  - Marie Claire UK writes "Jaquemus" and "Agence Gateau".
  - RUSSH writes "Carrel" for Carel and "O.A. Devolde".
- **Two Marie Claire features name Patricia Field's role differently.** The SCAD FASH feature (Nov 2026) says Fitoussi "took over as lead costume designer starting Season 3". Our title record's wording ("consulting costume designer, seasons 1–2") agrees with Variety, so I left it as it is.
