# Building out a person

We build one person at a time, all the way through, in roster order. Each step has a brief (what a research agent is told), a file it produces, and a check before anything reaches the site.

## The roster

`data/roster.json` lists who's next, in order: the 50 most popular women on screen in 2026 (from `research/top_50_women_2026.json`), then others. `node scripts/status.js` shows where everyone stands. `node scripts/status.js <slug>` shows detail for one person.

## Steps for one person

| Step | Brief | Produces (in `research/people/<slug>/`) | Then |
|---|---|---|---|
| 1. Profile | `node scripts/brief.js profile <slug>` | `profile.json`: bio, credits, stylists, plus a map of which titles and appearances have documented outfits | Check, read the bio and credits, import |
| 2. On screen | `node scripts/brief.js on-screen <slug>` | `on_screen.json`: looks from shows and films, piece by piece | Check, fix, import |
| 3. Off screen | `node scripts/brief.js off-screen <slug>` | `off_screen.json`: public appearances, piece by piece | Check, fix, import |
| 4. Stores and photos | `node scripts/brief.js photos <slug>` (after a first fetch) | `photos.json`: other stores for pieces with no photo; then `data/images.json`, `src/assets/products/` | `node scripts/fetch-product-images.js`, run the photos brief, check, import, fetch again |
| 5. Sources | | `reports/source-check-<slug>.json` | `node scripts/verify-sources.js <slug>` |
| 5b. The person in the outfit | `node scripts/brief.js posts <slug>` | `posts.json`: an Instagram post or free-licensed photo for each outfit | Check, import, `node scripts/fetch-people-photos.js`, look at every picture in `reports/instagram/` |
| 6. Build and review | | `dist/`, `reports/data-review.html` | Look at the person's page, render share cards, commit |

Run one researcher at a time. Web searches are capped per round and shared by every researcher running at once, so two researchers in parallel each get half. Opening a page whose address is already known doesn't use up searches, which is why step 1's map of article links matters so much: the later steps open those pages directly.

**Repairs** are the person's pieces already on the site that have no store page we could check (and so no photo). The photos brief in step 4 lists them; the researcher looks for the same piece at other stores, and the import adds those stores to the item. (Steps 2 and 3 used to carry them too, but ran out of searches before reaching them.)

**Check** means `node scripts/check-research.js research/people/<slug>/<file>.json`. Errors must be fixed before importing. Warnings are judgment calls: read each one.

**Import** means `node scripts/import-research.js research/people/<slug>/<file>.json`. It never overwrites what's already on file, so it's safe to re-run.

### Step 4: stores and photos

Every piece we promote needs a store link and a product photo. The script opens each store page (politely: one request per store every two seconds), checks that the page names the product, and saves the main product photo. If a store refuses scripts, it tries the item's `alt_urls`. The first store that works becomes the shop link. Pieces still without a photo are listed under `failed` in `data/images.json`. Fix those by:

- finding the same piece at another store and adding it to `alt_urls` (in the first run, FWRD, Net-a-Porter, Reformation, Cartier and Claudie Pierlot pages worked; most small Shopify stores refused, and Farfetch and Mytheresa pages had no photo the script could read); or
- opening the product page in a browser, copying the photo's address, and adding it as `image_source`.

The photos brief does the first of these as a research step: it lists every piece of the person's with no photo, with the stores that have and haven't let our script read their pages, and asks for the same piece at stores that do. Small-label stores on Shopify answer scripts with HTTP 429 and a request for a signed bot identity (`web-bot-auth`): that is a deliberate gate, not a rate limit, so never retry them. Large stores that carry those labels (Revolve and FWRD, Net-a-Porter, Selfridges, Bloomingdale's) usually work.

The fetch script also rejects a page whose title doesn't name the product itself (a dead product link often lands on the store's homepage, whose title names only the brand), placeholder or logo images, and a photo already used for a different product.

Then look at every new photo in `reports/data-review.html`: it must show the piece in the color worn. If the store only sells other colors now, set `"color_sold_out": true` on the item: the link stays, the photo goes, and the card says the color is sold out.

We never get around a site's bot protection. Photos are the brand's or store's own product shots. We never use photos of the person: no red-carpet, paparazzi, agency or Instagram photos. Agencies sue fashion sites over those.

### Step 5b: the person in the outfit

Each outfit shows the person wearing it, from two sources only, because agencies (Getty, Backgrid and others) pursue sites that copy their red-carpet and paparazzi photos:

- **Instagram posts**, shown with Instagram's own embed, so nothing is copied and a deleted post disappears. Accounts: the person, their stylist or glam team, the brand, the costume designer, the show or studio, the event, or an established publication. Never fan, repost, outfit-ID or agency accounts. Stylists post nearly every look ("Sydney x Mimchik"), and the source articles usually embed those posts, so the researcher opens the articles first and searches last.
- **Wikimedia Commons** photos with a free license (CC BY, CC BY-SA, CC0, public domain), credited on the page. Commons has whole sets from film festivals (TIFF, Berlinale, the BFI London Film Festival), so an appearance at one of those often has a free photo.

`node scripts/fetch-people-photos.js` checks every post through its public embed page (account, caption, still live) and saves its first picture to `reports/instagram/` for review only; it never goes on the site. Look at each one: it must show this person in this outfit. It also fetches the Commons photos and each person's portrait (the lead photo of their Wikipedia article, which is always free-licensed for living people). Portraits carry a personality-rights notice: they identify the person and never suggest an endorsement, so they stay off share images and ads.

`--check <post URL>` looks at candidate posts without adding them.

### Step 6: review

- `reports/data-review.html` lists every piece with its source, store and photo.
- An appearance with nothing left to buy (every piece custom, vintage, or without a live store link) stays in the data but is left off the site; the build lists these under its warnings. It comes back by itself if a store link is found.
- Check the person's page and one appearance page at phone width.
- `node scripts/render-share-cards.js && node build.js`, then commit.

## What makes a good piece

- A credible source that names it: costume designer, stylist, brand, studio, the person, or an established outlet. Never a fan outfit-ID site.
- The exact product, linked at a live store, with its photo.
- Clean fields: no hedges or research notes in names, colors or scenes.

## Log

What each person taught us about the process. Add a line after each one, and change the briefs when something keeps going wrong.

- Sydney Sweeney, step 1: clean, but the on-screen map cited two fan blogs for Anyone but You. Removed them by hand; the profile brief now bans fan blogs and uncited listicles in the map.
- Sydney Sweeney, step 2 (on screen): 5 looks, 10 pieces, all Euphoria. Ran out of web searches partway, because it ran alongside step 3 and Zendaya's step 1. Everything for her other titles traced back to fan sites, so it was rightly left out. Changes: one researcher at a time; step 1 collects more article links (up to 8 per title).
- Sydney Sweeney, step 3 (off screen): 12 appearances, 38 pieces, sourced mostly to Footwear News, Bustle, InStyle, Harper's Bazaar and stylist credits. The researcher matched two descriptive pieces (an Ermanno Scervino coat, a Coperni vest) to store pages by itself, with no source naming that product; those links were removed. The brief already says never to substitute; keep checking that every product_url traces to a source.
- Sydney Sweeney, photos: the first fetch got 12 of 27 buyable pieces. Two Miu Miu pages gave the store logo instead of a photo, and two more were dead links landing on the homepage, which left two appearances with nothing to buy. Changes: placeholder, logo, duplicate and homepage-title checks in the fetch script; appearances with nothing to buy stay off the site; a separate photos brief, since steps 2 and 3 run out of searches before they reach their repairs.
- Sydney Sweeney, sources: 61 of 62 source pages name the brand (one store refused the check). The check now ignores punctuation in brand names ("Shushu/Tong" is written "Shushu Tong"). One piece name added detail the source never gave ("leather shoulder bag" for "a cream Jimmy Choo purse"); names now stay with the source's words.
- Sydney Sweeney, photos of her: 2 of 12 appearances matched from posts embedded in their source articles (both her stylist's), at no search cost. Portraits for everyone came from Wikipedia. The source articles also embedded unrelated posts (a 2022 campaign, a runway shot, other outfits from the same tour), so every post is checked by its picture, not its caption or the article it was in.
- Sydney Sweeney, posts (step 5b): 7 more of 26 outfits matched, all Instagram (stylist, makeup artist, the Tonight Show's backstage account, two designers, a brand), about 30 searches. Commons had nothing from these events. A brand's post settled a color the sources never described ("Bitter Sweet" is chocolate brown). It also showed one outfit recorded as two looks (one with an episode, one without); the build now warns when a title records the same scene twice.
- Zendaya, step 2 (on screen): 5 new looks, 8 pieces (Euphoria and Malcolm & Marie; nothing new for Challengers or The Drama beyond what was on file). With step 1's article links and no other researcher running, it didn't run out of searches. 3 of 6 store links gave photos (Converse, Shopbop, Aerie); the small-label stores (Peels, Feature, Aliétte) refused.
- Zendaya, step 3 (off screen): 7 appearances, 25 pieces; most of step 1's 20 appearances were custom, archival, unreleased runway or sold out. Marie Claire names and links products, which made it the best source. The researcher's Tiffany link was a different variant from the one Marie Claire linked, and its Cartier link was the Luxembourg site; reading the article's own links fixed both, at no search cost. When a source links products, take the link from the source page itself.

- Zendaya, photos (step 4): 6 of 40 pieces placed (Tory Burch for the Tory Sport set, Cartier twice, Bulgari, and a black So Kate at Net-a-Porter), about 55 searches. Most of the rest are costume, runway or custom pieces with no retail page, or sit only on Shopify stores that refuse scripts. Researchers can now test a page with our own script first (`fetch-product-images.js --try`), and every page they gave read fine. Repairs could only match by brand and name, so a black and a white So Kate couldn't be told apart; repairs now take a color. Bulgari read fine for the researcher but refused the photo fetch minutes later (403); leave it for a later run rather than retrying now.
- Zendaya, posts (step 5b): 9 of 28 outfits matched, about 27 searches, all Instagram: the film's own account, the show's account, Vogue France, Tory Burch, the costume designer (Jonathan Anderson), Aliétte's designer, Jenny Yoo, and her stylist. One more came from Just Jared, a celebrity-news account posting a Backgrid agency photo; dropped, and news accounts like it now get a warning from the checker. Every picture was checked and shows the right outfit.
- Anne Hathaway, step 1 (profile): 25 credits, one stylist (Erin Walsh), 4 titles with coverage and 30 appearances mapped, 36 searches. Studios came from the researcher's own knowledge, not a page; all 25 checked by hand and right. The portrait script asked Wikipedia about every person on every run and got a 429; it now skips anyone who already has a portrait.
- Anne Hathaway, step 2 (on screen): 8 looks, 21 pieces (The Devil Wears Prada 2 from W Magazine's set-photo guide, which names and links each piece; The Idea of You from the costume designer's interviews), 49 searches. The researcher's Verity look came from a "Shop the Look" widget (an Alaïa hooded bodysuit for a blouse); dropped. Read the source page itself: widget links and lookalike carousels are not identifications. 2 of 10 store pages gave photos at import; one link (Coggles) now redirects to another store's homepage and was cleared.
- Anne Hathaway, step 3 (off screen): 14 appearances, 42 pieces, about 38 searches; Marie Claire and The Zoe Report name and link products in their text, which made them the best sources. 13 of 21 store links gave photos at import, all correct. Bulgari served four photos and then refused (403), so it limits rate; its other pages wait for a later run. Several source articles are about her pregnancy; the pieces are fine to use, but nothing about it goes in the site's own text. A long event name pushed one page title past 65 characters; appearances can now carry a `short_event` for titles.
- Anne Hathaway, photos (step 4): 3 of 42 pieces placed (Coach at Bloomingdale's and FWRD, Rabanne at Shopbop, Alaïa at SSENSE and Net-a-Porter), 57 searches. Her pieces are mostly runway, custom or sold only by brands that refuse scripts (Bulgari, Schiaparelli, Gabriela Hearst). A Zappos page passed `--try` while redirecting to a search page for a sold-out product; the photo script now fails any redirect to a search page.
- Anne Hathaway, posts (step 5b): 10 of 22 outfits matched (9 Instagram, 1 Commons), 46 searches: her stylist, her own account, Prabal Gurung, Donatella Versace, Rabanne, the Live with Kelly and Mark account, and Who What Wear posting the studio's own press photos. Two more were publications reposting Getty pictures (one with a caption about her pregnancy); dropped. `fetch-people-photos.js --check` now warns when a caption credits a photo agency, and the posts brief says so. Rabanne's own post settled the color of a dress the sources only called "sparkling". The Commons file's title named her pregnancy; our copy's file name now leaves such words out.
- Inde Navarrette, step 1 (profile): 6 credits, stylist Enrique Melendez, 12 appearances (all Jun–Nov 2026; almost nothing from before her breakout names pieces), 48 searches. Asked for studios from opened pages only, and got them. On screen, only one piece is named anywhere (Complex: "the exact Cielo Mesh Halter Top Nikki wears" in Obsession), so step 2 was done by hand from that article instead of a researcher. Princess Polly refuses scripts, so it has a link but no photo yet.
- Inde Navarrette, step 3 (off screen): 4 appearances, 15 pieces, about 45 searches; most of her 2026 looks were custom or runway-only. Two links were the researcher's own matches rather than the source's: an Adidas jacket at Foot Locker under a different name (Marie Claire's own link went to adidas.com) and the pumps; both replaced with the article's links. The photo script now reads titles with apostrophes ("Women's" cut Bloomingdale's titles short) and converts AVIF photos (Marc Jacobs) with sips.
- Inde Navarrette, photos (step 4): 0 of 8 placed, about 25 searches. The researcher found two Tiffany Apollo pendants matching the source's words and picked one from a photo; not used, since choosing a variant by eye is our own match. It also noticed the source's photo of the TIFF party shows a houndstooth suit where the text says "custom Dior gown"; the gown was removed. When a source's text and its own photo disagree, trust neither for that piece.
- Inde Navarrette, posts (step 5b): 1 of 5 matched (InStyle's own red-carpet video from the Gothams), 23 searches; a Who What Wear post crediting Getty was rightly skipped. Sources: 15 of 15 pass; the source check now also counts an article's own link to the product, since Complex linked the Princess Polly top without writing the brand.
- Millie Bobby Brown, steps 1 and 3: 9 credits (all period or fantasy on screen, so no step 2), 4 appearances with 8 pieces after about 80 searches; her big red carpets were custom, couture or archive. Review fixes: a shop button whose link named a different product than its label (Marie Claire's "Amantes" skirt pointing at an "Anemone" page), and a Revolve address with a placeholder ("product_name") in it, replaced with Revolve's own page. A stylist the profile step only saw in a search snippet was dropped, then restored when step 3's source named her in its text.
- Millie Bobby Brown, posts (step 5b): 2 of 4 matched, both her own posts, 17 searches. A third (Play-Doh launch) was a face close-up showing almost none of the outfit; skipped, since a post is there to show the outfit.
- Ella Bright, step 1 (profile): 4 credits, stylist Aimée Croysdill, 6 appearances, 34 searches; Off Campus is her only modern wardrobe, and its named pieces are mostly bras with an unsourced "exact" claim, so no step 2. Her Wikipedia photo is a professional premiere shot that a personal account uploaded as CC0, the usual sign of an agency picture under a false license; not used. A celeb file can now say `"portrait": false`, and the script warns on public-domain claims for recent photos. Look at who uploaded a portrait and how, not just the license field.
- Ella Bright, step 3 (off screen): 1 appearance (a Knicks game during the Off Campus press run), 2 pieces, 28 searches. Dropped a shoe whose brand only a shop card gave, and a Coach look that a year-end list tied to no event or date.
- Sadie Sink, steps 1 and 3: 13 credits (no sourced on-screen pieces), stylist Molly Dickson; 4 appearances, 8 pieces, 4 photos, about 90 searches across both steps. Footwear News names her shoes with prices, which made it the best source. A stage-door exit from her own play counts as street style while working.
- Sadie Sink and Ella Bright, posts (step 5b, one researcher for both): 1 of 5 matched (Sadie Sink's own BAFTA post), 23 searches. The rest were agency photos, an outfit-ID account, or a talk show's reel showing only her face.
- Emily Blunt, steps 1 and 2: 25 credits, stylist Jessica Paster; on screen, 2 looks and 9 pieces from The Devil Wears Prada 2 (the costume designer to the NYT, Hello!, Woman & Home), about 75 searches for both steps. Review: one link moved to the store the article itself links, one dropped because only a New Zealand page existed, and one dropped because its color came only from a shop card.
- Emily Blunt, step 3 (off screen): 4 appearances, 11 pieces, 1 new photo (2 stores answered 429). Dropped earrings that only a shoe blog named. The UK photocall stays off the site until one of its pieces has a store link.
- Emily Blunt, posts (step 5b): 0 of 6 matched, 18 searches. Every photo of these looks was an agency picture (Getty, Backgrid, BauerGriffin) or came from a gossip account; her stylist's London posts lead with other outfits. Her pages run on product photos and her Commons portrait.
- Tessa Thompson, step 1 (profile): 25 credits, stylist Karla Welch, 25 appearances (20 likely buyable), about 37 searches. Portrait: Philip Romano at The Fear of 13 opening, CC BY-SA 4.0, uploaded by the photographer's own account. His & Hers rated medium on screen; Sorry to Bother You is mostly custom.
- Tessa Thompson, step 2 (on screen): His & Hers, 3 looks, 9 pieces (4 linked), 21 searches, all from The Setup's interview with costume designer Mirren Gordon-Crozier. Four looks dropped because nothing in them is still sold; Sorry to Bother You skipped (mostly custom, and its shop pages kept refusing). The designer's own Substack "get the look" lists hold stand-ins, so only its captions count.
- Tessa Thompson, step 3 (off screen): 5 appearances, 13 pieces, 28 searches; WWD/Footwear News and Who What Wear's "On Tessa Thompson:" credit lines did the work. Dropped an Aspen Moncler look with no work context and only a Czech store page. One new photo; Louboutin, Moncler, Eckhaus Latta and Attersee refused the script (403/429), and Mytheresa pages build with JavaScript, so those pieces link without a photo.
- Tessa Thompson, posts (step 5b): 0 of 8 matched, 18 searches. Without a login, Instagram profile pages show only the latest posts, the source articles embed none, and their photos are agency-credited. Second empty posts step in a row: for people whose looks come from trade press rather than their own feeds, this step finds little.
