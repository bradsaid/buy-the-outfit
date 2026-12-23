# Brand "worn by / seen on" pages — Dec 22, 2026

Output: `research/brand-pages-dec22.json` — 25 appearances, 21 people, 29 pieces, 25 with a product_url I opened and saw priced in US dollars. `node scripts/check-research.js research/brand-pages-dec22.json`: 0 errors, 8 warnings (the same piece worn by two people; no colour on unlinked extras).

## Sources used (all the brand's own site)

| Brand page | Recorded |
|---|---|
| otiumberg.com/blogs/journal/spotted-on | Nicola Coughlan, Monica Barbaro, Simone Ashley (2), Rosamund Pike, Sadie Sink, Olivia Wilde, Britt Lower, Jodie Comer, Keira Knightley (2) |
| tacori.com/in-the-press | Olivia Rodrigo, Miley Cyrus |
| blog.lagos.com/press/ | Barry Keoghan |
| vrai.com/spotted | Emma Stone, Emma Watson, Reese Witherspoon |
| alexisbittar.com/pages/in-the-press | Tyla, Anne Hathaway, Meghan Markle, Selena Gomez |
| ireneneuwirth.com/blogs/diary (individual "Worn by" posts) | Awkwafina (2), Maude Apatow (2) |

Product pages were opened on otiumberg.com/en-us, tacori.com, lagos.com, vrai.com, alexisbittar.com and ireneneuwirth.com; prices are from those pages (USD).

## Doubtful — look at these before publishing

- **Dates not on the source page.** Otiumberg dates come from the month in the brand's image file names. Tacori gives no dates: Olivia Rodrigo's (2026-01-31) is from a web search for the UMG showcase; Miley Cyrus's (2026-01) is inferred from the entry's position among January 2026 entries. Alexis Bittar gives only a year or nothing: Tyla (Met Gala 2024 = 2024-05-06), Meghan Markle (**2022-02 is my inference** that "NAACP Awards" means the February 2022 Image Awards; the page does not say the year), Anne Hathaway (2026-04, from a search: New York screening April 13; there was also a London screening, and the brand does not say which), Selena Gomez (year only, "2026"). Simone Ashley's Paris Fashion Week entry is year only ("2026"). Wimbledon 2025 men's final is 2025-07; Lagos is "GQ – March 2026".
- **Anne Hathaway, Alexis Bittar clutch.** The brand's text says "Rose Gold Crystal Curve Clutch" but its card links to the page "Crystal Curve Clutch- Champagne". I recorded the linked product with colour Champagne. Drop it if that mismatch is not acceptable.
- **Nicola Coughlan, Otiumberg.** Text says "our Double Ear Cuffs"; the card links to the sterling silver Pavé Double Ear Cuff, which I recorded (same treatment as Jessie Buckley's earlier entries). The text itself does not say "pavé" or the metal.
- **Sadie Sink, Otiumberg.** Card has no product link; the text says "silver Pavé Double Ear Cuff", matched by name and metal to the sterling silver Pavé Double Ear Cuff page.
- **Olivia Wilde, Taormina 2025.** The site already has "Taormina Film Festival photocall" on 2025-06-13. Otiumberg only says "Taormina Film Festival" (photo dated June 2025), so I can't tell whether it is the same look; recorded as its own 2025-06 appearance to be merged or kept by a person.
- **Wimbledon (Jodie Comer, Keira Knightley).** A sports event, recorded as kind "event". Drop both if that is outside "public appearances".
- **Tacori variants.** Olivia Rodrigo's Allure studs: the text says white gold but not the diamond size (0.5–1.5 ct options, from $2,190), so price is null and photo is false. The linked page is the lab-grown version of the stud (the brand's own link). Miley Cyrus's hoops: text says "Stilla Hoop Pear Diamond Earrings in 18K White Gold"; the page is titled "Medium Hoop Pear Diamond Earrings"; $6,390 is the 18kt white gold variant.
- **VRAI.** Product pages load, but the variant id the page reports differs from the id in the brand's link for the Emma Stone necklace (name, cut and metal match). Emma Stone's "Dome Studs" are kept without a link (candidate_url only): the linked page is "Large Dome Stud" and the text gives no size.
- **Lagos.** The text says "an Anthem diamond bracelet"; the entry's "Shop Anthem" link is the Sterling Silver Curb Link Diamond Bracelet, 12mm ($8,800 size 7, $8,900 size 8). The black diamond signet ring has no link and was left out.
- **Irene Neuwirth.** Only the catalogue pieces are recorded; the one-of-a-kind pieces and unlinked pieces in the same posts were left out (Awkwafina's "Classic Large Labradorite Ring" links to a page called medium-classic-ring, which I did not open).

## Strong leads I could not finish (store stopped answering)

**Mateo New York** (mateonewyork.com answered 429 on a search, so no product page was opened). The brand's home page and /pages/celebrity state, with product links:
- Halle Bailey — "14kt Gold Barely Blush Earrings and 14kt Gold Water Droplet Bracelet to the Project Pit's Maternal Health Summit ... August 16th, 2025" → /products/14kt-gold-barely-blush-earring
- Joey King — "Brilliant Pink Topaz and Baroque Pearl Earrings to the Miu Miu Show during Paris Fashion Week" → /products/14kt-brilliant-pink-topaz-and-baroque-pearl-drop-earrings
- Kate Hudson — "East West Green Amethyst Ring ... Academy's Governors Awards ... 17th November 2025" → /products/14kt-asscher-cut-green-amethyst-ring
- Sydney Sweeney — "Rose Quartz East West Ring to the US Premiere of her film Christy at the 33rd Annual Hamptons International Film Festival on October 4th, 2025" (no link on the page)
A person opening those three product pages could add three looks.

**Irene Neuwirth** (429 after about 25 pages). Unread "Worn by" posts for roster people: worn-by-taylor-swift-1, worn-by-kerry-washington, worn-by-alicia-silverstone, worn-by-julia-roberts-1, worn-by-sydney-sweeney-5 and -6; diary pages 11 onward unread. Reese Witherspoon (June 2026, The Tonight Show Starring Jimmy Fallon): "Petite Classic Pink Multi Mixed Cuff" → /products/petite-classic-mixed-cuff was the page that returned 429, so not recorded.

**Otiumberg** (429 after 10 pages). Not recorded because the product page was not opened or the metal is not stated:
- Keira Knightley — London Fashion Week Feb 2026 and Wimbledon July 2026, Concero Ear Cuff
- Jodie Comer — GQ Heroes July 2025, Chaos Ear Cuff (metal not stated; gold page is /products/chaos-gold-ear-cuff, $220)
- Gwyneth Paltrow — Marty Supreme press conference, Boule Stud Earrings
- Phoebe Dynevor — BAFTA EE Rising Star nominations (text says 2024, image file says January 2023), Mini Graduated Hoops
- Ella Bright — Off Campus press, Wave Earrings (metal not stated)
- Simone Ashley — Watches and Wonders, Geneva, Pebble Earrings

## Left out, and why

- **Tacori**: Janelle James (Actor Awards, "a Tacori Dahlia bracelet"; featured link is the $58,190 Multi Petal Diamond Bracelet in yellow gold, but the text names neither) and Gwyneth Paltrow (AFI Awards, "Dahlia Collection") — text does not name the product. Sydney Sweeney (text and featured link disagree). Jenna Ortega (entry text is about someone else). Jennifer Lopez (Milan sighting, no event). Sabrina Carpenter, Eva Longoria, Chlöe Bailey (one-of-a-kind or unnamed pieces). Selena Gomez's hoops are already on the site.
- **VRAI**: Taylor Swift at the Poor Things premiere (home page: "Solitaire Studs and Linked Tennis Earrings") — carat size and metal not stated; candidates: /jewelry/earrings/solitaire-diamond-studs/round-brilliant-yellow-gold-31200453558365 and /jewelry/earring/linked-tennis-earring/round-brilliant-white-gold-40849225416797 ($3,220). Hailey Bieber (Super Bowl, size not stated), Shakira (magazine cover), Jennifer Lopez (collection only).
- **Roberto Coin** (us.robertocoin.com/blogs/stories): Dakota Johnson at the Verity premiere — both linked Cobra pieces are out of stock ($55,000 necklace, $7,800 hoops). Scarlett Johansson (Jurassic World Rebirth Seoul premiere) and Dakota Johnson (Karlovy Vary) — described pieces, no product named. Nicole Kidman's Lioness premiere and Dakota's SNL are already on the site.
- **Irene Neuwirth**: Jennifer Garner (The Five Star Weekend premiere), Sandra Bullock (Practical Magic 2 promotion), Katie Holmes (American Image Awards), Leighton Meester (SXSW premiere of Basic), Awkwafina (Academy Museum Gala), Maude Apatow (W Magazine Best Performances Party) — all one-of-a-kind pieces. Carey Mulligan — magazine cover.
- **National Jeweler**: Taylor Swift in Dana Rebecca Designs hoops at a Chiefs game (Piece of the Week) — left out as a partner's game; Margot Robbie's Cece signet ring is custom.
- **Alexis Bittar**: Chlöe Bailey (GQ Party 2023, links only to a collection), Teyana Taylor (campaign), Karlie Kloss, Hailey Bieber, Tracee Ellis Ross, Beyoncé, Zoë Kravitz (no event or a magazine).
- **Pages that name people and products but no event** (not usable under the event rule): Suzanne Kalan celebrity-press, Jennifer Meyer press, Walters Faith press, Almasika press, Anabela Chan "World of AC", Jade Trau, Tyler Ellis "Spotted" and home page (its Red Carpet section gives events but links only to collections, with no colour), Maria Tash celebrity blog (name, date and "featured products" only), J.Lani, Yvonne Léon (euro store), Ariel Gordon, Jemma Wynne, Bonheur, Pasquale Bruni, Laura Lombardi (music videos and magazines), JW Pei (names only), Marion Parke (2017–2019 image captions).
- **No roster names or no such page found**: Missoma "Spotted On" (content loads by script), Strathberry, DeMellier, Aupen, Cuyana, Larroudé, Schutz, Sarah Flint, Paris Texas, Femme LA, Black Suede Studio, Stephanie Gottlieb, Ring Concierge, Emily P. Wheeler, Briony Raymond, Lele Sadoughi, Ettika, 8 Other Reasons, Agmes, Lié Studio, Retrouvaí, Sethi Couture, Boochier, Jennifer Zeuner, Mejuri, Aurate, Sophie Buhai, Gabriel & Co. (script-loaded), Simon G. and Angara (only McKenna Grace, already recorded).

## Hosts that blocked (no further requests sent)

403: monicavinader.com, stuartweitzman.com, samedelman.com, kwiat.com, hueb.com, zoechicco.com, dorsey.com, brilliantearth.com, grownbrilliance.com, kurtgeiger.us, pandora.net, swarovski.com.
429: jenniferfisherjewelry.com (first request), mateonewyork.com (4th request), otiumberg.com (11th request), ireneneuwirth.com (about the 25th request).
Connection dropped twice: danarebecca.com.

## Allowlist

No new outlet needed; every source is the brand's own site.
