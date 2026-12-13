# Nicole Kidman: on-screen notes (step 2)

Researched 2026-12-13. Covered only the high and medium titles: The Undoing, Babygirl and Expats. The low and none titles were skipped, as asked.

Output: `on_screen.json`, with 2 looks and 6 pieces:
- **The Undoing:** 1 look, 4 pieces. 3 have a product_url. The Nomad ring has only a candidate_url.
- **Babygirl:** 1 look, 2 pieces. 1 has a product_url.
- **Expats:** nothing recorded, because no piece can be bought.

`node scripts/check-research.js` gives 0 errors and 1 warning: the Points North earrings have no color, because the source doesn't give one.

All product pages were fetched on 2026-12-13 with our own User-Agent. They're live, in stock and priced in USD. No piece has alt_urls: as far as I could find, the Rebecca Elbek pieces and the 18K Monica Rich Kosann necklace are sold only on the brands' own sites.

## The Undoing (2020)

Most of Grace's wardrobe is from 2018–2019, and Sejlund made or remade many of the coats. Nothing she wore is still sold except the Rebecca Elbek jewelry, which Elbek still makes to order. So the only look is the jewelry Grace wears throughout the series. It isn't tied to one scene: JCK's caption says "Throughout the series, Kidman wears jewelry by Danish designer Rebecca Elbek."

**Source:** Rebecca Elbek's own journal post, https://rebeccaelbek.com/2021/04/07/hbo-2020-the-undoing/ (Apr 2021). It says: "Nicole Kidman wore the Secret Woman Earrings, the Fine Scarab Ring, Owl Ring and a Nomad ring." Two other sources back it up:
- **JCK (Amy Elliott, Dec 3 2020), https://www.jckonline.com/editorial-article/hbo-the-undoing-jewelry/:** Elbek is quoted on the Fine Scarab ring and the Secret Woman earrings. JCK also gives Dec 2020 prices: scarab $5,511, Nomad $1,945, earrings $2,921, owl $2,918.
- **The Zoe Report (Danielle Naer, Dec 1 2020):** Elbek is quoted on the Scarab, Owl and Nomad rings and the Secret Woman earrings.

**Prices** in the JSON are from Elbek's own product pages in December 2026, not JCK's 2020 prices. The Fine Scarab Ring page (18K, 0.54 ct diamonds) matches JCK's description and is tagged "HBO".

**Nomad ring, product_url left null.** The post's text says only "a Nomad ring". The product cards under the post link "Nomad Ring, two", but the shop also sells "Nomad Ring, three". Forbes, in the copy on Elbek's site, says "Elbek's Nomad rings" (plural). Because the text doesn't name the variant, the "two" link is in candidate_url. If a person accepts the brand's own product card as naming the piece, it can be promoted to product_url. It costs $2,900–$3,700, depending on ring size.

**Left out:**
- **Lion ring.** Sejlund told Town & Country (Dec 2020) that "One of those rings is the face of a lion", but Elbek's own list doesn't include a lion ring. Forbes says a lion ring "is thought to be worn" (hedged). Not recorded.
- **Grace's wedding ring.** Sejlund to Town & Country: "Her wedding ring is classic Cartier". No model is named.
- **Not buyable (2018–2019 retail, custom or altered):**
  - 3.1 Phillip Lim deep red belted coat (Bustle)
  - Max Mara crimson coat, lengthened with fabric from several coats (E! Online, citing PopSugar)
  - Etro floral trench, episode 5 (E!)
  - The Row dark-teal coat (E!)
  - The Row camel pencil skirts and Bottega Veneta silk crepe dresses (The Zoe Report)
  - A.L.C. metallic striped sweater (Bustle)
  - Givenchy Resort 2019 pleated metallic gown (NZ Herald, Grazia, JCK)
  - Green hooded coat, embroidered cape and the bordeaux coat, all made by Sejlund (Town & Country)
  - Givenchy Resort 2019 neck scarf (Yahoo copy: sold out)

  None names a model that's still sold. The "Get the look" boxes in The Zoe Report and Marie Claire AU are lookalikes.

**Other pages read:** E! Online gallery, Bustle, NZ Herald Viva, Marie Claire AU, Grazia US, PureWow, Town & Country (Stellene Volandes), and a Yahoo copy of "The real killer of the series is Nicole Kidman's wardrobe".

## Babygirl (2024)

**Look: Romy's jewelry, worn through most of the film.**
- **Monica Rich Kosann "Adventure" Compass and "Anna" Locket Charm Necklace.** The source is Town & Country (Sophie Dweck, Jan 6 2025). Costume designers Kurt and Bart say they chose Monica Rich Kosann's compass. T&C names the exact necklace: an 18K gold compass with white enamel and blue sapphires, and an 18K "Anna" locket on an 18-inch chain.
  - The brand's page CH-41800 matches that description: $9,940, in stock.
  - The sterling silver and white sapphire version (CH-41801, $815) is a different product and was not used.
  - I first found the article as an AOL copy that shows Town & Country as the provider. I then used Town & Country's own page, which fetched fine.
  - The Diamond Collective (Jan 2025) quotes the designers as choosing between "the diamond or sapphire accent", and says the locket is engraved with the daughters' initials. The worn piece is engraved, but the stock necklace isn't.
  - INSTORE (Oct 2024) describes it differently: an 18K "Mini Compass and Anna Locket" design-your-own necklace, which it "seem[s]" she wears. That's hedged, and from the trailer. I went with T&C's description.
- **Monica Rich Kosann Points North Drop Earrings.** INSTORE (Beth Bernstein, Oct 13 2024): "The other piece Kidman wears is Kosann's Points North Drop Earrings."
  - Per INSTORE, the brand's Instagram post said two of its pieces are in the film.
  - The brand sells several Points North earrings (with or without rock crystal, large, petite, sterling silver or 18K gold), and the source names no metal or version. So there's no link, no candidate_url and no color.

**Left out:**
- **Refinery29 (designer interview, Dec 2024).** It names these pieces, none by model, and none are findable as the exact product:
  - Dove-gray Max Mara wool-cashmere coat
  - Blush Giorgio Armani bodycon dress
  - Khaite coat
  - Sheer floral Etro blouse
  - Valentino stilettos
  - Sapphire velvet Zuhair Murad gown
  - Marigold Jason Wu pussy-bow blouse
  - Journelle cami
  - Dove-gray Saint Laurent pussy-bow top

  The article has no product links.
- **Marie Claire UK (Rebecca Jane Hill, Jan 2025).** marieclaire.co.uk isn't on the allowlist, and I didn't add it, because none of its pieces could be used anyway:
  - It says the Jason Wu blouse, the Zuhair Murad gown and the Saint Laurent blouse are no longer available.
  - Its caption calls the birthday-party dress "this Cara Cara floral maxi dress", but the product card under it is the Piper floral-print velvet *midi* dress, on The Outnet's UK site. That's a card, not the text, and the description doesn't match.
  - Its Etro blouse, Louboutin Kate pumps and The Frankie Shop pieces are product cards or lookalikes.
- **Grazia (Dec 18 2023, on-set photos).** It names "the Valentino Garavani Moon small hobo bag" and a camel Max Mara coat, both seen while filming in New York in December 2023. Not recorded:
  - The photos are from filming, and nothing confirms the bag is in the finished film.
  - Grazia names no color for the bag.
  - The only US store page I found is Kirna Zabete's, and it returns 404.
  - Farfetch returned 403 to our User-Agent.
  - The coat's model (Olea) appears only in the shop box.

## Expats (2024)

Nothing recorded. The only credible source is W Magazine (Feb 2 2024), interviewing costume designer Malgosia Turzanska. It names Margaret's pieces only by brand or description:
- Cefinn button-downs and shirt dresses
- A brown leather Loewe tote
- A navy Stella McCartney dress (finale)
- A custom-dyed navy Everlane top
- An emerald Monse gown, customized with a plunging back (episode 1)
- A floral Agua by Agua Bendita maxi dress, customized with a reworked neckline and overdyed

Several were altered, and none is named as a product, so none can be linked. W's only outbound links are for Mercy's Hong Kong brands. Searches turned up no brand post (Cefinn or others) or other credible outlet naming a specific piece Margaret wears. The other Expats results were her press-tour looks (step 3).

## Blocked or not tried
- **farfetch.com:** returned 403 to our User-Agent. Not retried.
- **Not tried (refused in step 1, or known blocks):** backstage.com (Expats designer interview), vogue.sg (Rebecca Elbek story), fashionmagazine.com (Flare), harpersbazaar.com, people.com, vogue.com, elle.com and glamour.com, plus the known blocks (wwd.com, instyle.com and others).
- **goldenglobes.com/?p=97649:** a 404 in step 1, not retried.

## Doubtful
- Both looks are jewelry worn across the whole title rather than one outfit in one scene, so season and episode are null.
- The Undoing Nomad ring: which variant (two or three) she wore is open, and Forbes suggests more than one.
- Babygirl necklace: the exact configuration (sapphire or diamond accent, and which compass) rests on Town & Country. INSTORE described it differently.
