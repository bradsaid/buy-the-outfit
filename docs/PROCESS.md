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
| 4. Stores and photos | | `data/images.json`, `src/assets/products/` | `node scripts/fetch-product-images.js` |
| 5. Sources | | `reports/source-check.json` | `node scripts/verify-sources.js` |
| 6. Build and review | | `dist/`, `reports/data-review.html` | Look at the person's page, render share cards, commit |

Run one researcher at a time. Web searches are capped per round and shared by every researcher running at once, so two researchers in parallel each get half. Opening a page whose address is already known doesn't use up searches, which is why step 1's map of article links matters so much: the later steps open those pages directly.

Steps 2 and 3 also carry **repairs**: the person's pieces already on the site that have no store page we could check (and so no photo). The researcher looks for the same piece at other stores, and the import adds those stores to the item.

**Check** means `node scripts/check-research.js research/people/<slug>/<file>.json`. Errors must be fixed before importing. Warnings are judgment calls: read each one.

**Import** means `node scripts/import-research.js research/people/<slug>/<file>.json`. It never overwrites what's already on file, so it's safe to re-run.

### Step 4: stores and photos

Every piece we promote needs a store link and a product photo. The script opens each store page (politely: one request per store every two seconds), checks that the page names the product, and saves the main product photo. If a store refuses scripts, it tries the item's `alt_urls`. The first store that works becomes the shop link. Pieces still without a photo are listed under `failed` in `data/images.json`. Fix those by:

- finding the same piece at another store and adding it to `alt_urls` (in the first run, FWRD, Net-a-Porter, Reformation, Cartier and Claudie Pierlot pages worked; most small Shopify stores refused, and Farfetch and Mytheresa pages had no photo the script could read); or
- opening the product page in a browser, copying the photo's address, and adding it as `image_source`.

Then look at every new photo in `reports/data-review.html`: it must show the piece in the color worn. If the store only sells other colors now, set `"color_sold_out": true` on the item: the link stays, the photo goes, and the card says the color is sold out.

We never get around a site's bot protection. Photos are the brand's or store's own product shots. We never use photos of the person: no red-carpet, paparazzi, agency or Instagram photos. Agencies sue fashion sites over those.

### Step 6: review

- `reports/data-review.html` lists every piece with its source, store and photo.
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
