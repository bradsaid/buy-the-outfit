# Anne Hathaway: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| Verity | 1 | 2 | 2 |
| The Devil Wears Prada 2 | 6 | 16 | 8 |
| The Idea of You | 2 | 5 | 2 |
| Ocean's 8 | 0 | 0 | 0 |
| Mother Mary | 0 | 0 | 0 |

- **Totals:** 9 looks and 23 pieces.
- **By status:** 17 identified, 5 confirmed, 1 vintage.
- **Links:** 12 pieces have a product_url, and 2 of those also have alt_urls.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 3 warnings. The warnings are for missing colors: the Rabanne dress, the Agolde skirt and the Alaïa stilettos. No source states those colors, so I left them null.
- **Searches:** I used 49 web searches.

## Rules I applied

- **Product links:** I gave a product_url only when both of these held:
  - a source named the product or linked to it as the piece worn, and
  - I opened the product page or saw that exact product in search results.
- **Conflicts:** Where two credible sources named or linked different products for the same piece, I left product_url null.
- **Shopping widgets:** I didn't use links from shopping widgets or "shop the look" carousels that mix in lookalikes. For example, ELLE's Idea of You list includes Lululemon and Quince.
- **Prices:** I kept a price only when it appeared in the article text (the Jemma Wynne necklace). Prices in shop cards were left out.

## Sources used

**Verity**
- Who What Wear, Ava Gilchrist, Oct 2, 2026. Opened.
  - Only one Hathaway look is in the article; the rest are Dakota Johnson's.
  - The caption says "Alaïa white blouse and skirt", photographed on set.
  - **Doubt:** the article links an Alaïa *Hooded Bodysuit* for the "blouse". The Mytheresa skirt URL slug says "midi" but the product name says "Low-Rise Virgin Wool Maxi Skirt".
  - Harrods's "Virgin Wool Maxi Skirt, Blanc Naturel" (£1,470, the same price WWW gives) is the alt.
  - The leopard heels were linked to a Reformation mule, which is a lookalike, so I left them out.
- The Nod, Chloe Chou, Oct 5, 2026. Opened. Costume designer source.

**The Devil Wears Prada 2**
- W Magazine, Matthew Velasco, "Every Look (and Label)", Jul–Oct 2025. Opened. This is the main source; W's product links name the exact pieces.
- Hello!, Leanne Bayley, Nov 2025. Opened.
- Grazia Malaysia (from Grazia UK), Hitanshi Kamdar, May 4, 2026. Opened.
- Harper's Bazaar via AOL, Joel Calfee, Aug 21, 2025. Opened.
- National Jeweler, Natalie Francisco, Jul 25, 2025. Opened. Jemma Wynne's co-founders confirm the Forme necklace there.
- Who What Wear:
  - Andy breakdown, Feb 2026. Opened.
  - "I Tracked Down Every Outfit", May 2026. Opened; sections 5–9 did not load.
- MPA / The Credits, Simon Thompson, May 2026. Opened.
- The Star, reprinting the NYT, May 2026. Opened.
- Zoe Report. Opened.
- Vogue Scandinavia. Opened.
- Dazed. Opened. It names no pieces.
- Seen only in search snippets:
  - Marie Claire US: Coach Empire, Nili Lotan pants, Valentino Panthea, Levi's
  - Tom & Lorenzo: the Sacai skirt is khaki
  - PurseBlog and Signé: the Coach Metropolitan bag

**The Idea of You**
- Variety, Anna Tingley, May 8, 2024, read via its Yahoo syndication. Opened. It has Demeterio's quotes and links.
- W Magazine, Fawnia Soo Hoo, May 2, 2024. Opened.
- Harper's Bazaar via AOL, Todd Plummer, May 8, 2024. Opened.
- ELLE via AOL, Ilana Kaplan, May 6, 2024. Opened.
- Jezebel, Kylie Cheung, May 13, 2024. Opened.

**Ocean's 8:** BuzzFeed News, NZ Herald/Telegraph, ¡HOLA!, Trendencias, Who What Wear, Time+Tide and South Coast Plaza. All opened.

**Mother Mary:** Paper. Opened.

## Sites that blocked me or failed

- **Paywall redirects (tollbit):** Variety (I used the Yahoo syndication instead) and The Hollywood Reporter (Ocean's 8). Not read.
- **403:**
  - vogue.sg
  - saksfifthavenue.com, bergdorfgoodman.com, levi.com, coach.com, dior.com
  - selfridges.com, purseblog.com
- **429 (Shopify stores):** phoebephilo.com, gabrielahearst.com, fashion.rabanne.com, us.paristexasbrand.com, hampdenclothing.com and jemmawynne.com. Their product URLs were checked through search results only.
- **Bodies cut off after the intro:**
  - Marie Claire US: Verity interview, Mother Mary interview, Coach Empire, vintage Coach and spoilers pieces
  - Marie Claire UK
- **Pages with no product content:** Mytheresa returned only a site title and reference code, so those products were confirmed in search results.
- **Timed out or redirected:**
  - fendi.com, prada.com, coggles.com and asiatatler.com timed out.
  - ralphlauren.ca redirected.
  - Two Isabel Marant listings returned 404: The Outnet and Intermix.

## Product links: what to re-check before publishing

- **Stock not confirmed:** I couldn't open these pages, so I don't know if they are in stock. Gabriela Hearst Coleridge Vest (Bordeaux), Paris Texas Stiletto Boot 85, Rabanne Nano 1969, the Coggles Lispa page, the Over the Moon Marlo Laz choker and the Fashion Clinic GH Niki dress.
- **Coggles:** the search snippet shows the Lispa marked down from £855 to £428.
- **Smaller stores:** Fashion Clinic (Lisbon), Over the Moon and Coggles aren't major stores. They were the only places where I could see the exact piece listed. Modaoperandi shows the GH Niki dress as sold out.
- **Coleridge vest:** W says "burgundy" and linked Bergdorf's "Coleridge Single-Breasted Vest", which I couldn't open. Gabriela Hearst's own page for the vest is "Bordeaux Wool Silk".
- **Sacai skirt:** the Nordstrom page offers Black and Khaki. The color comes from Tom & Lorenzo's snippet, and WWW's khaki lookalike picks back it up. The URL opens on Black by default.
- **Toteme tank:** Hello! links Net-a-Porter's "Curved ribbed stretch organic cotton-jersey tank". Grazia links Selfridges' "Toteme Ribbed Cotton-Blend Tank Top", which is probably the same style under a store name, but I couldn't confirm it.
- **Paris Texas boots:** the product URL is on the brand's US site. The same product handle appeared in search on paristexasbrand.com/en-ww.

## Sold out or not found (product_url null)

**The Devil Wears Prada 2**
- **Not found in search:**
  - Ulla Johnson Bijou 95mm studded sandals
  - GH Andres braided pump in Navy Multi
  - Ulla Johnson Deia jumpsuit
  - Aquazzura V Plexi 90 slingback (Harper's Bazaar linked it on Farfetch; only a sold-out V Plexi 85 turned up)
- **Couldn't check:** the Jemma Wynne Forme emerald-cut toggle necklace. It is one of a kind, and The Tab reported in May 2026 that a Forme toggle was out of stock.
- **Only resale or a small boutique:** Fendi Basket Forty8 in blue (luisaworld.com, Fashionphile).
- **Colorway unknown:** Agolde Della skirt.
- **Not sold online:** the Armani sequin flocked bodysuit and trousers from the Milan look. Armani says "The item isn't available online".

**The Idea of You**
- **Sold out or not found:**
  - Acne Studios wrap satin midi dress, pink (paparazzi scene)
  - Acne Studios Dayla side-slit midi dress
  - Isabel Marant Lispa in tan/taupe: Hampden returned 429, and The Outnet and Intermix returned 404
- **Resale only:** the Fendi two-piece. Variety's link went to a Poshmark listing.

## Pieces and looks left out, and why

**The Devil Wears Prada 2**
- **Phoebe Philo tee with white Nili Lotan pants and Prada pumps (Jul 25, 2025, Midtown).** Hathaway said this was her favorite look but it was cut from the film (Cinemablend and Inkl snippets). It is not on screen. The sources also disagree on the pieces:
  - Nili Lotan: Tribeca (WWW), Shon (Grazia, Marie Claire)
  - Prada: Antiqued pumps (WWW), Mohawk pumps (Grazia, Marie Claire)
  - Phoebe Philo: "train top" vs. "cotton jersey tee"
- **Boho look (Jul 25): Ralph Lauren suede jacket, Levi's, Valentino Nellcôte, Zadig & Voltaire boots.** I couldn't link anything because the sources conflict:
  - Jacket: Ralph Lauren "Ansley" (Hello!) vs. Ralph Lauren Purple Label (Grazia)
  - Jeans: Levi's 501 '90s Lightweight (Hello! link) vs. "Low Pro" (Grazia) vs. vintage (Marie Claire)
  - Nellcôte bag: W links the regular-size beige version, and WWW links the small version in another color code
  - The Z&V boots link was a category page
- **Job-interview look: vintage Jean Paul Gaultier pinstripe waistcoat and trousers.** Molly Rogers confirms the look via NYT. Nothing in it is buyable. The bag is disputed: a Coach Metropolitan Brief (PurseBlog), a Coach Saddle Pouch (Grazia) or an "archival Coach shoulder bag" (W). I didn't put coach.com's Vintage Metropolitan Briefcase (CAO62, linked by Hello!) in any look, because Hello! ties it to a different white outfit.
- **Aug 27 "tumble" look: Acne Studios check mesh top, Fendi fall 2023 pleated skirt, studded heels.**
  - Heels: Ulla Johnson per W and Hello!, Valentino per WWW and Grazia.
  - Top: WWW links a Net-a-Porter Acne checked turtleneck whose color I couldn't confirm. Grazia's lookalike is burgundy.
  - Nothing could be linked safely.
- **No buyable piece:**
  - Milan look: Khaite wine leather coat, Armani sequins, Thom Browne heels
  - Ulla Johnson all-black look with a leather tie
  - Green Dries Van Noten jacket, Favorite Daughter belt and Stella McCartney Ryder. The Favorite Daughter "Jordan Studded Belt" doesn't exist as a studded style, and Hello's Ryder link is a different colorway (dark brown vs. espresso).
  - Day-one patch denim jumpsuit (Re/Done per Grazia) with Chanel dad sandals and a Valentino Panthea bag. The Panthea size and color weren't named.
  - Louis Vuitton cobalt jelly bag
  - Armani Privé dinner and gala looks (couture)
  - Cerulean sweater (no brand)
- **Doubtful look:** the denim-skirt "first look" is Andy's per W, but Hello! says it's unclear whether it's Andy's or Anne's own clothes, and Grazia calls it "Off-Duty". I kept it, with the Toteme tank and Agolde skirt.
- **Pieces not recorded:** Chanel sandals, Chloé platform sandals and Bulgari sunglasses in the Hamptons look, and the long black trench in the all-black look. No product, color or brand was named.
- **Final cut:** every DWP2 look comes from 2025 set photos. Apart from the cut Phoebe Philo look, I found nothing saying whether each one made the final film.
- **JW Pei Lucia bag** (Daily Beast): press tour, not the film, so I left it out.

**Verity**
- No source names a product for these, so they have no buyable piece:
  - Toteme ivory silk pyjama set
  - Red Versace Medusa '95 asymmetric gown. The Nod says it's on Versace's site for ₹5,31,200 but doesn't name or link it. I didn't match it myself.
  - Red Guest in Residence cashmere cardigan
  - Chocolate fur coat with Saint Laurent oval sunglasses
  - Vintage white nightgown
  - Flashback Bottega Veneta, Phoebe Philo and red Hot Ones dresses
- **Marie Claire's Demeterio interview:** the body was cut off. A search snippet says "a tomato-colored cardigan (courtesy of Gigi Hadid's Guest in Residence)" but names no style.

**The Idea of You**
- **Seen only in ELLE's mixed shopping list, so not linked:**
  - Camping look: RE/DONE tank and Elder Statesman cashmere ombre tie-dye overshirt (ELLE lists the Nova shirt at Mr Porter)
  - Pool look: Camilla one-piece with a Valentino caftan (ELLE lists a Camilla floral one-piece at Saks)
  - Final scene: red Gabriela Hearst suit (ELLE lists the Angela Blazer)
- **Variety's Etro velvet blazer** card was labeled "SIMILAR STYLE".
- **Celine CL40090I sunglasses:** Prevention via AOL calls them "the exact pair". They aren't on Celine's site, the color wasn't given and retailer listings disagree on the shape.
- **W-named pieces with no product:**
  - Chloé navy linen balloon-sleeve dress in the opening scene
  - Tom Ford fringed jacket (vintage)
  - Galvan halter top and skirt
  - The Row cami with Rick Owens skirt and Chanel sandals
  - Vintage Versace leather pants, Tom Ford tank and Balmain jacket
  - Paco Rabanne bag
  - Eres blue string bikini
  - Vintage Gucci jacket with Saint Laurent tank and heels
  - Vintage Chanel dress with Etro blazer
- **Kiki de Montparnasse lingerie** under the Fendi set: left out.

**Ocean's 8:** no look recorded.
- The Valentino pink gown with a cape and the Cartier Toussaint necklace were both made for the film.
- Only South Coast Plaza's retail blog names other Cartier pieces on Daphne: Juste un Clou earrings and ring, Amulette de Cartier earrings and a Panthère watch. It isn't an established outlet and doesn't give exact variants, so I left them out.
- THR (the costume designer's interview) was behind a paywall redirect.

**Mother Mary:** no look recorded. All the stage costumes were designed for the film: Bina Daigeler bodysuits and halo headpieces, and the final gown with Iris van Herpen. No buyable pieces are named.

## Other doubts

- **Rabanne dress color:** Hello! calls it blue mesh, Grazia calls it purple and W gives no color, so color is null. Grazia's "purple" look also has a chainmail bag, so it may be the same outfit.
- **Lispa scene:** the black Lispa boots are tied to the gallery scene only by Variety's "I had them in black here", which sits under the purple Acne dress.
- **Fendi two-piece:** W calls it white and Jezebel calls it cream. I used "White".
- **Acne gallery dress:** Demeterio calls it purple, and W describes it as a lilac pleated halter dress. I used "Lilac". Variety's shop card names an Acne "Dayla" side-slit dress instead; I left that as a doubt and didn't link it.
- **Character name:** "Solène Marchand" is from general knowledge of the film. The sources say "Solène".

**Review (Dec 12, 2026):** dropped the Verity look. Who What Wear's text names only an "Alaïa set" (a white blouse and skirt); the bodysuit and skirt links sit in its "Shop the Look" widget, and a hooded bodysuit is not the blouse in the photo. Kept the denim-skirt look: W Magazine quotes Hathaway calling it "Andy Sachs 2025".
