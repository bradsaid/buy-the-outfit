# Alexa Demie: off-screen notes (step 3)

Researched 2026-12-13, newest first, from now back to 2024-01. Output: `off_screen.json` has 1 appearance and 2 pieces: 1 "identified" (linked) and 1 "vintage" (no link).
- 1 piece has a product_url: the Christian Louboutin Erozee shoes at the Euphoria season 3 LA premiere. It has `"photo": false` (no colour named) and is `unchecked_blocked` (Louboutin's US site answered our script with 403).
- No piece has alt_urls.

`node scripts/check-research.js research/people/alexa-demie/off_screen.json`: 0 errors, 1 warning ("no color" on the Erozee: no source gives one).

Both source_quotes were checked by script against the text of the page they came from (fetched with our User-Agent).

Overall: from 2024-01 to now she made only six public appearances I could find, five of them in 2026 and four of them Chanel. No talk shows, press days, street style or daytime events turned up: her Euphoria season 3 press was print interviews (THR cover, i-D zine) and premiere-carpet video (Extra). Every Chanel look is either custom, couture or ready-to-wear named only by house and season, and no allowlisted source names a product, so none can be linked. The one buyable piece is the premiere shoes.

## Appearance recorded

| Date | Appearance | Pieces | Link |
|---|---|---|---|
| 2026-04-07 | Euphoria season 3 Los Angeles premiere, TCL Chinese Theatre | Christian Louboutin Erozee shoes; vintage Bob Mackie chevron-striped gown | Erozee: product_url (Louboutin US, black patent page, photo off, unchecked_blocked). Gown: none (vintage) |

### 2026-04-07, Euphoria season 3 LA premiere
- **Shoes: Hola! US (Spanish edition), 2026-04-08**, "Zendaya se roba todos los reflectores en el estreno de 'Euphoria'". Photo caption: "Alexa Demie viste 'vintage' Bob Mackie y zapatos Erozee de Christian Louboutin."
  - It's a caption under a Getty photo, in Hola's own words, not a shop box. No fan account is cited.
  - The Erozee is sold only as a 100 mm pump (one heel height), in black patent, Palio red laminated calf, metallic leather and satin. Hola names no colour or material, so the item has color null and `"photo": false`. The link is Louboutin's US black patent page (1260293B439), the house's core version, which the site already links for Selena Gomez. **A person should check her shoes against the premiere photos and, if they aren't black patent, swap in the right US variant page** (the US Palio page and Net-a-Porter's US metallic-leather page both appeared in search results: https://us.christianlouboutin.com/us_en/erozee-palio-lin-palio-12602947222.html and https://www.net-a-porter.com/en-us/shop/product/christian-louboutin/erozee-100-metallic-leather-pumps/46376663162951198).
  - us.christianlouboutin.com returned 403 to our User-Agent on one request; no further requests. So no price: the only US price I saw ($1,195) was for the Palio colour in a search summary, not the page linked.
  - Non-credible sites seen only in search (Stylectory, Reality Tea) also say Louboutin, and describe black pointed-toe pumps. Not used.
- **Gown: Hello! Fashion, 2026-04-08** (Tania Leslau): "the 35-year-old actress delved into the sequinned Bob Mackie vault, slipping into a silver, gold and black chevron-striped gown featuring a strapless silhouette … and a plunging bust". Its caption says "archival Bob Mackie"; the gown was worn by Bette Midler in Vanity Fair, 1991. The Zoe Report ("black-and-white striped vintage Bob Mackie creation"), Hola! and RUSSH agree. Status vintage, no link.
- **Date:** Hello says "on Wednesday", but the Getty captions in The Zoe Report say April 07, 2026, a Tuesday, matching step 1. Used 2026-04-07.
- **Jewelry: not recorded.** Stylectory (outfit-ID site, not opened) and search summaries credit Anita Ko (a baguette diamond choker and claw earrings). No allowlisted source I found names them: Hello says only "silver jewelry". A search for "Demie" with "Anita Ko" on any outlet found nothing.
- **Stylist:** Stylectory credits Brynn Jones Saban (assisted by Serena Morris) and Aralda Vintage for the gown. Not from a credible source, so not used.

## Appearances left out, and why

**2026**
- **2026-10-17, 6th Academy Museum Gala, LA:** custom Chanel. The Zoe Report: "a custom pale blue feathery gown by the French house"; W's caption: "In Chanel."; Tatler Asia: "a pale mint-blue custom Chanel gown with delicate feather appliqués". No shoes, jewelry or bag named by any source I opened (Bustle's gala roundup doesn't mention her). Nothing buyable.
- **2026-10-05, Chanel Spring/Summer 2027 show, Paris:** W (Natalie Michie, 2026-10-05): "her quilted skirt set", "hot pink separates" with Chanel's diamond quilting in a lacquered finish, burgundy piping on the coat and "pearly pumps" with burgundy tips. The Zoe Report: "an iridescent quilted skirt suit and two-tone heels". Who What Wear's SS27 review lists her only as "Pictured: Alexa Demie". No collection, look number or product named; Chanel ready-to-wear isn't sold online. Nothing linkable.
- **2026-07-07, Chanel Haute Couture Fall/Winter 2026/27 show, Paris:** W (2026-07-07): "a slinky black halter-neck dress" with a "floral bedazzled brooch", "dangling silver earrings" and "dark shades"; "the look is entirely Chanel". The Zoe Report ("a plunging black dress"), Hola! (name only) and Nylon ("Alexa Demie at Chanel") add nothing. No product named. Not buyable.
- **2026-04-07, Euphoria season 3 premiere after-party (Chateau Marmont per Reality Tea):** RUSSH (2026-04-09): "a whimsical Chanel gown direct from the Chanel Autumn Winter 2026 runway". Reality Tea (not allowlisted, seen in search only) calls it Look 70 of Chanel FW26 ready-to-wear, a sheer peach lace dress, with Anita Ko jewelry. No allowlisted source gives the look number or a product, and Chanel doesn't sell it online. Not recorded. RUSSH's photo is an Instagram embed from @glamfromvenus, which looks like a fan account.

**2025:** no public appearance found. A March 2025 Euphoria set sighting in vintage Jean Paul Gaultier FW95 from Aralda Vintage (NetflixJunkie, not credible; and filming, not an appearance) was left out.

**2024**
- **March 2024, Madonna's Celebration Tour, Kia Forum, Inglewood (onstage guest):** CinemaBlend (2024-03-10) describes only a sheer dress; no brand is named anywhere I looked. Left out.
- **Fantasmas (HBO, June 2024):** no premiere or press appearance by her found.

**Before 2024 (outside the window):** 2022 Euphoria S2 premiere (custom Balenciaga), 2022 FYC (vintage Norman Norell), 2022 BAFTA after-party (Alaïa SS22), 2022 Balenciaga shows, 2023 Krystal Paniagua knit set (W, from Instagram).

## Sources used
- Hola! US Spanish edition (caption, shoes): https://www.hola.com/us-es/moda/20260408894445/zendaya-sydney-sweeney-jacob-elordi-looks-premiere-euphoria/
- Hello! Fashion (gown): https://www.hellomagazine.com/hfm/fashion-trends/894291/alexa-demie-bob-mackie-gown-euphoria-premiere/
- Checked, nothing usable for a link: W (SS27, couture, Academy Museum Gala), The Zoe Report (SS27 front row, couture front row, gala, premiere, her 2022 outfit roundup), RUSSH, Hola! (Bob Mackie story; couture front row), Who What Wear (SS27 review), Marie Claire (Blazy-era Chanel celebrity looks: no mention), Nylon (couture front row), Bustle and Tatler Asia (gala), IBTimes UK, CinemaBlend (Madonna tour).

## Blocked, refused or not opened
- **us.christianlouboutin.com: 403** on the Erozee page (one request). Not requested again.
- **AOL "alexa-demie-vintage-bob-mackie-172811679":** 404 (page gone). Not a block.
- **Not opened (not allowlisted or not credible), seen in search only:** Reality Tea (and its AOL copy "Alexa Demie's Strapless Bob Mackie Gown's Train Couldn't Be More Dramatic"), Stylectory, Hypebae, Fiction Horizon, Comic Basics, NetflixJunkie, Bored Panda, Tribune.com.pk, Eastern Eye, El-Balad, Remezcla, Highsnobiety, fashionmagazine.com, Arab News, Popbela, t2online, Mega Asia, Numéro, bdnews24, vogue.ph.
- **AOL "We Lost Another Baddie" story:** about her appearance, not her clothes; not opened.
- **Known blocks not tried:** WWD/Footwear News, InStyle, THR, theFashionSpot, Fashionista. Vogue, ELLE, Harper's Bazaar, People and Glamour were not fetched.
- Amazon: never requested.

## Doubts
- **Erozee colour:** the link is the black patent page with no photo. The colour is unconfirmed by any credible source.
- **IBTimes UK (2026-04-09)** says she wore "a sleek, minimalist gown by Ashi Studio" to the premiere. Every other outlet says vintage Bob Mackie, and Zendaya wore Ashi Studio that night; IBTimes looks wrong and wasn't used.
- If more off-screen material is wanted for her, the 2019–2023 era is far richer but outside this brief's window.
