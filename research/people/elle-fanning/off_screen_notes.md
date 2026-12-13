# Elle Fanning: off-screen notes (step 3)

Researched 2026-12-13. Output: `off_screen.json` has 5 appearances and 17 pieces: 16 identified, 1 custom. 5 pieces have a product_url and none has alt_urls.
`node scripts/check-research.js` reports 0 errors and 2 warnings. Both warnings are "no color" on pieces whose source gives no color: the Fleur du Mal bra at the Coach show and the Vivienne Westwood linen trousers. Every source_quote was checked by script against the text of the page it came from.

Most of her 2024–2026 looks are runway or custom pieces that sources describe without a product name, so few of them can be linked under the name and variant rules. The appearances below that were left out are mostly for that reason.

## Appearances recorded

| Date | Appearance | Linked piece | Link status |
|---|---|---|---|
| 2026-09-09 | Coach Spring 2027 show, NYFW | Coach Tabby (Bustle's text links "Tabby Shoulder Bag 26, Inspired by Elle Fanning", CGV15 LH/CHK) | unchecked_blocked (coach.com 403) |
| 2026-02-03 | Apple TV press day, LA | Vivienne Westwood Bea Corset Cardigan | sold_out_color (only black is sold now, $1,465) |
| 2025-11-11 | Good Morning America (arrival), NYC | Bottega Veneta Small Veneta in Fondant (Who What Wear credit line) | live, $5,100 |
| 2025-09-30 | Sentimental Value premiere, New York Film Festival | Fleur du Mal satin bustier (Harper's Bazaar's text links the Black Hamptons Bustier) | live, $298 |
| 2025-05-21 | Cannes 2025 day look in custom Coach | Coach Tabby bag (Harper's Bazaar's text links Chain Tabby Shoulder Bag CY919 B4/PUB) | unchecked_blocked (coach.com 403) |

## Sources used

- W Magazine: the Coach Spring 2027 look (10 Sep 2026) and the Apple TV press day (4 Feb 2026). I also read W's Hunger Games, SAG-AFTRA, SiriusXM, ABC Studios, BFI, Predator and NBR pieces.
- Bustle: "Picking Up The Tabby" (18 Nov 2026). Its text links the Coach Tabby worn at the Spring 2027 show.
- Marie Claire: NYFW best looks (10 Sep 2026) for the beret; the Cannes Baignoire watch piece (21 May 2025). I also read about 20 other Marie Claire Fanning pieces from the tag pages.
- Who What Wear: the all-ivory GMA piece (14 Nov 2025), with the credit line "On Elle Fanning: Bottega Veneta Small Veneta Bag ($4300)". I read all 2024–2026 pieces on its Elle Fanning tag pages.
- Vogue: "Elle Fanning Trots Out New Bottega" (11 Nov 2025), which identifies the GMA coat and trousers as look 39 from Bottega Veneta spring 2026.
- Harper's Bazaar (harpersbazaar.com, read directly): the New York Film Festival choker piece (1 Oct 2025) and the Cannes aqua looks (22 May 2025). I also read HB's Telluride, BFI, BFI after-party, TIFF and Coach denim pieces.
- Brand pages opened with our User-Agent: bottegaveneta.com (Small Veneta Fondant, InStock, $5,100), fleurdumal.com (Black Hamptons Bustier, $298, some sizes available) and viviennewestwood.com/en-us (Bea Corset Cardigan, black only, InStock, $1,465).

## AOL copies: original publishers as stated on the page

- `aol.com/articles/elle-fanning-officially-board-leather-142704956.html` (Margo premiere). The page's provider metadata names **Harper's Bazaar**, and its providerContentUrl is harpersbazaar.com/celebrity/latest/a70974073/elle-fanning-leather-tie-trend-givenchy-fall-2026-suit/. I didn't use it in the JSON because the look has nothing to buy.
- `aol.com/elle-fanning-nods-charli-xcx-175400322.html` (Cannes photocall, 22 May 2025). The page's provider metadata names **Harper's Bazaar**, and its providerContentUrl is harpersbazaar.com/celebrity/latest/a64853392/elle-fanning-joachim-trier-summer-tee-cannes/. I didn't use it in the JSON because nothing in the look can be bought.
- Also seen: `aol.com/articles/elle-fannings-patchwork-denim-coat-140400524.html` is Harper's Bazaar (I read HB's original instead). `aol.com/elle-fanning-loves-giant-coach-120000170.html` is InStyle, a known block, so I didn't use it.

## Sites that blocked us or didn't respond

- 403: coach.com, net-a-porter.com, mrporter.com, givenchy.com, ysl.com, christianlouboutin.com, tods.com, stuartweitzman.com, dior.com, saksfifthavenue.com, bergdorfgoodman.com, neimanmarcus.com, ssense.com, farfetch.com, jimmychoo.com and bloomingdales.com. people.com returned 402.
- No response within the timeout: gucci.com, miumiu.com, fwrd.com and revolve.com.
- 404 (pages gone): cartier.com Baignoire watch CRWJBA0043, the watch Marie Claire linked for Cannes 2025, so its product_url is null and I treat it as sold out or discontinued. Cartier Broderie ring CRN4775000. Several AOL copies, so I couldn't read them: "exact pecan brown Coach bag" (both paths), "NYFW look nods to the Book Club girls", "Coach dress will remind you of a whimsical dream", "pairs over $40,000 worth of Cartier diamonds", "Hollywood royalty in this blush princess dress", "Look of the Week", "gives a gray suit a holiday spin". harpersbazaar.com/celebrity/elle-fanning/ also returned 404.
- Known blocks I didn't try: WWD, Footwear News, InStyle, Parade, the Hollywood Reporter, Fashionista, thefashionspot.com.
- Skipped as banned or low-quality: Tom & Lorenzo, realitytea.com, comicbasics.com, fictionhorizon.com, dallassinglemom.com, yournextshoes.com, celebmafia mirror pages, inkl.com mirrors.

## Doubtful points (please check)

- **Bea Corset Cardigan (Apple TV press day):** W describes an oatmeal cotton Bea corset with ribbing at the bust and layered sleeves. The only Bea Corset Cardigan on Vivienne Westwood's US site now is black cotton-cashmere, described with puffed shoulders and drapery at the neckline. I linked it as the same named product, with color_sold_out. If a photo shows it's a different Bea design, move the link to candidate_url. The price ($1,465) is for the black one.
- **Coach Spring 2027 Tabby:** The link is Bustle's own text link (CGV15, colour code LHCHK). I couldn't open coach.com. W calls the bag "a white Tabby bag studded with stars", and a search snippet suggests Coach's colour name is Chalk, but I didn't see that on Coach's page. I recorded the colour as "White" and left the price empty. W calls the coat cheetah-print, while Bustle and Marie Claire call it leopard-print.
- **GMA arrival date:** Vogue (11 Nov) says "this week" in New York. Marie Claire (12 Nov) says she was pictured on 11 November ahead of a GMA appearance, in an "all-white suit... white heels and a black handbag". Who What Wear (14 Nov) says "this week, while arriving at Good Morning America". I treated all three as one appearance on 2025-11-11. The shirt is light blue with a white collar per Vogue but white per Who What Wear, so the summary doesn't give its colour. The bag is "chocolate-brown" per WWW, "rich brown Veneta" per Vogue and "black handbag" per MC.
- **NYFF bustier:** The source's words are "a satin bustier with a structured bra from lingerie label Fleur du Mal", and the text links Fleur du Mal's Black Hamptons Bustier, which is silk with structured cups. I recorded it under the source's words. I left the choker out because HB hedges it ("seemingly a Panthère de Cartier design").
- **Cannes 2025 Coach Tabby:** HB's text links the Chain Tabby Shoulder Bag (CY919, B4/PUB). "In a similar pastel blue" compares the bag's colour with the dress, so I set hedge_ok. Marie Claire's shop box shows a Tabby 20 instead. I left the shoes out because HB says "pointy Coach flats" with bows and Marie Claire says "Mary Jane-inspired pumps". The watch strap is "a lone contrast of black" in Marie Claire's May 2025 piece and "a navy blue band" in its Oct 2025 piece.

## Appearances left out, and why

Step 1's list, newest first:
- 2026-11 Today show: Thom Browne Spring 2027 runway bodysuit and skirt, not in stores yet.
- 2026-11-16 Hunger Games NYC premiere: custom Givenchy. The after-party look was a Marc Jacobs polka-dot runway look and a Stephen Jones headpiece, with nothing sold.
- 2026-10-28 London: the after-party Evan Clayton "Phyllis" suit isn't for sale anywhere I found. The custom Valentino photocall look is custom. The fan screening was Robert Wun couture with Aquazzura pumps (no model named). The press look was custom Vivienne Westwood by Andreas Kronthaler (custom per The Zoe Report) with a Rachel Trevor-Morgan pillbox.
- 2026-10-30 press day: custom Gucci by Demna suit. Tatler names "Gucci Donna pumps", but they come in several heel heights, gucci.com didn't respond and Net-a-Porter returned 403.
- 2026-09-14 Emmys: custom Ralph Lauren.
- 2026-06 SAG-AFTRA Foundation panel: Saint Laurent Fall 2026 suit, pumps and East-West bag, with no model names. ysl.com returned 403.
- 2026-04-08 Margo NYC premiere: Givenchy Fall 2026 suit and leather tie, with no model names. givenchy.com returned 403.
- 2026-04-08 ABC Studios ("Live with Kelly and Mark"): August Barron Fall 2026 polo and double-bow tulle skirt (no product names) and Jimmy Choo heels (no model).
- 2026-04-06 SiriusXM: Alberta Ferretti Fall 2026 dress, unnamed and not found by name on the US site. The Miu Miu buckled slingbacks have no model named and come in more than one heel height, and miumiu.com didn't respond.
- 2026-04 leaving a screening: Rabanne polka-dot skirt, a red Bottega Veneta "1979" bag (probably the Lauren 1979, but size and model aren't stated) and Paris Texas slingbacks (no model named; Who What Wear typed "Paris Text").
- 2026-03-15 Oscars: custom Givenchy and archival Cartier.
- 2025-10-27 Predator UK premiere: custom Coach.
- 2025-10 Comic Con London: Tod's spring 2026 look and pumps, with no model names. tods.com returned 403.
- 2025-10-12 BFI screening: Simone Rocha SS26 sequin dress over trousers, Manolo Blahnik crystal-buckle sandals and a diamond Cartier watch, with no model names.
- 2025-09-15 Coach Spring 2026 show: Coach Resort 2026 Look 13 denim. Marie Claire calls the patchwork Tabby "a collector's item", and HB links only "a similar design".
- 2025-09 TIFF premiere: Valentino Resort 2026 set, Gianvito Rossi shoes and a Cartier pendant, with no model names.
- 2025-05-23 (step 1's "Cannes red carpet"): this was L'Oréal's Lights on Women's Worth event. Givenchy FW25 suit, no model named.
- 2025-05-22 Sentimental Value photocall: a one-of-a-kind Dylan's T-shirt Club tee and Gucci jeans, belt, platforms and scarf. gucci.com didn't respond and no models are named.
- 2025-05-21 Cannes premiere: Armani Privé couture.
- 2025-01-07 National Board of Review gala: Valentino pre-fall 2025 dress, no model named.
- 2024-12-16 UK photocall: Saint Laurent Spring 2025 suit, no model named.
- 2024-11-26 London press day: Dior Resort 2025 suit, Patou set and Stuart Weitzman boots, with no model names. Dior and Stuart Weitzman returned 403.
- 2024-11-25 London photocall: Bottega Veneta Resort 2025 suit and loafers, no model names.
- 2024-11-23 NYC private screening (The Zoe Report): the text names the Bottega Veneta Kalimero Città, but not its size or colour. It names the Cartier Love bracelet and Panthère de Cartier watch "in 18k yellow gold", but Cartier now sells the Love bracelet as classic, medium and small models and the Panthère in several sizes, and the size isn't stated. The Khaite trench, shirt and skirt and the Stuart Weitzman boots aren't named. Nothing could be linked under the variant rule.
- 2024-11 Governors Awards: Valentino runway look.
- 2024-05-06 Met Gala: custom Balmain.

Other public appearances I found that aren't in step 1's list:
- 2026-11-02 CFDA Fashion Awards: Coach slip dress and leather trench, and a sequined Tabby that Marie Claire says isn't available to shop "just yet".
- 2026-02-11 Coach Fall 2026 show (Cipriani Wall Street): white star-motif slip dress and brown shearling jacket (The Zoe Report). A search snippet says Us Weekly identified the Quilted Tabby Shoulder Bag 26 in pecan, but its AOL copy returned 404 and I couldn't find the original, so I didn't use it.
- Feb 2026 Oscar Nominees Luncheon (Who What Wear): Givenchy spring 2026 skirt suit, no model named.
- Jan 2026 Kelly Clarkson Show: Vivienne Westwood suit, reported only by low-quality sites.
- 2025-12-10 Coach LA dinner and Sentimental Value screening (Who What Wear): custom Coach dress and an S/S 26 clutch (no model named).
- 2025-11-10 NYC press event (Marie Claire): Michael Kors Spring 2026 look 25 over pink linen trousers and Paris Texas pumps (no model named in the text). The gray Andiamo bag's size isn't stated (candidate: Small Andiamo in Graphite). The Broderie de Cartier ring's page returns 404. The Juste un Clou and Love bracelets have no variant stated. Nothing could be linked.
- 2025-11 pink Michael Kors turtleneck press look (Who What Wear): no model names.
- 2025-11 Sentimental Value LA premiere: Fendi couture.
- 2025-10-11 BFI London premiere and Academy after-party at the Dorchester (HB): Marni dress, Manolo Blahnik heels and Roger Vivier clutch, with no model names.
- 2025-08-29/30 Telluride (HB): The Row pieces, Persol sunglasses, a Cartier watch and a Gucci bag, with no model names.
- 2025-05-21 Cannes Chanel walk and Hôtel Martinez arrival (Vogue): Chanel resort 2026 look 58, a Shushu/Tong trench and a Hermès Box Kelly. None of it can be bought online as named.
- 2025-03-01 Chanel and Charles Finch pre-Oscar dinner: Chanel haute couture.
- 2024-05-23 Cannes 2024 arrival at Nice airport (Marie Claire): Bottega Veneta suit, pumps and sunglasses, a quilted Hop bag (size not stated), a The Row belt, and a "sea green carry-on from Away". Away's "The Carry-On in Sea Green" is live at $275, but the text doesn't say which of Away's carry-on sizes it is, so I didn't record the look.

Left out as private (not working appearances): a Giorgio Baldi dinner (Jul 2025), a lunch with her film crew (30 Sep 2025, Cartier Juste un Clou necklace), a Hamptons outing (Aug 2026), dinners and nights out in LA (Jan and Feb 2026, The Row Ida bag), a holiday party (Dec 2025), SoHo shopping (Apr 2024), personal travel in NYC (Jun 2024), an untitled Sep 2026 outing (The Row loafers, no event given), and late-September 2026 thrifting.
