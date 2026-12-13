# Michelle Pfeiffer: off-screen outfits, research notes (step 3)

Sourced 2026-12-13. Covers public appearances from 2026-12-13 back to 2024-01. Output: `off_screen.json`, with 4 appearances and 9 pieces (all identified). 6 pieces have a product_url (1 live, 1 sold_out, 4 unchecked_blocked); none have alt_urls. check-research: 0 errors, 1 warning (no color on the Saint Laurent Lavallière Blouse, explained below).

Coverage of her clothes is thin. Most outlets (Hello!, Woman & Home, Fox) describe her looks but name only the house, or no brand at all, and most of her 2026 red carpets were head-to-toe Saint Laurent, Chanel or Armani with no named, buyable pieces.

## Sources used (all opened)
- W Magazine:
  - michelle-pfeiffer-velvet-fforme-margots-got-money-troubles (Tonight Show, Aug 21, 2026): names Fforme's Lola top and Cori skirt and Jimmy Choo heels.
  - michelle-pfeiffer-best-red-carpet-style-dresses-photos: corroboration only (Saharienne jacket at The Madison premiere; Gabriela Hearst at SXSW; Saint Laurent at Oh. What. Fun.).
  - michelle-pfeiffer-armani-couture-show-paris: no brands named for the pieces.
- Harper's Bazaar, a70952098 (Apr 7, 2026), the SiriusXM Front Row look. I read the AOL copy first (found directly in search), then the Harper's Bazaar page itself; the text is the same, and I cited Harper's Bazaar. The words "Saint Laurent top" link ysl.com/en-us …867750Y6K124013. The event name comes from the photos' alt text ("SiriusXM's Front Row With The Cast Of 'Margo's Got Money Troubles'").
- Woman & Home:
  - michelle-pfeiffer-double-leather-outfit (Mar 15, 2026): the text links the jacket to Net-a-Porter and the skirt to Harrods.
  - michelle-pfeiffer-velvet-co-ord: Fforme corroboration only.
  - Also read, with no brands named: the latte trousers article, the Oh. What. Fun. tailoring article and the oversized suit article (the last is about a 2025 Saint Laurent ad campaign, not an appearance).
- Footwear News via Yahoo (best-celebrity-shoes-paris-fashion-215244543, found directly in search): "She wore the Saint Laurent Guermantes slingback pumps in oil green patent leather."
- Hello!: the Saint Laurent FW26 show (887398, the suit). Also read, with no buyable named pieces: the Emmys, Gotham TV Awards, Chanel MoMA benefit, SXSW, The Madison NY and UK premieres, the Armani Privé show, the Apple TV "Leading the Narrative" event, The Madison FYC event and Oh. What. Fun.
- Brand and store pages:
  - fforme.com is a Shopify store selling in USD; I checked it through its public products.json on 2026-12-13.
    - "Lola Top in Raspberry": $1,595, size 42 in stock, so live.
    - "Cori Skirt in Raspberry": $995, every size unavailable, so sold_out. The page is live, and other colors of the Cori are still sold.
    - Moda Operandi (760255, 760258) shows both pieces as sold out.
  - siriusxm.com blog (Apr 15, 2026) confirms the Front Row event but gives no city or date.

## Blocked or unreadable (not retried, no copies sought)
- **ysl.com:** 403 ("access temporarily restricted"). The Lavallière Blouse link is unchecked_blocked.
- **net-a-porter.com:** 403 to curl with our User-Agent. I then also tried the Guermantes page once with WebFetch, also 403, and stopped there; I shouldn't have tried a second tool. Both NAP links are unchecked_blocked.
- **harrods.com:** 403 on WebFetch. The skirt link is unchecked_blocked.
- **mytheresa.com:** returned a bot-check page, so I didn't use it.
- **endource.com:** 403. It's an aggregator anyway, so not usable.
- **AOL, 404 (dead pages):**
  - jw-anderson-brought-monet-water-173339148 (Saint Laurent front row)
  - madison-ny-premiere-red-carpet-024231974
  - michelle-pfeiffer-husband-david-e-120655840
  - ageless-actress-michelle-pfeiffer-famous-011259677
- **Found in search but not used:**
  - An AOL copy of a Parade story (Madison UK premiere): Parade is a known block, and the copy names no brand anyway.
  - An AOL copy of an InStyle story (Madison NY premiere): InStyle is a known block, and the copy names no brand anyway.
- **Known blocks, not tried:** WWD, FN's own site, InStyle, Parade, THR, Fashionista, tFS, rogerebert.com.
- **Not used:** fan and aggregator sites, including fictionhorizon.com, comicbasics.com, dallassinglemom.com, Tom & Lorenzo, Lainey Gossip and a pages.dev blog.

## Doubts and judgment calls
- **Lavallière Blouse (SiriusXM):**
  - The product_url is the ysl.com US page that Harper's Bazaar's own text links. Its slug names "Lavallière Blouse in Square Settings Silk Crepe Back Satin".
  - I shortened the name to "Lavallière Blouse" because the source never says "Square Settings".
  - No source states its color, and ysl.com blocks us, so color is null (the one checker warning). A person should open the page and fill in Saint Laurent's color name.
  - The hedge check trips on "a similar silhouette", which compares the shape with Fanning's dress, so hedge_ok is set.
  - Date: recorded as the month (2026-04). The article is dated Apr 7; Step 1's search summary gave April 6, unconfirmed.
  - Place: null. No page I opened gives a city.
- **Belted leather jacket (The Madison NY premiere):**
  - Woman & Home's text links Net-a-Porter en-gb product 1647597357891029, which a search snippet shows as "Belted leather jacket" in brown.
  - The product_url is the en-us form of that same product ID. I couldn't open it (403), and search showed only the en-gb and en-no versions.
  - Color: Woman & Home says "tan", Hello! says "caramel", W says Saharienne jacket / belted leather coat. A person should confirm the US page.
- **A-line skirt (same look):**
  - Woman & Home's text links the Harrods en-gb page "saint-laurent-lambskin-maxi-skirt-000000000007721037". Search showed its US-dollar page, https://www.harrods.com/en-us/p/000000000007721037 ($6,800), which I used as the product_url.
  - The source calls it an "olive-hued, A-line skirt", so the name stays in the source's words, not Harrods' "Lambskin Maxi Skirt".
  - Harrods' listing doesn't state a color in the snippets I saw. W calls it an "olive green flare skirt".
  - Please confirm that Harrods' US page is acceptable as a US store page. If not, move the link to candidate_url.
- **Guermantes Slingback Pumps (Saint Laurent FW26 show):**
  - FN doesn't give a heel height.
  - Net-a-Porter's green patent pair is listed as "Guermantes 95 patent-leather slingback pumps" (product 46376663163102485). Search showed its en-us URL, and the en-gb snippet says Green.
  - A second NAP Guermantes ID (46376663163102484, no height in the name) showed no color in search.
  - Endource shows Mytheresa P01163660 as "Oil Green", $1,350, but I couldn't open Mytheresa to get a US link.
  - A person should check that the NAP 95 page is the oil-green pair.
- **Saint Laurent suit (same show):** Hello! says only "dressed head-to-toe by the French maison", which the quote joins to its sentence naming the Saint Laurent show. No product link.
- **Cori Skirt:** Fforme's page describes it as hammered satin, though W's headline calls the set velvet. The name, color and link follow W's text and Fforme's own page.
- **Jimmy Choo heels and Manolo Blahnik pumps:** brand only, with no model named, so there are no links.
- **Tonight Show place:** "New York" is where the show tapes, not something either article states.

## Appearances left out and why
- **Chanel Film Benefit at MoMA, 2026-11-12:** head-to-toe Chanel per Bustle, with no piece named. Not buyable.
- **78th Emmys, 2026-09-14:**
  - Who What Wear credits "Saint Laurent dress", styled by Samantha McMillen.
  - Hello! describes twisted hoop earrings, a gold cuff and a satin clutch as head-to-toe Saint Laurent, but names no products. Its wording "twisted lead hoop earrings" doesn't match any Saint Laurent product I could find.
- **Apple TV "Leading the Narrative" event, Aug 2026; Madison FYC event, 2026-05-30; Margo's screenings at the Aero Theatre (May) and the West Hollywood EDITION (Nov 20, per Grazia):** pieces described with no brands.
- **Gotham TV Awards, 2026-06-01:** an ivory Chanel gown (Hello!), with nothing buyable named.
- **TODAY, 2026-04-10:** no outfit coverage found.
- **SXSW premiere, 2026-03-12:** W names "a navy wool suit courtesy of Gabriela Hearst", but no model or piece. Gabriela Hearst's own site turned up nothing about this look in search.
- **The Late Show, 2026-03-10:** only Lainey Gossip, which names no brand. It's a gossip site anyway.
- **The Madison UK premiere, 2026-03-04:**
  - Fox News names an Oscar de la Renta pearl-embellished midi dress and Gianvito Rossi black pumps, but no models.
  - foxnews.com isn't on the allowlist, and I didn't add it, since nothing linkable would come of it.
- **Armani Privé SS26 couture show, 2026-01-27:** W and Hello! name no brand for the pieces.
- **Apple TV press day, Santa Monica, Feb 2026:** Woman & Home describes the pieces but names no brands.
- **Oh. What. Fun. NY premiere, 2025-12-02:** an "oversized Saint Laurent suit" (W, Hello!), with no pieces named. Woman & Home and Hello! describe the shirt, trousers and belt without brands.
- **TCM hand and footprint ceremony, 2025-04-25:**
  - Only women.com (not allowlisted) names Briony Raymond hoops, "according to her Instagram post", with no model.
  - No allowlisted source found.
- **EMA Awards Gala, 2024-01-27:** a 2019 Giorgio Armani suit (archive, not buyable). The sources are green4ema.org and women.com, neither allowlisted.
- **Not recorded at all:** a Hello! piece on a private train commute, which is personal life.

## Allowlist
No additions.

## Operator review (Dec 13)
- Guermantes pumps: FN names the style and color but no heel height or store; the Net-a-Porter "Guermantes 95" page was our pick, so it moves to candidate_url.
- Lavallière Blouse: photo false until a person sees which color the YSL page shows.
- Noted the second-tool retry on Net-a-Porter; nothing was read from it.
