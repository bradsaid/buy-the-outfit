Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. Every piece we promote needs the store's own product photo, which our script reads from the store's product page. Today is 2026-12-12.

Person: Zoey Deutch (slug "zoey-deutch"). This is the photo step: the pieces below are on the site already, sourced, but have no product photo, because the store page we have either refuses scripts or doesn't exist. Your job is to find the same exact piece for sale at a store whose pages our script can read.

Stores whose product pages our script has read (prefer these; use only their US pages, priced in US dollars):
adidas.com, aldoshoes.com, alexandermcqueen.com, anitako.com, aniyerecords.com, asos.com, bloomingdales.com, bulgari.com, cartier.com, chanel.com, congtri.com, converse.com, davidyurman.com, fwrd.com, gabrielny.com, givenchy.com, jwpei.com, ladoublej.com, lalignenyc.com, lilysilk.com, longchamp.com, marcjacobs.com, messika.com, miumiu.com, modaoperandi.com, net-a-porter.com, overthemoon.com, prada.com, retrofete.com, revolve.com, selfridges.com, shopbop.com, ssense.com, swarovski.com, tacori.com, tiffany.com, toryburch.com, us.jimmychoo.com, us.levelshoes.com, us.self-portrait.com, valentino.com, zimmermann.com

Stores that refused our script (a link there gives no photo; don't offer them as the only option):
alietteny.com, anthropologie.com, betseyjohnson.com, brandonblackwood.com, brionyraymond.com, calzedonia.com, celine.com, cuyana.com, danielleguiziony.com, dehanche.com, demellierlondon.com, fashion.rabanne.com, hunting-season.com, jennifermeyer.com, jennyyoo.com, jessicamccormack.com, katebarton.com, khaite.com, kwitjewelry.com, larroude.com, lesilla.com, losangelesapparel.net, mesh--mesh.com, mirrorpalais.com, neimanmarcus.com, peels.nyc, pomellato.com, proenzaschouler.com, saksfifthavenue.com, sandyliang.info, schiaparelli.com, sezane.com, shopattersee.com, shopfavoritedaughter.com, solebliss.com, syrn.com, therow.com, thisisthegreat.com, us.christianlouboutin.com, us.louisvuitton.com, us.paristexasbrand.com, us.princesspolly.com, versace.com, withjean.com, ysl.com

Pieces (format: brand | name | color | where worn | problem):
- STAUD | Lucca Mini Dress | On The Vine Black | worn in Voicemails for Isabelle | store link refused our check (fetch failed): https://www.fwrd.com/product-staud-lucca-mini-dress-in-on-the-vine-black/STAD-WD307/
- Dries Van Noten | Drazero Dress | Black | worn in Gail Daughtry and the Celebrity Sex Pass premiere, Tribeca Festival (2026-06-10) | store link refused our check (fetch failed): https://www.fwrd.com/product-dries-van-noten-drazero-dress-in-black/DRNF-WD28/
- Tiffany & Co. | Elsa Peretti Bean Design Necklace of Rock Crystal | Rock crystal and sterling silver | worn in Gail Daughtry and the Celebrity Sex Pass premiere, Tribeca Festival (2026-06-10) | store link refused our check (page HTTP 403): https://www.tiffany.com/jewelry/necklaces-pendants/ep-bean-sterling-silver-rock-crystal-quartz-necklaces-pendants-70881012.html
- Prada | Bonnie Medium Leather Handbag | Aviation Blue | worn in Prada Fall 2026 show, Milan Fashion Week (2026-02-26) | store link refused our check (fetch failed): https://www.prada.com/us/en/p/prada-bonnie-medium-leather-handbag/1BA426_2CYR_F05GU_V_MOO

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

Write JSON to /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/zoey-deutch/photos.json in exactly this shape:
{
  "repairs": [{"brand": "Brand as listed above", "name": "Name as listed above", "color": "Color as listed above", "alt_urls": ["https://..."], "note": "Revolve lists it in the same color, Dec 2026"}]
}
Also write /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/zoey-deutch/photos_notes.md: for each piece you couldn't place, one line on where you looked.

Then run: node scripts/check-research.js /Users/bradsaid/Desktop/projects/buy-the-outfit/research/people/zoey-deutch/photos.json and fix anything it reports.

Don't put any personal information about the operator in any request.

When done, reply in under 120 words: how many of the pieces you placed, at which stores, and which you couldn't.
