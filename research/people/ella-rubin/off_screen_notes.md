# Ella Rubin: off-screen outfits, research notes (step 3)

Sourced 2026-12-13. Covers public appearances from 2026-12-13 back to 2024-01. Output: `off_screen.json`, with 1 appearance and 2 pieces (both identified). Both pieces have a product_url (both live) and an alt_url. check-research: 0 errors, 0 warnings.

Summary: almost everything she has worn in public since September 2026 is Chanel. Per the operator's instruction, Chanel pieces get no product_url and are recorded only to complete a look that has a buyable piece. None of the Chanel looks has a named non-Chanel piece, so they are all left out. The only look with buyable pieces named by an allowed source is the Sterling Point press day outside NBC Studios.

## Sources used (all opened with curl and our own User-Agent, HTTP 200)
- Who What Wear, "No, High-Vamp Pumps Aren't 'Over'..." (Nikki Chwatt, published 2026-08-04): the credit line "On Ella Rubin: Freja Mercer Bag ($298); Khaite Marcy Pumps ($1100)". The text adds "Hers were the Marcy Pumps by Khaite ... with smooth, high-shine black leather and a low sculptural block heel". The credit line links Revolve (Freja Mercer Bag in Black, FNEW-WY44) and Net-a-Porter en-us (Khaite Marcy leather pumps, 46376663163090016).
- Read to check the other appearances (no buyable piece found):
  - Bustle, Academy Women's Luncheon roundup
  - Yahoo copy of WWD (Ryma Chikhoune), Academy luncheon
  - W, "Taylor Swift & Ella Rubin Link Up in Chanel"
  - The Zoe Report, Taylor Swift luncheon piece
  - Yahoo copy of WWD (Leigh Nordstrom), Chanel holiday dinner
  - Nylon party roundup (Nov 20)
  - Marie Claire, Sterling Point LBDs
  - Nylon, "Night Out With Ella Rubin"
  - Bustle, cap-toe shoes at the Chanel party
  - The Zoe Report and Coveteur, Coco Mademoiselle party
  - Nylon, NYFW party roundup
  - Tatler Asia and W, Academy Museum Gala
  - Bustle, Academy Museum Gala (doesn't mention her)
  - Marie Claire, week of Oct 4 roundup
  - The Zoe Report, Chanel moments in Sterling Point
  - Russh, Hello, and Nylon's cover story
- Brand pages checked by script on 2026-12-13:
  - khaite.com/products/marcy-pump-30-in-black: "Marcy Pump in Black", $1,100. Only size 36.5 is in stock; every other size is sold out. It is still live, but it may sell out soon.
  - frejanyc.com/products/mercer-bag-black: "Mercer Bag Black", SKU SS24-MER-BLK, available. It is on sale at $168 (regular $298, the price the source gives) and marked final sale. Prices are in USD.

## Blocked or unreadable (not retried, no copies sought)
- net-a-porter.com: 403 for our script. It is the Khaite alt_url, which the source itself linked, so a person should check it in a browser.
- revolve.com: timed out twice (treated as blocked). It is the Freja alt_url, which the source's credit line links, so a person should check it.
- I didn't try the known blocks: wwd.com, Footwear News, InStyle, Parade, THR, Fashionista and tFS. Per the operator, I didn't try chanel.com.
- Red Carpet Fashion Awards (and its Yahoo copies) is banned and wasn't used. I skipped CelebMafia, Spotern, Just Jared and Tom & Lorenzo results.

## Doubts and judgment calls
- **Freja Mercer Bag vs the text:** WWW's text says she "accessorized with a black long-strap shoulder bag". Freja's Mercer Bag page describes a top-handle bag with a 6.5" handle drop and lists no strap. A separate "Mercer Shoulder Bag" ($358 at Revolve, seen only in a search snippet) exists. I followed the credit line, which names "Mercer Bag ($298)" and links the black Mercer Bag at $298. A person should compare the photo with both bags.
- **Khaite Marcy Pump heel height:** Khaite's URL says "marcy-pump-30". I found no other heel height of the Marcy Pump on khaite.com, so the link doesn't pick a variant the source didn't state.
- **Brand name:** the credit line says "Freja". The brand calls itself "Freja New York" (the Shopify brand field and the Revolve URL), so that is what I recorded.
- **Date:** WWW published on 2026-08-04 and says the show "releases tomorrow", so the sighting is on or before Aug 4. I couldn't find the exact day, so it is dated "2026-08". This NBC visit is probably not the Tonight Show appearance (a different outfit, the vintage Prada dress).
- **Kind:** "street style", because she was photographed outside NBC Studios on a Sterling Point press day.
- **Not recorded from this look:** the "high-boat-neck white minidress" and "sporty sunglasses". No brand is given for either.

## Appearances left out, and why
- **2026-12-08, Academy Women's Luncheon (Chanel), LA:** all Chanel. Bustle names a tunic and shorts from Cruise 2026/27, WWD via Yahoo a "colorful tunic and matching shorts". The shoes are described only as "white almond-toe pumps", with no brand. W and The Zoe Report call it a "little black dress", which conflicts with Bustle and WWD. Nothing is buyable.
- **2026-11-17, Chanel Watches & Fine Jewelry holiday dinner, Humm, NYC:** WWD via Yahoo says only "various Chanel rings ... a Chanel watch and some ear cuffs". No model names, and all Chanel.
- **2026-10-17, Academy Museum Gala:** a custom Chanel gown (Tatler Asia), "In Chanel" (W). No other piece is named.
- **2026-10-05, Chanel SS27 show, Paris:** no piece is named by an allowed outlet in text. The Who What Wear video describes "a black crop top and a vibrant red skirt", and a Cosmopolitan India Facebook post (not a source) describes a cropped knit, quilted skirt, two-tone heels and a white bag. All Chanel.
- **2026-09-10, Coco Mademoiselle Crush Absolu party, Balthazar:** a Chanel slip dress, Chanel cap-toe slingbacks and a Chanel top-handle north-south tote (Nylon, Marie Claire, Bustle). All Chanel, nothing else named.
- **2026-08, The Tonight Show Starring Jimmy Fallon:** a vintage Prada dress (Marie Claire), so it isn't buyable. The peep-toe mules have no brand.
- **2026-08, Sterling Point press tour:** Marie Claire says "a similar LBD and black peep-toe mules", with no brands.
- **2026-08-03, Sterling Point premiere:** a white Louis Vuitton halter dress, identified only by Red Carpet Fashion Awards (banned) and a fashionpress.it page (not on the allowlist). Russh says only that she "repped LV". It isn't buyable anyway.
- **Early December 2026, New York Magazine Culturati 50 event:** only CelebMafia (banned) covers her look there. I found no allowed source.
- **Before August 2026** (The Idea of You premiere 2024, Anora 2024, Until Dawn and Fear Street 2025 events): I found no allowed source that names a piece she wore. The Who What Wear Fear Street cast shoot, V, Wonderland, Flaunt, Nylon and Coveteur covers are magazine shoots, not appearances.
