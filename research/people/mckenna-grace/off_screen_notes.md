# Mckenna Grace: off-screen notes (step 3)

Researched 2026-12-12. Output: `off_screen.json`, with 8 appearances and 15 pieces.

- **Status:** 12 identified, 3 vintage.
- **Links:** 7 pieces have a `product_url`. None has `alt_urls`; I found no second US store carrying the exact pieces.
- **Checker:** `node scripts/check-research.js` reports 0 errors and 2 warnings. Both warnings say "nothing in this appearance can be bought", and both are explained below.
- **Quotes:** each `source_quote` was checked by script as a verbatim substring of the saved page text.
- **Allowlist:** I added **tatlerasia.com** to `data/source-allowlist.json`. It is Tatler's Asian edition and writes its own identifications. It is used for one piece (Asta Resort).

## Please review: Yahoo copies of Footwear News stories

wwd.com (which now hosts Footwear News) refuses bots with a 402 pay gateway, so I did not open it.

General topic searches, such as "Mckenna Grace wore dress heels outfit 2026 press tour", returned Yahoo syndications of several Footwear News stories. I did not search for copies of WWD stories by headline or by site. The brief allows a Yahoo copy that turns up this way, with `original_publisher` recorded.

These Yahoo copies are the source for 8 pieces, 5 of them linked:

- Betsey Johnson Briar pumps (linked)
- Aldo Carah heels and Silvaax bag (both linked)
- Betsey Johnson spring 2011 dress
- Gucci dress
- Larroudé x Nicolò B. Nana sandal (linked)
- Miu Miu sandals
- Oscar de la Renta tote

**If you'd rather not use syndicated copies of a site that refuses us, drop those items.** That would leave the Today and Madison Square Park looks with nothing buyable, plus the Oct 23 look.

## Sources used (all opened)

- **Marie Claire:**
  - F1 Las Vegas 2026 roundup (Nov 23, 2026). The full body loaded with our User-Agent.
  - F1 Miami 2026 roundup (May 2026).
  - Molly Dickson press-tour interview, which covers custom and couture looks only.
  - Socks/Mary Janes trend piece and Aurate collab piece, which name no pieces for her.
- **CinemaBlend:**
  - Annie's Ibiza dinner look (Nov 11, 2026).
  - Today show / Rue dress (Oct 27).
  - Sydney pink gown (Oct 14).
  - Macy's parade (Nov 29).
  - A September roundup.
- **Yahoo (Footwear News):**
  - Gucci + Larroudé (Oct 25)
  - Aldo Carah (Oct 27)
  - Betsey Johnson Briar (Oct 26)
  - Miu Miu platforms (Oct 10)
  - Sergio Rossi, London 2024 (Mar 21, 2024)
- **AOL (Page Six):** "scavenger hunt of Hunger Games nods" (Oct 30, 2026).
- **AOL (Parade):** Oscars 2026.
- **Tatler Asia:** press-tour style roundup (Oct 22, 2026).
- **Hello!:**
  - "Famous child star…" (Nov 25, 2026).
  - Women in Entertainment backless dress (Dec 3, 2026).
- **Bustle:**
  - Stylist interview.
  - Sydney Vera Wang Easter egg.
  - Mockingjay dress.
- **E! News:** UK premiere gallery.
- **Elite Daily:** Dickson interview.
- **Who What Wear:**
  - Ghostbusters premiere, 2024.
  - Oscars references.
  - F1 Las Vegas recap, which doesn't name her pieces.
- **Store pages opened:**
  - larroude.com (Nana, $450 USD)
  - aldoshoes.com (Carah $140 with sale price $119.98; Silvaax $70 with sale price $54.98)
  - betseyjohnson.com (Briar Pink Multi, $129)
  - anniesibiza.com (Spiritus Dress: £1,295 by default, and $1,990 USD with `?currency=USD`)
  - astaresort.com (Maya Long Sleeve Belted Dress – Butter Sequin, $320)
  - cultgaia.com (Yudi Knit Dress – Pasture, $488)
  - belafuori.com (Gilded Flora Midi Dress, $1,248)
  - oscardelarenta.com (Mini Poppy: red, white and blue only, no yellow)
  - us.sergiorossi.com (search only)

## Sites that blocked us

- **wwd.com:** 402 pay gateway, per the step-1 note. Not tried.
- **thefashionspot.com:** 403 in step 1. Not tried.
  - Yahoo copies of two TFS stories came up in general searches: the Asta Resort look and the Valentino London look. **I did not use them as sources.**
- **revolve.com and fwrd.com:** our client gets a connection reset (HTTP/2 INTERNAL_ERROR). The Helsa link is `unchecked_blocked`.
- **katespade.com:** 403. The Loop Glazed Crossbody link is `unchecked_blocked`.
- **miumiu.com:** connection refused, so I couldn't find the exact Miu Miu sandal page.
- **helsastudio.com:** TLS handshake failure. It may not be Helsa's site; Helsa appears to be sold only through Revolve and FWRD.
- **aol.com/articles/mckenna-grace-fully-sheer-d-103720315.html:** 404.

## Doubts and judgment calls

- **Helsa Little Teacup Dress (F1 Las Vegas):**
  - Marie Claire's text doesn't state the color. "Black" comes from the Revolve page, which lists the style only "in Black", and from step 1's WWD snippet.
  - No price was recorded: Revolve's price was only in the article's product card, and there is no brand-run store.
  - The date is month only ("race weekend in November 2026"). Step 1 called it a Raising Cane's party, but only WWD says so, so I named it from Marie Claire.
- **Annie's Ibiza (Los Angeles dinner, 2026-11-10):**
  - CinemaBlend's text links "Annie's Ibiza" to the Spiritus Dress page and gives its exact USD price ($1,990). It doesn't name the model, so under the strict name rule the link is in `candidate_url` and the piece is unlinked.
  - **This is the strongest candidate to restore.** The checker's "nothing can be bought" warning goes away once it's linked.
  - The date is derived: the article ran Wednesday Nov 11 and says "on Tuesday".
  - Other outlets (The Blast, not allowlisted) call this CULTURED's "Artists on Artists" dinner. I didn't confirm that from an allowed source, so the event is named generically.
  - The store defaults to GBP but serves USD with `?currency=USD`.
- **Asta Resort (Oct 9 street style):**
  - Tatler names only "micro minidress" and also calls it "tweed".
  - Footwear News calls it "a form-fitting long sleeve light yellow belted dress by Astra Resort".
  - The `candidate_url` (Maya Long Sleeve Belted Dress – Butter Sequin) is my own match, based on FN's "long sleeve … belted" wording. Asta describes that dress as a sequin-flecked knit, so check it by eye.
  - Date: FN's caption says Oct 8, but its text says "Friday night". Oct 9, 2026 was a Friday, and a fan post embedded by TFS is dated Oct 9. I used 2026-10-09.
  - The Miu Miu "Platform Leather Sandals" (white, 25mm platform, 110mm heel) are unlinked because miumiu.com refused us. The Oscar de la Renta tote is unlinked because no yellow Mini Poppy is on the US site.
  - This look keeps its "nothing can be bought" warning.
- **Kate Spade Loop Glazed Crossbody (both Miami looks):**
  - The link is the KN333 "Loop Glazed Crossbody" page, which matches the name in Marie Claire's text. It is set to `"photo": false` because I couldn't open the page to see which color it shows. Search snippets list Market Purple, and possibly Lavender.
  - Marie Claire's product card linked a different style code (KN343 ULF). Search results title that page "Loop Suede Crossbody" in Purple Agate.
  - Check in a browser which one is the light purple bag. The same bag appears in both Miami appearances, on purpose.
- **Miami qualifying-race look:**
  - The date is month only (2026-05). The event is the Qualifying Race event, so it was probably May 2, but no source I opened states the day.
  - The white vest crop top, asymmetrical skirt and chunky sandals have no brand, so I didn't record them.
- **Three Oct 26 outfits:** Today show (morning), Madison Square Park (Aldo, FN says "Monday" in a story published Tue Oct 27), and the La Fuori look below. All are dated Oct 26 by their sources.
- **Vintage pieces:**
  - The Today show Betsey Johnson minidress: CinemaBlend says vintage, and FN says Betsey Johnson 2015 runway.
  - The Betsey Johnson spring 2011 dress.
  - The archival Gucci sequin midi dress.
  - All are recorded with `product_url` null.

## Left out, and why

- **La Fuori look, NYC, 2026-10-26:**
  - Hello! says only "a floral-embellished dress by La Fuori". It gives no color and no model.
  - Reality Tea, a gossip site that isn't allowlisted, names the Gilded Flora Midi Dress ($1,248, belafuori.com/products/gilded-flora-midi-dress, live). It also names a Nicole Rose hummingbird pendant, a Pandora necklace and Aquazzura Tell Me 85 sandals.
  - I removed this look because its only allowed source names no buyable model. Restore it if a credible outlet names the dress.
- **Custom, couture or archival only (nothing buyable found in an openable source):**
  - Paris Panem exhibition (vintage Monique Lhuillier)
  - Miu Miu SS27 show: her outfit is not described in anything I could open
  - Sydney photocall: House of Gilles gown, no product found; houseofgilles.com isn't a searchable store
  - Sydney premiere (custom Vera Wang HAUTE)
  - Academy Museum Gala (Mônot)
  - Newport Beach (Nicole + Felicia)
  - UK screening (ALmée Couture)
  - BBC One Show (archival McQueen)
  - Archival Chloé and archival Gucci FW2016 ruffle looks (Page Six)
  - Berlin (custom Cong Tri)
  - Madrid (Miss Sohee couture)
  - LA fan event (bespoke Elisabetta Franchi). Its Aldo Thalie sandals are named only by WWD.
  - SiriusXM (vintage Givenchy). Its Danielle Frankel Eve pumps are named only by WWD.
  - NYC premiere (custom Pamella Roland and Claudia Marin wings). Simon G. jewelry is named only by WWD.
  - Oscars 2026 (custom Vera Wang). The jewelry is not identified.
- **Brands only on WWD or TFS, no openable source:**
  - Aldo Thalie at F1 Las Vegas
  - Today show Judith Leiber butterfly bag
  - LoveShackFancy Cedra at the Atlanta Film Festival (2026-04-25)
  - Miu Miu SS27 show shoes
- **"Mariposa" mini look (Tatler Asia):**
  - Tatler names lilac Sophia Webster Vanessa sandals and Nicole Rose Jewelry, but no event or date.
  - Reality Tea credits the dress to Clio Peppiatt. No lilac Vanessa is on sale that I could find.
- **Valentino London look:** the only source is a TFS story on Yahoo. The hand-painted Valentino Spike bag looks like a runway piece.
- **THR Women in Entertainment, 2026-12-02 (red backless mini), Macy's parade (white look), parade rehearsal, Nov 15 street style:** no brands from allowed sources. Entertainment Now credits Raquelle Pedraza for the parade dress, but it isn't allowlisted.
- **Ghostbusters: Frozen Empire, 2024:**
  - NYC premiere: Who What Wear names Marchesa, Gray & Davis and Aquazzura, with no models.
  - London photocall (2024-03-21): FN names Sergio Rossi "Twenty Buckle Black Pumps" (style B07401). The style isn't on the US Sergio Rossi site, so **it's sold out / gone**, and the rest of that look has no brands.
- **Regretting You (2025) and Five Nights at Freddy's 2 (2025-12-02):** brand credits come only from Popbela, CelebMafia, yournextshoes or myfacehunter, none of which is allowed.
- **Atlanta Film Festival:** see above. TFS only, and the Reality Tea copy isn't allowlisted.
