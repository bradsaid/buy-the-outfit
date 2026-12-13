Context: I'm building a static site, Celeb Outfit List (celeboutfitlist.com), that lists what actors wore in their shows, films and public appearances, with a source for every identification and a link to buy each piece. The pieces below were put on the site before our current rules existed. Your job is to check each one against the rules and say what to do with it. You are reviewing, not adding: don't research new looks.

Today is {{TODAY}}.

Person: {{NAME}} (slug "{{SLUG}}").

For every piece below, open its source page and decide:
- **keep**: the source names this piece (brand and product, or brand and an unmistakable description) for this character in this scene or episode, the color is the one the source gives or shows, and the store link is one the article itself links in its text, or the same product in the same color at another store.
- **unlink**: the identification holds, but the store link doesn't: it came from a "shop the look" widget, a carousel or an "exact match" card rather than the article's text; it's a different color or variant from the one worn; it's a "similar" pick; or the page is gone (404), redirects to a search page, or is sold out in that color everywhere you can see. Keep the piece, drop the link.
- **drop**: the source doesn't support the piece. It doesn't name it, names it for a different scene or character, offers it only as a "get the look" or "similar" pick, or its own photo contradicts its text. Also drop pieces whose only source is a fan ID site, an aggregator or a shopping blog (WornOnTV, Spotern, CelebMafia, Just Jared and the like).
- **fix**: the identification holds but a field is wrong (color, name, status, a better store link the article itself gives, a US page for the same product). Say exactly what to change.

If the source page won't open for you (403, 429, paywall, bot check), say **unchecked** and why. Don't reach it another way. A Yahoo, AOL or MSN copy of the same article published by the outlet itself is fine to read.

Status words: "confirmed" means the costume designer, the brand, the person or the production said so; "identified" means a credible fashion outlet named it; "custom" means made for the role; "vintage" means no longer sold new.

{{RULES}}

Pieces to check (the id is what you copy into your answer):
{{AUDIT_ITEMS}}

Write your answer to {{OUT}}/audit.json as
{
  "verdicts": [
    { "id": "<id from the list>", "verdict": "keep|unlink|drop|fix|unchecked",
      "fix": { "color": "...", "name": "...", "status": "...", "product_url": "...", "alt_urls": ["..."] },
      "reason": "one or two sentences: what the source says, and why this verdict",
      "evidence": "the URL you read" }
  ]
}
Give "fix" only with verdict "fix", and only the fields that change. Give every piece a verdict. Then write {{OUT}}/audit_notes.md: what you read, what blocked you, and anything else wrong on these pages that a reader would notice (a scene described wrongly, a character's name misspelled, an episode number off).

Don't log in anywhere. Don't put any personal information about the operator in any request.

When done, reply in under 150 words: counts by verdict, the main problems you found, and which sources blocked you.
