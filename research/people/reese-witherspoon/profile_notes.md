# Reese Witherspoon: profile notes (step 1)

Researched 2026-12-12. Output: `profile.json`, which has:
- 25 credits and 1 stylist (Petra Flannery)
- 7 on-screen titles: 1 medium, 2 low, 4 none
- 17 off-screen appearances, 12 of them likely buyable

`node scripts/check-research.js` reports no issues. It doesn't check the two maps, so I checked those myself: kinds, date format, 2024-01 or later, 1–3 articles per appearance, and no banned domains. I used about 41 web searches.

## Sources used

- **Bio:** https://en.wikipedia.org/wiki/Reese_Witherspoon (read through the Wikipedia API), written in my own words. It covers her work only: no relationships, family or health.
  - **Award claims, each checked against that page:**
    - Academy Award for Best Actress for Walk the Line, plus the Golden Globe, BAFTA and SAG awards for the same role ("She won Best Actress at the Academy Awards, Golden Globes, British Academy Film Awards, and a Screen Actors Guild award")
    - Second Academy Award nomination for Wild
    - Primetime Emmy for Outstanding Limited Series for Big Little Lies. The filmography page says she won it as an executive producer, so the bio says "as a producer".
  - **Other bio facts from the same page:** Election and Cruel Intentions (1999) as her breakthrough, and Sweet Home Alabama as her biggest live-action box-office hit.
  - The old bio on the site said the Emmy was "for Outstanding Limited Series", without making clear she won it as a producer. The new bio fixes that.
- **Credits:** https://en.wikipedia.org/wiki/Reese_Witherspoon_filmography. Character names come from its tables.
  - **Networks and studios, part 1 (Wikipedia infoboxes):** You're Cordially Invited, Your Place or Mine, Little Fires Everywhere, The Morning Show, A Wrinkle in Time, Home Again, Big Little Lies, Hot Pursuit, Inherent Vice and The Good Lie. For The Good Lie, I gave the US distributor (Warner Bros.; Summit handled international release).
  - **Wikipedia then rate-limited us.** After 12 successful calls (the bio, the filmography and 10 infoboxes), it answered "You are making too many requests to the API". That was my fault: I sent the requests about half a second apart. I treated it as a 429 and didn't open Wikipedia again with any tool.
  - **Networks and studios, part 2 (Rotten Tomatoes):** I took the rest from each film's Rotten Tomatoes page, opened with our own User-Agent:
    - Wild, Mud, This Means War, Water for Elephants, How Do You Know, Walk the Line, Just like Heaven, Vanity Fair, Legally Blonde 1 and 2, Sweet Home Alabama, Cruel Intentions, Election
    - Friends: NBC, from its TV page
    - Rotten Tomatoes lists Vanity Fair as "Focus Features, Gramercy Pictures" and Election as "MTV Productions, Paramount Pictures". I gave the first and second of those, respectively.
    - Four Christmases shows no distributor, only "Production Co: New Line Cinema", so I used New Line Cinema.
    - Legally Blonde is listed as Metro-Goldwyn-Mayer. I wrote "MGM" to match the site's existing title page.
  - **The Morning Show:** the infobox still says Apple TV+ (renamed Apple TV in October 2025). I kept "Apple TV+" to match the site's slug data.
    - Wikipedia says season 4 premiered September 17, 2025, and the final season (5) premieres March 31, 2027. So the run stays "2019–".
  - **Big Little Lies:** the infobox says a third season was confirmed in September 2025. Nothing has aired since 2019, so I kept "2017–2019" to match the site.
  - **Mud:** the filmography says 2012 (Cannes); Rotten Tomatoes says 2013 (US release). I kept 2012.
  - **Friends (2000, Jill Green):** a 2-episode guest role. I included it as notable because the site already has a Friends title page.
  - **Left out:**
    - Voice roles: Sing, Sing 2, Monsters vs. Aliens, The Trumpet of the Swan, King of the Hill, The Simpsons
    - Producer-only credits: Gone Girl, Where the Crawdads Sing, Daisy Jones & the Six, The Last Thing He Told Me, Elle, Lucky, The Nightingale (2027)
    - Herself or host: Shine On with Reese, My Kind of Country, Friends: The Reunion, SNL, The Mindy Project
    - Older or smaller films, to stay within 25: Pleasantville, American Psycho, Penelope, Rendition, Devil's Knot, Freeway, Fear, The Man in the Moon, Best Laid Plans, Little Nicky, The Importance of Being Earnest and others
- **Stylist: Petra Flannery.** These opened pages name her:
  - Marie Claire, June 21 2026 (Elle World event): "Witherspoon—whose stylist is Petra Flannery". This is the source in the JSON.
  - Marie Claire, June 18 2025 (Cannes Lions)
  - Marie Claire, Sept 15 2024 (Emmys, "styled by Petra Flannery"). It also says Flannery took over after her longtime stylist Leslie Fremar scaled back her client list.
  - Tom + Lorenzo, Jan 2025 (both You're Cordially Invited screenings): "Styled by Petra Flannery"
  - W, Oct 2023: Flannery connected the Morning Show costume designer with Lafayette 148
  - Leslie Fremar is a former stylist and is not in the JSON.

## On-screen map

Skipped:
- **Little Fires Everywhere (Hulu, 2020):** a 1990s period piece. Lyn Paolo designed the costumes, per Marie Claire's March 2020 interview.
  - Paolo says the pieces were custom, vintage, rented, or archive loans from DKNY, Brooks Brothers, Gap, Coach and others. Nothing is buyable now.
  - The Hollywood Reporter has her costume interview, but I didn't open it (bot paywall).
- **A Wrinkle in Time:** fantasy costumes.

Titles in the map:
- **The Morning Show (medium).**
  - **Costume designer:** Sophie de Rakoff dresses Bradley in every season. She was head costume designer for seasons 1–2 and three episodes of season 3 (W, Zoe Report).
    - Elizabeth (Beth) Lancaster and Debra McGuire are the other designers, but McGuire dresses Aniston.
  - **Named Bradley pieces:**
    - Season 3:
      - "performative" light-blue two-piece set from David Koma (W)
      - Lafayette 148 custom suits in burgundy and navy, and a camel jacket (W, Bustle, Zoe Report)
      - Americana Manhasset says Lafayette 148 ran a made-to-order program for that suiting. Americana Manhasset is a shopping centre that carries the brand, so this is retailer press.
    - Season 2: a Diane von Furstenberg pink-and-black print dress (Bustle, de Rakoff)
    - On set in NYC, July 30 2024: Marie Claire names a black Saint Laurent medium quilted shoulder bag. It says it's unclear whether the outfit was hers or Bradley's costume, so treat it as unconfirmed.
  - **Season 4:**
    - Search results show a Lafayette 148 x The Morning Show capsule (Sept 2025) based on Bradley's custom looks: a black wool-silk crepe flare-hem dress and an ink double-breasted suit.
    - The only sources were WWD (blocked for us), lafayette148ny.com (which returned 403 to our User-Agent) and fan ID sites (Femestella, WornOnTV, ShopYourTV). So none of them is in the map.
    - CinemaBlend describes a season 4 denim look, but names no brands.
  - **Ethos (RealReal edit) and Hello! (de Rakoff interview):** opened, but they name no Bradley pieces, so they're not in the list.
  - The site's existing Harper's Bazaar costume source can't be opened by us.
- **Big Little Lies (low, rated on what is buyable now).**
  - Alix Friedberg was costume designer (W, 2017).
  - Several articles name pieces:
    - Dolce & Gabbana floral dress (W)
    - Maje floral blouse, season 2 episode 5 (Zoe Report)
    - Dolce & Gabbana floral midi skirt on the season 2 set (Who What Wear)
    - Suno floral dress and Roland Mouret "Casson" dress (CinemaBlend)
    - Vintage pink pants at the disco party (Bustle)
    - Burberry trench and Brooks Brothers jackets (Mic)
  - They are 2016–2019 pieces. Suno has closed, and CinemaBlend already called the Mouret dress sold out in 2019.
  - **Doubt 1, Draper James:** Who What Wear (2018) says she wore the Draper James "Madeline" dress on the season 2 set. Bustle (2019) quotes Friedberg saying she keeps Draper James separate from the show.
    - The Madeline dress was a Draper James product named after the character (Marie Claire 2018, GMA 2019). Don't treat it as an on-screen piece without better evidence.
  - **Doubt 2, CinemaBlend:** its Suno note ("also worn by … Mandy Baxter on Last Man Standing") reads like it came from a fan ID site. Check it before use.
- **Legally Blonde (low, rated on what is buyable now).**
  - Sophie de Rakoff told Vogue (2021) that much of it was vintage, found, rented or begged from showrooms, and that she can't remember most of the sources.
  - **Named pieces:**
    - Tiffany silver heart charm necklace, a Birkin and Bottega bags (Vogue)
    - The bunny costume was built at Trashy Lingerie (Bustle)
    - W and the Zoe Report (June 2026) say:
      - the Tiffany & Co. heart toggle necklace was worn by Elle in multiple scenes
      - the Dolce & Gabbana fall 2000/2001 sequin minidress appeared in blue in the film. W says fall 2001, the Zoe Report says fall 2000.
  - The Tiffany necklace is the one piece likely still sold.
- **Your Place or Mine (none).** Bustle (de Rakoff interview) says she designed it. I found no credible article naming on-screen pieces.
  - The Zoe Report's piece covers the press tour, not the film. A Yahoo snippet about the film's jewelry came from an unknown source and wasn't opened.
- **You're Cordially Invited (none).** No costume designer found: Rotten Tomatoes' crew list has none, and searches found none. No on-screen outfit articles.
- **Home Again (none).** Courtney Bright is costume designer per Rotten Tomatoes. No articles.
- **Hot Pursuit (none).** Catherine Marie Thomas is costume designer, per the MPA's "The Credits" (2015). It describes a police uniform and a "girly … red dress" but names no brands.

## Off-screen map

Event names, dates and places come from pages I opened.

- **2026-06-23 Elle world premiere, New York (unlikely).**
  - PureWow says it was custom Monse: a variation on the brand's $6,900 off-shoulder lace midi.
  - The date comes from Hello! (published June 24): "on Tuesday night". I didn't cite that article because it is framed around her son. The venue isn't given on any page I opened.
- **2026-06-20 Elle World pop-up launch, Hall des Lumières, New York (likely).**
  - Prada fall/winter 2026 ready-to-wear pink satin dress, pale pink satin clutch, and Christian Louboutin Miss Z 100mm pumps in Vintage Rose (Marie Claire, W, Zoe Report).
  - Marie Claire says that shoe colour is no longer available, though the style is.
  - The Zoe Report calls this event "the premiere"; Marie Claire and W call it the Elle World launch. The world premiere came three days later.
- **2025-11-06 Harper's Bazaar Women of the Year Awards, Claridge's, London (likely, thin sourcing).**
  - Only Tom + Lorenzo, a fashion blog, names the labels: Givenchy dress, Cartier jewelry, Christian Louboutin shoes.
  - Darling Magazine confirms the event, date and award.
  - Search snippets say "Givenchy Spring 2026" and "Louboutin Miss Z patent", but those come from CelebMafia (not credible) and Red Carpet Fashion Awards (403 to us). Harper's Bazaar's own coverage is off-limits.
- **2025 Gone Before Goodbye book tour, final day (likely).**
  - Victoria Beckham Eve midi dress in Fig, £890 / $1,350 (Woman & Home, Nov 6 2025, from her own Instagram post).
  - Neither the exact date nor the place is given. The US book came out Oct 14 2025, so this was between mid-October and Nov 6.
- **2025-10 New York, promoting The Morning Show and the book (likely).**
  - Woman & Home (Oct 18) names a Tory Burch cardigan and wool trouser set under an Altuzarra bouclé jacket.
  - AOL's own shopping desk (Oct 17, "this week") calls it a maroon three-piece suit with a $2,295 Altuzarra Astley jacket. The two disagree on the base pieces.
  - The exact day isn't given; AOL's "this week" places it in the week of Oct 13–17.
- **2025-09 New York, Morning Show season 4 press (likely).**
  - Bottega Veneta navy skirt suit (cropped jacket and mini), striped shirt, black pumps, and a DeMellier Midi New York tote (Woman & Home, Sept 30). The exact day isn't given.
- **2025-09-09 Morning Show season 4 world premiere, MoMA (likely).**
  - David Koma LBD with an asymmetric neckline and high-low skirt (W).
  - The venue and date come from Apple TV's own press release.
- **2025-06-18 Cannes Lions, Hello Sunshine session (likely).**
  - $2,500 Alexander McQueen wool-silk mini dress and Larroudé Deena pumps in Mushroom Grey Suede (Marie Claire).
  - The date is worked out from Marie Claire: the festival started June 16, and she spoke "on the third day".
- **2025-05-01 F1: The Academy screening, The Fillmore, Miami (likely).**
  - Oscar de la Renta belted tweed mini dress (Woman & Home, and Marie Claire's Cannes article).
  - The shoes are disputed: Marie Claire says patent Christian Louboutins, Woman & Home says plain white court shoes.
  - The date and venue come from Miami New Times. Hello Sunshine produced the series.
- **2025-01-29 Good Morning America (likely).**
  - The source is Your Next Shoes, a long-running celebrity shoe blog, so it's weaker than a magazine. It names:
    - Victoria Beckham Patch Pocket Jacket in Bluebell ($1,290) and Alina trousers ($750)
    - Max Mara Manuela coat
    - Celine Camille 16 Soft bag
    - Tiffany earrings
    - Christian Louboutin Condora Riviera pumps
  - The date comes from its photo caption.
- **2025-01-28 You're Cordially Invited New York screening, Jazz at Lincoln Center (likely).**
  - Louis Vuitton peplum jacket and tiered ruffled skirt set (GMA, Tom + Lorenzo, Your Next Shoes, and W's style-evolution gallery).
- **2025-01 You're Cordially Invited London special screening (likely, thin sourcing).**
  - Tom + Lorenzo names only "Dolce & Gabbana Black Ensemble", styled by Petra Flannery.
  - The date isn't given; Tom + Lorenzo posted on Jan 24 2025. A search snippet gives Jan 23 at the London Palladium, but it comes from a Footwear News copy on Yahoo, so I didn't use it.
  - Dolce & Gabbana runway pieces may not be sold.
- **2024-10-29 WSJ. Magazine Innovator Awards, MoMA (likely).**
  - Maticevski "Rhythm" one-shoulder dress (Fox News).
  - The date comes from GMA. GMA's article names no designer and is framed around family, so it's not in the list.
- **2024-09-15 Emmys, Los Angeles (unlikely).** Black strapless Dior gown with floral appliqué and a diamond pendant choker (Marie Claire). The date and city come from GMA's Emmys gallery.
- **2024-02-24 SAG Awards, Shrine Auditorium (unlikely).** Elie Saab spring 2024 couture (W's style-evolution gallery).
  - The venue comes from Hello!.
  - The date is worked out from Hello!'s timestamp (Feb 25 2024, 4:09 GMT, which is the evening of Feb 24 in Los Angeles).
- **2024-01-14 Critics Choice Awards, Barker Hangar (unlikely).**
  - CELINE by Hedi Slimane dress with Tiffany & Co. jewelry (W gallery).
  - A Marie Claire search snippet calls it custom; I didn't open that page.
- **2024-01-07 Golden Globes, Beverly Hilton (unlikely).**
  - Monique Lhuillier dress, Jimmy Choo heels and Tiffany & Co. jewelry (W gallery). The gown is probably not sold.
  - A Footwear News headline names the shoes as Jimmy Choo Anouk satin pumps, but it's off-limits for us.

**Found, but left out (nothing identified, not work, or off-limits):**
- **"Lucky" premiere, July 13 2026, DGA Los Angeles:** black corset mini, but no designer named (Entertainment Now; ARY News in search results).
- **The Last Thing He Told Me season 2 event, Feb 12 2026, West Hollywood EDITION:** the date and venue come from Apple's press release. Her burgundy skirt suit has no designer in any result. The one AOL write-up has a Footwear News-style headline, so I didn't open it.
- **Amazon Upfront, May 14 2024, Pier 36:** pink tweed jacket and mini skirt, with no brand in Hello!. A search summary says Dolce & Gabbana, but the source is unclear.
- **PaleyFest, April 12 2024:** the only coverage is a Footwear News copy on Yahoo and Star Style (fan ID). Left out.
- **Kelly Clarkson Show, Jan 2025:** red suit with no designer. A Cuyana Ola bag appears in an AOL piece of unknown origin, not opened.
- **Tiffany & Co. launch in Beverly Hills:** David Koma pre-fall 2024 per a Yahoo snippet of unknown origin. The date isn't known, so I didn't open it.
- **Private-life items:**
  - 50th birthday party, Nashville, March 2026: custom GapStudio dress by Zac Posen, a gift from Flannery (Marie Claire)
  - NYC lunch, Aug 2024: Chanel slingbacks (Marie Claire)
  - Draper James dresses at family outings
  - Instagram from her Nashville home (Woman & Home, Aug 2024)
- **No appearances found** at the 2026 Golden Globes or 2026 Emmys: she isn't in W's galleries for either. None found at the 2025 or 2026 Vanity Fair Oscar parties either.

## Sites that blocked us or failed

- **en.wikipedia.org API:** rate limit ("too many requests") after 12 successful calls, caused by my own pace. I treated it as a 429 and didn't open Wikipedia again with any tool.
- **justjared.com:** 403 (Women of the Year article)
- **redcarpet-fashionawards.com:** 403
- **backstage.com:** 403 (Morning Show season 1 costume interview)
- **lafayette148ny.com:** 403 (the "As Seen In The Morning Show" capsule page)
- **Not opened, per the standing list:**
  - Hollywood Reporter (Little Fires Everywhere costume interview, Morning Show season 4 interviews)
  - WWD and Footwear News, including the Yahoo AU/AOL copies with Footwear News-style headlines (London screening, LA premiere, PaleyFest, Golden Globes shoes, The Last Thing He Told Me event)
  - Harper's Bazaar
  - InStyle and its AOL copies
  - CNN and its KEYT/KRDO copies
  - The Knot
  - Fashionista
- **Read with curl, using our own User-Agent from scripts/ua.js (all 200):** Marie Claire, W, Zoe Report, Bustle, Woman & Home, GMA, PureWow, Hello!, Fox News, Miami New Times, Tom + Lorenzo, Your Next Shoes, Entertainment Now, Express Tribune, Darling Magazine, Apple TV press, Rotten Tomatoes, MPA, Vogue, Who What Wear, Mic, CinemaBlend, The Ethos, Americana Manhasset, AOL Shopping, Hola.
- WebFetch cut two Marie Claire pages short. I re-read them with curl and our User-Agent, and both returned 200.
