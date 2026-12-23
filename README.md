# Celeb Outfit List (celeboutfitlist.com)

A static site listing what actors wore in their TV shows, films and public appearances. Every piece links its source, carries a label for how sure the identification is, and links to a store when the source names the exact piece, with the store's own product photo.

People are built out one at a time, from the roster in `data/roster.json`. The steps, briefs and lessons so far are in [docs/PROCESS.md](docs/PROCESS.md).

`node build.js` writes the site to `dist/`. It needs no dependencies.

## Data

| Path | What it holds |
|---|---|
| `data/celebs/<slug>.json` | One actor: `name`, a short `bio` of two or three sentences (plain text; the page shows only the first two or three sentences of a longer one) and its `bio_source`. No personal life. |
| `data/titles/<slug>.json` | One show or film: `title`, `type` (`series` or `film`), `years`, `network`, `costume_designers`, `costume_source`, and `looks`. |
| `data/appearances/<celeb>.json` | One person's public appearances: `{celeb, appearances: [{date, event, place, kind, summary, items}]}`. An appearance with 2 or more pieces gets its own page; one with nothing buyable is left off the site. |
| `data/images.json` | Product photos fetched from store pages (`images`, keyed by product URL) and the pages that gave none (`failed`). The photos are in `src/assets/products/`. |
| `data/roster.json` | The people to build out, in order. |
| `data/colors.json` | Color and pattern words used to draw swatches, plus the color families used by search. |

A look is one outfit in one scene:

```json
{
  "celeb": "kristen-bell", "character": "Joanne",
  "season": 1, "episode": 1, "episode_title": "Pilot",
  "scene": "At the dinner party where she meets Noah",
  "items": [{
    "category": "sweater", "brand": "Brand", "name": "Product name", "color": "Cream",
    "price": "$298 (Oct 2025)", "product_url": "https://brand.com/...",
    "status": "confirmed",
    "source": "https://www.vogue.com/...", "source_note": "Costume designer X to Vogue, Oct 2025"
  }]
}
```

Rules:

- **Every item needs a `source` URL.** The build leaves out any item without one and lists it under Warnings.
- **`status`** is one of:
  - `confirmed`: the costume designer, brand, studio or actor named the piece.
  - `identified`: a fashion publication identified it.
  - `custom`: made for the production.
  - `vintage`: vintage or no longer made.
- **Don't use fan ID sites** (WornOnTV, Spotern, ShopYourTV, TheTake, Reddit, Pinterest) as sources, and don't copy their data.
- **`product_url`** is optional. Only use a URL you have opened. Run `node scripts/check-links.js` now and then to catch dead ones.
- **`alt_urls`** lists the same piece at other stores. The photo script tries them when the main store refuses, and the first that works becomes the shop link.
- **`color_sold_out: true`** means the store still sells the piece, but not in the color worn: the link stays, the photo is hidden and the card says so.
- **`image_source`** (rare) is a product photo address copied from the store page by hand, for stores that refuse scripts.
- **`similar`** (optional) overrides the search text on the private review page (`reports/data-review.html`). Otherwise the build makes one from the color, style words in the name and the category. The site itself never shows an Amazon search.
- **No photos of actors**: no stills, screenshots, paparazzi, agency, Instagram or red-carpet shots. Photos are the brand's or store's own product shots.
- **Amazon** is allowed only for the exact product: the same brand, the same product and colorway, sold by the brand or its official Amazon storefront. Do not link an Amazon search. As a close match (`close_match`), an Amazon product page for a similar item is allowed and preferred (owner, Dec 23, 2026): it needs `checked_by: "human"` and `checked_on`, and carries no `price` and no `image_source`. Scripts never load Amazon pages. An Amazon `product_url` needs `amazon_seller` (who sells it, read on the page by a person) unless the source itself links that Amazon page; `check-research` enforces both. `amazon_tag` is `celeboutfitlist-20`. Product links are `https://www.amazon.com/dp/ASIN?tag=celeboutfitlist-20`.
- Thumbnails must be a picture of the product. Solid color or pattern thumbnails are not allowed. It must be an actual picture of the product. A piece with no product photo shows no thumbnail.

`node scripts/import-research.js file.json` merges a research file shaped `{celebs, titles, looks, appearances, repairs}` into `data/`. Each look in that file names its title with a `title` slug. It never overwrites what's already on file.

## Pages

| Page | URL |
|---|---|
| Home | `/` |
| Celebrities | `/celebrities/` and `/celebrities/<slug>/` |
| TV shows | `/shows/<slug>/`, episode by episode |
| Films | `/movies/<slug>/` |
| Brands | `/brands/`, plus `/brands/<slug>/` for any brand with two or more pieces |
| About | `/about/`: sourcing, labels, disclosure |
| Privacy | `/privacy/`: analytics, ads, shopping links |
| Search | `/search/` (not indexed), fed by `search-index.json` |

A show or film needs at least 3 pieces (`MIN_TITLE_ITEMS` in `build.js`) for its own page. Below that, its looks appear only on the actor's page, and links point to the anchor there. This keeps thin pages out of search engines.

## Config

`site.config.json` holds:

- `site_name`, `tagline`, `site_url`, `base_path`, `cname`
- `amazon_tag`: `celeboutfitlist-20`. Added to amazon.com product links as `tag=`.
- `ga4_id`, `contact_email`, `privacy_updated`
- `affiliate` and `ads`: see below.

To change the name, edit `site_name` and run `scripts/render-og.sh` to redraw the default share image, then re-render the page images (see Share images).

## Affiliate programs

Store links are rewritten when the site is built (`lib/affiliate.js`), so the data keeps plain store URLs. For each link the build uses the first of these that applies:

1. **The store's own network.** The store is in `data/retailers.json` with a `network` (`rakuten`, `awin`, `cj` or `partnerize`) and the id that network needs (`mid`, or `camref` for Partnerize). Your publisher ID for that network is in `config.affiliate` (`rakuten_id`, `awin_id`, `cj_pid`). A missing id leaves the link as a plain store URL.
2. **The store's `template`**, a deep link with `{url}` in it, for programs not listed above (Impact, for one).
3. **A catch-all network.** Fill in `skimlinks_id` or `sovrn_key` and every other store link goes through it. Stores with `no_catch_all` (Zara, which has no program) are left alone.
4. **The plain link.**

Set `"joined": false` on a store to stop linking through it. The build prints how many store links went through each route.

Where each network stands (Dec 2026):

- **CJ:** publisher ID (`cj_pid`) 101958547. A link is `https://www.anrdoezrs.net/click-<PID>-<AID>?url=<encoded>`. The advertiser AID goes in the store's `mid`. It is not filled in yet, so those links stay direct.
- **Awin:** publisher ID (`awin_id`) 3187358. A link is `https://www.awin1.com/cread.php?awinmid=<merchant id>&awinaffid=3187358&ued=<encoded>`. The merchant id is not filled in yet.
- **Rakuten:** `rakuten_id` stays empty. The SID is 4792008 and cannot be used as that id. Each store also needs its own MID.
- **Partnerize:** publisher ID 1101l446197. Each brand needs its own `camref`. That is not the publisher ID, and none is filled in, so those links stay direct.
- **Skimlinks:** pending. `skimlinks_id` stays empty.

Amazon product links are not search links. To add "Similar at <store>" links, give the store a `search` template with `{q}` (check it works in a browser first) and list its key in `affiliate.similar_at`. Only Quince has a checked one so far. The audit of every store link is `data/affiliate-audit.md`.

Some programs review a site only once their script is on it (Sovrn Commerce does this). Paste that script into `affiliate.script_html` and it goes into every page's `<head>`.

Suggested order:

1. **Now:** Amazon tag, plus Skimlinks (wants about 10 original pages) or Sovrn Commerce. Either covers most stores in the data at once.
2. **With traffic:** apply directly to the stores that send the most clicks, through Rakuten (Nordstrom, Anthropologie, Free People, ASOS), CJ (Revolve, J.Crew, Madewell, Mytheresa) or Impact (Quince). Fill in the `mid`, and those links stop going through the catch-all, which keeps about a quarter of the commission.
3. **With a following:** LTK (about 5,000 followers) and ShopMy (about 1,000) are for creators with social accounts.

Commission and cookie figures in `retailers.json` are third-party estimates. Check them in each network's dashboard.

## Ads

Once an ad network approves the site:

- `ads.head_html`: its `<head>` snippet. It goes on content pages only, not About, Privacy or Search.
- `ads.ads_txt`: its `ads.txt` lines, written to `dist/ads.txt`.
- `ads.network_name` and `ads.privacy_url`: shown on the privacy page.

Journey by Mediavine starts at about 5,000 sessions a month, Raptive at 25,000 pageviews.

## Share images

Each show, film, actor and look page has a 1200x630 image for link previews and a 1000x1500 image for Pinterest. The link preview is drawn from the page's title and color swatches. The Pinterest image uses the product photo of each piece on the page that has one. A piece with no photo is named in text and has no thumbnail.

Thumbnails must be a picture of the product. Solid color or pattern thumbnails are not allowed. It must be an actual picture of the product.

```sh
node build.js && node scripts/render-share-cards.js && node build.js
```

The script uses headless Chrome and `sips` (macOS), re-renders only pages whose data changed, and deletes images for pages that are gone. The images go in `src/assets/og/` and `src/assets/pins/` and are committed with the site.

## Scripts

| Script | What it does |
|---|---|
| `node build.js` | Builds the site to `dist/`. Also writes `reports/data-review.html`, a single page listing every item for checking. |
| `node scripts/render-share-cards.js` | Draws the share images (see above). `FORCE=1` redraws all of them. |
| `scripts/render-og.sh` | Draws the default share image from `scripts/og/default.html`. |
| `node scripts/check-links.js [--stores-only]` | Fetches store and source links and writes `reports/link-check.json`. 404 or 410 means gone. 403 or 429 means the site blocks scripts, so check it in a browser. |
| `node scripts/verify-sources.js [slug]` | Checks that each source page names the item's brand, for everyone or one person. Writes `reports/source-check.json`. |
| `node scripts/fetch-product-images.js` | Fetches the product photo from each store page (politely), checks the page is the product, and saves it to `src/assets/products/`. `RETRY=1` retries earlier failures, `FORCE=1` refetches all. |
| `node scripts/brief.js <profile\|on-screen\|off-screen\|photos> <slug>` | Fills in a research brief from `docs/briefs/` for one person. |
| `node scripts/check-research.js file.json` | Checks a research file before import: sources, banned sites, fields, hedges. |
| `node scripts/import-research.js file.json` | Merges a research file into `data/`, skipping what's already there. |
| `node scripts/status.js [slug]` | Progress on the roster, or one person in detail. |

`reports/` is not committed.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`, the same setup as the Alone site.
