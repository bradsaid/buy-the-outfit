# Alexa Demie: off-screen fill notes (Dec 22, 2026)

Output: `off_screen_dec22.json` has 1 appearance and 2 new pieces, both with a product_url I opened (anitako.com, US dollars, in stock). Checker: 0 errors, 2 warnings ("no color" on both, on purpose).

## Recorded

**2026-04-07, Euphoria season 3 Los Angeles premiere** (this appearance is already on the site with the Louboutin Erozee and the Bob Mackie gown; these two pieces are additions to it, not a new look).

- Source: Harper's Bazaar, Joel Calfee, Apr 8, 2026, read in Yahoo's copy: https://www.yahoo.com/entertainment/celebrity/articles/alexa-demie-vintage-bob-mackie-172811884.html
- Sentence: "To accessorize her look, Demie turned to Anita Ko for a pair of diamond-encrusted claw earrings and a baguette choker." A caption adds: "The Euphoria star accessorized her look with jewelry from Anita Ko."
- In that sentence "claw earrings" links to https://www.anitako.com/products/diamond-tear-drop-earrings?variant=31305558687877 and "baguette choker" links to https://www.anitako.com/products/large-baguette-diamond-choker?variant=42907187904755 (both through a redirectingat.com affiliate redirect; these are the decoded targets as the fetch tool reported them). Recorded in name_in_link.
- Pages opened Dec 22 with our User-Agent (HTTP 200 both):
  - DIAMOND CLAW EARRINGS, "18k gold pave diamond claw earrings 1.72cts diamonds #AKDCLAW", $13,400.00 USD, InStock, in white, yellow and rose gold.
  - LARGE BAGUETTE DIAMOND CHOKER, "18k gold large baguette diamond choker 13.42cts baguette diamonds 16" in length", $68,425.00 USD, InStock, in white, yellow and rose gold.

## Doubts to look at before publishing

1. **Metal.** Bazaar's links carry variant ids that are the Yellow Gold option on both pages, but the article text names no metal, and Hello! described her jewelry that night as "silver jewelry". So product_url is the plain product page (no variant), color is null and `"photo": false`. A person should look at the premiere photos; if it is white gold, the links stay as they are and a white-gold photo could be used.
2. **How the copy was found.** The AOL copy of this story (in the Dec 13 notes) is a 404. The search tool refused harpersbazaar.com as a domain filter (the site doesn't allow the crawler), so I never requested the Bazaar page itself. The Yahoo copy then came up in an ordinary web search. If that counts as "going looking for a copy", drop both pieces.
3. **Link decoding.** I read the link targets through the fetch tool's summary of the Yahoo page, not from raw HTML. Worth a click-through in a browser on the two anchors.
4. **Price.** A $68,425 choker is "buyable" only in the literal sense.

## Useful for the piece already on the site (not recorded here)

- The same Bazaar story says: "She also wore a pair of shiny black patent-leather pumps." No brand is named there. Hola! names the Louboutin Erozee without a colour. Together they support the black patent Erozee page that is held as candidate_url, but no single source states both, and us.christianlouboutin.com answered 403 on Dec 13, so I did not open it and did not change anything.

## Looked for and left out

- **2026-10-17 Academy Museum Gala:** custom Chanel. No allowlisted source names shoes or jewelry. StarStyle (fan ID site) says Aquazzura sandals; a search for Demie with Aquazzura on any outlet found nothing. Not used.
- **2026-10-05 Chanel Spring/Summer 2027 show:** theFashionSpot (Yahoo copy) says "custom Chanel skirt suit", "white slingback pumps from the brand" and a burgundy Chanel clutch "As noted by Celeb Style Radar" (an Instagram ID account, so not its own identification). No model named.
- **2026-07-07 Chanel couture show:** nothing new. A Yahoo story by Catherine Kallon is a Red Carpet Fashion Awards copy (banned), and its second look is a hotel exit (private). Not used.
- **2026-04-07 after-party:** still only Reality Tea for the Chanel look number and Anita Ko jewelry. Not used.
- **"Alexa Demie's Bold High Slit Dress Comes With Massive Cutouts & YSL Mules"** (theFashionSpot via Yahoo, Apr 28, 2026): this is on screen, Maddy Perez in Euphoria season 3 in Saint Laurent Babylone 90 leather mules. Out of scope here; it may be useful for the on-screen page: https://www.yahoo.com/entertainment/celebrity/articles/alexa-demie-bold-high-slit-084448633.html . Its identification seems to rest on a tweet from an outfit account (@FashFwrdFiles), so check before using.
- **Nov–Dec 2026 and 2025:** no public appearance found. No Footwear News coverage of her in the window turned up in search. Anita Ko's own site has no page naming her.

## Blocked or refused

- harpersbazaar.com: refused by the search tool as a domain (crawler not allowed). No request sent to the site.
- AOL copy `alexa-demie-vintage-bob-mackie-172811679`: 404 (page gone).
- Not tried (known blocks): WWD, Footwear News, InStyle, THR, theFashionSpot, Fashionista, us.christianlouboutin.com. Amazon never requested.
