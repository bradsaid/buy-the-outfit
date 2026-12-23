# Teyana Taylor: off-screen fill, 2026-12-22

Output: `off_screen_dec22.json` has 3 appearances and 3 pieces, all status identified, all shoes. Each has a product_url I opened today and saw for sale in US dollars. None has alt_urls. `node scripts/check-research.js` reports 0 errors and 0 warnings.

The Dec 13 files (`off_screen.json`, `off_screen_notes.md`) are untouched.

## Recorded

| Date | Appearance | Piece | Store page opened today |
|---|---|---|---|
| 2026-01-13 | The Rip New York premiere | Aquazzura Love Affair Pump 105, black patent leather | aquazzura.com/us_en: $995, USD, every size 4 to 12 InStock |
| 2025-11 | ELLE Women in Hollywood 2025 | René Caovilla Juniper Metal Gold Sandal 105 | us.renecaovilla.com: $1,610, USD, InStock, Add to Bag |
| 2025-08 | SiriusXM Studios visit | Nike Air Max Muse, Black/Metallic Silver (FV1920-001) | nike.com: USD, sizes ACTIVE, Add to Bag; list $170, selling at $89.97 |

All three identifications are Footwear News captions, read in Yahoo copies I found directly in searches (page metadata gives providerId `footwear_news_642`; author Karla Rodriguez). I never requested wwd.com or footwearnews.com. Each quote was checked by script to appear verbatim in the downloaded page.

- The Rip: `yahoo.com/…/celebrity-shoes-netflixs-rip-york-184246930.html` (Jan 14 2026). The caption follows "Teyana Taylor at Netflix's "The Rip" New York Premiere held at Alice Tully Hall on Tuesday in New York."
- ELLE and SiriusXM: `yahoo.com/…/teyana-taylors-best-shoe-moments-203947437.html` ("Teyana Taylor's Best Shoe Moments in 2025", Nov 25 2025).

## Please check before publishing

- **The Rip premiere is already on the site** (Ashi Studio gown, Spinelli Kilcollin and Repossi rings). This file adds one new piece to that appearance, the pumps. It uses the same date and event name so it can be merged; importing it as a second appearance would duplicate the look.
- **Heel height on the Aquazzura pumps.** The Love Affair pump is also made in an 85 mm heel. I linked the 105 only because the Jan 14 FN caption says "Love Affair Pump 105". FN's two later galleries say only "Love Affair pumps" and "Love Affair Pump in black patent leather".
- **Nike Air Max Muse colorway.** FN says "the black and metallic silver colorway". Nike sells three near-identical names: Air Max Muse "Black/Metallic Silver" (FV1920-001, linked), Air Max Muse "Black/Metallic Silver/Black" (FV1920-003) and Air Max Muse SE "Black/Metallic Silver" (IB6689-001). I took the exact name match. A look at a photo of the visit would settle it; if in doubt add `"photo": false` or move the link to candidate_url.
- **Nike price.** I recorded the list price, $170. The page is charging $89.97 today.
- **SiriusXM date and place.** FN says only "on SiriusXM Studios in August". "New York" (and Aug 5 2025) come from a search-result snippet of a Getty caption, not from a page I opened, so the date is recorded as 2025-08. The same snippet said her daughters were pictured with her at that visit; the shoes item mentions only her, but drop the look if that makes it family content.
- **ELLE Women in Hollywood date and place** (2025-11, Los Angeles) are taken from the brief's step-1 list. FN's caption says only "this year's Elle's Women In Hollywood event". The Balmain gown is not recorded because I did not open a page naming it.
- **René Caovilla brand spelling.** FN and the brand's page title write "Rene Caovilla"; the JSON uses "René Caovilla".

## Named by Footwear News but not recorded (no page I could open and see for sale in USD)

These are well sourced, so a person with a browser could finish them. All are FN captions or articles in Yahoo copies.

| Date | Appearance | Piece FN names | Why it is not in the JSON |
|---|---|---|---|
| 2026-11-21 | F1 Las Vegas Grand Prix | Balenciaga Black Runway Over the Knee Motocross Heel Boots | balenciaga.com US search shows none; only a resale listing found (annsfabulousfinds.com, $4,250, unopened) |
| 2026-05-25 | American Music Awards | Christian Louboutin Miss Z 100 pumps, Rhapsody Yellow gradient python, $1,895 | us.christianlouboutin.com answered 403. Candidate: `https://us.christianlouboutin.com/us_en/miss-z-rhapsody-yellow-lin-rhapsody-1260028a045.html` (search result says "from $1,895"). FN's text says her two daughters were with her on the carpet |
| 2026-05-04 | Met Gala 2026 | Tom Ford Metallic Silver T-Strap Platform Sandals | not on tomfordfashion.com's sandals page; neimanmarcus.com 403 (an aggregator lists it there at $1,390) |
| 2026-04-29 | Billboard Women in Music | Christian Louboutin Pavlova Booty, blush crepe satin, 100 mm | Louboutin 403. Candidate: `https://www.selfridges.com/US/en/product/christian-louboutin-pavlova-100-stretch-satin-ankle-boots_R04602910/` ($1,995 in search results), but selfridges.com answered 403 |
| 2026-04-11 | Revolve Festival, Coachella | Bottega Veneta Atomic mules, silver leather | bottegaveneta.com US search: no results for "atomic". FN's product card links FWRD ("Metallic Mule Sandal", $990); fwrd.com dropped the connection twice |
| 2026-02-15 | Nike All-Time High party, NBA All-Star Weekend | Balenciaga Biker 90mm leather boots, black | only a UK store found (cruisefashion.com, pounds) |
| 2026-02-12 | Costume Designers Guild Awards | D'Accori Belle Patent Leather Platform Sandals, black | daccori.com sells Belle Sandals in "Liquorice" (glossy black calfskin) but only in pounds (£795); no US page found |
| 2026-02-11 | SAG-AFTRA Foundation screening | Schiaparelli Trompe L'Oeil Sneakers, ecru canvas | Schiaparelli has no USD store (Dec 13 notes); not tried |
| 2026-01-16 | Gymkhana Las Vegas opening | Tom Ford patent leather double ankle strap sandals, 105 mm tortoiseshell-effect heel, ruby red | a description, not a model name; nothing matching on tomfordfashion.com's sandals page |
| 2026-01-15 | Today show | Burberry Cavalier Calf-Leather Thigh-High Boots, brown | us.burberry.com redirects the thigh-high page (p81143971) to the boots category: no longer sold there. harrods.com 403 |
| 2026-01-14 | The Tonight Show Starring Jimmy Fallon | Mugler spring 2026 square toe boots | no model name |
| 2026-01-10 | BAFTA Tea Party | Tom Ford patent-leather ankle tie pumps, black | description only; not looked up further |
| 2026-01-04 | Critics Choice Awards | Saint Laurent Joe Over-The-Knee Boots, smooth black leather | ysl.com 403, harrods.com 403, fwrd.com no response. Candidates: `https://www.ysl.com/en-us/pr/joe-over-the-knee-boots-in-smooth-leather-843730AAE901000.html`, `https://www.fwrd.com/product-saint-laurent-joe-25-over-the-knee-boot-in-black/SLAU-MZ207/` ($4,500 in search results) |
| 2026-01-04 | Variety Creative Impact Awards brunch, Palm Springs | Saint Laurent Tribute Platform Sandals | no colour or material stated; ysl.com blocked |
| 2026-01-03 | Palm Springs International Film Festival Film Awards | Andrea Wazen Demi Pump, 105 mm | no colour stated; andreawazen.com answered 429 |
| 2025-11 | All's Fair promo tour, New York | Thom Browne "Thom Solo Ankle Curve Boot", black nappa leather | thombrowne.com answered 429 |
| 2025-11 | Give Her FlowHERS Awards Gala | Marc Jacobs Runway Kiki Multi Buckle Boots, black | marcjacobs.com 403 |
| 2025-10-22 | All's Fair London premiere | Sebastian Milano Karen pumps, black textured patent, 95 mm gold heel | sebastianmilano.com answered 429 |
| 2025-09 | One Battle After Another press tour | Fendi Arco boots, "eel green" | fendi.com gave no response. A second FN caption calls this "spotted out on Sept. 22, 2025, in New York City", so it may be a street sighting |
| 2025-09-08 | One Battle After Another LA premiere | Marc Jacobs Kiki Platform Boots, green | marcjacobs.com 403; search found only a sold resale pair |
| 2025-06 | Straw New York screening | Schiaparelli Trompe-l'œil Toe Mules, black satin with gold toes | no USD store |
| 2025-05 | Straw promotion, New York | Maison Margiela x Christian Louboutin Xrismarteen 100 mm boots, black nappa | Louboutin blocked; not looked up further |
| 2025-05-05 | Met Gala 2025 | Marc Jacobs Kiki boots, black and red leather | FN calls them custom |
| 2025-04-01 | CinemaCon, Las Vegas | Amina Muaddi Fiona Mirror Stiletto Tall Boots, electric blue | aminamuaddi.com answered 429; search found only a sold-out silver pair at Moda Operandi |
| 2025-02-27 | Essence Black Women in Hollywood | Tom Ford Padlock sandals, "gold-accented" | heel height and colour not stated (85 and 105 exist) |

Also left out:
- **Caesars Superdome press conference (Jun 5 2026):** Satoshi Nakamoto x OTW by Vans Era 95 "Lucky Charms" in black. Resale only, and two versions exist (Lucky Charm and Round Lucky Charm).
- **Clive Davis Pre-Grammy Gala (Jan 31 2026):** Tamara Ralph Autumn/Winter 2025/26 couture corset and skirt (Marie Claire). Nothing to buy.
- **TIME100 Next (Oct 30 2025):** the AOL copy of Harper's Bazaar names "earrings from Nikos Koulis and rings from Type jewelry" with no models.
- **NY press day in Schiaparelli pantaboots (Feb 25 2026, W):** no models, no USD store.
- **Chanel Tribeca dinner, Chanel couture show (Jul 7 2026):** Chanel shoes, not sold online.
- **GQ Bowl Thom Browne show (Feb 6 2026):** FN names "Thom John spectator platform heels"; left out as on Dec 13 (her children attended), and thombrowne.com is blocked.

I found no fashion coverage of any appearance after the July 20 screening except the Nov 21 Las Vegas Grand Prix.

## Hosts that blocked or failed (no further requests sent after the refusal)

- **403:** us.christianlouboutin.com, harrods.com, ysl.com, selfridges.com, neimanmarcus.com, marcjacobs.com
- **429:** andreawazen.com, sebastianmilano.com, thombrowne.com, aminamuaddi.com
- **Connection dropped:** fwrd.com (twice), fendi.com (once, not retried)
- **Search tool refuses these domains:** elle.com, vogue.com
- **Opened without trouble:** yahoo.com, aol.com, marieclaire.com, wmagazine.com, aquazzura.com, us.renecaovilla.com, nike.com, daccori.com, us.burberry.com, tomfordfashion.com, balenciaga.com and bottegaveneta.com (search pages only)

Not used as sources: yournextshoes.com, Tom & Lorenzo, Reality Tea, TheFashionSpot, pulse.bot, mabumbe.com (several of these name the same shoes; none was opened or copied).
