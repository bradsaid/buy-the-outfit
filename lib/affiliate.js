// Turns a plain store link into an affiliate link, at build time, using the programs the site has
// joined. Nothing here needs JavaScript in the browser: the finished pages carry the tracked links.
//
// Order of preference for a store link:
//   1. A direct program for that store (data/retailers.json names its network and merchant ID,
//      and site.config.json "affiliate" holds your publisher ID for that network).
//   2. A store-specific link template from the network's dashboard (Impact and others), with {url}.
//   3. The catch-all network (Skimlinks or Sovrn), which pays on thousands of stores at once.
//   4. The plain link, unchanged.
'use strict';

const enc = encodeURIComponent;

// Deep-link formats. Each takes your publisher ID(s), the store's merchant ID and the product URL.
const NETWORKS = {
  // Rakuten Advertising (LinkShare): publisher "id" is the encrypted ID from Links > Deep Linking.
  // The SID alone cannot build a link. mid is that advertiser's Rakuten MID.
  rakuten: (cfg, r, url) => cfg.rakuten_id && r.mid && `https://click.linksynergy.com/deeplink?id=${enc(cfg.rakuten_id)}&mid=${enc(r.mid)}&murl=${enc(url)}`,
  // Awin. mid is the merchant's awinmid.
  awin: (cfg, r, url) => cfg.awin_id && r.mid && `https://www.awin1.com/cread.php?awinmid=${enc(r.mid)}&awinaffid=${enc(cfg.awin_id)}&ued=${enc(url)}`,
  // CJ. mid is the advertiser's AID. anrdoezrs.net is a CJ click domain.
  cj: (cfg, r, url) => cfg.cj_pid && r.mid && `https://www.anrdoezrs.net/click-${enc(cfg.cj_pid)}-${enc(r.mid)}?url=${enc(url)}`,
  // Partnerize. camref is per brand, from that campaign. The publisher ID is not a camref.
  partnerize: (cfg, r, url) => r.camref && `https://prf.hn/click/camref:${enc(r.camref)}/destination:${enc(url)}`,
};
const ALREADY = /click\.linksynergy\.com|awin1\.com\/cread\.php|anrdoezrs\.net\/click-|jdoqocy\.com\/click-|prf\.hn\/click\/|go\.skimresources\.com|redirect\.viglink\.com/i;
const CATCH_ALL = {
  skimlinks: (id, url) => `https://go.skimresources.com/?id=${enc(id)}&xs=1&url=${enc(url)}`,
  sovrn: (key, url) => `https://redirect.viglink.com?key=${enc(key)}&u=${enc(url)}`,
};

// An Amazon product URL becomes https://www.amazon.com/dp/ASIN, plus ?tag= only when a tag is set.
// Search URLs are not rewritten here.
function amazonProduct(url, tag) {
  let host = '';
  try { host = new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch { return null; }
  if (host !== 'amazon.com') return null;
  const m = String(url).match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:[/?]|$)/i);
  if (!m) return null;
  const base = `https://www.amazon.com/dp/${m[1].toUpperCase()}`;
  return tag ? `${base}?tag=${enc(tag)}` : base;
}

function makeLinker(config, retailerData) {
  const cfg = config.affiliate || {};
  const retailers = (retailerData.retailers || []).map((r) => ({ ...r, domains: [r.domain, ...(r.also || [])].filter(Boolean) }));
  const catchAll = cfg.skimlinks_id ? ['skimlinks', cfg.skimlinks_id] : cfg.sovrn_key ? ['sovrn', cfg.sovrn_key] : null;
  const stats = {};
  const count = (k) => { stats[k] = (stats[k] || 0) + 1; };

  const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };
  const retailerFor = (url) => {
    const h = hostOf(url);
    return retailers.find((r) => r.domains.some((d) => h === d || h.endsWith('.' + d))) || null;
  };

  function link(url) {
    if (ALREADY.test(url || '')) { count('already'); return { url, retailer: retailerFor(url), via: 'already' }; }
    const amazon = amazonProduct(url, config.amazon_tag || '');
    if (amazon) { count(config.amazon_tag ? 'amazon' : 'none'); return { url: amazon, retailer: null, via: config.amazon_tag ? 'amazon' : null }; }
    const r = retailerFor(url);
    if (r && r.joined !== false) {
      const direct = r.network && NETWORKS[r.network] && NETWORKS[r.network](cfg, r, url);
      if (direct) { count(r.network); return { url: direct, retailer: r, via: r.network }; }
      if (r.template && r.template.includes('{url}')) { count(r.network || 'template'); return { url: r.template.replace('{url}', enc(url)), retailer: r, via: r.network || 'template' }; }
    }
    if (catchAll && !(r && r.no_catch_all)) { count(catchAll[0]); return { url: CATCH_ALL[catchAll[0]](catchAll[1], url), retailer: r, via: catchAll[0] }; }
    count('none');
    return { url, retailer: r, via: null };
  }

  // "Similar at …" search links for the stores listed in config.affiliate.similar_at.
  function similar(query) {
    return (cfg.similar_at || []).map((key) => {
      const r = retailers.find((x) => x.key === key);
      if (!r || !r.search) return null;
      const target = r.search.replace('{q}', enc(query));
      return { label: r.name, ...link(target) };
    }).filter(Boolean);
  }

  return { link, similar, retailerFor, stats, catchAll: catchAll && catchAll[0] };
}

module.exports = { makeLinker, amazonProduct, NETWORKS: Object.keys(NETWORKS), CATCH_ALL: Object.keys(CATCH_ALL) };
