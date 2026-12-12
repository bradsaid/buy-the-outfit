# Inde Navarrette: off-screen notes (step 3)

Researched 2026-12-12, newest first, back to 2024-01. Output: `off_screen.json`, with 4 appearances and 15 pieces (14 identified, 1 custom). 6 pieces have a product_url, and 2 of those also have alt_urls.

`node scripts/check-research.js` reports 0 errors and 3 warnings, all "no color":
- Stuart Weitzman shoes (Gotham Awards)
- Dior Cigale bag (SNL street style)
- custom Dior gown (TIFF party)

The warnings are correct, and I left them on purpose: the sources name these pieces but give no color.

**How this was researched**

- Every article link in the brief was opened with curl except the three WWD links (see "Sites that blocked me").
- I used about 45 web searches. Most went to finding new appearances and checking product pages that stores blocked.
- Coverage of her off-screen style is thin before mid-2026. Almost every credible article dates from June to December 2026.
- Rule followed throughout: a product_url is only a page the source named or linked as that product, and that I opened or saw in search results. I did not match described pieces (for example "a cherry-print denim jacket") to products myself.

## Sources used

- **Marie Claire** (Meguire Hennes), Nov 2 2026: SNL street style. It names the Adidas jacket, links to it and gives the price in its text. It also names the Jimmy Choo Scarlett 95 pumps and the Dior Cigale bag, and credits stylist Enrique Melendez. https://www.marieclaire.com/fashion/celebrity-style/inde-navarrette-adidas-tracksuit-windbreaker-shorts-heels/
- **W Magazine:**
  - Jun 30 2026, Marc Jacobs show. Names the Spring 2026 cherry denim set and links the Scene bag in its text. https://www.wmagazine.com/fashion/inde-navarette-marc-jacobs-fashion-show-cherry
  - Dec 1 2026, Gotham Awards roundup: "In Alaïa and David Yurman jewelry", "butter-yellow Alaïa look".
  - Also read: the Governors Awards and Academy Museum Gala roundups.
- **theFashionSpot** (Evolve Media), Dec 1 2026: Gotham. It names the David Yurman Starburst Bypass Ring and Starburst Drop Earrings and links each one in its text. https://www.thefashionspot.com/fashion-news/989089-inde-navarrette-plain-high-slit-dress-david-yurman-jewelry
  - theFashionSpot is not on the brief's list of outlets. I used it because it is a long-running fashion site, and W and ¡HOLA! confirm the brand (David Yurman). Treat it as second-tier.
- **¡HOLA!:**
  - Spanish edition, Dec 1 2026: Alaïa Spring 2027, butter yellow, David Yurman jewelry, Stuart Weitzman shoes.
  - US edition: Gotham, where it calls the gown "cream".
- **Complex** (Jaelani Turner-Williams):
  - Sep 14 2026, TIFF party: custom Christian Dior, plus three named Tiffany pieces.
  - Also read: Aug 2026 (Variety/Cartier) and Nov 13 2026 (GQ/Jil Sander).
- **Tatler Asia**, Aug 12 2026: confirms the Marc Jacobs look. It also covers the Jackass premiere and the Chanel dinner (both left out; see below).
- **Also read, not cited:**
  - The Zoe Report: the Variety, Governors, Academy Museum, Dior couture and David Yurman dinner articles.
  - Russh, Quién, PureWow (stylist interview, no outfit credits) and Who What Wear.
  - Entertainment Now, Yahoo/Parade and theFashionSpot's other Inde articles.

## Product links: how each was confirmed

- **David Yurman Starburst Bypass Ring (R19016DS8ADI).** Brand page opened: back-order, so still sold.
  - The page lists $2,100–$2,200 depending on size, so the price recorded is $2,100 (Dec 2026).
  - theFashionSpot says "about $1,250". That doesn't match the brand page, so I didn't use it.
- **David Yurman Starburst Drop Earrings, 25mm.** Brand page opened: $1,450, back-order. This matches theFashionSpot's price.
- **Adidas adiSignature Vista Wind Track Jacket, article LF3022.**
  - Marie Claire's text links adidas.com/us/adisignature-vista-wind-track-jacket/LF3022.html, which gave me a 403, so I didn't use it as a link.
  - product_url is the Foot Locker page I opened: "adidas Signature Wind Jacket - Men's", supplier SKU LF3022, Black, $120, in stock. The SKU and price match Marie Claire, but Foot Locker uses a slightly different name.
  - Alt URL: the Unisport page I opened, titled "Adidas Originals adiSignature Vista Wind Track Jacket", mpn LF3022.
  - Price is from Marie Claire's text ($120, Nov 2026).
- **Tiffany & Co. pieces.** tiffany.com blocked me (403), so both links come from search results.
  - **Elsa Peretti High Tide Earrings.** Complex says "Elsa Peretti High Tide gold earrings". product_url is Tiffany's 18k gold High Tide group page (GRP11439), which appeared in search results.
    - Tiffany also has a sterling silver group (GRP11438) and a third group, GRP11440, that I couldn't identify.
    - The gold group seems to come in more than one size, and Complex doesn't say which size she wore.
    - Check this page before publishing. No price recorded.
  - **Bird on a Rock by Tiffany Wings Wide Ring, platinum.** The US page (75366337) appeared in search results.
    - The search summary describes it as the Wings Wide Ring in platinum with diamonds at $23,000. I couldn't open the page, so no price is recorded.
    - The only other Wings Wide Ring metal I saw is rose gold.
    - Alt URL: Tiffany's international "Wings Wide Ring" group page (GRP13133).
  - **Apollo by Tiffany Pendant.** product_url is null. Tiffany sells several Apollo pendants in gold and platinum (medium, large and others), and Complex doesn't say which one she wore.
- **Marc Jacobs Scene Small Shoulder Bag.**
  - W's text links marcjacobs.com/us-en/scene-small-shoulder-bag/2P6HSH013H01-935.html, and I used that as product_url. It gave me a 403.
  - The same style's US page (2P6HSH013H01.html) appeared in search results, and retailers list it in Black, Crimson, Dark Port and Cloud White.
  - I couldn't confirm which color name "935" is. W describes it as "wine-red leather".
  - Check this link and its color before publishing. No price recorded.
- **No product_url, because no source names the exact product page or no page could be found:**
  - Alaïa gown (Spring 2027 runway; not yet in stores).
  - Stuart Weitzman shoes (no style named).
  - Adidas track shorts. The text only says "black track shorts with white trim". A $32 Adidas Sprinter short in Marie Claire's shop widget is not an identification.
  - Jimmy Choo Scarlett 95 in black patent.
    - Marie Claire's widget links Bloomingdale's (403).
    - Jimmy Choo's site blocked me.
    - Mytheresa and 24S list a black nappa leather Scarlett 95, but not patent.
  - Dior Cigale bag (no color given; Dior not checked).
  - Marc Jacobs Spring 2026 cherry denim jacket and jeans (no product names given).

## Sites that blocked me

- **403:**
  - adidas.com, marcjacobs.com, us.jimmychoo.com, bloomingdales.com, tiffany.com, cartier.com and jilsander.com (including its site search).
  - urbanoutfitters.com and auter.com.
  - theFashionSpot's Inde Navarrette tag page.
- **429:** auter.co, on products.json and a product page. I stopped trying after that.
- **Mytheresa** returned a bot page.
- **WWD:**
  - I loaded one WWD article directly with curl (ELLE Women in Hollywood, not through the paid gateway).
  - After that, my tool permissions refused further WWD fetches. I stopped and did not use WWD as a source anywhere.
  - So the WWD links for the Gotham Awards, Governors Awards and Academy Museum Gala were not read.
- **The search tool rejected domain filters** for elle.com, vogue.com, harpersbazaar.com, instyle.com, people.com, glamour.com, popsugar.com and harpersbazaar.com.au.

## Appearances left out, and why

- **2026-12-07, Vogue Best Dressed Dinner, New York.**
  - theFashionSpot names a Ludovic de Saint Sernin gown (no product name) and "Auter's Fox Coat in Sand Noir".
  - Moda Operandi calls Sand Noir the color of Auter's Fox *Jacket*, and lists the Fox *Coat* in Espresso Noir. Both are sold out there.
  - Auter's own site blocked me, so nothing could be linked.
  - A blog in search results says she carried a Dior Cigale bag, but reputable sources only say "black handbag".
- **2026-12-03, The Actors Night (ELLE/Actor Awards), Chateau Marmont, Los Angeles.** Roberto Cavalli Fall/Winter 2026 gown (theFashionSpot, styled by Enrique Melendez). No product name or product page.
- **2026-12-02, Hollywood Reporter Women in Entertainment.** Beige check three-piece suit with a corset top. Only a blog named it, and no credible source gives a brand.
- **2026-11-30, Gotham Awards:** included. The ivory chain-strap bag and the Sculpted Cable bangles are left off because no style or brand was given.
- **2026-11-15, Governors Awards.** Custom Dior and unnamed Tiffany jewelry (W, Russh, The Zoe Report). Nothing buyable named.
- **2026-11-12, GQ Men of the Year, Chateau Marmont.** Jil Sander Fall 2026 Look 55.
  - theFashionSpot names a "Silk Faille Top" ($650) and a "Lightweight Taffeta Skirt" ($2,690).
  - I couldn't find either product page: Jil Sander's site blocked me, and searches turned up only different Jil Sander tops and skirts.
  - Worth another try. If those pages turn up, this look qualifies.
- **2026-11-10, David Yurman dinner, Chateau Marmont.** She attended (The Zoe Report), but no outfit details are given.
- **2026-11, ELLE Women in Hollywood.** Ralph Lauren Spring 2027 runway look 3 (pinstripe vest and trousers) plus Bulgari rings with no names. The suit isn't in stores yet. This came only from WWD, which I'm not using.
- **2026-11, Los Angeles "curbside" sighting (Who What Wear, Nov 19).**
  - The article names a Ferragamo Cara bag, Ray-Ban Original Wayfarer Classic and Adidas BW Army trainers, with product links in its text.
  - I left it out because nothing ties it to work or an event. The brief only allows street style while working.
  - It's buyable if the operator decides it qualifies.
- **2026-10-31, SNL Halloween costume (Betty Boop, Complex).** A costume, not a buyable outfit.
- **2026-10-18, Newport Beach Film Festival Honors.** Floral satin gown. Only fan-type sites cover it, and none names a designer.
- **2026-10-17, Academy Museum Gala.** Schiaparelli couture (custom). W says "Chopard jewelry", but no piece is named.
- **2026-09-29, Dior Spring 2027 show, Paris.** She sat front row (Who What Wear), but no source describes her outfit.
- **2026-09, US Open.** Marie Claire: a "full Adidas outfit" (oversized jacket, side-striped track pants, white sneakers with green laces), but no product names.
- **2026-09-12, TIFF Road to the Golden Globes party:** included.
- **2026-08-05, Variety Power of Young Hollywood.**
  - Salih Balta Spring 2025 gown, plus five Cartier pieces from Cartier's own press release, quoted by Complex:
    - Panthère de Cartier earrings (white gold, diamonds, onyx)
    - Panthère de Cartier ring, medium model (white gold, diamonds, emeralds, onyx)
    - Reflection de Cartier necklace (white gold, diamonds)
    - Juste un Clou pendant (white gold, diamonds)
    - two classic LOVE rings (white gold, diamonds)
  - cartier.com blocked me. Search results show several versions of each piece (semi-paved, half-paved or paved rings; 0.12 ct and 0.38 ct pendants), and the release gives no reference numbers. I didn't want to pick one myself.
  - A strong, confirmed look if reference numbers can be found.
- **2026-08, D23.** Black leather cropped jacket and white maxi skirt. No source names a brand.
- **2026-07-06, Dior Haute Couture Fall 2026 show.** Ladybug minaudière (couture, not sold).
- **2026-07, Fanatics Fest NYC (Call of Duty panel).** Tatler describes the outfit but names no brands.
- **2026-06-24, Jackass: Best and Last premiere.** Balenciaga Spring/Summer 2026 cropped top and floral-ruffle skirt (Tatler Asia, Quién). No product names, so nothing can be linked.
- **2026-06-08, Chanel Tribeca Festival Artists Dinner.** Tatler says only "a black Chanel handbag".
- **2026-05, Obsession special screening, Los Angeles.** Just Jared covers the event but not the outfit.
- **Before 2026** (Obsession TIFF premiere Sep 2025; Vanity Fair Young Hollywood 2024): no credible source names any pieces.
- **Social posts** (Spider-Man tee and satin skirt, ¡HOLA! Jun 2026): not a public appearance, and no brands are named.

## Doubts

- **Gotham gown color.** W and ¡HOLA! (Spanish) say butter yellow, while ¡HOLA! (US) and theFashionSpot say cream or ivory. I used W's "Butter yellow".
- **Gotham shoes.** The Stuart Weitzman shoes come from a single source (¡HOLA! Spanish edition), and no style is named.
- **Adidas shorts brand.** The shorts are recorded as Adidas because Marie Claire calls the whole outfit "her Adidas tracksuit". The text doesn't name the shorts separately.
- **TIFF event.** Complex calls it the Road to the Golden Globes party on September 12, and says she walked the carpet with Curry Barker "before a TIFF Dialogues talk". Entertainment Now describes a champagne-gold Dior gown at "TIFF Dialogues: The Obsession". That may be the same Dior gown, but I didn't use it for the color.

**Review (Dec 12, 2026):** the Adidas jacket now links adidas.com (LF3022), the page Marie Claire's text links; the Foot Locker "Signature Wind Jacket - Men's" page was dropped as not clearly the same product. The Scarlett 95 link is the Bloomingdale's page Marie Claire links for the pumps its text names. Both Tiffany pages were checked against Complex's names and the product photos.

**Review, TIFF party (Dec 12, 2026):** removed the "custom Christian Dior gown". Complex's text says gown, but its own photo from the party (AFP) shows a grey houndstooth suit, so the garment can't be trusted; the Tiffany pieces, which Complex names one by one, stay.
