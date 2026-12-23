# Zendaya: off-screen fill, Dec 22 2026

Scope: appearances from August to December 2026 that are not already on the site. Output: `off_screen_dec22.json`, with 3 appearances and 9 pieces (8 identified, 1 custom). 5 pieces have a product_url, all opened today and for sale in US dollars. `node scripts/check-research.js` reports 0 errors and 2 warnings ("no color" on the Dec 13 Messika earrings and on the custom Jeffrey Kelly dress; no source states either color, so both are left empty on purpose).

## Recorded

**Dec 13, Dune: Part Three Q&A, New York (The Crosby Hotel)**

- Zimmermann Valiant Draped Leather Top, Chocolate: zimmermann.com/us page opened, $1,875 (on sale; struck-through "was" price shown), some sizes in stock.
- Zimmermann Valiant Draped Leather Flare, Chocolate: page opened, $2,400 (on sale), some sizes in stock.
- Both product names come from HELLO!'s own text (Dec 15). Marie Claire (Dec 14) names only "the dark brown Valiant Look" in its text; its product names are in shop cards, so I did not use Marie Claire as the source for the names.
- Messika My Twin Asymmetrical Earrings: no product_url. Neither source states the size or metal. candidate_url is Messika's US page for the medium white gold pair (see the doubt below).
- Not recorded: the "matching leather gloves" (no brand or product named for them) and the Louboutin So Kate pumps (no color given).

**Dec 9, Dune: Part Three London press day**

- Fleur du Mal Molded Luxe Triangle Bra, Ivory: Marie Claire links the words "Luxe Triangle Bra" to fleurdumal.com/products/molded-luxe-triangle-bra-ivory. Page opened: $118, L and XL in stock, M on back order, XS and S sold out. The earlier run got a 429 from this store; it answered normally today.
- name_in_link holds the destination address. In the article the link is wrapped in a click.linksynergy.com affiliate redirect whose `murl` parameter is that address.
- Asava shirt and trousers (Fall 2026): recorded with no link; no product names are given.

**Nov 14, The Odyssey special screening, Academy Museum, Los Angeles**

- Messika My Twin Diamond Earrings, white gold: Marie Claire links the word "Messika" to messika.com/en/…-12866-wg (the international page, priced in euros). I used the same product's US page, messika.com/us_en/…-12866-wg: $7,050 USD, structured data says in stock. Messika's own name for it is "My Twin asymmetrical earrings, medium model", reference 12886-WG.
- Jessica McCormack Round Wire Fine Gold Band: Marie Claire links those words to us.jessicamccormack.com/products/round-wire-yellow-gold-ring. Page opened: "Round Wire Fine Yellow Gold Band", $1,250, in stock.
- Jeffrey Kelly Designs custom dress: recorded as custom to complete the look.
- Not recorded: So Kate pumps (no color in the text; the article's shop card is not a source) and the Rolex (no model named).

## Doubts to look at before publishing

- **Which Messika My Twin pair.** Marie Claire's Nov 15 article links the medium model in white gold ($7,050). Marie Claire's Dec 16 article (a different writer) says the earrings worn with the Zimmermann look are the "$4,000 Messika Mismatched Diamond Earrings" and links Nordstrom's "My Twin 1 + 2 Mismatched Stud Earrings" (nordstrom.com/s/my-twin-1-2-mismatched-stud-earrings/8739684). These may be two sizes of the same design. For Nov 14 I followed the link in the article about that event. For Dec 13 I left product_url empty. Nordstrom served a bot check, so I could not read its page.
- **Jessica McCormack band.** This is her wedding band. The JSON records it only as jewelry worn at the screening, with no personal context. Marie Claire's headline for this event also calls it a "date night", though it was a public studio screening with the cast. Drop the ring, or the whole look, if that is too close to private life.
- **Dec 13 event.** Marie Claire says the Zimmermann look was for a Dune: Part Three Q&A at The Crosby Hotel (Getty photo). HELLO! says she wore it "as she landed in New York", and W says "upon arriving in New York City". I followed Marie Claire. If this was only a hotel arrival, it falls under the private-life exclusion.
- **Dec 9 look.** Marie Claire calls it her "first Dune: Part Three press tour moment in London", photographed in a hotel room and posted by Law Roach. I treated it as a press-day look, not a public sighting. The piece with a link is a bra; decide whether the site wants lingerie.
- **Zimmermann prices** are sale prices and may change.

## Left out, and why

- **Dec 11, Cineworld IMAX screening, London.** Khaite Adaleen Asymmetric Leather Midi Skirt and Andrea Cropped Leather Jacket (named by Marie Claire and HELLO!). Both Moda Operandi pages opened and every size is sold out; Marie Claire says they "aren't available to shop right now" (Spring/Summer 2027). Louboutin So Kate in Black Nappa Leather is named, but christianlouboutin.com and net-a-porter.com both returned 403, so there is no link I opened. Worth adding if a person can confirm a live So Kate black nappa page.
- **Sep 14, Emmys.** Marie Claire links "Casadei" to Farfetch's Blade Twenties 120mm pumps. Farfetch returned 403. The Zoe Report describes the shoes as pink pumps without a brand. Not recorded.
- **Dec 14, Late Night with Seth Meyers.** Already on the site.
- **Dec 14–15, New York.** Photo call in an Iris van Herpen couture dress lent by the Brooklyn Museum; special screening in a Loewe look; FIT talk in an Issey Miyake Spring 2027 bustier. No source names a buyable piece.
- **Dec 12–13, London photo call.** Archival Gareth Pugh Spring 2012.
- **Nov 15, Governors Awards.** Archival Giles Deacon gown and Chopard jewelry with no product names.
- **Oct 6, Louis Vuitton Spring/Summer 2027 show.** Custom coat worn again; the jeans and pumps have no product names.
- **Oct 26, WNBA Finals Game 5.** On Studio Long-T in Antler, her own collaboration, worn in the stands. Left out as a personal outing; Marie Claire also called it almost sold out.
- **Private or off-duty, excluded:** Dec 16 Khaite store visit (Clive ankle boots, Melson pants, Sonti coat, Le Specs sunglasses), Dec 15 outing with family (vintage Prada trench), Sep 17 art gallery visit (vintage Prada).

## Sources opened

- Marie Claire: Nov 15, Dec 9, Dec 12, Dec 14, Dec 15, Dec 16 and Dec 17 2026, plus about ten earlier articles from its Zendaya tag page.
- HELLO!: Dec 15 2026 (Gareth Pugh photo call article, which names the Zimmermann and Khaite pieces), plus the FIT and Paris articles.
- W Magazine: Dune: Part 3 roundup (updated Dec 16) and the Iris van Herpen article.
- The Zoe Report: Dune: Part Three roundup (photo slides only, no piece names in the text).

## Hosts that blocked me

- **403:** farfetch.com, net-a-porter.com, christianlouboutin.com.
- **Bot check page instead of the product:** nordstrom.com.
- No further requests were sent to any of these after the refusal.
