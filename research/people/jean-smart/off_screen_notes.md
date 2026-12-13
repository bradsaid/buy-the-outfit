# Jean Smart: off-screen notes (step 3)

Researched 2026-12-13, newest first, back to 2024-01. Output: `off_screen.json` has 1 appearance with 4 pieces:
- 1 confirmed (the Tyler Ellis clutch), with a product_url and no alt_urls
- 1 custom (the Laura Basci gown)
- 2 identified (Rahaminov jewelry and unbranded silver shoes), both unlinked

`node scripts/check-research.js` reports 0 errors and 1 warning: "no color" on the Rahaminov jewelry, because People gives no colour. I checked every source_quote by script against the text of the page it came from; all segments match exactly.

Overall: her red carpet is almost all custom couture gowns (Laura Basci, Christian Siriano, Tony Ward, custom Tadashi Shoji) with Rahaminov high jewelry or Saidian vintage pieces. Allowed outlets name her bags and shoes by brand only ("Stuart Weitzman shoes and a Tyler Ellis bag", "Rodo clutch"). I found no allowed source that names a ready-to-wear model for her talk shows, premieres or press days from 2024 on. The only piece from 2024 to now that a credible source names as a specific, buyable product is the Tyler Ellis clutch at the 2024 Emmys.

## Appearance recorded

### 2024-09-15, 76th Primetime Emmy Awards (Peacock Theater, Los Angeles)
- **Tyler Ellis Suzannah Clutch, Sapphire Satin.** The source is the brand's own Celebrity Sightings page (tylerellis.com/pages/red-carpet-collection; /pages/emmy-awards now redirects there). In the Suzannah Clutch section, the "As Seen On" carousel card reads "Jean Smart / Sapphire Satin". The photo (© Gilbert Flores via Getty Images) shows her in front of the Emmys, Hulu and ABC backdrop in the navy gown with a sheer cape. That matches People's description of the 76th Emmys, the 2024 ceremony on ABC/Hulu. The card links to the brand's Suzannah collection.
  - **product_url:** tylerellis.com/products/suzannah-clutch-8. Its title is "Suzannah Clutch", and its only variant is "Sapphire Satin" (SKU T123-SA406R). It costs $2,100 USD, and the schema says InStock. I fetched it with our User-Agent on 2026-12-13. None of the other 10 Suzannah pages in the collection is Sapphire Satin.
  - **Doubts, please check in a browser:**
    - The sightings page text doesn't name the event; I tied it to the 2024 Emmys from the photo. A search result for the old /pages/emmy-awards URL showed "Jean Smart Suzannah Clutch" with the 76th Emmys, but I couldn't see that page itself, because it now redirects.
    - The current product page describes "Torpedo trim" and a magnetic closure, while the sightings blurb says "push-lock closure". The 2024 bag could be an earlier version of the same model and colour.
    - The product image filename says gunmetal hardware. No source states the hardware, but the store sells only this one Sapphire Satin version.
  - **alt_urls:** none. I found no US store selling the Suzannah in Sapphire Satin.
- **Laura Basci couture gown, navy (custom), Rahaminov Diamonds jewelry, silver pointed-toe shoes.** Source: People (Sabienna Bowman, Catherine Santino, 16 Sep 2024), via an AOL copy found directly in search. AOL's provider field reads "People", and the page text also mentions "a navy clutch purse". I recorded these pieces to complete the look; none can be bought.

## Appearances left out, and why

- **2026-09-14, 78th Emmys:** nothing buyable.
  - Tadashi Shoji's own blog: "a custom version of the Benulo Pleated Embroidered Waist Gown (CJI26163L)". The blog links the shop's Benulo (ivory/black, $404.60 sale; Nordstrom $578). Her version was black and silver with metallic pleats, and no source says the shop version is the same piece. Under the custom rule, it gets no link, so I didn't add a candidate_url either.
  - Glam (Static Media; glam.com is not on the allowlist): Saidian Vintage Jewels pearl earrings (vintage) and a Rahaminov Diamonds white-gold ring with 8 carats of diamonds (high jewelry, not sold online).
  - E!: "in Tadashi Shoji and Rahaminov Diamonds and Saidian Vintage jewelry".
  - Hello!: describes the gown only.
- **2026-08-13, Television Academy Hall of Fame:** InStyle via Yahoo (provider instyle_846, found in search) describes a black semi-sheer lace gown, two-tone drop earrings and a ring. It names no brands.
- **2026-04-08, Hacks season 5 premiere (LA), and April 2026 press (Jimmy Kimmel Live 4/8, GMA, The View, Today):** no allowed outlet names a piece.
  - The only brand IDs (St. John at the premiere; a Cinq à Sept floral blazer and Harlan pants on Kimmel and GMA) came from Tom & Lorenzo and WornOnTV titles and snippets in search results. Both are banned; I didn't open them or use their data.
  - Us Weekly via Yahoo Shopping (Apr 2026) covers her Mary Jane sneakers leaving ABC Studios, but it names only an Amazon lookalike, so it isn't an identification.
  - Women.com describes a "black floral pantsuit" with "ballet-inspired sneakers" in NYC, with no brand. It isn't on the allowlist anyway.
- **2026-03-09, Roundabout Theatre Company Gala (Ziegfeld Ballroom):** honoree. The only description (a low-quality site, plus Hello!'s personal-life piece) names no designer.
- **2026-03-01, 32nd Actor Awards:** E!: "in Laura Basci and Rahaminov Diamonds jewelry"; Who What Wear: "Rahaminov Diamonds jewelry". Couture and high jewelry, nothing buyable.
- **2026-01-11, 83rd Golden Globes:** the gown credit conflicts.
  - Gown: W says "In Laura Basci and Rahaminov jewelry"; NZ Herald and LA Mag say Tony Ward.
  - Bag: LA Mag (not allowlisted, search snippet only) credits a Tyler Ellis bag with no model. Tyler Ellis's own sightings and journal pages don't show this look.
- **2026-01-04, 31st Critics' Choice Awards:** E!: "Jean Smart In Saidian Vintage Jewels" (vintage). The gown credit (Lanvin) is only on a personal blog, so I didn't use it.
- **2025-09-14, 77th Emmys:** E! credits "Christian Siriano, Rahaminov jewelry, Stuart Weitzman shoes and a Tyler Ellis bag", but names no shoe or bag model.
  - The gown was bespoke, per search snippets.
  - Who What Wear credits only Rahaminov earrings and rings, styled by Micah Schifman.
  - Tyler Ellis's sightings pages don't show this look.
- **2025-06-12, Call Me Izzy Broadway opening night (Studio 54):** no outfit credit found. The BroadwayWorld and Playbill galleries' captions don't describe clothing.
- **2025-06-08, Tony Awards:** E!: "Jean Smart In Christian Siriano" (custom per CNN, from a snippet only). A black satin clutch and crystal chandelier earrings are described, with no brands.
- **2025-03/04, PaleyFest and Hacks season 4 premiere:** no outfit credits found.
- **2025-01-05, 82nd Golden Globes:**
  - goldenglobes.com: "Gown: Rhea Costa, Clutch: Rodo, Jewelry: Rahaminov, Stylist: Micah Schifman".
  - Harper's Bazaar via Yahoo: "In Rhea Costa gown, Rahaminov jewelry, and carrying a Rodo clutch".
  - No source names the Rhea Costa style or the Rodo model. Retail listings for a Rhea Costa "draped taffeta and crepe gown" exist, but I'd be matching a described piece to a product myself, so I didn't. goldenglobes.com is also not on the allowlist.
- **2024-09-28, SNL season 50 premiere (host):** a sparkly pink pantsuit; no brand named anywhere I could use. Variety and Deadline describe it, but both are refused sites, so I didn't open them.
- **2024-03-09, SXSW Hacks season 3 premiere (Austin):** an NBC caption mentions a "blue sequin jacket", with no brand. Replica-jacket shop pages are not sources.
- **Breakthrough T1D / Veronica Beard ("VB Gives Back"):** left out under the health rule. The en-au page showed in search; the US URL returned 404.
- **2022 and 2023 looks** that turned up are out of range: the Tadashi Shoji Atike tuxedo gown (2023 Globes), the Babylon premiere Tyler Ellis Lee 'Pouchet' in Black Diamond Satin (Dec 2022), the 2022 Siriano and 2021 Ralph Lauren Emmys gowns, and the FN Kimmel Manolo pumps (Dec 2022).
- **Personal-life items:** her late husband, children, health, boyfriend at premieres and galas, and officiating Mark Indelicato's wedding. I skipped all of them.

## Sources used

- **tylerellis.com:** the brand's own pages.
  - Celebrity Sightings, at /pages/red-carpet-collection. /pages/emmy-awards redirects there.
  - The suzannah-clutch-8 product page.
  - I also checked the Lee 'Pouchet', Perry, Eloise, Suzannah and Spotted sightings pages and journal pages 1–3 for other Jean Smart looks; only the 2024 Emmys and the 2022 Babylon premiere appear.
- **People via AOL** (found directly in search; AOL provider "People"): 2024 Emmys. I also saw the People Yahoo copy (provider video.people.time.com), which has a shorter text.
- **Pages read for leads** (none gave a buyable piece):
  - tadashishoji.com blog posts
  - Glam
  - Hello!
  - E! galleries: 2026 Emmys, 2025 Emmys, 2026 Actor Awards, 2025 Tonys, 2026 Critics' Choice
  - Who What Wear: 2025 Emmys, 2026 Actor Awards, 2024 Emmys
  - W: 2026 Globes, 2025 Critics' Choice
  - Stylecaster: 2025 Globes, 2025 Critics' Choice
  - goldenglobes.com
  - Copies of other outlets:
    - Harper's Bazaar via Yahoo
    - Town & Country via Yahoo (2024 Emmys; no brands)
    - SheKnows via Yahoo (2024 Emmys: "custom, caped navy Laura Basci gown"; not on the allowlist, so not cited)
    - InStyle via Yahoo (Hall of Fame)
    - Insider via Yahoo (2021)
    - Good Housekeeping via Yahoo (2022)
    - Us Weekly via Yahoo Shopping
  - women.com, for leads only

## Blocked, refused or not requested

- **The search tool refused people.com as a domain filter** ("not accessible to our user agent"). I never requested people.com itself. I used People's own story through the AOL copy found directly in search, as earlier steps did.
- **Not requested** (banned, known blocks, or refused in earlier research): WornOnTV, Tom & Lorenzo, Spotern, CelebMafia, Just Jared, Daily Mail and Red Carpet Fashion Awards (some titles appeared in search results; none opened), plus wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com, Deadline, IndieWire, Variety, Forbes, TV Insider, Vogue and Amazon.
- **WWD copies:** two Yahoo copies of WWD stories turned up in search: "Dresses With Subtly Sheer Layers…" (2024 Emmys, provider wwd_409) and the Hacks season 4 costumes story. I didn't read either; the first was only identified by its provider field.
- **Excluded as shop, replica-jacket or outfit-ID sites:** Seek (seek-shop.com / seekarchive.com), Femestella, and the many "Hacks S5 Jean Smart blazer" replica stores. I also excluded low-quality sites: el-balad, li-studios, edvigo, allbiohub, njgsc, headlinesociety and soapcentral.
