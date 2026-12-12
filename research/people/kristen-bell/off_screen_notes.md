# Kristen Bell: off-screen notes (step 3)

Researched 2026-12-12. Output: `off_screen.json` has 3 appearances and 5 pieces.
- 4 pieces have a product_url. 1 of them also has an alt_url.
- All 5 are "identified" (none confirmed, custom or vintage).
- `node scripts/check-research.js` reports no issues.
- I used 37 of the 45 allowed web searches. One of them was rejected by the search tool because most of the domains I asked for are blocked.

## Appearances recorded

1. **2025-10-23, The Tonight Show (NWT S2 press), New York.** DeMellier The Midi Hudson, Black Small Grain.
   - Source: Woman & Home (Oct 30, 2025). Its text names the bag and links the black small grain page.
   - I checked the article's own full-length photo: the bag is black and grained, so the text and photo agree.
   - **Doubt about the show:** Woman & Home says only "a late-night talk show appearance". The show's name comes from an InStyle (via AOL) item that I saw in search results: "after filming an episode of The Tonight Show Starring Jimmy Fallon on Thursday, October 23", describing the same sheer mesh top. Both AOL copies of that item now return 404. If that's not enough, rename the event to "Late-night talk show appearance (NWT S2 press)".
   - Woman & Home's Sandro sequin trousers are explicitly unconfirmed, so I left them out.
   - The Mytheresa US alt ("Hudson Midi leather tote bag", black, gold hardware, $640) comes from search results. Mytheresa's page wouldn't render for me, so I couldn't confirm the grain.
   - No price: the article text gives none, and the brand page price I saw in search results was in euros.
2. **2025-10-22, NWT S2 press tour, New York.**
   - Sources:
     - Marie Claire (Oct 22, 2025): Aya Muse Pre-Fall 2025 coat; Vivaia knit boots; a "$745 top-handle bag from DeMellier"; stylist Nicole Chavez.
     - Hello! (Oct 23, 2025): its text names Vivaia "Rita" 2-in-1 boots in chocolate brown at $239 and links the product.
     - Woman & Home (Oct 24, 2025): its text names "The Hudson" bag by DeMellier in black and links the black small grain page, worn with the same Aya Muse coat and Rita boots.
   - Marie Claire's own photo shows a black bag and brown knit boots, so text and photo agree.
   - Vivaia has `photo: false`: the Rita page sells several colours on one page, and the site refused me, so I can't tell which colour its photo shows.
   - The Aya Muse coat has no product name in any source, so its product_url is null.
3. **2024-09, NWT New York screening.** Kate Spade New York Deco Pebbled Leather & Suede Chain Shoulder Bag, burgundy, $358.
   - Source: PureWow (Oct 1, 2024). Its text names the bag and links the katespade.com page.
   - The screening date isn't in the article. A Getty caption in search results dates the "NY Fan Screening" at the Paris Theatre to Sep 23, 2024, and Ynet captions a New York screening "2024". Getty's page refused me (403), so I couldn't check that it's the same evening.
   - "2024-09" is inferred from that caption and PureWow's Oct 1 publication date.
   - Search results show katespade.com selling it in "Cherry Juice Multi", on sale at $129 (final sale). I couldn't open the page, so I can't tell whether it holds other colours. That is why the item has `photo: false`.

## Appearances left out, and why

- **2026-10-22, Fallon (NWT S3 press).** Who What Wear captions the fringe-jacket look at "Jimmy Fallon" and calls the bag "The Row '90s bag", with no colour. Marie Claire's Oct 25, 2026 weekly roundup shows the same outing (same street and cars in its photo) and gives:
  - a "fringe jacket from Nour Hammour" (named in the text with no model)
  - a text link to The Horse **Mini Clementine: Black Gold** (https://thehorse.co/products/mini-clementine-black-gold)
  - culottes and knee-high boots

  Two listed outlets name different bags, so I left the bag out ("if unsure, leave it out"). Without it the look has nothing to buy. The Nour Hammour "Marfa" in navy appears only in both outlets' shop cards ("Shop Kristen's exact jacket"), not in their text.
- **2026-10-22, Empire State Building.** Who What Wear names only "that iconic croc Janessa Leoné bag" (no model). "The Row Lisa heels" appears only in a shop-card caption. Nothing to link.
- **2026-10-20, SoHo.**
  - The tie to the press run is weak:
    - Marie Claire calls it "a stylish stroll around SoHo" and says she "got into the rom-com styling spirit early".
    - Who What Wear's only link to work is its general intro: "Currently on a press tour… hitting the streets of New York".
  - I also couldn't link the sweater:
    - Marie Claire names the Guest In Residence "Grizzly Polo Sweater" (red, cobalt and caramel stripes, ivory collar, under $450).
    - Guest In Residence (429) and Net-a-Porter (403) refused me, and four searches didn't surface a store page for that colourway.
    - The NAP link in Marie Claire's card isn't usable, and the Chanel Flap Bag isn't sold online.
- **2026-09-14, Emmys.** Alberta Ferretti Resort 2027 slip dress (Marie Claire), a runway look when she wore it. The jewellery isn't named. No search spent.
- **2026 NWT special screening (The Sei).** Only the Ynet caption names a brand. A search found only Reality Tea and a blog, neither of which is a source.
- **2026-03-01, Actor Awards.**
  - The Georges Hobeika Couture gown can't be bought.
  - "Rene Caovilla platform pumps" (InStyle via AOL; theFashionSpot via AOL) are named with no model.
  - instyle.com can't be fetched by my tool.
- **2026-01-11, Golden Globes.** Armani Privé (Ynet caption). InStore (Jan 20, 2026) names Sabyasachi aquamarine and kunzite earrings, which are high jewellery and not for sale online.
- **2026-01-04, Critics Choice.** Elie Saab and Effy (W magazine). No Effy pieces are named anywhere I found.
- **2025-10-17, GO Gala.** "Alex Perry suit" is only a Ynet caption. InStyle via AOL names no brand.
- **2025-10-16, S2 premiere.** Alex Perry red asymmetric satin-crepe wrap dress (CinemaBlend; InStyle via AOL).
  - InStyle's text links WWD for the details, and WWD redirected me to its Tollbit paywall.
  - Search summaries twice claimed the Daily Beast names it the "Bikini Wrap Asymmetric Dress in Satin Crepe" ($2,300). The Daily Beast page I opened says no such thing, so I didn't use it.
  - The dress of that name exists on alexperry.com.au, but no source I could read ties it to her, so it's not linked. The black heels and cocktail ring are unnamed.
- **2025, NWT Emmy FYC event.** tportal.hr names Rosetta Getty, Jimmy Choo and Jenny Bird by brand only. It embeds Nicole Chavez's Instagram post, which I didn't open (login wall).
- **2025-09-14 Emmys, 2025-02-23 SAG, 2025-01-05 Golden Globes.** Couture or custom gowns, with high jewellery (Bucherer, Buccellati, Reza) that isn't sold online by named piece.
- **2025-02-07, Critics Choice.** "Oscar de la Renta dress and shoes; Chopard watch, earrings, and ring" (Who What Wear). No collection or model names.
- **2024-12-10, Academy Women's Luncheon.** All Chanel (The Zoe Report): ready-to-wear, a Vanity Case and jewellery, none sold online.
- **2024-09-23, NWT S1 press day (GMA and The View).**
  - WWD via Yahoo AU, PureWow and People via AOL name these pieces:
    - The Frankie Shop Peri sheer shirt and skirt (white)
    - Anine Bing mini Luna bag
    - Lafayette 148 earrings
    - Philosophy di Lorenzo Serafini Fall 2024 pieces
    - Norma Kamali bralette
  - I couldn't find any of them on sale:
    - The two Peri sheer shirt pages I opened on Moda Operandi are brown and red, both sold out. I found no white Peri listing.
    - No Mini Luna listing turned up, and aninebing.com and thefrankieshop.com refused me (429).
    - Philosophy Fall 2024 is two seasons gone.
  - Treat these as sold out or unfindable.
  - No source says which of the two looks was worn on which show.
  - The By Far Yasha slingbacks are only in WWD's "Shop Her Look" box. Footwear News has a By Far Yasha article, but it redirects to wwd.com, which had already refused me.
- **2024-05-30, Reefer Madness opening.** Marina Moscone plunge slipdress. The article's text links it on Rent the Runway, which is rental only, and a search found no store selling it.
- **2024, NWT LA screening (Staud).** Only the Ynet caption; a search found nothing better.
- **Violent Night 2 premiere (Nov 30, 2026) and press.** Two searches found no outfit identification. A Hello! photo roundup shows a long black dress with no designer.
- **Other finds outside the brief:**
  - Out of date range: 2022 InStyle lime suit and 2023 People bag.
  - Not public appearances: Instagram-only posts, and the WWW Emmys 2025 getting-ready pyjamas.
  - No brands named: Woman & Home Oct 21, 2026 jeans and blazer; WWW UK Oct 22, 2026 puddle jeans (the BaubleBar tote links only to a category page).
  - Shoe-blog only: Christopher Esber at the Nov 7, 2025 FYC event (Your Next Shoes).

## Sites that refused me (not retried, not reached another way)

- **403:**
  - vivaia.com
  - net-a-porter.com
  - katespade.com
  - gettyimages.com
  - theeverygirl.com
- **429:**
  - demellierlondon.com
  - guestinresidence.com
  - saintbernard.com
  - thefrankieshop.com
  - aninebing.com
- **Tollbit paywall redirect:** wwd.com, including footwearnews.com, which redirects there.
- **Not fetchable by my tool:** instyle.com.
- **Search tool refused these domains as filters:** people.com, vogue.com, elle.com, glamour.com, harpersbazaar.com, instyle.com, pagesix.com, popsugar.com, usmagazine.com.
- **404 (AOL copies):**
  - "Kristen Bell Wears Nothing but a Black Bra…"
  - "…Sheer Mesh Top for NYC Outing"
  - "Hits the Red Carpet…"
  - "All Smiles on Red Carpet…"
  - "Shimmers in Silver…"
  - "Elie Saab Dress Is Completely Sheer…"
- The vivaia.com, demellierlondon.com and katespade.com URLs in the JSON appeared in search results and are linked in the sources' text, but those sites refused me. I did not run `check-links.js` against them, to avoid re-requesting sites that had refused.

## Method notes

- WebFetch cut short the Who What Wear and Marie Claire pages. I fetched them with curl using our own User-Agent (scripts/ua.js). Every one of those curl requests returned 200.
- I downloaded a few article photos with the same User-Agent to check that each article's text and photo agree. I chose no variant by eye.
- I used the WWD and People copies on Yahoo and AOL that the profile map listed, under the brief's "outlet's own copy on Yahoo, AOL or MSN is fine" rule. I did not look for Yahoo copies of the WWD and FN articles that WWD had paywalled for me.
- Woman & Home has two URLs for the Midi Hudson article (with and without /us/). The JSON uses the /us/ one. The Rita boots and Hudson article is cited at the URL I opened (no /us/).

**Review (Dec 12, 2026):** the Oct 23 2025 appearance is named only "a late-night talk show": the Tonight Show name came from an InStyle item seen only in search results, and the source we read doesn't name the show.
