# Kelly Reilly: on-screen notes (step 2)

Researched 2026-12-13. Covered Yellowstone and Dutton Ranch, as asked.

Output: `on_screen.json`, with 7 looks and 9 pieces, all from Yellowstone:
- **Status:** 1 confirmed (Commonform, the maker's own page) and 8 identified (Hello!).
- **Links:** 8 have a product_url: 6 live and 2 unchecked_blocked (Reformation and Ray-Ban returned 403). None have alt_urls (see "Stores" below). The Apres Ski earrings have no link because no model is named.
- **Dutton Ranch:** nothing recorded, and no titles record, because no look was used.

`node scripts/check-research.js` gives 0 errors and 3 warnings. The warnings are "no color" on the Apres Ski earrings and the two Oliver Peoples sunglasses; the source names no color for any of them.

Product pages were fetched on 2026-12-13 with our own User-Agent. Prices are from the brand pages (Dec 2026), except the Woodson dress and the Elliot sunglasses, whose prices come from Hello!'s article text (May 2026).

## Sources used

- **Hello!, "Beth Dutton's outfits in Yellowstone"** (Leanne Bayley, updated Feb 17 2026). https://www.hellomagazine.com/shopping/734896/beth-dutton-outfits-yellowstone/
  - It is a commerce piece that mixes worn pieces with lookalikes. I used only sentences that say Beth wore the piece.
  - The list sits under the line "Now, let's look at exactly what Beth wore in season five...". So looks from it are season 5, except the sunglasses: that sentence ("We've seen her wear...") reads as series-wide, so season is null.
- **Hello!, funeral dress and Ray-Ban article** (Leanne Bayley, updated May 21 2026). https://www.hellomagazine.com/shopping/736962/beth-dutton-funeral-dress-and-ray-ban-sunglasses-how-to-shop-the-exact-look/
  - It calls the funeral "the final emotional episode". Wikipedia's episode list gives the finale as S5E14 "Life Is a Promise", and Town & Country also places the funeral in the season 5 finale.
- **Commonform, the maker's own product page.** https://commonform.co/shopall/p/beth-dutton-earrings
  - Heading: "THE ORIGINAL BETH DUTTON PORCUPINE QUILL EARRINGS // WORN IN S5E3". Its collection page says: "Beth Dutton (Kelly Reilly) wears our original quill hoops on Yellowstone in season 5, episode 3."
  - The brand also names the variant: "please select 'Short' and 'Predominantly White'". In stock at $64. The page photo shows the white quills, so the photo is kept.
- **Episode titles:** Wikipedia's "List of Yellowstone episodes", read through the API. S5E3 is "Tall Drink of Water", S5E9 "Desire Is All You Need", S5E10 "The Apocalypse of Change" and S5E14 "Life Is a Promise".
- **Costume designers:** ELLE's Johnetta Boone interview (https://www.elle.com/culture/movies-tv/a42269402/yellowstone-costume-designer-johnette-boone-interview/). It says she "took over the Yellowstone reins from Oscar winner Ruth E. Carter" starting with season 2. It names no specific Beth pieces; it only says "a lot of Alexander McQueen blazers".
- **Read, no pieces usable:**
  - Motion Picture Association interview with Boone (Nov 2024). The gold dress is called "iconic" but the designer isn't named.
  - Yahoo copy of Variety (Jun 2022). The S4E10 gold chain-mail dress was "designed by Fannie Schiavoni", but no model is named, and nothing else in that look is branded.
  - Cowboys & Indians: the Boone interviews, and the "Get the Look" pages, which are lookalikes.
  - The official Yellowstone podcast transcript with Boone (iHeart): no brands for Beth.
  - Sunset's Boone interview.

## Per-piece notes and doubts

- **Réalisation Par The Monica, Fantasy (S5E9).** Hello! said in Feb 2026 that it had "pretty much all sold out". The brand page, the same URL Hello! links, is now in stock at $280. It may be a restock or a re-release; the name, color and URL are the same.
- **Jenni Kayne Rove Dress, Ivory (season 5, auction scene).** In stock at $395, at the URL Hello! links. A blog says Jenni Kayne released the ivory Rove in raw silk; I couldn't confirm that it's the same run as the one worn in late 2024. The episode is left null because Hello! describes the scene but doesn't name the episode.
- **Loren Stewart Emerald Cut Bezel Necklace (worn throughout season 5).** It's in stock, with one stone (14K yellow gold and green onyx) and two lengths. The price in the JSON is the 16" ($1,210); the 18" is $1,295, and the source names neither length. Other stores' listings call the stone green agate. The SKU (N60013-YG-GR) is the same, so it's the same product.
- **Reformation Woodson Dress, black (funeral, S5E14).**
  - Source: Hello!'s main guide, "She wore the Reformation Woodson dress in black". The funeral article's sentence ("I thought it might be, but no, it was actually a Reformation dress") was flagged as hedged by the check script, so I quoted the plain sentence instead.
  - thereformation.com returned 403 to our script, so the link is unchecked_blocked. The page shows up in search results.
  - Town & Country hedges on this dress ("what appears to be Reformation's Woodson Dress"), so T&C isn't cited for it.
- **Ray-Ban Elliot, black (funeral, S5E14).**
  - The link is the one in the article text (RB2197 Elliot black, 8056597625883). An outside retailer listing ties that code to the black frame with polarized black lenses, size 52, which matches Hello!'s "jet-black polarised". ray-ban.com returned 403, so the link is unchecked_blocked.
  - **Doubt:** Town & Country (AOL copy, Lauren Hubbard, Dec 16 2024) says "Beth is wearing the Ray-Ban 54mm Square sunglasses", linking Nordstrom item 7021048. Nordstrom served our script a bot challenge, so I couldn't see which model that is. The Elliot comes in 52mm, so T&C may mean a different frame. A person should compare the two.
- **Oliver Peoples O'Malley Sun and Finley Esq. Sun.**
  - Hello! names both models but no colors or scenes, so each is its own look with season null and "photo": false. Each product_url is one in-stock colorway on oliverpeoples.com/en-us: O'Malley in Black Diamond / G-15, Finley Esq. Sun in Semi Matte Sable Tortoise / G-15 Goldtone. Price is null because it varies by colorway and lens.
  - Hello!'s own links were a Sunglass Hut colorway (Finley Esq. Sun, EAN 827934500129, which a retailer lists as Teakwood) and an ezcontacts page (O'Malley). Both returned 403. The Teakwood colorway isn't on Oliver Peoples' US site (404).
  - **Doubt:** a UK optician's blog says Beth wears the Finley 1993 Sun, not the Finley Esq. I went with Hello!'s wording and link.

## Left out, and why

- **Oliver Peoples Lynes Sun.** Hello! spells it "Lynnes" (its link goes to OV5449SU, the Lynes Sun). The check script requires the source's words, so it rejects the brand's name "Lynes". I left it out rather than publish a misspelled name. A person could add it with photo false. The Oliver Peoples US pages are live, e.g. https://www.oliverpeoples.com/en-us/products/0ov5449su-1701r5.
- **Rails Highland Denim Skirt in Vintage Sapphire, and the Sessun plaid shirt (season 5).**
  - The Rails page (https://www.rails.com/products/the-highland-vintage-sapphire) is still up but sold out in every size. Revolve's US page didn't respond to us (timed out twice); its Spanish site showed one size left.
  - The Sessun shirt has no model named and is out of stock. With nothing buyable, the look wasn't recorded. If the Rails skirt restocks, the look can be added; Hello!'s quote is "The skirt Beth's wearing is currently in stock and it's the Highland Denim Skirt in Vintage Sapphire by Rails."
- **Veronica Beard Shara dress, black (season 5).** Hello!: "it's no longer available". The ba&sh Gaspard cardigan in the same paragraph ("The black b&sh Gaspard cardigan is available to shop though") doesn't say Beth wore it. Its linked page (ba-sh.com/us …3664784761426) now redirects to the cardigans category, so it's gone. Not recorded.
- **DÔEN date-night dress (S5E10).** Hello! links "the new version online right now", not the one worn. Not recorded.
- **Brown paisley DÔEN dress.** No model is named, and it's sold out.
- **Favorite Daughter blue patchwork tank (S5E10).** No model is named, and the link is a collection page.
- **Camel belt.** Hedged ("looked very similar to this Aritzia one").
- **Fannie Schiavoni gold chain-mail dress (S4E10, Variety).** No model is named, and nothing else in the look is branded. The model name comes only from WornOnTV.
- **Funeral diamond earrings.** "Her mom's diamond earrings" is a prop, with no brand.
- **Dutton Ranch.** The only identifications I found are on WornOnTV and Spotern (Lauren Ralph Lauren Bonaro blazer, Patagonia Fjord flannel, Rixo Chessie dress, Foundrae initial necklace, Apres Ski swan earrings, and others). I found no allowlisted outlet, designer interview or brand post naming any of Beth's Dutton Ranch pieces, and no Janie Bryant interview about Beth's costumes. So no looks and no titles record.
- **Not used as sources:** WornOnTV, Spotern, The List and Nicki Swift (Static Media, not allowlisted), and Cowboys & Indians "Get the Look" pages. Also two stores whose listing text says the piece was worn: Maison Rogue (Loren Stewart necklace) and the C.M. Russell Museum shop (Commonform hoops).

## Stores

No piece has alt_urls:
- The Monica, the Rove and the Commonform hoops: I found no large US store selling the same piece in the same color.
- The Woodson dress: Reformation sells it only on its own site.
- The Oliver Peoples and Ray-Ban frames: Macy's, Sunglass Hut, ezcontacts and Nordstrom all refused our script.

## Sites that blocked or didn't respond

- thereformation.com: 403
- ray-ban.com: 403
- sunglasshut.com: 403
- ezcontacts.com: 403
- macys.com: 403 ("Access Denied")
- nordstrom.com: JavaScript bot challenge
- revolve.com: no response, timed out twice

I didn't retry any of them another way. The brief's known blocks (wwd.com, Footwear News, instyle.com, parade.com, Hollywood Reporter, Fashionista, thefashionspot.com) were not tried. variety.com wasn't fetched; I read only the Yahoo copy found in search.
