# Dakota Johnson: off-screen notes (step 3)

Researched 2026-12-13. Covers 2024-01 to 2026-12. Result: 15 appearances and 50 pieces in off_screen.json, newest first.

## Sources used

- **Marie Claire US** (marieclaire.com) was the best source. It names models in the article text and links many of them, often with prices. Most items come from it.
- **Who What Wear** has "On Dakota Johnson:" credit lines with text links. I used them for the Verity UK premiere, the Tonight Show (Jun 2025) and the SNL after-party (Jan 2024).
- **HELLO!** (hellomagazine.com): THR Women in Entertainment 2025 (Khaite Lotte dress, Jett D'Orsay pump, Métier Stowaway).
- **The Zoe Report**: Daddio premiere (Tiffany pendant, with a text link to Tiffany's product page).
- Read to confirm or add colour, but not cited as the main source:
  - Bustle: Tonight Show all-black look; Splitsville bangles in white gold.
  - NYLON: Daddio. Kate Young confirmed Tiffany/Elsa Peretti.
  - Coveteur: Materialists press-tour roundup.
  - W, Tatler Asia.
- Brand and store pages, checked by script with our User-Agent on 2026-12-13. Each item records the price and stock found. The Oliver Peoples pages say the frames are the Khaite exclusive.
  - valentino.com/en-us
  - khaite.com
  - giuseppezanotti.com/en-us
  - therow.com
  - colleenallen.com
  - fleurdumal.com
  - toteme.com/en-us
  - aquazzura.com/us_en
  - oliverpeoples.com/en-us
  - sophiebuhai.com
  - us.jessicamccormack.com
  - us.robertocoin.com
  - wearcommando.com
  - verdura.com
  - us.wolford.com
  - boucheron.com/us
  - us.phoebephilo.com
- I opened article pages with curl and our UA, because WebFetch cuts quotes to 125 characters. I copied every source_quote from the page text with a script, so the quotes are exact.

## Sites that blocked us

- Store pages that returned 403 to our script. These items are marked `unchecked_blocked`, and a person should check them in a browser:
  - ferragamo.com: the 3 Tonight Show pieces.
  - net-a-porter.com: Khaite Lotte dress, Métier Stowaway, Jimmy Choo Bon Bon bag.
  - tiffany.com: Elsa Peretti pendant.
- mytheresa.com (US) returned only a ~10 KB shell page. It is used only as a candidate_url (Saraphina jacket).
- WebSearch's allowed_domains filter refused these domains. I treated that as a refusal and did not fetch them with any tool:
  - elle.com
  - glamour.com
  - harpersbazaar.com
  - people.com
  - usmagazine.com
  - vogue.com
- I didn't try the known blocks: wwd/Footwear News, InStyle, Parade, THR, Fashionista, thefashionspot.
- Pages that are gone (404), so no product_url for these:
  - bode.com: Corinthia Teddy and Sheer Fête Duster from the Dec 2025 SNL cameo.
  - Khaite pages:
    - Saraphina Jacket in toffee suede, and in black leather.
    - 1951C in black-grey.
    - 1993C in black-grey.
  - jessicamccormack.com (UK): asymmetric emerald hoops.
  - Wolford's US crew-neck Buenos Aires body (78055) now redirects to the home page.

## Doubts

- **Khaite Jane Flat (Sep 17, 2026).** MC says "burgundy Jane Flats" with one patent side and one pony-hair side. Khaite's matching page is "Jane Flat in Rouge Noir Haircalf and Glazed Leather". Mapping burgundy to Rouge Noir is my reading, so the item has `photo: false`.
- **Valentino Chenille and Shearling Coat.** MC says it comes in several prints and she wore the yellow leopard. The US page lists one colourway, "Animal Print" (Fauve Éclat leopard). I can't confirm it is the yellow one, so the item has `photo: false`.
- **Wolford bodysuit.** MC's name ("Buenos Aires Long-Sleeve Semi-Sheer Bodysuit", $345) could be the crew-neck body (page gone) or the High Neck String Body 78313 ($345). The link is in candidate_url only.
- **Khaite x Oliver Peoples 1993C (CK show).** The colourway isn't stated. I linked the Oliver Peoples US black/grey page with `photo: false`.
- **1951C (Materialists premiere).** MC's text link went to Khaite's black-grey page, which is now 404. I linked the same frame and colour on Oliver Peoples US.
- **Roberto Coin (SNL 2026).**
  - MC links the Wide Cobra Collar and Cento ring to euro-priced pages.
  - The US Pavé Diamond Collar is $124,000 in white gold, which matches MC's price. But it has several metal and width variants, so the link is in candidate_url only.
  - I found no US page for the Cento Circle of Life Ring.
- **Love In Verona Open Frame Bangle.** MC says "silver stack"; Bustle says white gold, but Bustle links to MC for it. The item links the White Gold US page, with `photo: false`.
- **Métier Stowaway.**
  - HELLO! says "dark silk satin".
  - The only satin Stowaway I found (Net-a-Porter US, "leather-trimmed satin") is black, so the colour is recorded as Black. That page is blocked.
- **Sophie Buhai Lou Lou Drop Earrings.**
  - MC says silver; HELLO! says onyx jewellery.
  - The "Lou Lou Drop Earrings" page is the onyx style, so I linked its Sterling Silver variant.
- **Tiffany (Daddio).**
  - The text doesn't name the model ("a boho-chic pendant necklace from Tiffany & Co."). It links Tiffany's Elsa Peretti page, so the link is recorded as brand_in_link.
  - The colour "Green jade" comes from NYLON.
- **Materialists press tour, May 30, 2025.**
  - MC says she was "spotted in Manhattan".
  - Coveteur puts the look in its Materialists press-tour roundup, but doesn't name an event.
  - I kept it as press-tour street style because the caller listed this outing. Drop it if "spotted" counts as off duty.
  - The jewelry is left out: MC's model names come from @dakotajohnsonscloset, and Coveteur gives brands only.
- **SNL host dinner, Sep 29, 2026.**
  - This is SNL's weekly cast/host dinner at Lattanzi, the same night as the Verity NY premiere. It's work-related, but the photo is a Backgrid street shot.
  - The Jessica McCormack jewelry is not named by model, so I left it out.
- **Prices that changed** (the item uses the brand's current price):

  | Piece | Source price | Brand page now |
  |---|---|---|
  | Aquazzura Sellier Boot 105, black | $1,675 | $1,845 |
  | Love In Verona bangle | $20,950 | $24,500 |
  | Lou Lou earrings | $695 | $725 |
  | Commando bodysuit | $90 | $98 |
  | Oliver Peoples | $590 | $589 |
  | Verdura "Night" Band Ring | $17,500 (Jan 2024 WWW) | $22,500 |

  Prices from the source with the article's month are kept where the item has no live brand page:
  - Wolford
  - Roberto Coin Cobra
  - Valentino Fall 2025 blazer
  - Ferragamo
  - Jimmy Choo
  - Tiffany
- **The Row "Fay Wool Flats".** The brand sells this as "Fay Flat" in black wool. Some sizes are in stock.
- **Fan-account identifications, left out:**
  - **CK FW26 jewelry** (Yvonne Leon, Verdura, Jessica McCormack, 5683). MC credits @closetofdakotajohnson at the end of that sentence.
  - **Hitmakers 2026 jewelry.** Credited to the same account.
  - **May 2025 Khaite outing jewelry:** Ophelia Eve and Sophie Bille Brahe model names.
  - **SNL 2026 Versace dress season** (Fall 2013). Credited to @dakotajohnsonscloset. The dress is recorded only as "vintage Versace latex mini dress".
- **Dates.**
  - Verity UK premiere: 2026-09-24, per MC's text.
  - Roberto Coin event: 2025-05-29 (MC published May 30 and says "en route"). It is left out (see below).

## check-research

0 errors and 9 warnings. All 9 warnings are "no color" on pieces where the source gives no colour, so there is nothing to fix:
- Roberto Coin Cobra and Cento
- Levi's
- Jude wedges
- Rockstud tote
- 1993C (the colourway isn't stated)
- Horsebit 1955 mini bag
- Alaïa gown
- Jimmy Choo Bon Bon

## Appearances left out

**Nothing buyable now, or no piece named by model:**
- **Red Sea Film Festival day look, 2025-12-05.** The Phoebe Philo Medallion Necklace (sterling silver, $1,350) is OutOfStock on us.phoebephilo.com. The Completedworks necklace is not named by model, and the store prices in GBP.
- **Kering Women in Motion / Cannes Presidential Dinner, 2025-05-18.**
  - Boucheron Serpent Bohème Solarité Hoop Earrings: the US page exists ($62,100), but its salable list is empty (stock alert or phone order only).
  - The Gucci column dress isn't sold.
- **SNL cameo during Lily Allen's performance, 2025-12-13.** Both Bode pages are 404. The Roxanne Assoulin necklace is sold out, and the Lizzie Fortunato earrings are not named by model.
- **Roberto Coin ambassador party, Cipriani, 2025-05-29.**
  - Ferragamo LBD: not named.
  - Roberto Coin choker and ring: not named.
  - Eva Pump in black: the heel height isn't stated, and Ferragamo is blocked.
- **Calvin Klein-dressed or custom only, with jewelry not named:**
  - VMAs 2026
  - Verity NY premiere 2026
  - Vendetta London and LA launches 2026
  - Zurich 2025
  - SNL50 2025
  - Madame Web LA premiere 2024
- **Valentino runway or custom, with accessories not named:**
  - TIME100 2026
  - Governors Awards 2025
  - Vogue World Hollywood 2025
  - Kering Caring for Women 2026: Messika "Wild Moon" no longer sold, and no US page found for the Valentino Enigme pumps.
- **Valentino or Gucci bags with no size or colour stated (candidate only):**
  - Vogue World Milano 2026 (Valentino Spike bag)
  - Valentino couture show 2026-01-28 (DeVain small bag in jacquard, several versions)
- **Other looks with no named, buyable model:**
  - Cannes 2025 after-party (Saint Laurent)
  - Cannes 2025 Splitsville photocall
  - Splitsville LA after-party
  - Karlovy Vary 2025 (Mugler model only in a shop widget)
  - Gucci SS25 show 2024
  - Bulgari party 2024: "seems to be" Monete, which is a hedge.
  - Daddio screening 2024 (Chloé)
  - Jimmy Kimmel 2024
  - Seth Meyers 2025 and 2026
  - Madame Web London photocall (Versace suit)
  - SNL 2024 monologue (Tom Ford, no model)
  - WWW Verity glove-pump look (bag not named)
- **Madame Web press day, Feb 2024.**
  - The Loeffler Randall link (W) is the "Rivka" in metallic champagne, but MC calls the shoes brown suede, so the sources conflict.
  - The Bottega Sardine size isn't stated.
- **SNL 2024 rehearsal:** Bottega Andiamo size not stated; The Row boots not named.
- **Personal or off duty (skipped under the brief):**
  - US Open 2026 (spectator)
  - NYFW arrival 2026-02-11 (paparazzi)
  - Rome trip
  - Concerts
  - Recording-studio outings
  - Holiday and date-night outfits
  - Yacht
  - Various LA and NYC paparazzi street shots (Nov 2025 coat, Oct 2026 corduroys, Dec 2025 scarf, Jun 2024 SoHo, Jun 5 2025 Gucci tote)
  - On-set Materialists photos
  - The SNL 2026 after-party (vintage Dries Van Noten robe)

## Allowlist

No additions. Every cited outlet is already in data/source-allowlist.json.
