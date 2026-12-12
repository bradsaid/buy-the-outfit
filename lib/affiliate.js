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
  rakuten: (cfg, r, url) => cfg.rakuten_id && r.mid && `https://click.linksynergy.com/deeplink?id=${enc(cfg.rakuten_id)}&mid=${enc(r.mid)}&murl=${enc(url)}`,
  // Awin (now also home to former ShareASale programs).
  awin: (cfg, r, url) => cfg.awin_id && r.mid && `https://www.awin1.com/cread.php?awinmid=${enc(r.mid)}&awinaffid=${enc(cfg.awin_id)}&ued=${enc(url)}`,
  // CJ: needs the advertiser to allow deep links; "mid" here is CJ's link ID for that advertiser.
  cj: (cfg, r, url) => cfg.cj_pid && r.mid && `https://www.jdoqocy.com/click-${enc(cfg.cj_pid)}-${enc(r.mid)}?url=${enc(url)}`,
};
const CATCH_ALL = {
  skimlinks: (id, url) => `https://go.skimresources.com/?id=${enc(id)}&xs=1&url=${enc(url)}`,
  sovrn: (key, url) => `https://redirect.viglink.com?key=${enc(key)}&u=${enc(url)}`,
};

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

module.exports = { makeLinker, NETWORKS: Object.keys(NETWORKS), CATCH_ALL: Object.keys(CATCH_ALL) };
