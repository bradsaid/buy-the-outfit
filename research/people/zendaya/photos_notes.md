# Zendaya: photo notes (photo step)

Researched 2026-12-12. I placed 5 of the 40 pieces in `photos.json`: the Tory Sport polo and skirt (toryburch.com), the Cartier Trinity necklace and LOVE Unlimited bracelet (cartier.com), and the Bulgari Serpenti Viper (bulgari.com, but see the size caveat in its note). Our `--try` check printed "ok" for all five links.

**Script behaviour I found:**
- Every Shopify boutique I tried returned HTTP 429 to our script: peels, khaite.com, youmustcreate.com, Flatspot, Maple, Couverture & The Garbstore, Eugene Choo, Bernard, Nubian, Daily Mia and Ekseption. Shopify-only pieces won't work through the script.
- coach.com serves an Akamai bot check.
- toryburch.com, cartier.com, bulgari.com, loewe.com and net-a-porter.com all read fine.

## Found, but left out of photos.json on purpose

- **Christian Louboutin, So Kate pumps, Black (Madrid premiere, 2026-06-15):** Net-a-Porter's So Kate 120 leather pump is black smooth leather at $795, with IT 34 and 34.5 in stock. Our script read it (ok): https://www.net-a-porter.com/en-us/shop/product/christian-louboutin/so-kate-120-leather-pumps/210639440247
  - I left it out because `import-research.js` matches repairs by brand and name only. A repair for "So Kate pumps" would also attach this black pump to the white So Kate pair from Amsterdam.
  - Add this link to the Madrid item by hand.

## Pieces I couldn't place

- **Adidas, Tennis dress (Challengers):** not searched. It's a film costume with no style name or code. Town & Country's "Tennis Y-Dress" is a shop-the-look suggestion, not the costume.
- **Loewe, 'I Told Ya' T-shirt, Grey marl:** Loewe sold the 2024 capsule only on loewe.com and in its boutiques. Town & Country gives the codes H526Y22XB6 and XB7. I searched loewe.com, Selfridges, Mytheresa and SSENSE and found no current listing.
- **Juicy Couture, Velour zip-up hoodie, Fuchsia:** not searched. No source names a style, and Town & Country's link is a regal-blue Classic hoodie, not her color.
- **Loewe, Blue jacquard dress:** not searched. It has no style name and was costume work by Jonathan Anderson.
- **Adidas, Superstar:** the code on file is EG4958 (Cloud White / Core Black).
  - adidas.com/us returned 403, and the adidas.com.au and .co.nz pages show our script no product photo (FAIL).
  - Feature (a refusing store) and Solefeed list it as sold out, and JD Sports US returns 404.
  - Search found no Nordstrom, Zappos or Foot Locker page for this code.
- **Loewe, Cotton shirt dress knotted at the waist:** not searched, because it has no style name.
- **Chanel, Espadrilles:** Town & Country names "Espadrilles – Lambskin Beige & Black" (G29762). Chanel sells them only on chanel.com and in its boutiques. No other store carries them.
- **Loewe, Flamenco tote:** an archived copy of the Net-a-Porter listing on file (May 2024) shows tan calf, designer color Warm Desert, at $3,150. That is Loewe's Large Flamenco clutch in nappa calfskin, A411FL1X18-2586.
  - loewe.com's US, EU and international pages for -2586 are now 404.
  - Mytheresa's Warm Desert page (p01219338) showed our script no photo (FAIL), and Ekseption returned 429.
  - Harrods' "Large Flamenco Purse" is a different model.
  - Net-a-Porter still sells the large tote, but only in black (1647597336970716), so it's not her color.
- **Saint Michael, 'Angel of Death' hoodie:** no product goes by that name. Feature sells a Saint Michael "Angel Hoodie" in black, green and navy, but no source ties one of them to the episode.
- **Converse, Sneakers (S3E3):** not searched, because no source gives a model or color.
- **Hanes, Oversized hoodie, Burgundy:** not searched. It's a generic Hanes hoodie with no style name.
- **Peels, Z Jacket, Navy:** a Fall 2021 piece. Search found no stockist besides peels.nyc, which returns 429.
- **Saint Michael x Shermer Academy, Safari Jacket, Multi:** style SM-YS8-0000-C42 (SS24).
  - Nubian Tokyo and Daily Mia carry it, but both returned 429 to our script.
  - Farfetch and Cettire listings appear only through aggregators (BeyondStyle, Reversible), and Grailed is resale.
  - MR PORTER, SSENSE and END have no listing.
- **Aliétte, Zee Dress, Pewter:** only alietteny.com sells it. Moda Operandi has a different Aliétte chiffon dress, which is sold out.
- **6397, Fine-knit sweater, Chartreuse green:** not searched, because the exact style isn't confirmed.
- **The Great, The Slouch Sweatshirt, True navy:** Revolve, Shopbop and Nordstrom list other Slouch colors (Washed White, Campfire, Lilac Blossom, Heather Buttercup), but not True Navy. Shopbop's plain Slouch page (1582914555) is gone.
- **6397, Gathered Skirt, Black:** Maison Rogue lists a 6397 "Gathered Skirt Black" in mercerized cotton, which doesn't match the nylon on file. It's a Shopify store, so our script would get a 429 anyway. SSENSE, La Garçonne, Shopbop and Net-a-Porter don't carry it.
- **YMC, Boxy sweater, Black:** not searched, because it has no style name.
- **YMC, Deadbeat Trouser, Black:** the END code on file is Q4CZC-01 (97% organic cotton, 3% elastane).
  - youmustcreate.com (q4czc01), Couverture & The Garbstore, Eugene Choo, Bernard, Flatspot and Maple all returned 429.
  - SSENSE's page (18595471) now redirects to its YMC page, and Liberty returns 410.
- **Ralph Lauren, Pointed Leather Ballet Flat:** 0079581070 is the black Polo Ralph Lauren flat.
  - ralphlauren.com returned 307, and its .global, .eu, .it and .com.au pages returned 403.
  - Nordstrom, Bloomingdale's, Zappos and Macy's carry only Lauren Ralph Lauren flats.
- **MHL x Mizuno, Quarter-zip, Acid green:** margarethowell.co.uk lists the Mizuno half-zip only in black and teak, and END lists other MHL quarter-zips. No acid-green MHL x Mizuno turned up anywhere.
- **Jenny Yoo, Lawrence Gown, Ivory:** style 2921B.
  - Anthropologie (a refusing store) lists a Jenny by Jenny Yoo Lawrence.
  - Lovely Bride shows the gown for salon appointments only and doesn't sell it online.
  - Stillwhite is resale.
- **Le Silla, Pointed stilettos:** not searched, because no source gives a model or color.
- **Coach, Red collared shirt / Black trousers / Leather tie (Shanghai):** coach.com sells Fall 2026, but it serves our script an Akamai bot check. No source names the styles, so there's nothing to match at other stores.
- **Christian Louboutin, Miss Z 120mm Patent Leather Pumps, Bianco:** ref. 1250916W302.
  - Only Louboutin's own sites list it in Bianco.
  - Nordstrom's Miss Z page (8263281) showed our script no photo (FAIL), and Neiman Marcus returned 403.
  - Mytheresa's white Miss Z is the 100mm version, and Harrods and Brown Thomas list black only.
- **Conner Ives, Suit with collared silk trim:** not searched. It's a runway or custom piece.
- **Khaite, Miles Loafer 35, Black:** LuisaViaRoma (a refusing store) is the only stockist I found.
  - khaite.com returned 429.
  - Net-a-Porter, Harrods and Mytheresa list the Miles only in suede colors.
  - Selfridges' Khaite flats page no longer lists the Miles.
- **Louis Vuitton, Tailcoat:** not searched. It's Cruise 2027 runway Look 3, with no product listing.
- **Christian Louboutin, So Kate pumps, White (Amsterdam):** Louboutin sells a Bianco patent So Kate (3130694W222), but eu.christianlouboutin.com returned 403. Net-a-Porter, Mytheresa and Harrods list black or nude only, and no source gives her pair's material.
- **Christian Cowan, Strapless corseted dress with fringe:** not searched. It's a Fall 2026 runway piece.
- **Stéfère, Diamond Sapphire Long Line Earrings:** only Marissa Collections sells them. Search found no other stockist.
- **Louis Vuitton, Pointed-collar button-down and bubble-hem skirt:** not searched. It's a runway two-piece with no product listing.
