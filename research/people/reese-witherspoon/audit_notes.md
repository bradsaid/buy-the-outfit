# Reese Witherspoon: audit notes (2026-12-12)

Verdicts: 4 keep, 9 fix, 2 unchecked, 0 drop, 0 unlink (15 pieces). None of the pieces had a store link, and I added none (see "Store links" below).

## What I read
WebFetch worked on every page below. To get exact wording I also fetched each one with curl using our User-Agent (`FindTheLook-static-build/1.0`). All returned HTTP 200.
- W Magazine, "Breaking Down the Style of Big Little Lies with Costume Designer Alix Friedberg" (Emilia Petrarca, Mar 19, 2017).
- CinemaBlend, "Reese Witherspoon's 5 Best Fashion Moments On Big Little Lies" (Gina Carbone, Jun 21, 2019). For the trivia-night look it reports what Friedberg told EW (Dec 15, 2017), and it links that EW article.
  - I also looked at its trivia-night photo (futurecdn image). It shows a white shirt, a teal sleep mask with gold trim and pink tassel earrings.
- Bustle, Big Little Lies season 2 costumes (Marie Lodi, Jul 3, 2019).
- Bustle, "Sophie de Rakoff On Reese Witherspoon's Legally Blonde Bunny Lingerie" (Alyssa Lapid, Oct 11, 2023, updated Feb 20, 2024).
  - I also looked at its Legally Blonde photo, which shows the pink bunny costume.
- W Magazine, "How The Morning Show's Costume Designers Dress the Most Stylish Workaholics on TV" (Carolyn Twersky Winkler, Oct 24, 2023).
- The Zoe Report, "How The Morning Show Is Shifting Perception On The Drab Corporate Suit" (Kathy Lee, Dec 17, 2023).
- In place of Vogue, which I couldn't open (these aren't copies of it):
  - Elite Daily, "Elle's Costume Designers On The Legally Blonde Red Bag Easter Egg" (Dylan Kickham, interview by Alyssa Lapid, Jul 1, 2026).
  - The Zoe Report, Elle Woods outfits (Danielle Naer, May 20, 2020).

## What blocked me
- **Vogue** (legally-blonde#1.0, #2.0, #2.1): WebFetch refused www.vogue.com ("unable to fetch"). Vogue isn't on the known-blocked list, but I treated this the way we treat Harper's Bazaar and didn't try curl or any copy.
  - #1.0 and #2.0 are rebased on Elite Daily and TZR.
  - #2.1 (the Birkin) has no other source, so it is unchecked.
  - De Rakoff's line about "the scarf that was tied on the bag" couldn't be checked. The scarf is now out of the scene.
- **Entertainment Weekly**: WebFetch refused ew.com. That article holds Friedberg's own words on the trivia-night costume, so the three trivia-night pieces rest on CinemaBlend's paraphrase of it.
- **Harper's Bazaar** (the-morning-show#13.0): this is a known block, so I didn't open it or a syndicated copy. I tried two other sources for the Frame leather jeans, and both blocked us:
  - The Messenger: HTTP 403 to WebFetch, which I didn't retry.
  - Gold Derby: its de Rakoff and Elle articles redirect to tollbit.goldderby.com (a bot paywall), which I didn't follow.
  - Search found no other outlet naming Frame leather jeans for Bradley.

## Problems a reader would notice, and other notes
- **No look in this batch has a piece people can buy.** Every piece is custom, vintage, unchecked, or a brand with no product name (Dolce & Gabbana "floral dress", David Koma "two-piece set", DVF "print dress", Tiffany "heart-toggle necklace", Bottega "woven-leather handbag").
  - Under the current rules ("a look is worth recording only if at least one of its pieces can be bought now", and custom pieces only to complete such a look), all 11 looks would be left off. That call is yours. I judged accuracy only, as asked.
- **Store links.** I added no product_url. None of the opened sources names a product that is still sold.
  - TZR's "Tiffany heart-toggle necklace" sounds like Tiffany's Return to Tiffany Heart Tag Toggle Necklace, but the source doesn't name that product, and matching it myself would break the rule.
  - CinemaBlend's store links (Yoox, Farfetch, Nordstrom) are for other Big Little Lies looks, and several of its IDs cite WornOnTV and ShopYourTV. I used none of them.
- **Notes that misquote their sources.** These don't change the verdicts, but the item notes should be corrected:
  - big-little-lies#0.0: the brief's note is right that the writer named the brand. The W Magazine piece is a Q&A with Friedberg, but the Dolce & Gabbana line is Petrarca's own narration.
  - big-little-lies#2.0: the note puts "The hot pink pants Witherspoon wears are vintage" in Friedberg's mouth. It is Bustle's sentence, reporting what she said.
  - the-morning-show#9.0: the note credits the David Koma line to de Rakoff. In W Magazine it is the writer's narration, so I downgraded the status to identified.
  - the-morning-show#10.0: the note says the suit was "made with creative director Emily Smith". Bustle doesn't mention Smith. W Magazine says de Rakoff and Smith designed "a slate of suits", including "a burgundy suit".
- **Scenes.**
  - the-morning-show#9.0 says "pale-blue". W Magazine says "light-blue".
  - the-morning-show#12.0 says "Anchoring". W Magazine only says the camel jacket is among pieces "peppered throughout the season".
  - the-morning-show#14.0 describes the dress rather than a scene. Bustle places it in the Season 2 episode "where Bradley gets outed as gay", without an episode number. A scene like "The episode where Bradley is outed" would be more accurate. I didn't make this a fix because nothing in the scene is wrong.
- **Names.**
  - legally-blonde#0.0: "satin" applies only to the "pink satin bunny ears" in Bustle.
  - big-little-lies#1.0: "Men's-style" isn't in the source. CinemaBlend says "shirt dress" and "reworked Céline piece".
- **Status of legally-blonde#1.0.** It was "vintage", but no opened source names the model or says it is no longer made. I set it to "identified". Elite Daily's quoted designer, Sara Byblow, costumes the Elle prequel (with de Rakoff), not the 2001 film.
- **legally-blonde#2.0 color.** I set the color to null because TZR gives none. If Vogue can be read later, its "silver" can come back.
- **Brands.**
  - The sources write "Lafayette 148". I left the brand as "Lafayette 148 New York" because lafayette148ny.com refuses us and I couldn't check how the brand writes it.
  - "Céline" keeps the accent, as in the source and as the label was written in 2017.
- **Cross-checks.**
  - W Magazine's season 3 piece puts Stella's Lafayette 148 purple suit in episode eight. That matches TZR's "episode nine and eight ... respectively", which confirms the navy suit is episode nine.
  - CinemaBlend also calls the S1E1 first-day-of-school dress a "rose print brocade dress" by Dolce & Gabbana. That fits W Magazine's "floral", but I didn't use it, because CinemaBlend doesn't say where that identification came from.
