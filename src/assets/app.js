// Outbound shop clicks: one GA4 affiliate_click per exact, close-match, resale, or similar link.
// Beacon transport keeps target=_blank and middle-clicks from waiting on analytics.
(function () {
  function track(e) {
    try {
      if (e.type === 'click' && e.button !== 0) return;
      if (e.type === 'auxclick' && e.button !== 1) return;
      var a = e.target && e.target.closest && e.target.closest('a[data-shop]');
      if (!a || typeof window.gtag !== 'function') return;
      window.gtag('event', 'affiliate_click', {
        retailer: a.getAttribute('data-retailer') || undefined,
        item_name: a.getAttribute('data-item-name') || a.getAttribute('data-piece') || undefined,
        item_brand: a.getAttribute('data-item-brand') || a.getAttribute('data-brand') || undefined,
        link_type: a.getAttribute('data-shop') || undefined,
        link_url: a.href || a.getAttribute('href') || undefined,
        page_path: location.pathname,
        is_affiliate: a.getAttribute('data-affiliate') === 'true',
        transport_type: 'beacon'
      });
    } catch (err) {}
  }
  document.addEventListener('click', track);
  document.addEventListener('auxclick', track);
})();

// Mobile header: keep search behind a toggle so the sticky bar stays one row.
(function () {
  var btn = document.querySelector('.search-toggle');
  var header = document.querySelector('.site-header');
  var input = document.getElementById('q-top');
  if (!btn || !header) return;
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('search-open');
    btn.setAttribute('aria-expanded', String(open));
    if (open && input) input.focus();
  });
})();

// Character filter on show and film pages: show only one character's looks.
(function () {
  var group = document.querySelector('.filters');
  if (!group) return;
  group.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    var f = btn.getAttribute('data-filter');
    group.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    document.querySelectorAll('.look').forEach(function (l) { l.hidden = !!f && l.getAttribute('data-char') !== f; });
    document.querySelectorAll('.looks').forEach(function (s) {
      var sec = s.closest('section.block');
      if (sec) sec.hidden = !s.querySelector('.look:not([hidden])');
    });
  });
})();

// Search page: text search plus filters (who, show or movie, episode, piece, color, pattern).
// Reads search-index.json; the filter state lives in the URL so a search can be shared.
(function () {
  var form = document.getElementById('search-form');
  if (!form) return;
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  var grid = document.getElementById('item-results');
  var more = document.getElementById('more');
  var status = document.getElementById('search-status');
  var clearBtn = document.getElementById('f-clear');
  var epWrap = document.getElementById('f-ep-wrap');
  var sel = { person: 'f-person', where: 'f-where', ep: 'f-ep', cat: 'f-cat', pattern: 'f-pattern' };
  Object.keys(sel).forEach(function (k) { sel[k] = document.getElementById(sel[k]); });
  var colorBtns = Array.prototype.slice.call(form.querySelectorAll('[data-color]'));
  var base = document.body.getAttribute('data-base') || '';
  var KEYS = ['q', 'person', 'where', 'ep', 'cat', 'color', 'pattern'];
  var PAGE = 48;
  var state = {}, D = null, items = [], shown = PAGE, words = [];
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function readUrl() {
    var p = new URLSearchParams(location.search);
    KEYS.forEach(function (k) { state[k] = p.get(k) || ''; });
  }
  function writeUrl() {
    var p = new URLSearchParams();
    KEYS.forEach(function (k) { if (state[k]) p.set(k, state[k]); });
    var s = p.toString();
    history.replaceState(null, '', s ? '?' + s : location.pathname);
  }

  function prep() {
    items = D.items.map(function (r, i) {
      var person = D.people[r[0]] || { n: '', s: '' };
      var app = r[1].charAt(0) === 'a';
      var w = (app ? D.apps : D.titles)[+r[1].slice(1)] || { n: '', s: '' };
      var ep = r[2] >= 0 ? D.eps[r[2]] : null;
      var o = { i: i, person: person.s, where: app ? 'appearances' : w.s, ep: r[2] >= 0 ? String(r[2]) : '', cat: r[3], fams: r[4] ? r[4].split(' ') : [],
        pattern: r[5], brand: r[6], name: r[7], color: r[8], u: r[9], img: r[10], sw: r[11].split('|'), st: r[12], shop: r[13], character: r[14] };
      o.who = app ? person.n + ' at ' + w.n : person.n + (o.character ? ' as ' + o.character : '') + ', ' + w.n + (ep ? ' S' + ep.s + 'E' + ep.e : '');
      o.text = norm([o.brand, o.name, o.color, D.cats[o.cat], o.fams.map(function (f) { return D.fams[f]; }).join(' '), D.pats[o.pattern] || '',
        person.n, o.character, w.n, app ? w.d : w.net, ep ? 's' + ep.s + 'e' + ep.e + ' ' + ep.n : ''].join(' '));
      return o;
    });
  }

  function catOk(o, v) {
    if (!v) return true;
    if (v.indexOf('g:') === 0) { var g = D.groups[v.slice(2)]; return !!g && g.indexOf(o.cat) >= 0; }
    return o.cat === v;
  }
  // True if the item passes the text search and every filter except `skip` (used for counts).
  function match(o, skip) {
    for (var i = 0; i < words.length; i++) if (o.text.indexOf(words[i]) < 0) return false;
    if (skip !== 'person' && state.person && o.person !== state.person) return false;
    if (skip !== 'where' && state.where && o.where !== state.where) return false;
    if (skip !== 'ep' && state.ep && o.ep !== state.ep) return false;
    if (skip !== 'cat' && !catOk(o, state.cat)) return false;
    if (skip !== 'color' && state.color && o.fams.indexOf(state.color) < 0) return false;
    if (skip !== 'pattern' && state.pattern && o.pattern !== state.pattern) return false;
    return true;
  }

  // Episode choices follow the chosen show.
  function fillEpisodes() {
    var title = D.titles.filter(function (t) { return t.s === state.where; })[0];
    var tIdx = title ? D.titles.indexOf(title) : -1;
    var opts = D.eps.map(function (e, i) { return [e, i]; }).filter(function (x) { return x[0].t === tIdx; });
    epWrap.hidden = !opts.length;
    if (!opts.length) state.ep = '';
    sel.ep.innerHTML = '<option value="">Every episode</option>' + opts.map(function (x) {
      return '<option value="' + x[1] + '">S' + x[0].s + ' E' + x[0].e + (x[0].n ? ' · ' + esc(x[0].n) : '') + '</option>';
    }).join('');
  }

  // Each option shows how many pieces it would leave, given the other filters.
  function updateCounts() {
    Object.keys(sel).forEach(function (f) {
      var pool = items.filter(function (o) { return match(o, f); });
      Array.prototype.forEach.call(sel[f].options, function (op) {
        if (!op.value) return;
        if (!op.hasAttribute('data-label')) op.setAttribute('data-label', op.textContent);
        var v = op.value, n = 0;
        for (var i = 0; i < pool.length; i++) {
          var o = pool[i];
          if (f === 'cat' ? catOk(o, v) : String(o[f]) === v) n++;
        }
        op.textContent = op.getAttribute('data-label') + ' (' + n + ')';
        op.disabled = !n && v !== state[f];
      });
      sel[f].value = state[f];
    });
    var cpool = items.filter(function (o) { return match(o, 'color'); });
    colorBtns.forEach(function (b) {
      var k = b.getAttribute('data-color');
      var n = cpool.filter(function (o) { return o.fams.indexOf(k) >= 0; }).length;
      b.setAttribute('aria-pressed', String(state.color === k));
      b.disabled = !n && state.color !== k;
      b.title = n + (n === 1 ? ' piece' : ' pieces');
    });
  }

  function swatchHtml(sw) {
    return '<span class="sw' + (sw[2] ? ' p-' + sw[2] : '') + (sw[1] ? ' two' : '') + '" style="--a:' + sw[0] + (sw[1] ? ';--b:' + sw[1] : '') + '" aria-hidden="true"></span>';
  }
  function itemHtml(o) {
    var media = o.img ? '<a class="item-img" href="' + esc(o.u) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(o.img) + '" alt="" loading="lazy" decoding="async"></a>' : '';
    return '<li class="item' + (o.img ? ' has-img' : '') + '">' + media + '<div class="item-body">' +
      '<p class="item-kicker">' + esc(D.cats[o.cat] || '') + (o.color ? ' · ' + esc(o.color) : '') + '</p>' +
      '<h4 class="item-name">' + (o.brand ? '<span class="item-brand">' + esc(o.brand) + '</span> ' : '') + esc(o.name) + '</h4>' +
      '<p class="item-look"><a href="' + esc(o.u) + '">' + esc(o.who) + '</a></p>' +
      '<p class="item-meta"><span class="badge b-' + D.statusKeys[o.st] + '">' + esc(D.status[o.st]) + '</span>' + (o.shop ? ' <span class="shop-tag">Store link</span>' : '') + '</p>' +
      '</div></li>';
  }

  // People, shows, episodes, appearances and brands whose names match the text search.
  function entityHits() {
    if (!words.length) return [];
    var groups = [['Celebrity', D.people], ['TV show', D.titles.filter(function (t) { return !t.f; })], ['Film', D.titles.filter(function (t) { return t.f; })],
      ['Appearance', D.apps], ['Brand', D.brands]];
    var hits = [];
    groups.forEach(function (g, gi) {
      g[1].forEach(function (e) {
        var extra = g[0] === 'Appearance' ? (D.people[e.p] || {}).n : '';
        var all = norm(e.n + ' ' + (e.d || '') + ' ' + (e.k || '') + ' ' + (extra || ''));
        if (!words.every(function (w) { return all.indexOf(w) >= 0; })) return;
        var name = norm(e.n), q = words.join(' ');
        hits.push({ t: g[0], n: g[0] === 'Appearance' ? (extra + ' at ' + e.n) : e.n, u: e.u, d: e.d, s: gi * 10 - (name.indexOf(q) === 0 ? 5 : name.indexOf(q) >= 0 ? 3 : 0) });
      });
    });
    D.eps.forEach(function (e) {
      var t = D.titles[e.t];
      var all = norm(t.n + ' s' + e.s + 'e' + e.e + ' season ' + e.s + ' episode ' + e.e + ' ' + e.n);
      if (words.every(function (w) { return all.indexOf(w) >= 0; })) hits.push({ t: 'Episode', n: t.n + ' S' + e.s + ' E' + e.e, u: e.u, d: e.n, s: 25 });
    });
    return hits.sort(function (a, b) { return a.s - b.s; }).slice(0, 12);
  }

  function run(resetPage) {
    if (resetPage) shown = PAGE;
    words = norm(state.q).trim().split(/\s+/).filter(Boolean);
    var top = document.getElementById('q-top');
    if (top) top.value = state.q;
    updateCounts();
    var filtered = KEYS.some(function (k) { return k !== 'q' && state[k]; });
    var hits = items.filter(function (o) { return match(o); }).sort(function (a, b) {
      return (b.img ? 2 : 0) + b.shop - ((a.img ? 2 : 0) + a.shop) || a.st - b.st || a.i - b.i;
    });
    var ents = entityHits();
    list.innerHTML = ents.map(function (h) {
      return '<li><a href="' + esc(h.u) + '"><span class="r-type">' + esc(h.t) + '</span><span class="r-name">' + esc(h.n) + '</span><span class="r-detail">' + esc(h.d || '') + '</span></a></li>';
    }).join('');
    list.hidden = !ents.length;
    grid.innerHTML = hits.slice(0, shown).map(itemHtml).join('');
    more.hidden = hits.length <= shown;
    var n = hits.length;
    status.textContent = !words.length && !filtered ? 'All ' + n + ' pieces. Search or pick a filter to narrow them down.'
      : n ? n + (n === 1 ? ' piece' : ' pieces') + ' match.' : 'No pieces match. Try removing a filter.';
    clearBtn.hidden = !words.length && !filtered;
  }

  function set(k, v) {
    state[k] = v;
    if (k === 'where') { state.ep = ''; fillEpisodes(); }
    writeUrl();
    run(true);
  }

  readUrl();
  input.value = state.q;
  fetch(base + '/search-index.json').then(function (r) { return r.json(); }).then(function (d) {
    D = d;
    prep();
    var ep = state.ep;
    fillEpisodes();
    state.ep = ep && D.eps[+ep] ? ep : '';
    run(true);
  });
  input.addEventListener('input', function () { if (D) set('q', input.value); });
  Object.keys(sel).forEach(function (k) { sel[k].addEventListener('change', function () { if (D) set(k, sel[k].value); }); });
  colorBtns.forEach(function (b) {
    b.addEventListener('click', function () { if (D) set('color', state.color === b.getAttribute('data-color') ? '' : b.getAttribute('data-color')); });
  });
  clearBtn.addEventListener('click', function () {
    KEYS.forEach(function (k) { state[k] = ''; });
    input.value = '';
    fillEpisodes();
    writeUrl();
    run(true);
  });
  more.addEventListener('click', function () { shown += PAGE; run(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  if (!state.q && !location.search) input.focus();
})();

// Instagram embeds report their height by postMessage once loaded; size each frame to its post.
(function () {
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://www.instagram.com') return;
    var d = e.data;
    try { if (typeof d === 'string') d = JSON.parse(d); } catch (err) { return; }
    if (!d || d.type !== 'MEASURE' || !d.details || !d.details.height) return;
    var frames = document.querySelectorAll('iframe.ig-frame');
    for (var i = 0; i < frames.length; i++) if (frames[i].contentWindow === e.source) frames[i].style.height = Math.ceil(d.details.height) + 'px';
  });
})();
