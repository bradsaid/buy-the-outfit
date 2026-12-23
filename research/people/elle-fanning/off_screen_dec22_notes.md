# Elle Fanning: off-screen notes, 22 Dec 2026 fill run

Output: `off_screen_dec22.json` has 2 new appearances and 6 pieces (5 identified, 1 vintage). 2 pieces have a product_url I opened; none has alt_urls. `node scripts/check-research.js` reports 0 errors and 0 warnings. Every source_quote was matched by script against the saved text of the page it came from. Nothing in `off_screen.json` or under `data/` was touched.

## Appearances recorded

| Date | Appearance | Linked piece | Link status |
|---|---|---|---|
| 2026-03 | Margo's Got Money Troubles press day | Jennifer Behr Cruz Headband, black, $198 | live (jenniferbehr.com, USD, InStock) |
| 2026-10-28 | Hunger Games: Sunrise on the Reaping UK fan screening, Westfield London | Aquazzura Voile Pump 105 | sold_out_color: only black ($1,130, InStock) and white are on the US site |

## Doubtful points (please check before publishing)

- **Aquazzura Voile Pump 105 (weakest entry).** Footwear News (Yahoo copy, canonical wwd.com/footwear-news/…/elle-fanning-aquazzura-voile-heels-hunger-games-london-1239391126/) names the model with its heel height and says the pair was "a dainty powder pink shade" with "a tonal blush pink sole". Aquazzura's US sitemap lists the Voile Pump 105 in black and white only, so powder pink may be a past colour or a special order. I linked the black page with `color_sold_out: true` and `link_status: sold_out_color`, so the site shows the link without a photo. The price ($1,130) is the black pair's. If a shoe that can't be bought in the colour worn isn't wanted, drop this whole appearance: the Robert Wun couture gown has nothing to buy. Tatler Asia and The Zoe Report both also say "Aquazzura" for this look, without the model.
- **Jennifer Behr headband name.** Marie Claire's text says "a black Jennifer Behr Cruz Headband". The store's page is titled "Leather Cruz Headband -- Black" (slug `cruz-headband-black`), and it is the page Marie Claire's own shop button under that paragraph opens. I recorded the name as the source words it, "Cruz Headband". The checker flagged "reminiscent of" as a hedge; it describes the '90s trend, not the identification, so `hedge_ok` is set.
- **Date and event of the March look.** Marie Claire (14 Mar 2026) says the makeup artist posted behind-the-scenes photos on 13 March while Fanning was "conducting press" for Margo's Got Money Troubles; the post also carries the hashtag #thenightingale. The article doesn't name the event or the city, so the date is "2026-03", the place is null and the event is "Margo's Got Money Troubles press day". The only photos are from the makeup artist's Instagram.
- **Alexandre Birman Tita pumps.** The text says "black patent Alexandre Birman Tita Pumps" and links those words to alexandrebirman.com/products/tita-pump-85-black-pf25-pumps (recorded in name_in_link, which supplies "85"). That page now redirects to the pumps collection, and the plain Tita Pump 85 is no longer on the brand's site (only Tita Wave, Tita Wrap and Mary Tita). product_url is null. candidate_url is Over the Moon's "Tita Pump 85 in Black" ($795): its page exists but every size reads unavailable and it doesn't say patent.
- **Cartier Panthère watch.** "steel" is stated, the size isn't, so no link.
- **Balenciaga dress colour.** The quote doesn't say black; the headline and the Instagram caption quoted in the article call it an LBD.

## Looks found but not recorded

- **2026-02-11 Coach Fall 2026 show:** a search result says Us Weekly named the Quilted Tabby Shoulder Bag 26 in pecan and that it was in stock at Nordstrom. Both AOL copies return 404 and usmagazine.com isn't reachable by our search tool, so I never read the sentence. Who What Wear (13 Feb 2026) describes "a plush brown Tabby bag" with a Coach book charm, no model. Worth a person opening the Us Weekly story and the Nordstrom page.
- **2026-06 The Tonight Show Starring Jimmy Fallon:** Hola (12 Jun 2026, Spanish) names an Altuzarra Fall-Winter 2026 dress and a Cartier bracelet, no product names.
- **2026-11-02 CFDA Fashion Awards:** Marie Claire describes a Coach slip dress, leather trench and a pink-sequin top-flap Tabby, no model name; coach.com is a known block.
- **2026-10-30 Hunger Games press day:** Tatler Asia names "black Gucci Donna pumps trimmed in gold Horsebit hardware"; heel height isn't stated and the suit is custom.
- **2025-10-12 BFI London Film Festival:** Mandatory (via Yahoo, "originally reported" by theFashionSpot) calls the shoes "Manolo Blahnik Ramisli satin slingback sandals". I couldn't find a Ramisli page on a US store (only fashionclinic.com, a non-USD store), the heel height isn't stated, and the same model name appears on a banned fan-style blog, so I left it out. Harper's Bazaar says only "silky black Manolo Blahnik sandals, each with a crystal-studded buckle".
- **2026-04-06 SiriusXM:** Harper's Bazaar (AOL copy) says "Miu Miu patent-leather slingback heels in burgundy", no model.
- **2025-11-12 MoMA Film Benefit:** Chanel spring 2026 sequin knit set (W, Nylon); not sold online.
- **2026-03 SXSW premiere:** a search snippet mentions Proenza Schouler fall 2026 pumps; no model, page not read.

Out of the brief's date range (before 2025-06) but well sourced by Footwear News Yahoo copies, if the range is ever widened:
- 2024-11-21 L'Oréal Paris Women of Worth, Los Angeles: text links "Jimmy Choo Tabatha 95" to us.jimmychoo.com/…/silver-metallic-nappa-leather-sandals-TABATHA95ECM0C5301.html (jimmychoo.com returned 403 in the earlier run, so not opened).
- 2024-11-25 London photocall: "Bottega Veneta's Madame style" patent loafers; the text links a black pair at Ssense but doesn't say her colour.
- 2024-12 A Complete Unknown press weekend: cream Betzábe Jenni mules ($695 then). Printemps US now lists the Jenni only in gold and silver.
- 2024-11-23 New York: Stuart Weitzman "Stuart Power" boot, 75 heel, $850 (stuartweitzman.com is a known 403).

Left out as private: The Row Soft Leather Loafers with chinos (Who What Wear, 3 Sep 2026, no event), a Giorgio Baldi dinner (Jul 2025), The Row Ida bag outings (Feb 2026), a June 2024 travel look.

## Sources read this run

- Marie Claire: the 14 Mar 2026 headband piece, the 3 Nov 2026 CFDA Tabby piece, and a scan of all 29 pieces on its Elle Fanning tag pages for in-text store links.
- Yahoo copies of Footwear News found directly in search: Aquazzura (29 Oct 2026), NYFW pumps (11 Sep 2026), NYFW gallery, Hunger Games press-tour shoes gallery, and four Nov–Dec 2024 pieces.
- Tatler Asia Hunger Games looks (18 Nov 2026), The Zoe Report Hunger Games looks, W (Gucci/Cartier look, press-tour roundup, MoMA benefit), Nylon fashion news (13 Nov 2025, 9 Apr 2026), Hola (12 Jun 2026), Harper's Bazaar AOL copies (Comic-Con pumps, SiriusXM, BFI), Who What Wear (five pieces).
- Store pages opened with our User-Agent: jenniferbehr.com (live), aquazzura.com US (black Voile Pump 105 live; sitemap checked for other colours), alexandrebirman.com (product gone, redirects), overthemoon.com (unavailable).

## Blocks and dead pages

- No host returned 403 or 429 this run. I didn't retry hosts the earlier run recorded as 403 (coach.com, net-a-porter.com, jimmychoo.com, stuartweitzman.com, ssense.com and the others listed in `off_screen_notes.md`).
- usmagazine.com: not reachable by the search tool.
- 404: both AOL paths of the Us Weekly pecan Tabby story, AOL "pairs over $40,000 worth of Cartier diamonds", AOL "Look of the Week", Yahoo "never made a style mistake… Rodarte dress", Tatler Asia's Cartier power-dressing piece, and Aquazzura's site-search URL.
