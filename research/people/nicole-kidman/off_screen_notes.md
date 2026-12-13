# Nicole Kidman: off-screen notes (step 3)

Researched 2026-12-13. Output: `off_screen.json`.

| Appearance | Pieces | With product_url |
|---|---|---|
| 2026-07-29 Lioness season 3 New York premiere | 5 | 1 (live) |
| 2025-03 Holland press, SXSW 2025 | 1 | 1 (unchecked_blocked) |
| 2024-08-30 Babygirl photocall, Venice | 3 | 3 (all unchecked_blocked) |
| 2024-07-29 Omega "Her Time" event, Omega House Paris | 4 | 1 (live) |
| 2024-04-27 49th AFI Life Achievement Award Gala | 6 | 1 (live) |

- **By status:** 6 confirmed (Roberto Coin's own stories), 11 identified, 2 custom.
- **Links:** 7 pieces have a product_url. 3 are live (checked by script today), 4 are `unchecked_blocked`. None has alt_urls.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 0 warnings.

Most of Kidman's 2024–2026 looks are Chanel (not sold online), couture or custom, or are described without a product name. Under the name rule only five appearances have a piece a source names or links as a product. Everything else is under "Left out" with any candidate links, so nobody has to repeat the search.

## Sources used (all opened with the project User-Agent)

- **Roberto Coin's own stories** (us.robertocoin.com):
  - Lioness S3 premiere (dated Aug 11 2026): gives "WHEN: Wednesday, July 29, 2026", the Cobra ring-and-bangle ($39,900), Classic Diamond rose gold ring ($7,300), Florentine rose gold diamond drop earrings ($10,360). Its "Featured in this article" card is the Cobra "Snake Cuff Bangle and Ring", Diamond, Ruby, $39,900.
  - AFI gala ("All That Glitters", page dated Sept 23 2025, which looks like a blog migration date): Cobra earrings ($25,500), Domino ring ($12,000), Love in Verona ring ($11,500). Its "Featured in this article" card is the Love in Verona Open Frame Ring, yellow gold, now $14,400.
- **W Magazine:** Lioness S3 (Fendi fall 2026 couture top and trousers).
- **Hello! US:** Lioness S3 (silver top, white trousers); used only for the top's colour.
- **Who What Wear:** Omega House Paris (credit line naming Valentino, Charles & Keith and the Omega 34mm De Ville Prestige, linked to ref. 434.55.34.20.61.001); SXSW (Jacquemus Agave Skirt).
- **Woman & Home:** SXSW ("Nicole's skirt is the The Agave Skirt by Jacquemus", linking jacquemus.com/en_gb/.../251SK076-1519-990).
- **Marie Claire:** Venice photocall, Aug 30 2024 (text links for the dress, mules and earrings); Omega House Paris (gives "On July 29").
- **Omega's own stories:** "Celebrations at OMEGA House Paris" (shows the De Ville Prestige 34 mm Sedna gold, 434.55.34.20.61.001, under her photo) and "Celebrating Nicole Kidman's Achievements" (the AFI gift De Ville Mini Trésor).
- **People, via Yahoo UK** (found directly in search; Yahoo's page names People as the provider): AFI, Saturday April 27 2024 at the Dolby Theatre, custom Balenciaga Fall '24 gown, Balenciaga black pumps.
- **Store pages checked:** Roberto Coin Cobra and Love in Verona pages and the Omega De Ville Prestige page all opened and show "InStock" (Omega $44,400, Roberto Coin $39,900 and $14,400).

## Doubts for the person importing this

- **Omega House Paris watch colour.** Who What Wear says "rose-gold De Ville Prestige" and links 434.55.34.20.61.001 (Sedna gold, burgundy dial, diamond bezel). Omega's own Paris story shows the same reference under her name. Marie Claire says "a silver Omega watch with a midnight blue dial". I followed Who What Wear and Omega.
- **Omega House Paris pieces that are gone.**
  - Valentino top (BAE9J075Y_0BO) returns HTTP 410.
  - Valentino skirt (BRABP175Y_0BO) redirects to the skirts category.
  - Charles & Keith Flor Rose-Heel Slingback Pumps in Chalk (CK1-60280437_CHALK) returns HTTP 410 and says "Sorry, this item is no longer available."
  - All three are sold out, so their product_url is null. Prices are from Who What Wear's credit line (July 2024).
  - Her daughter attended the event. The JSON doesn't mention her.
- **Venice photocall links are from 2024 and probably sold out.** Marie Claire's text links each piece, so the links are the source's own:
  - dress: Neiman Marcus, "Fluid Linen Midi Dress With Twist Detail" (403, "Please enable JS"). Set `photo: false` because I couldn't see which colour the page shows.
  - mules: Nordstrom, "Cha-Cha Slide Sandal", color=WHITE (JavaScript bot check).
  - earrings: Bloomingdale's, "18K Rose Gold Venetian Princess Black & White Diamond Drop Earrings", ID 3484201 (403).
  - A person should check all three in a browser and drop any that are gone.
  - The earrings are named only "diamond earrings" in Marie Claire's text, so the name stays generic. The Zoe Report (Jan 2025) calls them "dangling Venetian Princess earrings" worn with her "deep-plunge Bottega Veneta" on arrival.
  - Roberto Coin's US site sells "Petite Venetian Princess Black and White Diamond Flower Drop Earrings" (/products/petite-venetian-princess-black-amp-white-diamond-flower-drop-earrings). It may be the same piece, but the name differs, so I didn't add it as an alt_url.
- **Jacquemus Agave Skirt link.**
  - Woman & Home links the en_gb page for 251SK076-1519-990. I opened the en_us version of the same path, and jacquemus.com returned 403, so it's `unchecked_blocked`.
  - I couldn't confirm the US page exists or that the SS25 skirt is still sold. Moda Operandi's listing (white) is sold out.
  - LuisaViaRoma (the Who What Wear link) and Ssense US returned 403.
  - Price left null: Who What Wear's text says $1490 and its credit line says $1590.
- **SXSW date: 2025-03 only.**
  - Who What Wear (Mar 14) says she wore it "to SXSW in Austin this week".
  - Woman & Home calls it the Holland premiere (March 9). Hello! and others say she wore archival Fendi to the premiere.
  - So the event is recorded as "Holland press, SXSW 2025", kind press tour.
- **Roberto Coin AFI ring.**
  - The story text says "18K Yellow Gold and Diamond Love in Verona Ring ($11,500.00)". The featured card is the Love in Verona Diamond Open Frame Ring at today's $14,400.
  - I took the card as the brand naming the ring. The price gap fits two and a half years of gold price rises, but a person may want to confirm.
  - Cobra earrings and the Domino ring have no link. Roberto Coin's US store search lists several Cobra earrings and Domino rings, and the story names no model, so a link would be a guess.
  - I left their prices null because the page's date (Sept 2025) is later than the 2024 gala.
- **Lioness S3 Cobra piece.** The text names the "Cobra Collection" ring-and-bangle at $39,900. The product name "Snake Cuff Bangle and Ring" comes from the story's own featured-product card, at the same price.
  - The Classic Diamond ring and the Florentine earrings aren't linked. I found no single Roberto Coin US product to tie them to (a search found no Florentine drop earring at $10,360).
- **Couture or custom pieces kept only to complete a look:**
  - Fendi fall 2026 couture top and trousers: identified, no link.
  - AFI custom Balenciaga gown: custom.
  - AFI Omega De Ville Mini Trésor: custom. Omega says it was a personalised gift with a diamond-paved dial, emerald hour markers and an engraved caseback. Marie Claire AU (Oct 2026) also lists it as worn at the AFI awards.

## Dates and venues step 1 flagged
- **Margo's Got Money Troubles premiere:** confirmed April 8, 2026, Regal Union Square (Marie Claire, W, Schiaparelli's own post "Wednesday, April 8th"). Left out (see below).
- **Tonight Show taping:** confirmed March 2, 2026 (The Zoe Report "On March 2"; Hello! "on March 2"). Left out.
- **Claridge's photocall:** not settled. The Zoe Report (published Aug 28 2026) says "today"; step 1 had Thursday Aug 27 from PA. Left out anyway (all Chanel, no named model).
- **Sydney screening:** Hello! (published Sat Sept 5 2026, 08:33 UTC) says "on Friday", so Friday Sept 4, 2026. That's inferred; no article states the date. Left out.
- **Nine Perfect Strangers S2 premiere:** Hello! (May 17 2025) gives no date and I found none in an article; May 15 is unverified. Left out.
- **Venues:**
  - AFI at the Dolby Theatre: confirmed (People via Yahoo).
  - Critics Choice at Barker Hangar: confirmed (Hello!).
  - Expats NY premiere at MoMA: confirmed (The Zoe Report).
  - Lioness S2 premiere: Linwood Dunn Theater, per GMA's caption.
  - SAG-AFTRA Expats talk: Linwood Dunn Theater, June 11 2024 (WWD via Yahoo SG).
  - BFI IMAX, DGA, Beverly Hilton: not checked; those looks are left out.

## Left out, and why

### Step-1 "likely buyable" appearances with no linkable piece
- **Chanel SS27 show (2026-10-05):** Grazia describes a Chanel tweed blazer minidress. Chanel ready-to-wear isn't sold online, and no model is named. Grazia's text is also built around her daughter.
- **Practical Magic 2 Sydney screening (2026-09-04):** Hello! names "an ivory satin-and-lace dress with vibrant coral floral embroidery from Erdem's Pre-Spring 2027 collection" and "coral red stilettos". No product name, so no link.
- **Practical Magic 2 Claridge's photocall:** Chanel pearl-strap slip dress and Chanel slingbacks (The Zoe Report, Tatler Asia). No model named; Chanel doesn't sell them online.
- **Chanel Cruise, Biarritz (2026-04-28):**
  - The Chanel dress, pale blue bag and oval sunglasses aren't named as products.
  - Woman & Home's Chanel CH5565 sunglasses sit in a shop box and are linked to a UK page.
- **Margo's Got Money Troubles premiere (2026-04-08):**
  - Schiaparelli's own post: "a fitted sweatshirt in black knit with scale knitting and matching fitted skirt" (RTW FW 2026/27).
  - Candidates for a person to confirm:
    - Schiaparelli product s1wgk2f6ca0009500000999 (FW 2026/27 "slim-fit hooded sweatshirt ... black viscose knit with a trompe l'oeil scales pattern ... gradient white stripe"). The /en/ store showed EUR; the US price wasn't checked.
    - Gianvito Rossi Dorotea, gianvitorossi.com/us_en/.../G32611.15RIC.COZNENE: only in Marie Claire's shop box; the text says "peep-toe Gianvito Rossi sandals".
    - Omega Constellation Quartz 28 mm, omegawatches.com/en-us/watch-omega-constellation-quartz-28-mm-13110286005001: only in the shop box; the text says "a silver, $3,900 watch from Omega" and the box shows $3,900.
- **Tonight Show Starring Jimmy Fallon (2026-03-02):**
  - Khaite cropped leather jacket with a skirt or dress (The Zoe Report, W, Hello!).
  - Search snippets say WWD named a Khaite "Roto jacket" and "Winton skirt", but every AOL copy returned 404, so I couldn't read or quote it. Not used.
- **Scarpetta press day (2026-03-02):** Chanel Métiers d'Art leopard coat (look 78) and Chanel cap-toe heels. Not sold online, no model named.
- **Peninsula award, Paris (2026-01-26):** orange Chanel gown.
- **Kering Women in Motion Talk, Cannes (2025-05):**
  - Coveteur: Balenciaga FW25 calfskin corset jacket, curved-waistband jeans and "satin knife pumps".
  - No product named for the jacket or jeans, and the Knife pump comes in several heel heights. Neither article states the date.
- **Nine Perfect Strangers S2 premiere:** Tom Ford by Haider Ackermann, look 50. No product named.
- **Holland screening, Nashville (2025-03-25):** Bottega Veneta resort 2025 gingham shirt (W, "Yesterday", published Mar 26). No product named.
- **Critics Choice 2025 (2025-02-07):**
  - Saint Laurent spring 2025 cream suit, Omega watch (no model).
  - Roberto Coin's global (EUR) site has a story with Navarra ring cards, but its text names no piece, and the US version returns 404.
- **Lioness S2 premiere (2024-10-23):**
  - Bottega Veneta SS25 skirt and halter top. No product named.
  - Hello! names "white Christian Louboutin 'Condora' Slingback pumps", but the Condora Sling comes in 85 mm and 100 mm, so a link would be a guess.
- **The Perfect Couple UK premiere (2024-09-02):** Balenciaga pre-fall 2024 strapless gown. No product named.

### The two step-1 held back (allowed, but nothing buyable)
- **SAG-AFTRA Foundation Conversations: Expats (2024-06-11, Linwood Dunn Theater):**
  - Read via the Yahoo Singapore copy of WWD, found directly in search.
  - It names a Ferragamo fall 2024 sweater and skirt set and "the Brown Croc-Embossed Pump from Christian Louboutin". No product name or link for either.
- **Oscars 2026:** custom Chanel. Omega's story, per search results I didn't open, says she wore a personal vintage 14K white gold Saphette from 1966. Nothing buyable, so I didn't open the AOL copy.

### "Unlikely buyable" appearances checked
- **No piece named as a product:** Emmys 2026, Practical Magic 2 LA and London premieres, Met Galas 2024–2026, Scarpetta NY premiere, Golden Globes 2025, Babygirl LA and Venice premieres, Expats NY premiere.
  - Omega's stories, per search results I didn't open, give the Met Gala 2026 watch as a vintage 1982 Constellation "Manhattan".
  - Marie Claire AU says the Met Gala 2025 watch was a vintage 1969 Saphette.
  - The same search results give the Golden Globes 2025 watch as a vintage 1920 Art Nouveau.

### New appearances checked
- **CinemaCon 2026 (April 14, Las Vegas):** Colleen Allen Spring 2026 chiffon LBD (Marie Claire). No product named.
- **Cinespia screening (Aug 1 2026):** black cut-out dress, no brand.
- **Practical Magic 2 LA event at Directors Village (Aug 31):** a lace dress, no brand in Hello!.
- **Rodarte cabernet slip (Tatler Asia):** event not stated. Realitytea names it, but it isn't an allowed source.
- **Wimbledon 2026 men's final (July 12):**
  - Ralph Lauren suit, Ralph Lauren woven flats (Marie Claire, Hola, Woman & Home), with no products named.
  - Hat, sunglasses and watch models appear only on inkl, an aggregator.
- **US Open 2026:** Chanel sneakers, sold out (Marie Claire).
- **Not public working appearances:** airport looks, Instagram photo posts (Chile trip, double denim) and the 2023 Expats Instagram shoot.

## Sites that blocked us or failed
- **403:** jacquemus.com, luisaviaroma.com, ssense.com, saksfifthavenue.com, neimanmarcus.com, bloomingdales.com.
- **JavaScript bot check:** nordstrom.com. Not worked around.
- **410 Gone:** valentino.com (top). The Charles & Keith US product page also returns 410.
- **404:** these AOL copies, so none is cited:
  - nicole-kidman-wows-jacket-held-141800209
  - nicole-kidman-pairs-khaite-dress-092700814
  - nicole-kidman-jacket-held-together-101826287
  - nicole-kidman-goes-bold-plunging-135529320
- **404, other sites:**
  - Roberto Coin's en-us editorial page for Venice 2024; the global /blog/ URL redirects to /blogs/all.
  - Roberto Coin's US Critics Choice story.
  - The italist Jacquemus page.
- I didn't try wwd.com, footwearnews.com, instyle.com, parade.com, the Hollywood Reporter, Fashionista or thefashionspot.com.

## Allowlist
No new domains needed. Sources are wmagazine.com, whowhatwear.com, marieclaire.com and yahoo.com (People, original_publisher set), plus brand sites us.robertocoin.com and omegawatches.com.
