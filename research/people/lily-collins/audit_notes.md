# Lily Collins audit notes (2026-12-12)

35 pieces: 14 keep, 20 fix, 1 drop, 0 unlink, 0 unchecked. No web searches were used.

Ten of the fixes are unlinks. Each also sets `price` to null, because the price came from the same product card as the link. apply-audit's "unlink" can't null the price, so these are written as fixes: `product_url: null`, `alt_urls: []`, `price: null`. They are 10.0, 10.1, 11.0, 14.0, 14.1, 15.0, 18.0, 21.0, 22.0 and 22.1.

## The main finding: W Magazine's links are all product cards

W Magazine's season 5 shopping article (Carolyn Twersky Winkler, published 23 Oct 2025, updated 19 Dec 2025) has no links in its paragraph text at all. Every store link sits in a product-card grid under a photo.

Every W-sourced piece took its product name, its link and its price from those cards. Examples: "Embroidered Smoking Jacket", "Bowery Dress", "Mirabel", "Sidra", "Emile Dress", "Bow Tie Bodice Top", "Silver Plated Metal Meleni Bag" and the Saks D&G prices. Where the text gives only a brand and a description, I set the name to the text's own words, removed the card's link and price, and took the color from the text or W's still.

Two links survive because a text names the product itself:

- **16.0, Kate Barton:** W's text says "Kate Barton goldfish bag". The brand's page is titled "Goldfish Bag", has one variant, and is in stock at $275.
- **20.2, MESH–MESH:** Us Weekly's text names the "3D-printed Alhambra bag", at $746. The brand sells it only in Ruby, and W's text says the look is "all red".

The card check paid off at 15.0. W's card offered an Antonio Marras "Bustier Dress Ibiscus Print". W's own still from the Solitano event shows a beige bustier over a black-and-white plaid skirt, with no hibiscus print. The card's page is also 404.

## What I read

I fetched every source with curl and our User-Agent (scripts/ua.js), because I needed the raw HTML to see where each link sits. All ten returned 200, and nothing refused us. I didn't use another fetch tool on any of them.

- **Paper**, Aaron Royce, 2 Oct 2020: Patricia Field interview. Used for 0.0–0.2 and 1.0. It has no product links.
- **PEOPLE via Yahoo News Canada**, Kara Nesvig, dated 20 Dec 2022 (provider: People). Used for 2.0, 3.0 and 4.0. It has no product links.
- **TODAY**, Chrissy Callahan, 21 Dec 2022: Fitoussi interview. Used for 5.0.
- **Yahoo Entertainment via AOL**, Philiana Ng, 12 Sep 2024: Fitoussi interview. Used for 6.0, 7.0 and 8.0. I also viewed its still of the butterfly-backpack look. It shows Emily on Marcello's scooter with the red backpack, which supports the scene.
- **Bustle**, 15 Aug 2024: season 4 Fitoussi interview. Used for 9.0.
- **W Magazine**, as above. Used for 10.x, 11.0, 13.x, 15.0, 16.0, 18.x, 20.2 and 22.x, and to check episodes and scenes for 12.0, 14.x, 17.0, 19.0 and 21.0. I viewed W's stills for 11, 14, 15, 16, 18, 19, 21 and 22.
- **Netflix Tudum**, Madeleine Saaf-Welsh, 16 Apr 2026. Used for 12.0, 13.x, 14.x and 21.0. It has no product links in its text.
- **Bustle**, 18 Dec 2025: season 5 Fitoussi interview on the Fendi bag. Used for 13.2, 17.0, 19.0 and 23.0.
- **The Daily Beast**, Marie M. Lodi, 23 Dec 2025. Used for 17.0.
- **Us Weekly via Yahoo**, Samantha Benitz, 29 Dec 2025 (provider: Us Weekly). Used for 20.0, 20.1 and 20.2.

## What blocked me

No source page blocked me. I opened three store pages, once each, with our User-Agent:

- **Live:**
  - katebarton.com goldfish-accessory-bag: "Goldfish Bag", $275 USD, in stock, one variant.
  - mesh--mesh.com alhambra-bag-in-ruby: "Alhambra Bag in Ruby", EGP 27,500, in stock. Ruby is the only option, and no other Alhambra color appears on the page.
- **Gone:**
  - antoniomarras.com ss25-women-bustier-dress-ibiscus-print returns 404.

I didn't open the other card links: Sebline, Claudie Pierlot, Bernadette, Huishan Zhang ×2, Markgong ×2, Mary Katrantzou, Barbara Bui and L'Alingi. They go whether live or not, because no text names those products. Nothing was found sold out.

## Do by hand: apply-audit.js won't do these

- **18.0:** change `category` from "top" to "set". The piece now stands for W's "Markgong set", and 18.1, the skirt, is dropped.
- **9.0, optional:** the category "set" is our reading of Fitoussi's "Balmain outfit". She doesn't say whether it is a set or a dress. You could leave it, or use "other".
- **Look 1, optional episode:** PEOPLE puts Emily's trip to the ballet in S1E6 ("Ballet Beauty"), so the episode could be set to 6. There is a catch. PEOPLE describes the ballet dress as an "off-the-shoulder black midi cocktail dress". It also gives a separate S1E2 "strapless black tulle dress" at Antoine's fragrance party, which "gave Audrey Hepburn". Field ties the Siriano black tulle dress to the ballet, and that is what we record. Check a still before you set the episode.

## Smaller things in our data, left as they are

- **0.0:** the color "Multicolor patchwork with white" goes a little beyond Paper. Paper says only that the boot "picked up the white in the patchwork dress". Paper's only image is the lead photo.
- **4.0:** the note's "limited 2019 release, so it is no longer sold new" isn't from PEOPLE. It's true (the H&M collaboration launched in November 2019), so I kept the piece.
- **20.2:** the brand writes itself "MESH–MESH" (Us Weekly does too); we have "Mesh Mesh". This is cosmetic.
- **13.0/13.1:** the two D&G pieces rest on two sources together. W gives the brand ("a Dolce & Gabbana set") and Tudum gives the pieces ("the crisp shirt and shorts in a red-rose print"), both at the Fendi pitch.
- **14.x:** Tudum calls the Huishan Zhang look "turquoise". W's text says "green and gold", and W's still shows green and gold, so that is the color I used.

## Errors on the source pages a reader would notice

- **PEOPLE (Yahoo CA)** spells the designer "Pierre Cadeau" three times. The character is Pierre Cadault, and TODAY and Bustle spell it right.
- **PEOPLE and TODAY disagree on the S3E1 feathered piece.** PEOPLE calls it "a red cape adorned with flowing feathers". TODAY, quoting the designer, calls it a "pink coat" dyed pink and red. We follow TODAY.
- **Bustle (Dec 2025)** spells the costume designer "Marilyn Fitoussi" in its standfirst and "Marylin" in the body. PEOPLE's link slugs also use "marilyn".
- **Bustle (Dec 2025)** calls Collins's season 4 black-and-white ball look a "Harris Reed gown". Yahoo Entertainment calls it a "striped Nina Ricci jumpsuit" (6.0). Harris Reed is Nina Ricci's creative director, so the brand agrees, but gown and jumpsuit differ.
- **Us Weekly** calls Samuel Arnold's character "Julian". The character is Julien. It also calls the Venice dinner look "a Parisian daydream".
- **W Magazine:**
  - The L'Alingi product card spells the brand "L'Aligni".
  - The Episode 4 line "And while Emily opts for a more gothic look, Jane brings the color..." is printed twice.
  - W says the Marine Serre pieces at the Venice dinner are tights and a mesh top under "a red strapless dress". Us Weekly says the top and a bubble-hem skirt are Marine Serre.
- **Paper** calls Ugly Betty one of Field's "iconic fashion films". It is a TV series.

## Looks left with nothing to buy

The rules say a look is worth recording only if one piece can be bought now. After these verdicts, only 2 of the 24 looks have a live store link:

- Look 16, the Kate Barton Goldfish Bag.
- Look 20, the MESH–MESH Alhambra Bag.

The other 22 have none. They are mostly costume-designer quotes with no product named (Paper, TODAY, Yahoo, Bustle), custom or vintage pieces (5, 8, 13.2, 17, 19), and W card picks that are now unlinked (10, 11, 14, 15, 18, 21, 22). By PROCESS.md they stay in the data but are left off the site. Finding a text source that names the W pieces would be the way to bring most of season 5 back.
