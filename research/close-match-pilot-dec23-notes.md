# Close-match pilot, Dec 23 2026: notes

Result: 17 pieces, 1 strong match, 1 fair match, 15 with no honest close match.
Nothing was published or written under data/. Both matches are on Zappos.

## Matches proposed

- Zendaya, Louboutin So Kate (black patent) -> Steve Madden Dynasty, Black Patent, $129, Zappos. STRONG.
  Page opened; structured data says InStock, $129.00 USD; Add to Bag present; sizes 7.5, 8, 10 in stock
  (6, 6.5, 7, 8.5, 9, 9.5 out). Page text: "pointed toe pump featuring a sleek stiletto heel", heel 4 1/4 in.
  I looked at the product photo: glossy black patent, sharp point, thin stiletto, low-cut vamp.
  Differences: lower heel than a So Kate, no red sole. Stock is thin (3 sizes).
- Dakota Johnson, Khaite Ryden velvet pant (black) -> Lauren Ralph Lauren Stretch Velvet Straight Pants,
  Black Velvet, $175.50 (sale; list $195), Zappos. FAIR.
  InStock, Add to Bag present, but only sizes 10 and 12 left. Straight leg, stretch velvet, 33 in inseam.
  Differences: belt loops, zip fly, front and back pockets; other stores describe the Ryden as a darted,
  pocketless, back-zip pant in a high-rise slim/straight leg. I did not open khaite.com (on the no-request
  list), so the Ryden's cut comes from search-result descriptions by Saks/Nordstrom/Elyse Walker, which
  disagree between "slim" and "straight". The sale price and two remaining sizes mean this link may go stale soon.

## Things to know about the two matches

- Zappos product photos are served from m.media-amazon.com (Zappos is Amazon-owned). The image_source URLs
  are therefore on an Amazon image host, although no amazon.com page was opened or proposed. I downloaded
  those photos (about 10 small files) to look at the products. If the owner wants no Amazon-hosted URL in the
  data at all, drop image_source for these two.
- Zappos is not on the list of stores with affiliate programmes applied to; it was the only shoe/clothing
  store that answered reliably.

## Stores that blocked or failed (no further requests sent after the refusal)

- 429: stevemadden.com, ninewest.com, us.princesspolly.com, goodamerican.com, shop.mango.com
- 403: samedelman.com, macys.com, aritzia.com, freepeople.com, bloomingdales.com, thereformation.com,
  anthropologie.com, lulus.com (two 404s on guessed search URLs, then 403 on a product page), houseofcb.com
- Bot check (JavaScript challenge page with HTTP 200): nordstrom.com
- Dropped/timeouts: revolve.com (twice, stopped), asos.com (once; not retried)
- "Site Offline" page: saksoff5th.com
- Pages load but search results are built in the browser, so nothing readable: dsw.com, madewell.com,
  bananarepublic.gap.com, quince.com, skims.com (one request each, not pursued)
- Worked: zappos.com, abercrombie.com, jcrew.com
- Modaoperandi returned a brand listing rather than the Zimmermann top's page.

Rate note: Zappos got about 22 requests over roughly 25 minutes. Once, a background batch and a follow-up
batch overlapped for about a minute, so Zappos briefly saw around three requests in a minute instead of two.
No refusal followed.

## Considered and rejected

- Zimmermann Valiant draped leather top (chocolate): an ASOS Curve "leather-look drape high-neck asymmetric
  top in chocolate" appeared in search, but ASOS timed out and the source says nothing about neckline or
  sleeves, so I could not have called it close anyway. Michael Stars Violetta Drape Neck Top is not leather-look.
- Zimmermann Valiant draped leather flare (chocolate): Joe's Jeans Vegan Leather Hi Honey Bootcut, Dark
  Chocolate, $196.20: five-pocket jean styling, bootcut not flare. Commando faux-leather pieces in
  Espresso/Cocoa were wide-leg or cropped-flare leggings. KUT coated flares are coated denim.
- Andrea Wazen Loulou Platform 140 (black satin): Jessica Simpson Telxia (platform and ankle strap, but a
  flared block heel, material not stated as satin, no crystal buckle); Steve Madden Bougie (black satin with
  rhinestone buckle, but no platform and a large bow); Badgley Mischka Rosalia (2.4 in heel, no platform);
  Schutz Azira Platform (black patent, not satin); Steve Madden Morrie (a pointed-toe pump).
- D&G bustier midi (black): Abercrombie Twill Corset Midi Dress is only in slate green; other Abercrombie
  corset midis showed black as unavailable in search. Lulus and House of CB refused.
- Aquazzura Voile Pump 105 (powder pink tulle and satin): Sam Edelman Bianka Sling Mesh in Primrose Pink is a
  slingback; Sam Edelman Hazel Mesh only in Warm Ivory.
- Khaite Ryden: J.Crew "Straight-leg pant in stretch velvet" (AQ839) is a dead page with no colours or sizes;
  J.Crew's current velvet pants are bootcut, slim-wide and a wide trouser. Gap and Lulus straight velvet pants
  showed out of stock in search and Lulus refused.
- Nour Hammour Sofie shearling jacket (black): Avec Les Filles Faux-Fur Trim Notch-Collar Jacket, Black/Brown,
  $106.80 (cropped faux leather, but long-hair brown faux fur down the whole lapel, no cuff trim); Levi's Faux
  Leather Jacket with Sherpa Collar, $125.28 (boxy zip bomber, cream collar only); Abercrombie reversible
  faux-shearling jacket is sold out. The source does not say what colour the trim on the worn jacket is.
- Not attempted because nothing could be honest: custom Pamella Roland gown, Robert Wun couture gown, D&G
  canary-yellow robe, Valentino leopard chenille coat, Annie's Ibiza embellished sheer mini.
- Declined on principle: Coach Tabby and Valentino Rockstud. Their defining feature is the brand's own
  hardware/stud design, so a cheaper lookalike is a design copy. For the Tabby, note that the real bag is a
  few hundred dollars and may be worth an exact link instead.
- Helsa Little Teacup Dress: price is null in the input. Helsa sells through Revolve, which did not answer.
  The real dress may be affordable enough to link directly; worth a person checking before any close match.

## Rules file

docs/briefs/_rules.md changed on disk while I was working. The Amazon paragraph now appears to allow an Amazon
/dp/ page as a close_match. I did not make that change and did not act on it: this task's instructions said
never Amazon, so no amazon.com page was opened or proposed.

## My view of the approach

It works for simple, generic shapes and fails for almost everything else. A black patent pointed stiletto pump
or a black velvet straight pant is a commodity: the name and colour fully describe it and a reader will accept
a $129 version as "the same idea". Those are a small share of what gets worn at premieres. Most of these 17
pieces are defined by something a cheap item does not have (draping, couture construction, a brand's hardware,
an unusual print or colour), and the sources usually give one sentence with no cut details, so a match there is
a guess dressed up as a recommendation: the same failure that got 34 removed on Dec 21.

Practical points:
- Expect roughly 1 in 8 to 1 in 5 pieces to get a match a reader would find honest; shoes, plain trousers,
  plain knitwear and simple bags are the candidates. Limit the feature to those categories rather than
  running it across every expensive piece.
- A photo check was decisive. Two candidates that matched on text (Telxia, Avec Les Filles jacket) were
  plainly wrong once seen. I would not approve any close match without someone looking at both pictures.
- The preferred affiliate stores mostly refuse automated requests, so a script-led pilot ends up on whichever
  store answers. Matches for those stores need either their product feeds (once the programmes approve the
  site) or a person browsing.
- Cheap matches go stale fast: both of mine have only two or three sizes left and one is a sale price. They
  need a re-check schedule or they become dead "Get the look" buttons.
