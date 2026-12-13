Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Every piece we promote needs the store's own product photo, which our script reads from the store's product page. Today is 2026-12-12.

Person: Sarah Pidgeon (slug "sarah-pidgeon"). This is the photo step: the pieces below are on the site already, sourced, but have no product photo, because the store page we have either refuses scripts or doesn't exist. Your job is to find the same exact piece for sale at a store whose pages our script can read.

Stores whose product pages our script has read (prefer these; use only their US pages, priced in US dollars):
adidas.com, aldoshoes.com, alexandermcqueen.com, anitako.com, aniyerecords.com, asos.com, balenciaga.com, bloomingdales.com, bulgari.com, cartier.com, chanel.com, congtri.com, converse.com, davidyurman.com, fwrd.com, gabrielny.com, givenchy.com, jcrew.com, jwpei.com, ladoublej.com, lalignenyc.com, lilysilk.com, longchamp.com, marcjacobs.com, messika.com, miumiu.com, modaoperandi.com, net-a-porter.com, overthemoon.com, prada.com, retrofete.com, revolve.com, selfridges.com, shopbop.com, ssense.com, swarovski.com, tacori.com, tiffany.com, toryburch.com, us.jimmychoo.com, us.levelshoes.com, us.self-portrait.com, valentino.com, zimmermann.com

Stores that refused our script (a link there gives no photo; don't offer them as the only option):
alietteny.com, anthropologie.com, betseyjohnson.com, brandonblackwood.com, brionyraymond.com, calzedonia.com, celine.com, cuyana.com, danielleguiziony.com, dehanche.com, demellierlondon.com, farfetch.com, fashion.rabanne.com, hunting-season.com, jennifermeyer.com, jennyyoo.com, jessicamccormack.com, katebarton.com, khaite.com, kwitjewelry.com, larroude.com, lesilla.com, loewe.com, losangelesapparel.net, mesh--mesh.com, mirrorpalais.com, neimanmarcus.com, peels.nyc, pomellato.com, proenzaschouler.com, saksfifthavenue.com, sandyliang.info, schiaparelli.com, sezane.com, shopattersee.com, shopcarelli.com, shopfavoritedaughter.com, solebliss.com, syrn.com, therow.com, thisisthegreat.com, us.christianlouboutin.com, us.louisvuitton.com, us.paristexasbrand.com, us.princesspolly.com, versace.com, withjean.com, ysl.com

Pieces (format: brand | name | color | where worn | problem):
- Carelli | Dolly Maxi Coat | Leopard print | worn in New York Knicks game (2026-11-25) | store link refused our check (page HTTP 429): https://www.shopcarelli.com/products/dolly-maxi
- Chanel | Maxi Flap Bag | Leopard print | worn in Love Story cast at ABC Studios (2026-04-29) | store link refused our check (page HTTP 403): https://www.chanel.com/us/fashion/p/AS6234B24979UA692/maxi-flapbag-tweed-mixed-fibers-gold-tone-metal/
- Chanel | Rectangle Sunglasses | Black | worn in Love Story cast at ABC Studios (2026-04-29) | store link refused our check (page HTTP 403): https://www.chanel.com/us/eyewear/p/A71780X02016S501155NOCCI/rectangle-sunglasses-black/
- Chanel | Evening Bag | Crystal | worn in Chanel and Charles Finch Pre-Oscar Dinner (2026-03-14) | store link refused our check (page HTTP 403): https://www.chanel.com/us/fashion/p/AS6014B23051U5763/evening-bag-strass-imitation-pearls-gold-tone-metal/
- Chanel | Bouton de Camélia Ring | 18K yellow gold | worn in Chanel and Charles Finch Pre-Oscar Dinner (2026-03-14) | store link refused our check (page HTTP 403): https://www.chanel.com/us/fine-jewelry/p/J13039/bouton-de-camelia-ring/
- Loewe | Small Amazona 180 Bag | Oro/Chocolat | worn in Loewe Fall/Winter 2026 show, Paris Fashion Week (2026-03-06) | store link refused our check (photo HTTP 403): https://www.loewe.com/usa/en/women/bags/amazona/small-amazona-180-bag-in-suede/A039AS0X02-0090.html
- Khaite x Oliver Peoples | 1961C Sunglasses | Black and grey | worn in Paris Fashion Week street style (2026-03) | store link refused our check (page HTTP 429): https://khaite.com/products/1961c-in-black-grey
- Aquazzura | Francoise Boots | Black | worn in Paris Fashion Week street style (2026-03) | store link refused our check (page HTTP 403): https://www.farfetch.com/shopping/women/aquazzura-70mm-francoise-pointed-toe-ankle-boots-item-31968215.aspx
- Khaite x Oliver Peoples | 1961C Sunglasses | Black and grey | worn in Milan Fashion Week street style (2026-02-25) | store link refused our check (page HTTP 429): https://khaite.com/products/1961c-in-black-grey
- Chanel | Première Ribbon Red Watch | Red | worn in Chanel Coco Crush fragrance dinner (2026-01-07) | store link refused our check (page HTTP 403): https://www.chanel.com/us/watches/p/H9857/premiere-ribbon-red-watch/

For each piece:
- Find the same product (same style name, same color) at up to 3 stores, best first. Large stores carry many small labels: Revolve and FWRD, Net-a-Porter, Mytheresa, Selfridges, Bloomingdale's, Nordstrom, Shopbop, Harrods, Matches, Ssense, Moda Operandi.
- Give the product page itself, never a search, category or brand page. Open each page to check it is the right piece and color; if a store lists the color as sold out, say so and still give the link only if other colors are for sale.
- US store pages only, priced in US dollars: a store's US edition (selfridges.com/US/en/, harrods.com/en-us/, net-a-porter.com/en-us/) is fine; /en-gb/, /en-au/, .co.uk, .com.au and other-country pages are not.
- Never substitute a different or "similar" piece. If you can't find the exact piece anywhere but its own store, leave it out and say so in the notes.
- Don't use Amazon, eBay, Poshmark, The RealReal or other resale or marketplace listings.
- Don't try to get around a site that blocks you; note it and move on.
- A store your own browsing can't open may still work for our script, and the reverse. Before you give up on a page, or before you give it as the answer, test it with ours:
  node scripts/fetch-product-images.js --try "<url>" "<brand>" "<name>"
  "ok" means our script found the product photo there (it saves nothing). "FAIL" means we can't use that page; try another store. Prefer pages that print "ok". Don't run it more than about twice a minute on one store.

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/photos.json in exactly this shape:
{
  "repairs": [{"brand": "Brand as listed above", "name": "Name as listed above", "color": "Color as listed above", "alt_urls": ["https://..."], "note": "Revolve lists it in the same color, Dec 2026"}]
}
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/photos_notes.md: for each piece you couldn't place, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/sarah-pidgeon/photos.json and fix anything it reports.

Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many of the pieces you placed, at which stores, and which you couldn't.
