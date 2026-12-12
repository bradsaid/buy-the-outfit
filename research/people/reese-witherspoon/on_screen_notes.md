# Reese Witherspoon on-screen notes (2026-12-12)

**Result: 0 new looks, 0 pieces.** No usable source names a new Bradley Jackson, Madeline Mackenzie or Elle Woods piece that has a live product page I could open. `on_screen.json` holds only The Morning Show title record, copied from step 1. Its network is "Apple TV+" to match the site.

I used all 12 web searches, then stopped as the run's limits say.

## The Morning Show (Bradley Jackson)

### Season 4 (2025): Lafayette 148 x The Morning Show capsule
This was the only real lead, and it fails on both counts: I found no openable source that ties a sold piece to Bradley, and no openable store page for one.

**What I could confirm:**
- **The brand's own YouTube video** ("As Seen In 'The Morning Show' | The Lafayette 148 Capsule Collection", Lafayette 148 New York channel, Sept 8, 2025). I read the description with curl and our User-Agent. It calls the capsule "inspired by custom looks worn on-screen by characters Bradley Jackson, Mia Jordan, Stella Bak and Celine Dumont" in season 4.
  - It names no pieces.
  - The capsule pieces are "inspired by" custom costumes. So even a capsule piece in the right color may not be the exact garment Bradley wore. Worth deciding before any capsule piece goes on the site.

**What I couldn't use:**
- **Which pieces were Bradley's.** Search snippets say the Bradley pieces were "a wool-and-silk crepe black dress with dropped hem flare, and a classic double-breasted tailored suit in seasonal ink color". That text appears to come from a trade report dated Sept 8, 2025, probably WWD. I didn't open it, so it isn't a source.
  - The only other places naming these pieces are lafayette148ny.com (which refuses us), its subdomains atelierdirect. and outlet.lafayette148ny.com/themorningshow (same site, not opened), and Femestella.
  - Femestella's "where to get Bradley's outfits" guides were treated as a fan-ID site in step 1, so I didn't open them.
- **Store pages.** I found three store listings tied to the show, and none would open.
  - **Neiman Marcus:** search results show a "Lafayette 148 New York x The Morning Show Double-Breasted Pick Stitch Blazer" listed at $1,698.
    - Its category page returned **HTTP 403** to WebFetch, so I didn't try it with any other tool.
    - The listing names the show, not the character. Calling it Bradley's ink suit would be my own match, so it isn't recorded even as a lead.
  - **Mitchell Stores** (shop.mitchellstores.com): search results show a "Warren Blue Ink Stretch Wool Pleated Wide Leg Pant" labeled "as seen in 'The Morning Show'".
    - WebFetch came back empty. Curl with our User-Agent got an **Incapsula bot challenge**, so I stopped there.
    - The listing doesn't name a character either.
  - **Bergdorf Goodman:** said to stock the capsule (from the same trade-report snippet). Searches found only a brand category page, no capsule product page, so I didn't open it.
- **Stylight and Beyond Style:** these aggregators repeat the Neiman Marcus blazer listing. They aren't stores or sources, so I didn't use them.
- **Search results (not opened, not used):** wornontv.net returned many season 4 Bradley IDs. The search tool's summaries echoed some of them. Under the rules I took nothing from them.

**Lead for the operator:** if lafayette148ny.com ever lets us in, or a credible outlet we can read names Bradley's capsule pieces by product name, the double-breasted ink suit and the black flare-hem dress are the pieces to check. Check that Neiman Marcus or Bergdorf still sells them.

### Season 3 (2023)
- **Marie Claire Australia**, "'Morning Wars' Costume Designers Reveal Their Favourite Season 3 Looks", Sept 27, 2023 (Chanelle Mansour). Read with curl, our User-Agent, HTTP 200. Sophie de Rakoff names:
  - **"the David Koma ice blue suit that she wears in the first episode"**: already on the site as the S3E1 David Koma two-piece set. No product name, and it's a 2023 piece.
  - **The Lafayette 148 custom burgundy suit**: "in episode seven she's got a burgundy suit with a burgundy shirt underneath". It's custom and already on the site.
    - **Useful for the audit:** this is a designer-quoted source for **episode 7**. The site's entry gives season 3 only.
  - **Matching gold chain link necklaces** on Alex and Bradley: no brand named.
  - **"Shop" section:** its Lafayette 148 pieces (a Nouveau Crepe collarless jacket and Dalton pant) are a shopping module, not identifications. Not used.
- **Re-read for anything new (all curl, our User-Agent, 200):**
  - W Magazine (Oct 24, 2023)
  - The Zoe Report suiting piece (Dec 17, 2023)
  - Bustle de Rakoff interview (Oct 2023)

  Every Bradley piece they name is already on the site: the David Koma set, the custom Lafayette 148 suits and camel jacket, and the season 2 DVF dress. None is sold now.
- **Americana Manhasset**, "Lafayette 148 x The Morning Show" (WebFetch): a short retailer post about the season 3 made-to-order suiting program. It names no product, color or price, and no Reese. The program was 2023 made-to-order and isn't a live product.

### Set sighting (July 30, 2024)
- **Marie Claire**, Julia Gray, Jul 31, 2024. WebFetch cut it short, so I re-read it with curl and our User-Agent (200).
- **What it names:** "a black Saint Laurent medium quilted leather shoulder bag" with light-wash wide-leg jeans and a navy blazer.
- **Why it's out:**
  - The writer says "It's unclear whether the outfit is a Witherspoon original or belongs to her Morning Show character Bradley Jackson", so it isn't a sourced costume.
  - "Medium quilted leather shoulder bag" isn't a product name, and matching it to a Saint Laurent model would be my own match.
  - Product cards on the page are lookalikes.

### Not opened
- **Yahoo copies of "How to Dress Like Bradley and Stella From 'The Morning Show'"** (yahoo.com/lifestyle and sg.style.yahoo.com) and **"'The Morning Show' Uses Some of Jennifer Aniston's Personal Wardrobe for Season Three"** (AOL/Yahoo).
  - The publisher isn't shown in search results and may be Harper's Bazaar, so I skipped them.
  - Snippets suggest they cover the season 3 made-to-order suits ($898 flared pants to $1,798 peak lapel blazer, 2023), which aren't live products.
- **Hollywood Reporter season 4 interviews:** on the refused list.
- **Backstage** season 1 costume piece: on the refused list.

## Big Little Lies
- **The Zoe Report, Angela Melero, July 8, 2019** (WebFetch): Madeline's navy floral blouse in season 2 episode 5 is by Maje.
  - The article gives no product name.
  - It says "Witherspoon's exact top is no longer available as it's from a past collection". Not buyable, so not recorded.
- No other Big Little Lies check, as the run's limits say.

## Legally Blonde
- Skipped as instructed. Nothing in the step 1 or audit sources names a product that is still sold.
  - The Tiffany heart-toggle necklace has no product name in any source we can read.
  - Matching it to a current Tiffany product would be my own match.

## Blocks this run
- **Neiman Marcus:** HTTP 403 to WebFetch (category page). New block. I didn't try it with any other tool.
- **Mitchell Stores** (shop.mitchellstores.com): Incapsula bot challenge to curl with our User-Agent, and empty to WebFetch. Treated as a refusal.
- **Not opened, per the standing list:** lafayette148ny.com (and its subdomains), WWD, Hollywood Reporter, Harper's Bazaar and possible syndicated copies, Backstage.
- **Opened fine:** Marie Claire US and AU (curl, our User-Agent, 200), W, The Zoe Report, Bustle (curl, 200), Americana Manhasset and The Zoe Report BLL article (WebFetch), YouTube (curl, 200).

## Doubtful / for the operator
- **Capsule pieces may not be the worn pieces.** The capsule is described as "inspired by" custom on-screen looks. If the operator later finds a store page for a capsule piece, decide whether that counts as "the exact piece" before recording it.
- **A rerun could pay off.** Season 5 (the final season) is due in 2027. A rerun after it airs, when costume press comes out, may turn up buyable Bradley pieces.
