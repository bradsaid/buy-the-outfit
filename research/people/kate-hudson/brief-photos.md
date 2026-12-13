Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Every piece we promote needs the store's own product photo, which our script reads from the store's product page. Today is 2026-12-13.

Person: Kate Hudson (slug "kate-hudson"). This is the photo step: the pieces below are on the site already, sourced, but have no product photo, because the store page we have either refuses scripts or doesn't exist. Your job is to find the same exact piece for sale at a store whose pages our script can read.

Stores whose product pages our script has read (prefer these; use only their US pages, priced in US dollars):
adidas.com, aldoshoes.com, alexandermcqueen.com, anitako.com, aniyerecords.com, aquazzura.com, armani.com, asos.com, balenciaga.com, baredfootwear.com, bloomingdales.com, bottegaveneta.com, bulgari.com, cartier.com, chanel.com, chloe.com, commonform.co, congtri.com, converse.com, davidyurman.com, fwrd.com, gabrielny.com, givenchy.com, hibbett.com, jcrew.com, jwpei.com, ladoublej.com, lalignenyc.com, lilysilk.com, longchamp.com, marcjacobs.com, messika.com, miumiu.com, modaoperandi.com, net-a-porter.com, omegawatches.com, overthemoon.com, prada.com, realisationpar.com, rebeccaelbek.com, retrofete.com, revolve.com, selfridges.com, shopbop.com, skims.com, ssense.com, swarovski.com, tacori.com, thereformation.com, tiffany.com, toryburch.com, us.jimmychoo.com, us.levelshoes.com, us.renecaovilla.com, us.robertocoin.com, us.self-portrait.com, valentino.com, zimmermann.com

Stores that refused our script (a link there gives no photo; don't offer them as the only option):
alietteny.com, anthropologie.com, betseyjohnson.com, brandonblackwood.com, brionyraymond.com, calzedonia.com, celine.com, coach.com, colleenallen.com, cuyana.com, danielleguiziony.com, davidwebb.com, dehanche.com, demellierlondon.com, farfetch.com, fashion.rabanne.com, ferragamo.com, fforme.com, fleurdumal.com, giuseppezanotti.com, harrods.com, hunting-season.com, hyperboleaccessories.com, jacquemus.com, jennifermeyer.com, jennikayne.com, jennyyoo.com, jessicamccormack.com, katebarton.com, khaite.com, kwitjewelry.com, larroude.com, lesilla.com, loewe.com, lorenstewart.com, losangelesapparel.net, maisonrogue.com, mesh--mesh.com, mirrorpalais.com, monicarichkosann.com, neimanmarcus.com, oliverpeoples.com, patou.com, peels.nyc, politeworldwide.com, pomellato.com, proenzaschouler.com, ray-ban.com, saksfifthavenue.com, sandyliang.info, schiaparelli.com, schutz-shoes.com, sezane.com, shopattersee.com, shopcarelli.com, shopfavoritedaughter.com, shopmiracleeye.com, solebliss.com, sophiebuhai.com, spinellikilcollin.com, syrn.com, therow.com, thisisthegreat.com, toteme.com, us.christianlouboutin.com, us.jessicamccormack.com, us.louisvuitton.com, us.paristexasbrand.com, us.princesspolly.com, verdura.com, versace.com, wearcommando.com, withjean.com, yoox.com, ysl.com

Pieces (format: brand | name | color | where worn | problem):
- Gabriela Hearst | Double-breasted blazer | Black | worn in Running Point S1E1 | store link refused our check (page title doesn't name the product: "Women's Luxury Fashion & Designer Shopping | Mytheresa"): https://www.mytheresa.com/us/en/women/gabriela-hearst-angela-wool-blazer-black-p00756123
- Jenny Bird | Link earrings | Gold | worn in Running Point S1E1 | store link refused our check (fetch failed): https://www.revolve.com/dp/JENR-WL147/
- Sandro | Blazer | Butter yellow | worn in Running Point S1E3 | store link refused our check (page HTTP 403): https://www.yoox.com/us/49992410VN/item
- Hyperbole Accessories | Chunky Gold Hoops | Gold | worn in Running Point | store link refused our check (page HTTP 429): https://hyperboleaccessories.com/products/chunky-gold-hoops
- Hyperbole Accessories | Dew Drop Necklace | Gold | worn in Running Point | store link refused our check (page HTTP 429): https://hyperboleaccessories.com/products/dew-drop-necklace-as-seen-on-kate-hudson
- Hyperbole Accessories | Gemma Ring - Moonstone + Labradorite | Gold with moonstone and labradorite | worn in Running Point | store link refused our check (page HTTP 429): https://hyperboleaccessories.com/products/gemma-ring-moonstone-labradorite
- David Webb | Cocktail ring | Amber | worn in Oscar Nominees Luncheon 2026 (2026-02-10) | store link refused our check (page HTTP 429 (host refused earlier in this run; not retried)): https://www.davidwebb.com/products/pistil-ring
- Tiffany & Co. | Elsa Peretti Scorpion Necklace | Yellow gold | worn in Shell world premiere, Toronto International Film Festival (2024-09-12) | store link refused our check (page HTTP 429 (host refused earlier in this run; not retried)): https://www.tiffany.com/jewelry/necklaces-pendants/elsa-peretti-scorpion-necklace-74356281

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

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/photos.json in exactly this shape:
{
  "repairs": [{"brand": "Brand as listed above", "name": "Name as listed above", "color": "Color as listed above", "alt_urls": ["https://..."], "note": "Revolve lists it in the same color, Dec 2026"}]
}
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/photos_notes.md: for each piece you couldn't place, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/kate-hudson/photos.json and fix anything it reports.

Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many of the pieces you placed, at which stores, and which you couldn't.
