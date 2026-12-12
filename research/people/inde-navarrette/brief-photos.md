Context: I'm building a static site, working name "Find the Look", that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Every piece we promote needs the store's own product photo, which our script reads from the store's product page. Today is 2026-12-12.

Person: Inde Navarrette (slug "inde-navarrette"). This is the photo step: the pieces below are on the site already, sourced, but have no product photo, because the store page we have either refuses scripts or doesn't exist. Your job is to find the same exact piece for sale at a store whose pages our script can read.

Stores whose product pages our script has read (prefer these, in any country):
adidas.com, ae.com, anitako.com, aniyerecords.com, bernadetteantwerp.com, bloomingdales.com, bulgari.com, cartier.com, chloe.com, congtri.com, converse.com, davidyurman.com, dior.com, fwrd.com, int.claudiepierlot.com, krewe.com, lalignenyc.com, longchamp.com, marcjacobs.com, miumiu.com, net-a-porter.com, oman.ounass.com, overthemoon.com, revolve.com, revolveclothing.com.au, selfridges.com, shopbop.com, ssense.com, tiffany.com, toryburch.com, us.levelshoes.com, valentino.com, vivaia.com, whistles.com

Stores that refused our script (a link there gives no photo; don't offer them as the only option):
alexperry.com.au, alietteny.com, alohas.com, and-daughter.com, anthropologie.com, antoniomarras.com, aritzia.com, barbarabui.com, calzedonia.com, cinqasept.nyc, danielleguiziony.com, endclothing.com, fashion.rabanne.com, fashionclinic.com, feature.com, frankiesbikinis.com, gabrielahearst.com, homebodii.com, huishanzhang.com, jennifermeyer.com, jennyyoo.com, jessekamm.world, katebarton.com, lalingi.com, luisaviaroma.com, mansurgavriel.com, marissacollections.com, markgongstudio.com, marykatrantzou.com, mesh--mesh.com, peels.nyc, rellery.com, retrofete.com, saksfifthavenue.com, schiaparelli.com, sebline.fr, sezane.com, shop437.com, shopfavoritedaughter.com, syrn.com, thisisthegreat.com, us.christianlouboutin.com, us.paristexasbrand.com, us.princesspolly.com, versace.com

Pieces (format: brand | name | color | where worn | problem):
- Princess Polly | Cielo Mesh Halter Top | Red zebra | worn in Obsession | store link refused our check (page HTTP 429): https://us.princesspolly.com/products/cielo-mesh-halter-top-red-zebra
- Alaïa | Double-slit gown | Butter yellow | worn in Gotham Awards 2026 (2026-11-30) | no store link yet
- Stuart Weitzman | Shoes | color not given | worn in Gotham Awards 2026 (2026-11-30) | no store link yet
- Adidas | Track shorts with white trim | Black | worn in Street style after hosting Saturday Night Live (2026-11-02) | no store link yet
- Dior | Cigale Bag | color not given | worn in Street style after hosting Saturday Night Live (2026-11-02) | no store link yet
- Tiffany & Co. | Apollo by Tiffany Pendant | Gold and platinum | worn in TIFF Road to the Golden Globes party (2026-09-12) | no store link yet
- Marc Jacobs | Denim jacket | Cherry print | worn in Marc Jacobs Spring 2027 show (2026-06-29) | no store link yet
- Marc Jacobs | Wide-leg jeans | Cherry print | worn in Marc Jacobs Spring 2027 show (2026-06-29) | no store link yet

For each piece:
- Find the same product (same style name, same color) at up to 3 stores, best first. Large stores carry many small labels: Revolve and FWRD, Net-a-Porter, Mytheresa, Selfridges, Bloomingdale's, Nordstrom, Shopbop, Harrods, Matches, Ssense, Moda Operandi.
- Give the product page itself, never a search, category or brand page. Open each page to check it is the right piece and color; if a store lists the color as sold out, say so and still give the link only if other colors are for sale.
- Never substitute a different or "similar" piece. If you can't find the exact piece anywhere but its own store, leave it out and say so in the notes.
- Don't use Amazon, eBay, Poshmark, The RealReal or other resale or marketplace listings.
- Don't try to get around a site that blocks you; note it and move on.
- A store your own browsing can't open may still work for our script, and the reverse. Before you give up on a page, or before you give it as the answer, test it with ours:
  node scripts/fetch-product-images.js --try "<url>" "<brand>" "<name>"
  "ok" means our script found the product photo there (it saves nothing). "FAIL" means we can't use that page; try another store. Prefer pages that print "ok". Don't run it more than about twice a minute on one store.

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/photos.json in exactly this shape:
{
  "repairs": [{"brand": "Brand as listed above", "name": "Name as listed above", "color": "Color as listed above", "alt_urls": ["https://..."], "note": "Revolve lists it in the same color, Dec 2026"}]
}
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/photos_notes.md: for each piece you couldn't place, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/inde-navarrette/photos.json and fix anything it reports.

Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many of the pieces you placed, at which stores, and which you couldn't.
