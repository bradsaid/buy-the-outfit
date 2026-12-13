# Elle Fanning: profile notes (step 1)

Researched 2026-12-13. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Samantha McMillen)
- 12 on-screen titles: 1 rated medium (Margo's Got Money Troubles), 5 rated low, 6 rated none
- 30 off-screen appearances (2024-05 to 2026-11), 22 of them likely buyable

`node scripts/check-research.js` reports no issues. That script doesn't check `on_screen_map` or `off_screen_map`, so I checked those with a short script: kinds, date format, 2024-01 or later, 1–3 articles each, no banned domains, every off-screen article on the allowlist (aol.com counts as a syndicator), and no slug that clashes with a title already on the site.

## Sources used

### Bio
- https://en.wikipedia.org/wiki/Elle_Fanning (lead and Career sections, read as raw wikitext). Written in my own words.
- Facts used: child roles (I Am Sam, Babel); early leads (Somewhere, Super 8); Aurora in both Maleficent films; independent films (The Neon Demon, 20th Century Women, The Beguiled); The Great and The Girl from Plainville; A Complete Unknown, Predator: Badlands, The Hunger Games: Sunrise on the Reaping; Oscar nomination for Sentimental Value; the lead's count of "four Emmy Awards and five Golden Globe Awards" nominations; two Emmy nominations (actress and comedy series) for Margo's Got Money Troubles.

### Credits
- Source: https://en.wikipedia.org/wiki/List_of_Elle_Fanning_performances (`Elle_Fanning_filmography` redirects there). Read as raw wikitext.
- Networks and studios come from each title's Wikipedia infobox (one batched Wikipedia API call):
  - Sentimental Value: the infobox lists only European distributors (Nordisk Film, Memento, Plaion, Mubi UK). "Neon" comes from the same article's production section, which cites Deadline's "Neon Takes North American Rights To Joachim Trier's 'Sentimental Value'".
  - Rosebush Pruning: Mubi (infobox). Margo's Got Money Troubles: Apple TV (infobox; premiered 2026-04-15, renewed for season 2, so "2026–").
  - A Rainy Day in New York: MPI Media Group / Signature Entertainment. Teen Spirit: LD Entertainment / Bleecker Street (US). Mary Shelley: IFC Films (US) / Curzon Artificial Eye (UK). How to Talk to Girls at Parties: A24 (US) / StudioCanal (UK). The Neon Demon: Amazon Studios / Broad Green Pictures. 3 Generations: RADiUS-TWC.
- Years follow the filmography table (3 Generations is listed 2015 though its US release was 2017; Live by Night 2016).
- Left out: voice roles (My Neighbor Totoro dub, Astro Boy, The Boxtrolls, Ballerina/Leap!, No Activity, Robot Chicken), short films, uncredited Charlotte's Web, one-episode TV guest spots, executive-producer-only credits (Mastermind, Death in Apartment 603), The Disney Family Singalong (as herself), the video game Death Stranding 2, and unreleased work (The Nightingale, 2027; Discretion, TBA). Older roles (Super 8, Somewhere, We Bought a Zoo, etc.) fell outside the 25-credit cap.

### Stylist: Samantha McMillen
Cited: Marie Claire, 15 Mar 2026 (Oscars): "Dressed by her long-time stylist, Samantha McMillen". Other pages I opened that name her for 2025–2026 work: W (Hunger Games press tour, Nov 2026), The Zoe Report (Oct 2026), Tatler Asia (Nov 2026), Marie Claire (Emmys, Sept 2026), Harper's Bazaar (SiriusXM, Apr 2026), W (Apple TV press day, Feb 2026), Marie Claire (Coach interview, Nov 2025). Marie Claire (Dec 2024) quotes McMillen directly and says they have worked together since 2011.
- Doubt: W's 7 Apr 2026 piece on the SiriusXM look says "stylist Elizabeth Stewart"; Harper's Bazaar's piece on the same look says McMillen. Every other source says McMillen, so I treat the W line as an error.

## On-screen map

- **Margo's Got Money Troubles (medium).** Costume designer Mirren Gordon-Crozier. W (6 May 2026) has her own words naming pieces Margo wears: Poster Girl bodysuit and top, a lace skirt she thinks is Free People, a Paco Rabanne skirt, a Victoria's Secret bra, a J.Kim bodysuit, a Bode skirt, Dolls Kill platform boots, a Collina Strada necklace, plus many vintage/thrifted pieces. TheWrap (Aug 2026) is mostly about other characters (St. John, Dolce & Gabbana vintage) and Margo's unbranded snakeskin-print set. Many of Margo's pieces are vintage, thrifted or custom (Hungry Ghost costume), so few will be buyable. A pulse.bot page claims an Agent Provocateur "Davine" swimsuit in episode 4; I didn't use it (not a credible outlet).
- **Rosebush Pruning (low).** Costume designer Bina Daigeler (CNN Style, Jul 2026, read on the ABC17 News syndication page; not on the allowlist). The only Martha piece discussed is an unbranded vintage black-and-red floral dress from Barcelona. No named pieces, so no articles.
- **Sentimental Value (low).** Costume designer Ellen Ystehede, interviewed by Polyester (Aug 2025; not on the allowlist, but it's the designer's own words). She says Saint Laurent and Chanel provided costumes and that Rachel is dressed in big-house labels in public scenes, but names no specific piece. No articles.
- **The Girl from Plainville (low).** Gordon-Crozier's W photo diary (Apr 2022) names one piece: an Ann Taylor Loft floral shirt (found on Poshmark). Set in 2012–2017.
- **Teen Spirit (low).** Costume designer Mirren Gordon-Crozier per a Fashionista article (Apr 2019) that I only saw in search results; Fashionista is a known block, so I didn't open it and gave no articles. The search snippet mentions a Reebok windbreaker and a vintage red slip dress.
- **The Neon Demon (low).** Luxuo (Jun 2016; not on the allowlist) names an Emporio Armani metallic blue strapless top and matching skirt in the opening scene, quoting the costume designer but misspelling her as "Eric Benach" (Erin Benach). 2016 pieces, almost certainly not buyable.
- **None (no costume designer found on a page I could open):** All the Bright Places, The Roads Not Taken, A Rainy Day in New York, I Think We're Alone Now, The Vanishing of Sidney Hall, 3 Generations. A search snippet from IMDb suggested Gordon-Crozier for All the Bright Places, but IMDb refused our fetch, so I left it out.
- **Skipped as period, fantasy or sci-fi costume:** The Hunger Games: Sunrise on the Reaping, Predator: Badlands, A Complete Unknown (1960s), The Great, Maleficent: Mistress of Evil, Galveston (1988), Mary Shelley, The Beguiled, How to Talk to Girls at Parties (1977), 20th Century Women (1979), Live by Night, Trumbo.

## Off-screen map: what each source names (for step 2)

- **HG NYC premiere, 16 Nov 2026:** custom Givenchy by Sarah Burton gown (compacts and lipsticks). Custom.
- **Today show, Nov 2026:** Thom Browne Spring 2027 bodysuit and monarch-print pleated skirt (Tatler, W). Date is "one week before opening night" (20 Nov), so about 13 Nov. Spring 2027 is runway RTW that may only reach stores in early 2027.
- **HG London photocall, 28 Oct 2026:** custom Valentino Haute Couture skirt suit, butterfly gloves and beret, custom Valentino Garavani Sinead pumps. Custom.
- **HG UK fan screening/premiere, Westfield London, 28 Oct 2026:** Robert Wun Fall/Winter 2026 couture gown and headpiece, Aquazzura pumps, Cartier. Mostly couture; the Aquazzura pumps may be buyable but no model is named. W calls this the "London premiere"; Zoe and Tatler call it a fan screening. Wikipedia gives the world premiere as 28 Oct 2026 at Westfield London.
- **HG London premiere after-party, 28 Oct 2026:** Evan Clayton Fall/Winter 2025 "Phyllis" painted silk velvet suit (independent Vancouver label).
- Other HG looks not listed separately: custom Vivienne Westwood by Andreas Kronthaler skirt suit (London press, 28 Oct); custom Gucci by Demna suit with Gucci Donna pumps and a Lock & Co hat (30 Oct, event not stated); custom Marc Jacobs at the NYC after-party (W calls it a polka-dot Marc Jacobs skirt); custom Valentino at the Academy Museum Gala; a Coach bow dress while thrifting in NYC in September (not clearly a public working appearance).
- **Emmys, 14 Sep 2026:** custom Ralph Lauren sage silk chiffon gown, Cartier drop earrings.
- **Coach Spring 2027 show, 9 Sep 2026:** Coach Resort 2027 cheetah-print coat, red leather skirt, pinstripe blouse, beret, Fleur du Mal bra, white star-studded Tabby bag.
- **SAG-AFTRA Foundation panel, NYC, Jun 2026 (W, 12 Jun):** Saint Laurent Fall 2026 dark brown pinstripe suit, black pumps, black East-West bag. The same W piece mentions a tonal blue Proenza Schouler skirt suit at a SAG-AFTRA event in Los Angeles "earlier this week". I left that one out (one passing mention).
- **Margo NYC premiere, 8 Apr 2026:** Givenchy Fall 2026 navy pinstripe suit and oxblood/deep-red leather tie, Cartier rings. The AOL copy is a Hearst story ("Hearst Magazines and AOL may earn commission"; byline Sophie Wang), very likely Harper's Bazaar. I couldn't confirm the exact Hearst title.
- **ABC Studios, 8 Apr 2026:** August Barron Fall 2026 butter-yellow polo and double-bow tulle skirt, Jimmy Choo heels (Marie Claire), powder-blue heels (W).
- **SiriusXM, 6 Apr 2026:** Alberta Ferretti Fall 2026 pink silk damask dress, Miu Miu burgundy patent buckled slingback pumps, Cartier rings.
- **Leaving a screening, Apr 2026 (Who What Wear, 11 Apr):** Rabanne Fall 2026 polka-dot skirt, red Bottega Veneta 1979 bag, Paris Texas patent slingback pumps (typed "Paris Text"). No date or place given.
- Nylon (9 Apr 2026) also lists a Yusho Kobayashi dress with a Coach bag and a Rabanne dress from the same press week, without dates.
- **Oscars, 15 Mar 2026:** custom Givenchy by Sarah Burton wisteria gown, 1903 Cartier necklace. Custom/archive.
- **Apple TV press day, LA, 3 Feb 2026:** Vivienne Westwood "Bea" corset, Vivienne Westwood spring 2026 linen trousers, Christian Louboutin metallic heels, Cartier.
- **Predator UK premiere, 27 Oct 2025:** custom Coach silk faille bralette, skirt and leather jacket, Cartier Trinity rings. Custom.
- **Comic Con London, Oct 2025:** full Tod's spring 2026 look, twisted leather pumps. W says "On Monday" in a 28 Oct piece, which would be 27 Oct, the same day as the premiere. I used "2025-10".
- **BFI London Film Festival, 11 Oct 2025:** Simone Rocha spring 2026 sequined drop-waist dress over trousers, Cartier watch.
- **Coach Spring 2026 show, 15 Sep 2025:** Coach Resort 2026 Look 13 denim military trench, white blouse, baggy light-wash jeans, denim patchwork Tabby (Marie Claire says the exact bag is a collector's item).
- **TIFF premiere, Sep 2025:** Valentino Resort 2026 one-shoulder white top and black skirt look (Coveteur), Gianvito Rossi shoes and Cartier (Grazia caption). A search-result Getty caption gives 4 Sep 2025, but no page I opened states the day. Coveteur also mentions a powder-blue Chanel twinset for a TIFF press day (not listed separately).
- **Cannes red carpet, May 2025 (Marie Claire, 24 May):** Givenchy by Sarah Burton FW25 RTW black skirt suit. The event isn't named.
- **Cannes photocall, 22 May 2025:** Dylan's T-shirt Club "Joachim Trier Summer" tee (one-of-a-kind, per Vogue Scandinavia), flare jeans, silk headscarf, Gucci horsebit platforms and Gucci logo belt (the AOL copy, a Hearst story by Rosa Sanchez, very likely Harper's Bazaar).
- **Cannes day look, May 2025:** custom Coach teal chiffon drop-waist dress, Coach Tabby bag, Coach Mary Jane pumps, Cartier Baignoire watch. The dress is custom; the bag and shoes may be buyable.
- **Cannes premiere, 21 May 2025:** Armani Privé couture gown. Hello says "Thursday"; Vogue Scandinavia (22 May) says "last night's premiere", which makes it Wednesday 21 May, matching Wikipedia's Cannes date.
- **National Board of Review gala, 7 Jan 2025:** Valentino pre-fall 2025 baby-doll dress, faux-fur coat, Cartier ruby ring and cuff.
- **A Complete Unknown:** UK photocall at Curzon Mayfair, 16 Dec 2024: Saint Laurent Spring 2025 suit, striped shirt, polka-dot tie. London press day, 26 Nov 2024: Dior Resort 2025 suit, and Patou set with Stuart Weitzman boots (the Zoe Report says Patou "Spring 2024" in its intro and "Spring/Summer 2025" in the caption). London photocall, 25 Nov 2024: Bottega Veneta Resort 2025 suit and loafers. NYC private screening, 23 Nov 2024: Khaite Spring 2025 leather trench, navy satin shirt and skirt, Bottega Veneta Kalimero bag, Stuart Weitzman boots, Cartier Love bracelet and Panthère watch. Marie Claire (Dec 2024) also mentions a Prada runway gown at the NYC premiere and custom Gucci at the LA premiere (neither listed separately).
- **Governors Awards, Nov 2024:** sheer mint-green Valentino dress and cape from Alessandro Michele's debut (Spring 2025) show. The day isn't given in the pages I opened.
- **Met Gala, 6 May 2024:** custom Balmain. Custom. An AOL headline in search results says she skipped the 2025 Met Gala. I found no 2026 Met Gala coverage for her.
- Also seen but not listed: Golden Globes 2026 (custom Gucci), Golden Globes 2025 (Balmain, plus vintage Galliano-era Dior at an after-party), DGA Awards 2025 (custom Valentino), AFI Life Achievement Award Apr 2025 (custom Coach), and a 13 Mar 2026 vintage Balenciaga LBD with a Jennifer Behr Cruz headband and Alexandre Birman Tita pumps (Marie Claire). That last one is sourced from the makeup artist's Instagram and its event isn't named, so I left it out.

Places such as "Los Angeles" for the Emmys and Governors Awards and "New York" for the NBR gala and the Today show are the events' usual venues; the articles don't spell them out.

## Sites that blocked me or that I avoided

- IMDb: returned an empty 202 bot challenge to our User-Agent. Not retried.
- fashionnetwork.com: 403. Not retried.
- studiodaily.com: 404 on the Neon Demon dossier.
- Two AOL copies returned 404 ("glows in two totally different aqua looks", "just gave butter yellow").
- The web search tool refused `allowed_domains` searches that included vogue.com, elle.com, harpersbazaar.com, people.com, glamour.com, cosmopolitan.com, thecut.com, usmagazine.com, vanityfair.com or nytimes.com. That is a search-tool restriction, not the sites. harpersbazaar.com itself loaded fine with our User-Agent.
- Known blocks I didn't try: Fashionista, WWD, Footwear News, InStyle, Hollywood Reporter, Parade, thefashionspot.com.
- Banned or low-quality results I skipped: Tom & Lorenzo, Go Fug Yourself, yournextshoes.com, fashonation.com, comicbasics.com, fictionhorizon.com, pulse.bot, mezha.net, realitytea.com, leatherjacketblack.com, and an AOL copy of Star magazine (Predator LA premiere).
