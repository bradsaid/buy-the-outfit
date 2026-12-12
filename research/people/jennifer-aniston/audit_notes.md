# Jennifer Aniston: audit notes (2026-12-12)

Verdicts: 3 keep, 4 fix, 8 unchecked, 0 drop, 0 unlink (15 pieces).

## What I read
- The Zoe Report, "jennifer-aniston-favorite-rachel-green-outfit" (Angela Melero, Oct 25, 2019, updated Feb 20, 2024). WebFetch worked.
- Netflix Tudum, Murder Mystery 2 sherwani/lehenga article (John DiLillo, Mar 31, 2023). WebFetch worked.
- Bustle, Debra McGuire interview (Alyssa Lapid, Oct 31, 2023). WebFetch worked.
- Marie Claire, Valentino gown replica (Rachel Burchfield, Oct 18, 2023). WebFetch cut the article off after the headline, so I fetched it with curl using our User-Agent (`FindTheLook-static-build/1.0`). It returned HTTP 200.
- WorldTempus, "The watches of The Morning Show" (David Chokron, Nov 30, 2021). WebFetch worked.
- Opened in place of the blocked sources, never as copies of them:
  - TIME+TIDE, "Jennifer Aniston has a far better watch collection than you do" (D.C. Hannay, Aug 20, 2022).
  - TIME+TIDE, Alpine Eagle article (Zach Blass, Oct 17, 2021).
  - W Magazine, Morning Show costume designers interview (Carolyn Twersky Winkler, Oct 24, 2023).
  - ET Online, red jumpsuit on set (Jan 22, 2019).
- Chopard US product page 295363-5001 (Alpine Eagle 41, 18K ethical rose gold, Aletsch blue dial, $83,800 in Dec 2026). I opened it only to see whether a link was possible; I didn't add one (see below).

## What blocked me
- **The Hollywood Reporter**: the article 307-redirects to tollbit.hollywoodreporter.com, which returned HTTP 402 Payment Required. That is a paywall for bots. I didn't try curl, a cached copy, or the mirror of the article that showed up in search results. All five pieces that rest on THR are unchecked except #0.0, which other watch outlets support.
- **Harper's Bazaar**: WebFetch refused the domain ("unable to fetch from www.harpersbazaar.com"). I treated that as a block and didn't try curl or a syndicated copy (an AOL copy showed up in search). This affects #4.0, #5.0 and #6.0. W Magazine supports #4.0 only.
- **The Knot**: HTTP 403. I didn't retry. I couldn't find the original Racked (June 2017) interview. The AOL copy of a PureWow piece quoting it returned 404. This affects friends #1.0 and #2.0.

## Problems a reader would notice
- **friends#0.0**: the name says "jacquard" and "with a high slit", but TZR says neither. TZR says strapless, embroidered, midi-length, with a "delicate floral print". The name also carries a research note ("bought at the London boutique Idol").
  - The item note says McGuire told Bustle the same thing. Bustle actually says the dress "was made by a company in London that no longer exists". It doesn't name Idol or say it was bought there.
  - I didn't open Nylon.
- **friends#1.0**: the name "Bridesmaid dress, bought at Neiman Marcus" has a note stuck in it. It should be just "Bridesmaid dress".
  - The episode may be off. Monica and Chandler's wedding is the two-part S7E23/E24, and the ceremony happens in Part 2 (S7E24). Check which episode shows Rachel in the bridesmaid dress before publishing "S7E23".
- **murder-mystery-2#0.0**: "(custom)" sits in the name even though the status already says custom. The scene says "in India", but Tudum's article text never says where the wedding takes place; only its page title says "Indian Wedding".
- **the-morning-show#0.0**: the two outlets name the watch differently. WorldTempus calls it "L.U.C Quattro Regulateur" and TIME+TIDE calls it "43mm L.U.C Regulator with GMT". Both seem to mean Chopard's 43mm rose-gold Quattro-movement regulator, so I kept the item's name.
  - Neither outlet ties the watch to S1E1 specifically. WorldTempus says "throughout season 1".
  - Only THR (blocked) has the Hallworth/Chopard quotes that would justify "confirmed". If someone can read THR, the status could go back to confirmed.
  - I found no current chopard.com page for the L.U.C Regulator, so there's no link.
- **the-morning-show#1.0 / #1.1**: ET Online (Jan 2019) shows a strapless red jumpsuit worn while filming but gives no brand. The Valentino FW18 attribution, the red XPS strap and the S1E3 awards scene all rest on THR alone.
- **the-morning-show#2.0 / #2.1**: the episode isn't given (the old note says so too). The only other places naming these pieces are WornOnTV pages, which we can't use. If THR stays unreadable these should probably be dropped.
- **the-morning-show#3.0 (Alpine Eagle)**: I didn't add a store link.
  - WorldTempus says only "all-rose-gold Alpine Eagle", with no size or dial.
  - TIME+TIDE (2022) says "41mm ... in rose gold with blue dial". But its own 2021 article admits the 41mm call comes from "pixelated close-ups" suggesting a date window, after an Instagram spot (@dimepiece.co). No brand or production confirmation is given.
  - Chopard's 295363-5001 (Alpine Eagle 41, ethical rose gold, blue dial) is the likely match. Linking it would mean matching the watch to a product ourselves, so I left it out. The operator can decide.
- **the-morning-show#4.0**: W Magazine supports "a strapless Khaite jumpsuit" in season 3, but as the writer's narration, so the status is identified.
  - The look's title, "A strapless evening jumpsuit": "evening" isn't in W.
  - Bustle's "strapless cape jumpsuit ... to an awards evening" names no brand, so it can't be linked to Khaite.
- **the-morning-show#5.0**: W says only "an Alexander McQueen look ... hidden behind a podium". "Pantsuit" needs Harper's Bazaar.
- **the-morning-show#6.0**: going by the item note, McGuire's line ("when Alex wears a Saint Laurent turtleneck with anything") is a general remark with no scene or episode. Even if Harper's Bazaar opens, this is a weak look.
- **the-morning-show#8.0**: Marie Claire misspells the costume designer as "Debra Maguire" and calls her "one of The Morning Show's costume designers". Our source_note spelling (McGuire) is correct.
  - The name is accurate but long. A cleaner version would be "One-shoulder gown with a dramatic slit", with the remake story left to the summary.

## Rule note
None of these 15 pieces has a store link. Several are custom or vintage: the Friends yellow dress, both bridesmaid dresses, the Manish Malhotra lehenga, the Valentino FW18 jumpsuit and the Valentino gala gown. Under the current rule, a look is recorded only if at least one of its pieces can be bought now, so these looks would not qualify as they stand. That is a policy call for the operator. I didn't change any verdict because of it.
