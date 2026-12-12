# Emily Blunt: on-screen notes (step 2)

Researched 2026-12-12. Output: `on_screen.json`.

| Title | Looks | Pieces | With product_url |
|---|---|---|---|
| The Devil Wears Prada 2 | 2 | 9 | 4 |
| Disclosure Day | 0 | 0 | 0 |
| The Fall Guy | 0 | 0 | 0 |
| Pain Hustlers | 0 | 0 | 0 |

- **Totals:** 2 looks, 9 pieces.
- **By status:** 5 identified, 2 confirmed, 2 custom.
- **Links:** 4 pieces have a product_url. 1 of them (DiorPacific B4I) also has an alt_url.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 1 warning. The warning is the missing color on the Prada purse; no source gives one, so it stays null.
- **Searches:** about 30 web searches.
- **Title slug:** reused `the-devil-wears-prada-2` from `data/titles/the-devil-wears-prada-2.json`. Only Anne Hathaway's Andy Sachs looks are on file there, so nothing here duplicates them.

## Rules I applied

- A product_url only where the article's own text named or linked the product as the one worn, and I opened the page or saw that exact product in search results.
- "Shop the look", "Get the look" and product-card links were not used as identifications. The one exception is a color check (see the DiorPacific B1U below).
- No prices: none of the article text gives a price for a piece I recorded. Widget prices were ignored.
- Every DWP2 look comes from on-set photos taken in July–August 2025. The pinstripe look is confirmed for the film by Molly Rogers (NYT, May 2026). For the Coach look, W Magazine (May 2026) confirms only that Emily wears a Coach sweater in the film, not this particular styling.

## Sources used

**The Devil Wears Prada 2**
- Hello!, Leanne Bayley, updated Nov 13, 2025. Opened. Its body text names the Wiederhoeft bustier, Gaultier pants, Dior shirt, Brandon Blackwood Paloma sneaker heels, Large D-Journey bag and DiorPacific sunglasses (linked to Neiman Marcus's DiorPacific B4I page).
- Harper's Bazaar via AOL, Rosa Sanchez, Jul 29, 2025. Opened. Gives the descriptions only: dark gray corset with white pinstripes, white Dior logo shirt, black ribbon tie, pointy black woven heels, black oval shades, slouchy black leather Dior bag.
- The Star, reprinting The New York Times, May 7, 2026 (NYT original May 2, 2026). Opened. Molly Rogers confirms the white Dior button-down, Wiederhoeft corset and Gaultier black-and-white pinstripe pants, and the houndstooth/Zimmermann look (see below).
- ELLE via AOL, Alexandra Hildreth, Aug 4, 2025. Opened. Calls the corset look "Dior and custom Wiederhoeft".
- ELLE via AOL, Faran Krentcil, Mar 12, 2026 (trailer outfits). Opened.
- Woman & Home US, Lucy Trievnor, Aug 27, 2025. Opened. Coach knit look, DiorPacific B1U, Prada purse.
- W Magazine, Matthew Velasco, set-photo guide updated Oct 8, 2025. Opened. D-Journey bag (Jul 29) and Prada bag (Aug).
- W Magazine, Faran Krentcil, Easter eggs piece, May 1, 2026. Opened. Post-release notes on Emily's Dior and Coach pieces.
- W Magazine, Aaron Royce, Apr 21, 2026. Opened. Names no film pieces.
- Grazia US, Campbell Mattus (photos dated Jul 29, 2025). Opened.
- Grazia Malaysia (from Grazia UK), Hitanshi Kamdar, May 4, 2026. Opened.
- Pedestrian.TV, Alyssa Forato, May 4, 2026. Opened. Zimmermann capelet.
- Dazed, Isobel Van Dyke, Apr 29, 2026. Opened. Used for costume_source; it names no buyable pieces.
- Also opened, with nothing usable for Emily: Marie Claire's Coach-sweater and sneakers pieces (bodies cut off), MPA/The Credits (Simon Thompson), The Zoe Report, Hello! "shoppers fought" (Apr 30, 2026), Moda Operandi's Molly Rogers edit, Who What Wear's "I Tracked Down Every Outfit" (Emily not covered), PAPER, Irish Times, WEB.DE, Woman & Home's Jul 27, 2025 piece, Harper's Bazaar via AOL on Milan (Oct 9, 2025) and Cosmopolitan via AOL on Milan (Nov 17, 2025).

**Disclosure Day:** IndieWire search snippets only (Kate Erbland). Feedbagel teaser opened.
**The Fall Guy:** The Art of Costume, Spencer Williams, Nov 27, 2024. Opened.
**Pain Hustlers:** People via Yahoo Malaysia, Hedy Phillips, Oct 28, 2023. Opened. Netflix Tudum, Erin Corbett, Oct 27, 2023. Opened.

## Sites that blocked me or failed

- **Tollbit redirects, not followed:** indiewire.com (Disclosure Day sneakers) and variety.com (Fall Guy costumes; REDEF redirects there).
- **403:** dior.com (every page), neimanmarcus.com, backstage.com, vogue.sg, thingtesting.com, reversible.com.
- **429:** brandonblackwood.com product page (twice).
- **Can't fetch:** elle.com. I used the AOL syndication instead.
- **404:** krisworld.singaporeair.com, and two AOL set-photo articles ("See first photos of Emily Blunt…", "Emily Blunt Rocks Character's Signature Red Hair").
- **Empty or no product content:** editorialist.com and mytheresa.com.
- **Socket error:** motionpictures.org short link. The full URL worked.

## Product links: what to re-check before publishing

- **Brandon Blackwood Paloma Sneaker Heel, black mesh:** the URL comes from the brand's own blog ("Last chance to step out"), which says the sneaker heel is "nearly sold out". The product page returned 429, so stock is unconfirmed.
  - Harper's Bazaar describes the shoes only as "pointy black woven heels". Hello! is the only source naming Brandon Blackwood.
- **Dior Large D-Journey Bag (M2418UNUO_M900):** the only product pages I found in search are on Dior New Zealand and Bulgaria. No US page for this reference turned up, and dior.com returned 403, so I used the NZ URL. Replace it with a US page if one exists.
  - **Size doubt:** Hello!'s text says Large. W's product card links the Medium (M2417UNUO) and Grazia UK's widget lists the Small. Neither of those counts as an identification, but the size isn't certain.
- **DiorPacific B4I, black (DPFCB4IQR_10A1):** Hello! links this model in its text. Dior describes it as a low oval, which matches Harper's "black oval shades" and Grazia US's "rounded" sunnies.
  - **Doubt:** Hello! calls them "cat-eye", and Grazia UK's widget lists the DiorPacific B1U for this look.
  - The Neiman Marcus alt is Hello!'s own link. It returned 403, so I couldn't check stock.
- **DiorPacific B1U, black (Mytheresa P00738996):** Woman & Home's text names the B1U but gives no color. Black comes from its "Get the look" card, which is labelled "EXACT MATCH" and links Mytheresa's black B1U.
  - I found no other major store or Dior US page for the black B1U.
  - Mytheresa's page loaded without product content, but search shows the listing: black frame, item P00738996.

## Pieces and looks left out, and why

**The Devil Wears Prada 2**
- **Houndstooth "backstabbing" look.** Rogers (NYT) confirms a sequined Dior houndstooth power suit from Spring/Summer 2026 with a Zimmermann leather capelet. Pedestrian.TV names the capelet as the green Zimmermann Hypnotic Leather Capelet ($1,250), worn with matching green gloves.
  - Not recorded because nothing in the look can be bought:
    - The capelet is sold out (Pedestrian.TV; Moda Operandi shows it sold out in olive).
    - No source names a Dior product for the suit.
- **Rick Owens gown (trailer, "may the bridges I burn light the way").** ELLE says it is from Rick Owens fall 2025 and "still for sale at Editorialist", linking an Editorialist page titled "rick-owens-distressed-wool-maxi-dress".
  - The page loaded empty, so I couldn't confirm the product name, color or a store. Nothing was linked.
  - ELLE's Ssense "gray Hollywood Tanja" shirt is offered as a lookalike, so I didn't use it.
- **Coach sweater with sheer black shorts or mini skirt, tights, chainmail tie and burgundy platform pumps (Aug 2025).** Sources: Hello! and Grazia. The sweater is custom and nothing else is branded, so there is nothing to buy.
  - Hello!'s Coach Outlet "New York apple distressed sweater dress" is described as "a similar style", so not used.
- **Coach sweater status conflict.** Marie Claire's headline and Woman & Home say Coach custom-made it for the character. W (May 2026) calls it a "runway sweater by Stuart Vevers" and links a TheRealReal resale Coach wool midi dress. Grazia says "now sold out". I kept "custom" and no link.
- **Red wide-leg trousers and red blazer in the Coach look:** no brand given, so not recorded.
- **Gaultier pinstripe pants:** no product named. Other outlets mention "corset-detail" JPG pants only in widgets, and W calls Emily's Gaultier pieces archival pulls. No link.
- **Dior logo shirt:** no product named. W's Easter-eggs piece mentions a Dior men's logo shirt by Kim Jones and Judy Blame among her pieces. It may be this shirt, which would make it archival, but W doesn't tie it to this look.
- **Wiederhoeft corset:** Grazia UK's widget lists the "Wasp Bustier Top", but ELLE says custom, so no link.
- **Other Dior pieces named only in passing by W (May 2026):** Maria Grazia Chiuri leather harness dress, John Galliano 2000 newsprint hoodie, a "$500 logo scarf" and Gaultier overalls. All are archival or unnamed, with no product.
- **Jonathan Anderson custom Dior looks (Dazed):** one is worn in the meeting with Donatella. The other, a gala gown, was cut from the film (NYT, Dazed). Neither is sold.
- **Off-duty or uncertain set sightings, not treated as costume:**
  - Jul 23–27, 2025: Axel Arigato sneakers, Maison Margiela tee, Under Armour cap and Dior Book Tote. Woman & Home guesses it isn't her character's outfit.
  - Milan, Oct 2025: Cosmopolitan says off-duty (Celine shades, Old Navy Preppy Shoulder Bag).
  - Milan navy look, Oct 9, 2025: Harper's says she "got into character" in a Self-Portrait semi-sheer knit polo, an Āzlee coin pendant and white Axel Arigato sneakers. No product is named for any piece. Cosmopolitan treats Milan sightings with Justin Theroux as off-duty, so it's doubtful this is a costume.
- **Prada bag in August 2025:** no product named.

**Disclosure Day:** IndieWire's piece is behind Tollbit. Snippets describe "white, low top, unfussy" sneakers chosen by Paul Tazewell but name no brand. No other costume coverage found.

**The Fall Guy:** The Art of Costume names no brands: pink jumpsuit, Hawaiian shirt, gardening and surf hats, and a big leather belt made by the team's leather crafter (custom).
- A search snippet summarising Variety says the jumpsuit is Wrangler and mentions Red Wing boots. It also says Wrangler and CAT workwear was aged, altered and dyed, so nothing is buyable as worn. No model names.
- The Variety original is behind Tollbit, and NewsBytes returned 403 in step 1.

**Pain Hustlers:** People names an Alexander McQueen white suit jacket (club scene; Colleen Atwood bought it in a store) and a custom Michael Kors Collection gold sequin dress (house party). No product name or season for the McQueen jacket. Everything else was thrifted, unbranded or made by Atwood. Netflix Tudum names no brands. Nothing buyable.

## Sold out (product_url null)

- Zimmermann Hypnotic Leather Capelet, green/olive: sold out (Pedestrian.TV, May 2026; Moda Operandi). The look was not recorded.

**Review (Dec 12, 2026):** the B4I sunglasses now link Neiman Marcus, the page Hello!'s text links (dior.com kept as a second store). The D-Journey bag's only page was Dior New Zealand (the US page is a 404), so no link. The B1U's color came only from a shop card, so it has no color and no link.
