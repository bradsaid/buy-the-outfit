# Zendaya: on-screen fill, Dec 22 2026

Output: `on_screen_dec22.json` holds **0 looks, 0 pieces**. `node scripts/check-research.js` reports 0 errors, 0 warnings on it.

Order worked: The Drama, Challengers, Euphoria season 3. I found one new, well-sourced, buyable-looking piece (a Levi's jacket in Euphoria S3E7), but its only US store page is on levi.com, which refused our script (403). Under the rule that a look needs a product_url I opened and saw for sale in US dollars, it is here in the notes, ready to paste, and not in the JSON.

## Ready to add once a person opens the Levi's page

**Euphoria S3E7, Rue Bennett: Levi's Trucker II Jacket (custom version)**

- Source: Variety shopping, Anna Tingley, May 28 2026, article text. https://variety.com/2026/shopping/news/zendaya-euphoria-levis-jacket-jeans-shop-online-1236761253/
- Variety's own link (through its affiliate redirect) goes to https://www.levi.com/US/en_US/clothing/men/outerwear/1953-type-ii-trucker-jacket/p/705070068
- Not opened: levi.com answered 403 on the first request. A search result describes that page as the Levi's Vintage Clothing 1953 Type II Trucker Jacket in a "Flippen" medium wash at $425; I did not see that myself.
- No other US store found for this colourway (Liberty's US page says it can't ship it).
- The checker passes this record with 0 errors and 1 warning (episode number without an episode title; Variety says "Episode 7" twice, and I did not confirm the title).

To check before publishing:

- Rue's jacket is a **custom version** with a dark-green corduroy collar. The store sells the standard jacket, so the photo will not match the collar. I set `"photo": false`; a "close match" label may suit it better than a plain shop button.
- Variety's text says "Trucker II Jacket"; Levi's sells it as "1953 Type II Trucker Jacket". The checker rejects "Type" in the name because the quote lacks it.
- Colour is from Variety's "made out of selvedge denim" only. Variety names no wash.
- Variety does not say which scene of episode 7.

```json
{
  "celeb": "zendaya", "title": "euphoria", "character": "Rue Bennett",
  "season": 3, "episode": 7, "episode_title": null,
  "scene": "In episode 7",
  "items": [{
    "category": "jacket", "brand": "Levi's",
    "name": "Trucker II Jacket, custom version with a dark-green corduroy collar",
    "color": "Selvedge denim", "price": "$425 (May 2026)",
    "product_url": "https://www.levi.com/US/en_US/clothing/men/outerwear/1953-type-ii-trucker-jacket/p/705070068",
    "alt_urls": [], "link_status": "unchecked_blocked", "checked_on": "2026-12-22", "checked_by": "script", "photo": false,
    "status": "identified",
    "source": "https://variety.com/2026/shopping/news/zendaya-euphoria-levis-jacket-jeans-shop-online-1236761253/",
    "source_note": "Variety (Anna Tingley), identified, May 28, 2026. Rue's jacket is a custom version of this style; Variety links the standard jacket on levi.com.",
    "source_quote": "The Levi’s trucker jacket she wears in the most recent episode is unassuming but it’s really a custom version of the brand’s Trucker II Jacket, updated with a dark-green corduroy collar. … The original version, made out of selvedge denim, goes for $425 on the Levi’s website.",
    "source_where": "text", "sourced_on": "2026-12-22", "original_publisher": null
  }]
}
```

Title record if needed: `{"slug":"euphoria","title":"Euphoria","type":"series","years":"2019–2026","network":"HBO","costume_designers":["Heidi Bivens","Natasha Newman-Thomas"],"costume_source":"https://coveteur.com/euphoria-season-3-wardrobe-easter-eggs"}`

The rest of that Variety page (1953 Type II card repeated, Hollister flannel, Converse on Amazon, Levi's Sunset Camp Shirt, 578 Baggy Corduroy Jeans, John Galt hoodie) sits under "shop pieces inspired by Zendaya's on-screen style": lookalikes, not used.

## The Drama (Emma): nothing new that can be linked

Sources opened: W Magazine (Apr 2), Elle UK via Elle India and its AOL copy, A Rabbit's Foot, The Set Set (two pieces, Apr 2 and 3), Grazia Daily (Apr 20), Marie Claire.

Named but not linkable:

- **Róhe vest, black** (first date, replayed in Charlie's fantasy sequence). W: "more dressed up than usual in a black Róhe Frames vest." The text names no model. W's product card under it is "Róhe Single-Button Waistcoat" on Farfetch: https://www.farfetch.com/shopping/women/rohe-single-button-waistcoat-item-30949768.aspx (candidate only; a card, not text; not opened, Farfetch blocked the last run). It would be the only piece in its look, so not recorded.
- **Blundstone mules.** Grazia: "Zendaya loved one of Emma's outfits so much that she actually ended up taking her Blundstone mules home with her." No model, no scene, and Grazia gives no source for it.
- **Harper's Magazine T-shirt with Eres lingerie** (at home). Elle names brands only.
- **Agolde** crewnecks and dark-wash denim; **6397** sweatshirts and striped tops. Brands only (Elle).
- **Double-layered tulle veil** with the wedding gown (The Set Set). No maker.
- **Electric-orange puffer** over the wedding dress. No brand anywhere; A Rabbit's Foot says a hood was added to it.
- **Trench coat, turtleneck and hiking shoe** (coffee-throwing scene). No brands.
- A Rabbit's Foot lists YMC, Helly Hansen, Veilance, Gramicci, Keen, Arc'teryx and vintage Gap as brands used across the two leads, without tying a piece to Emma.
- Grazia's shopping list is all high-street lookalikes ("replicate").

About pieces already on the site:

- **Jenny Yoo Lawrence gown.** The Set Set (Apr 3) adds: "The made-to-order Lawrence dress by Jenny Yoo—modestly priced at $1475". Its link, https://www.jennyyoo.com/products/wedding-gown/lawrence?type=mto&zCountry=US, now returns 404. The site's record already says sold out.
- **YMC barrel-leg jeans.** W's card is "YMC Deadbeat Trouser", $255, End. Clothing: https://www.endclothing.com/us/ymc-deadbeat-trouser-q4czc-01.html . A card, not text, so a candidate only.

## Challengers (Tashi Duncan): nothing new

Sources opened: Vogue Scandinavia, Town & Country via Yahoo, Cultured, W's Anderson and Guadagnino interview, Grazia Daily, the Yahoo copy of the $330 tee story.

- Every named piece is already on the site.
- **Ray-Ban sunglasses** (final match, Town & Country): no model.
- **Augustinus Bader body cream.** Vogue Scandinavia: "She applies Augustinus Bader cream on her body". Town & Country names it too and links https://augustinusbader.com/us/en/the-body-cream . A skincare product, not clothing, so not recorded and the page not opened. Say if the site wants props like this.
- "Lots of camel cashmere", a brown sweater, nightgowns, Stanford sweatshirts: no brands.
- Town & Country's Stella McCartney shirt-dress link is a lookalike; the dress is Loewe.

## Euphoria (Rue Bennett)

Season 3 sources opened: Variety, Complex via Yahoo Shopping (Apr 18 version), RUSSH, Coveteur, PinkNews, The FADER, The Quality Edit.

- Apart from the Levi's jacket, the only branded Rue pieces are the two Saint Michael pieces and the suit with Converse, all on the site.
- **Avanti Hawaii yellow Wahine shirt** (RUSSH): still only "Very on theme for Rue's vintage androgynous style is this Hawaiian shirt", which is not a clear "she wears". Not re-checked.
- The FADER: a couple of Fezco's shirts were put on Rue. No brands.
- Complex's weekly season 3 guide is gone from complex.com (the address now opens an unrelated article), so later-episode entries, if any existed, could not be read.
- Fan ID sites showed up in search with Bode, Phipps, Kenzo and AllSaints credits for Rue. Not opened, not used, and no allowed source repeats them.
- Seasons 1 and 2: not redone. The Dec 11 notes list the sold-out pieces; I did not re-check their stock.

## Malcolm & Marie, Spider-Man: Homecoming

Not reworked in this pass; the Dec 11 notes stand.

## Hosts that refused or failed

- **levi.com**: 403 on the first request. No further requests sent.
- **complex.com**: 200, but the season 3 guide address serves a different article.
- **jennyyoo.com**: 404 for the one product link tried (a dead page, not a block).
- Not tried because earlier runs were refused: farfetch.com, mrporter.com, vogue.sg, nytimes.com (its Apr 12 2026 Euphoria costume story is the likeliest unread source for Rue).
