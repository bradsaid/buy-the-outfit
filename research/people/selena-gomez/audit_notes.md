# Selena Gomez audit notes: Only Murders in the Building (2026-12-12)

30 pieces: 10 keep, 20 fix, 0 unlink, 0 drop, 0 unchecked. I ran one web search, to check season 5 episode titles.

Four of the fixes are unlinks: 3.2, 6.1, 11.0 and 15.0. I wrote them as fixes (`product_url: null`, `alt_urls: []`) because they also change the price, name or color. apply-audit's "unlink" can't do that.

## Main findings

**1. Names, links and prices came from product cards.** W Magazine's season 4 piece and ELLE's season 4 and 5 pieces put most store links in product cards under the photos. The cards gave our data these style names, links and prices:
- 5.0: Rotate "Sequin-Embellished Mini Dress", $325
- 6.1: Aritzia "Olive Micro Skirt", with link and $88
- 6.2: Helmut Lang $135
- 9.0: Sandro "Vino Pleated Trench Coat", $790. Both W and ELLE carded it, but neither text names it.
- 11.0: Alohas "Blair", Black/cream, with link
- 12.0: Cinq à Sept "Ciara Skirt", Navy/white, with link
- 15.0: Favorite Daughter "The Charles Trench", with link and $428
- 3.2: the Rellery link and $155

In each case I set the name to the text's own words and removed the card's link and price. I also nulled any color that came from the card.

Five links do come from the text itself:
- **6.0, Jacquemus:** W's text links the Liamo jacket.
- **7.0, Akris Punto:** W's text links the skirt at Nordstrom.
- **8.0, Rixo:** ELLE's text links the Milly coat at Browns.
- **13.0, Alice + Olivia:** ELLE's text links the Nevada Trench Coat.
- **17.0, Retrofête:** the text says the dress is one "which you can shop below", and the Aura Dress is the only card under it.

Of those five, only Retrofête's page is still live.

**2. "Vintage" was used for "sold out".** Pieces 7.0, 8.0, 13.0, 14.0, 19.0 and 20.0 were marked vintage only because ELLE said the exact piece was sold out. None of the sources calls them vintage or discontinued, so all six are now "identified".

1.0, Sies Marjan, stays vintage because the label has closed.

## What I read

I tried WebFetch first on Cosmopolitan, ELLE 2023, W, CinemaBlend and E!. It returned only short quotes and summaries, so I fetched every source again with curl and our User-Agent (scripts/ua.js). All seven returned 200, and nothing refused us. I read the raw HTML to see whether each link sits in paragraph text or in a card.
- **Cosmopolitan via Yahoo,** Emma Baty, 22 Aug 2022: Covarrubias Q&A. Used for 0.0.
- **ELLE via Yahoo,** Lauren Puckett-Pope, 6 Sep 2023 (season 3 shopping guide). Used for 0.1–3.2.
- **CinemaBlend,** Riley Utley, 28 Sep 2023. Used for 4.0 and 21.0.
- **W Magazine,** Fawnia Soo Hoo, 12 Sep 2024. Used for 5.0–7.1 and 9.0. Its only in-text product links are Jacquemus (The Outnet, Canada) and Akris (Nordstrom).
- **ELLE via AOL,** Erica Gonzales, 29 Oct 2024. Used for 7.0–14.0. Its in-text product links are the Alice + Olivia Nevada trench, the Rixo Milly coat (Browns) and Akris (Nordstrom).
- **ELLE via Yahoo,** Erica Gonzales, 28 Oct 2025. Used for 15.0–20.0. It has no product links in its paragraph text. Every product sits in an h3-plus-image card.
- **E! News,** Natalie Finn, 10 Aug 2022. Used for 21.1 and the Rellery color in 3.2.
- **Stills I viewed:**
  - ELLE 2023: S3E5 Farm Rio
  - ELLE 2024: S4E3 plaid skirt, S4E10 pink dress
  - ELLE 2025: 'Cuckoo Chicks' gold dress, 'Dirty Birds' pinstripe coat, 'LESTR' rainbow cardigan, 'Flatbrush' blue set

  None of them contradicts its text.
- **One web search,** to check episode titles. It confirmed S5E4 is "Dirty Birds" and S5E5 is "Tongue Tied".

## What blocked me

Nordstrom (akris-punto-buffalo-check-wrap-miniskirt/5908262) served a JavaScript bot-check page. I made no further attempt, so the Akris skirt's stock is unchecked. ELLE said it was sold out in Oct 2024.

Store pages, each opened once with our User-Agent:
- **Live:** retrofete.com aura-dress-gld. "Gold Rhinestone Strapless Mini Dress | Aura Dress", $2,198 USD, Gold only on this page (silver and light pink have their own pages). Two of the seven sizes are in stock.
- **Gone:**
  - aliceandolivia.com Nevada Trench Coat: redirects to /products/nevada-trench-coat-black-latte, which is a 404.
  - brownsfashion.com milly-patchwork-suede-coat-17014056: 404.
  - theoutnet.com Liamo cropped linen jacket: 404 on both en-ca (the URL W links) and en-us.
- **Not opened:** the card links (Aritzia, Alohas, Selfridges, Cinq à Sept, Favorite Daughter, Rellery, Farfetch, Revolve, Neiman Marcus, Bloomingdale's, Saks). They go whether live or not.

## Looks left with no buyable piece

After these verdicts, only look 17 (Retrofête Aura Dress) has a store link. The rules say a look is worth recording only if one piece can be bought now. By that test, the other 21 looks should come off unless a link turns up:
- 0: Michael Kors jacket, Kurt Geiger boots
- 1: Sies Marjan teddy coat
- 2: Lisa Says Gah cardigan
- 3: Farm Rio dress, Zara bag, Rellery necklace
- 4: Angela Scott oxfords
- 5: Rotate dress
- 6: Jacquemus jacket, Aritzia skirt, Helmut Lang turtleneck
- 7: Akris Punto skirt, Wilfred jacket
- 8: Rixo coat
- 9: Sandro trench, Ganni sweater
- 10: Simon Miller top
- 11: Alohas boots
- 12: Cinq à Sept skirt
- 13: Alice + Olivia trench
- 14: Rebecca Vallance dress
- 15: Favorite Daughter coat
- 16: Veronica Beard set
- 18: L'Agence trench
- 19: Mother cardigan
- 20: Ramy Brook dress
- 21: Sheertex tights, Jennifer Fisher hoops

I didn't research new links.

## Other things a reader would notice

- **Looks 4 and 21 aren't scenes.** "Mabel's oxford shoes, season 3" and "Recurring basics worn across seasons" rest on brand-level remarks: "many of the pairs were by Angela Scott", "We always use Sheertex tights", "a variety of Jennifer Fisher hoops". The sources support the brands, so I kept them. They have no single product, scene or photo of the piece, though.
- **Look 19, episode:** ELLE's still of the rainbow cardigan with Richard Kind is captioned "LESTR". That is the same caption as the episode 9 denim-trench still, so the look's episode could be set to 9. apply-audit can't change look fields; do it by hand if you want it.
- **Look 13, possible episode 8:** ELLE's "two-tone coat" paragraph ("Mabel wraps her vibrant top...") follows the episode 8 Simon Miller top. It may be the same episode 8 look, but ELLE doesn't say so. I left it.
- **Look 8, episode 4 or 5:** ELLE contradicts itself. The patchwork-coat section says the coat "only appears in the last scene of episode 4". A later section says "Mabel might not have worn her patchwork coat for long in episode 5". Our data says episode 4, which matches the coat's own section.
- **Look 5, color:** W's dek calls it "her emerald green dress", but its text says "teal green". We use the text.
- **0.0, the jacket's link:** ELLE 2023's in-text "Michael Kors" link goes to ModeSens, a price-comparison site, for a "MICHAEL Michael Kors cropped faux fur jacket – orange". That isn't a store page, and the brand name and color differ from our record, so I didn't use it. 0.1's in-text Kurt Geiger link is a boots category page.
- **3.0, print:** ELLE's still shows the crimson Farm Rio dress with a dark floral print. The text says only "rich crimson dress", so the color stays "Crimson".
- **Spellings:** the sources misspell some names: W's "Aritiza", ELLE's "Rebecca Valance" and "Veronica beard", and W's "Bev Mellon" for Molly Shannon's Bev Melon. Our data spells all of them correctly.
- **6.0, stray field:** the item carries a `product_url_from: "source article"` field. Nothing else uses it. It's harmless, but you could delete it.
