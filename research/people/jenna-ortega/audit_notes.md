# Jenna Ortega audit notes (2026-12-12)

Verdicts: 5 keep, 1 fix, 1 unchecked, 0 unlink, 0 drop.

## What I read (all opened successfully)
- Refinery29 US, Irina Grechko, "Beetlejuice Beetlejuice" costumes (last updated Sept 13, 2024). I read it through WebFetch, then with curl and our User-Agent to get the exact wording; it returned 200.
- Refinery29 UK, Frances Solá-Santiago, Wednesday outfits (last updated Dec 9, 2022). Read with WebFetch and curl (200). Its "Alaïa fall 2021 dress" link points to a vogue.com runway slideshow, not a store. I did not open it.
- PEOPLE via Yahoo UK, Hedy Phillips, Dec 23, 2022. This is PEOPLE's own syndicated copy. Read with WebFetch and curl (200).
- Netflix Tudum article, Anne Cohen, Nov 23, 2022 ("jenna-ortega-wednesday-costumes-colleen-atwood").
- Netflix Tudum video page with transcript, "wednesday-season-2-costumes-deep-dive-colleen-atwood", Sept 5, 2025.
- Netflix Tudum feature, Stephan Lee, Sept 8, 2025 ("costumes-locations-sets-wednesday-season-2"). This places the gala in Episode 7.
- Coveteur, Marie Lodi, Sept 4, 2025. Read with WebFetch and curl (200).
- Awards Focus, Ben Lei, June 10, 2026. Read with WebFetch and curl (200).
- Cultured, Sophie Lee, Sept 6, 2024: nothing on Astrid's costumes.
- I tried an AOL page ("Costuming an icon...") and got a 404.

## What blocked me
- InStyle refuses us (402). I did not open the Yahoo AU copy of the InStyle article cited for beetlejuice-beetlejuice#1.0, so that piece is **unchecked**.
- I did not try vogue.sg (Vogue Singapore, "beetlejuice-sequel-costumes"). It came up in search with Atwood quotes about an "old daisy print", but Vogue is on our do-not-open list. If the operator rules that vogue.sg is fine to open, it may settle #1.0.
- CNN's Beetlejuice costumes story and WWD's "How Jenna Ortega's 'Wednesday' Dress Was Hacked..." (on PressReader) appeared in searches. I did not open either: CNN returns 451 and WWD is paywalled.
- No new 403 or 429 from any site.

## Per-piece detail and problems a reader would notice
- **beetlejuice-beetlejuice#0.0 (Marie Curie gown): keep.** Refinery29 has the silver gown with a high neck and full skirt, the "radiation vibe", and Atwood's Japanese metal-and-nylon fabric. The note's claim about InStyle ("like it might be radioactive") is unverified because InStyle blocks us.
- **beetlejuice-beetlejuice#1.0 (date with Jeremy): unchecked.** The note blends two different things:
  - The date dress, which InStyle describes as a chiffon frock with small sunflowers.
  - Refinery29's "daisy-print dress with a plaid shirt tied around the waist", worn in a scene alongside Lydia's plaid pinafore. Refinery29 never mentions Jeremy or a date.

  So the Refinery29 quote ("a really old fabric I've been carrying around forever") is about the daisy-print dress, and may not be the date dress at all. Also, "Small-floral" is not the source's wording. Going by a search snippet of the InStyle copy (not opened), it says "chiffon fabric covered in small sunflowers". If this piece is ever re-sourced, the name should use that source's own words.
- **wednesday#0.0 (Alaïa, Rave'N dance): fix color to "Black and brown tie-dye".** Atwood told PEOPLE the dress "was also tie-dyed black and brown, which made it not so prim." Everything else holds:
  - Refinery29 gives "episode 4", "school dance" and "Alaïa fall 2021 dress".
  - PEOPLE gives Bond Street and the modifications to the top "because of the scale of the ruffles and to make it move more for choreography".

  The note's IndieWire claim was not checked. I found no listing selling the dress new, so "vintage" (no longer made) stands; replica costumes and fan-ID pages don't count. Refinery29 calls it "the school dance", not "Rave'N". The Rave'N name comes from the show itself and is fine as the scene name.
- **wednesday#1.0 (S1 uniform): keep.** The color comes from Tudum ("gray-and-black"), not from the PEOPLE piece cited as the source. The source_note should credit Tudum for the color.
- **wednesday#2.0 (S2 uniform stripes): keep.** Awards Focus says "hand-screened" and "We actually print them ourselves". Coveteur says "hand-printed 'milligram by milligram'". Both support the name.
- **wednesday#3.0 (Adidas tearaway pants): keep, no link.** The pants are named in Coveteur's own text, with no model or color. The note says "Sutherland is quoted on the snap-open sides", but Coveteur actually quotes Sutherland that "you could unbutton them to show off Wednesday's striped socks and chunky boots". The note should use the source's words, since snaps aren't mentioned. A search for the exact Adidas model found nothing from an outlet.
- **wednesday#4.0 (Venetian gala, S2E7): keep.**
  - The Tudum video gives the sheer eye mask, the "really thin silk bobinette" and "on the principals, we made our own clothes".
  - Coveteur gives "full-on panniers". The name's "pannier skirt" is close to Coveteur's wording ("these skirt silhouettes").
  - No source gives a color.
  - The sources disagree on how many gala costumes were made: about 200 (Sutherland to Awards Focus) versus close to 400 (Atwood in the Tudum video). This doesn't affect the item.

## Wider point for the operator
Under the current rules, custom pieces are recorded only to complete a look that has a buyable piece. None of these seven looks has a buyable piece:
- Five items are custom.
- One is vintage.
- One is the Adidas pants, with no model or color named.

As accuracy checks they pass (apart from the items noted above). Whether these looks belong on the site at all is a separate call.
