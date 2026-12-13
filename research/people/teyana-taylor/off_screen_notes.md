# Teyana Taylor: off-screen notes (step 3)

Researched 2026-12-13. Output: `off_screen.json` has 5 appearances and 14 pieces: 13 identified and 1 custom.
- 6 pieces have a product_url. None has alt_urls.
- 2 pieces have a candidate_url only. Both are Saint Laurent pieces where the text gives no model or variant.
- Link status: 2 live (Moda Operandi, Spinelli Kilcollin). 4 unchecked_blocked (tiffany.com ×3, marcjacobs.com).

`node scripts/check-research.js` reports 0 errors and 5 warnings. All five are "no color" on pieces whose source gives no color: the 72 Hours blazer and shorts, the after-party trench and Amalia pumps, and the Kiki boots.

Every source_quote was cut by script from the text of the page it cites, and only whole sentences are used. The Kiki quote joins two sentences from the FN copy with " … ".

Most of her 2024–2026 looks are custom, couture or fresh runway pieces that sources describe without a product name. Most of the step-1 list was left out for that reason (see below).

## Appearances recorded

| Date | Appearance | Linked piece | Link status |
|---|---|---|---|
| 2026-07-20 | 72 Hours New York screening | Saint Laurent Brigitte pumps (W names "Brigitte pumps", chocolate-brown) at Moda Operandi, "Brigitte TPU Pumps", color Brown, USD, in stock | live |
| 2026-02-01 | Saint Laurent Grammys after-party, Bar Marmont | Tiffany & Co. Large Link Earrings in yellow gold, $5,100 (named in Marie Claire's text) | unchecked_blocked (tiffany.com 403) |
| 2026-02-01 | Grammy Awards 2026 | Tiffany & Co. Link earrings and the $33,000 lariat necklace, both through Marie Claire's own text links | unchecked_blocked (tiffany.com 403) |
| 2026-01-13 | The Rip New York premiere | Spinelli Kilcollin platinum diamond ring (The Zoe Report's text links the Alix Platinum Pavé Ring), $33,900 on the brand's page | live |
| 2024-05-02 | The King's Trust Global Gala 2024 | Marc Jacobs Kiki Knee-High boots, $595 (FN's text links the marcjacobs.com page) | unchecked_blocked (marcjacobs.com 403) |

## Sources used

- **W Magazine**
  - 72 Hours screening (Jul 21 2026)
  - Grammys interview (Feb 2 2026): she was "acting as her own stylist" and wore a custom Tom Ford gown
  - The Rip NY premiere (Jan 14 2026): Ashi Studio, Spinelli Kilcollin and Repossi jewels, and she worked with Wayman + Micah
  - Also read, nothing buyable: Tribeca Chanel, Oscars, TIME Women of the Year, TIME100 Next, style evolution gallery, Tonight Show, BET Awards, the Schiaparelli press look, and the Coperni and Kimmel pieces (both 2023, out of range)
- **Marie Claire**
  - Grammys after-party (Feb 2026)
  - Grammys red carpet (Feb 2 2026)
  - Also read every Teyana Taylor tag page (3 pages) and these articles: Dior pre-Oscars, cargo pants (OBAA after-party), TIME100 Next, Met Gala 2026, Oscars, All's Fair premiere, Off-White photo call, and the hair and nail pieces (SAG-AFTRA screening, AMAs, Revolve, SNL promo, Bleu de Chanel party)
- **The Zoe Report**
  - The Rip premiere (Jan 2026)
  - Also read: Kevin Hart roast, sunglasses roundup (Mar 2026)
- **Footwear News via Yahoo (sg.news.yahoo.com), original publisher Footwear News**
  - King's Trust Gala (May 3 2024). Yahoo's page metadata gives providerId "footwear_news_642".
  - FN is a known block, so I never tried its own site. I found this copy directly in a search, as step 1 did.
- **Also read, nothing buyable:** E! News (best-looks gallery, Chanel PFW, Critics Choice 2026, Met Gala 2026, Billboard corset dress, Oscars after-party roundup), Coveteur (The Rip), the AOL copy of ELLE (Women in Hollywood), schiaparelli.com press pages (TIME gala, All's Fair Paris), thombrowne.com "what a night" (CFDA 2025), and the Yahoo copies of WWD (Thom Browne couture 2024) and FN (Balenciaga couture 2024, Culture Creators 2024).
- **Brand and store pages opened with our User-Agent:**
  - modaoperandi.com Brigitte page: 200. USD, color "Brown", designer color "Innocent Nude / Noir", $3,600, 4 sizes InStock.
  - spinellikilcollin.com Alix Platinum Pavé: 200. USD, $33,900, Add to Cart.

## Sites that blocked us or didn't respond

- **403 to our User-Agent:** ysl.com, tiffany.com, marcjacobs.com, saksfifthavenue.com. mytheresa.com returned a bot-check page. I didn't retry any of them another way.
- **No response:** fwrd.com, revolve.com.
- **The search tool refuses these domains:** harpersbazaar.com, people.com, glamour.com, pagesix.com, popsugar.com, usmagazine.com.
- **AOL pages that now 404:**
  - "Teyana Taylor Elevates Baggy Trend in Flared Loewe Pants & Schiaparelli Sneakers"
  - "Only Teyana Taylor Could Make Schiaparelli Eyelash Sunglasses Look This Cool" (Harper's Bazaar per a search snippet)
  - "Teyana Taylor Does Chic With a Twist…"
  - "Phoebe Philo Jacket…"
  - "Elevates Thom Browne Skirt Suit…"
  - "Fun in Quirky Schiaparelli…"
  - "Wears Nothing but a Thin Layer of Lace…"
  - "Theatrical Ab-Baring Cutout Dress…"
  - "Do Long Cutout Dress…"
  - "Leather-Feather Skirt…"
  - "Changed From a Reimagined Burberry Trench…"
- **schiaparelli.com:** the shop shows prices in EUR only, and the collection pages redirect. Nothing there could be linked.
- **Known blocks I didn't try:** wwd.com, footwearnews.com, instyle.com, parade.com, hollywoodreporter.com, fashionista.com, thefashionspot.com.
- **Not used as sources:**
  - Banned or not allowed: Tom & Lorenzo, Reality Tea, yournextshoes, blackamericaweb and tvone, Essence, bet.com, Lainey Gossip, inkl mirrors.
  - TheFashionSpot copies, which name the Loewe cargo pants and Schiaparelli sneakers at the Feb 11 2026 SAG-AFTRA screening, plus the Colbert/Phoebe Philo/Khaite Bella look and the Calvin Klein coat at Tiffany's Blue Book launch. I only reached them through Reality Tea or AOL pages that 404.

## Doubtful points (please check)

- **Brigitte pumps (72 Hours).**
  - W: "Saint Laurent's Brigitte pumps—chocolate-brown translucent heels with patent-leather piping."
  - Moda Operandi lists the Brigitte TPU Pumps (TPU with patent leather) under color "Brown", but gives the designer color as "Innocent Nude / Noir". Its photo shows a smoky brown translucent pump with black patent trim.
  - Mytheresa's listing is "black". I found no other colorway.
  - If a photo of the screening shows a different brown, add `"photo": false` or move the link to candidate_url. I left the price empty because $3,600 is the retailer's price, not the brand's.
- **Large Link Earrings (after-party).**
  - The text names "$5,100 Large Link earrings in yellow gold". The product card links tiffany.com …/tiffany-hardwear-18k-yellow-gold-earrings-68533643.html.
  - I used the tiffany.com "Large Link Earrings" URL from search results (…/tiffany-hardwear-link-earrings-68533651). A 1stdibs listing ties 68533651 to yellow gold, and a search snippet says that page lists 68533643 in its specifications.
  - I couldn't open either page (403).
- **Grammys Link earrings and lariat necklace.** Both product_urls are the article's own text links.
  - Marie Claire's product cards call them "Medium Link Earrings in Yellow Gold" ($3,500) and "Small Wrap Necklace in Yellow Gold" ($33,000). Cards don't count as identification, so the names stay in the text's words ("Link Earrings", "Lariat Necklace"), and the earrings have no price.
- **Spinelli Kilcollin ring (The Rip).**
  - The text says "two stunning platinum diamond rings from Spinelli Kilcollin and Repossi". The link on "Spinelli Kilcollin" goes to the Alix Platinum Pavé Ring with a variant parameter (`?v=…`), which I dropped so no ring size is picked.
  - The piece is recorded under the source's words. The Repossi ring has no model or link.
- **Kiki Knee-High boots (King's Trust 2024).** FN names the model and links the marcjacobs.com page (3F3FBO001F02) but gives no color, so the item has `"photo": false` and color null. The boot is still listed at retailers (Neiman Marcus, SSENSE per search), but I couldn't confirm the Marc Jacobs page is live.
- **Grammys after-party, Saint Laurent pieces.**
  - **Sunglasses:** the text says only "brown, $595 shades". The card's SL 901 Howl is in candidate_url.
  - **Amalia Pumps:** the text says "$2,050 Amalia Pumps" with no color or material, and Amalia comes in patent, satin and crêpe. The card's patent-leather link is in candidate_url.
  - **Trench:** recorded as Spring 2026 Look 23, with no product link.

## Appearances left out, and why

Step 1's list, newest first:

**2026**
- **Chanel Tribeca dinner and panel (Jun 7–8):** all Chanel ready-to-wear, bag and shoes. Chanel doesn't sell these online in the US, and the sunglasses have no model.
- **Kevin Hart roast (May 10):** The Attico satin slip dress with no product name. The sandals have no brand.
- **Met Gala 2026:** custom Tom Ford. No jewelry or shoes named.
- **Pre-Oscars Chanel dinner (Mar 14):** Chanel runway coat and boots.
- **Oscars 2026:** custom Chanel. The Tiffany pieces are high jewelry (an 18+ carat diamond necklace, "toi et moi" studs), and no buyable product is named.
- **TIME Women of the Year (Mar 10):**
  - The pieces are Schiaparelli fall 2026 ready-to-wear, per the brand's page: Keyhole sandals in black satin, a Keyhole belt and eyelash earrings.
  - Schiaparelli has no USD store I could reach, and I found no US retailer page for those sandals.
- **Chanel fall 2026 show (Mar 9):** Chanel.
- **Oscar nominees luncheon (Feb 10):** Cong Tri, no product name.
- **SAG-AFTRA screening (Feb 11):** Loewe and Schiaparelli are named only by TheFashionSpot and Reality Tea. Marie Claire describes the pieces without brands.
- **Grammys after-party:** recorded.
- **NY press look in Schiaparelli pantaboots (Feb, W):** Schiaparelli, not sold in USD.
- **Late Show with Stephen Colbert (Feb 25):** only disallowed sources name the Phoebe Philo jacket and Khaite Bella boots. The Zoe Report names only "Phoebe Philo and Schiaparelli eyelash sunglasses", with no model and no USD store.
- **Tonight Show (Jan):** Maximilian Raynor, as in step 1.
- **Tiffany Blue Book launch (Apr 16 2026):** a Calvin Klein coat, covered only by TheFashionSpot and Reality Tea.
- **Thom Browne fall 2026 show at the GQ Bowl:** left out because her children attended with her.

**2025**
- **Jimmy Kimmel Live (Dec):** E! describes the Rabanne suit and turtleneck but doesn't name the products.
- **Gotham Awards:** Chanel.
- **ELLE Women in Hollywood:** Balmain gown, no product name.
- **CFDA 2025 (host):** custom and couture Thom Browne. thombrowne.com's US store has no "4-bar platform" in black smooth calf (I checked its women's footwear collection).
- **TIME100 Next:** Tom Ford spring 2026 runway Look 44, no product name.
- **All's Fair Paris premiere:** Schiaparelli ready-to-wear gown, no USD store.
- **All's Fair LA premiere:** Cong Tri.
- **OBAA London photo call:** Off-White Look 5, no product name.
- **OBAA LA premiere:**
  - E! names Marc Jacobs boots "that featured a 3-inch platform" and an olive dress, with no model name.
  - The after-party Nike Air Jordan 4s (Marie Claire) have no colorway name.
- **Saint Laurent spring 2026 show (Sep 2025):**
  - Marie Claire's text names "the same Amalia Pumps in chocolate brown" and a lettuce-green Fall 2025 coat.
  - Amalia comes in several materials and ysl.com is blocked, so nothing could be linked. The coat is linked only in a product card ("Car Coat in Taffeta").
- **OBAA London and NY premieres:** Oude Waag and Helen Anthony, no product names.
- **VF Oscar Party 2025:** LaQuan Smith, no product name.

**2024**
- **CFDA 2024:** LaQuan Smith, no product name.
- **Balenciaga couture show (Jun 26):** FN says only "black sock boots", with no model.
- **Thom Browne couture show (Jun 24):** WWD describes the dog-shaped bag but doesn't name it.
- **Culture Creators awards (Jun 28):** FN names no brand.
- **King's Trust:** recorded.

Also out of scope: the 2023 Kimmel, Gotham and Coperni birthday-ball pieces on W (before 2024-01, and the birthday ball is a private party).
