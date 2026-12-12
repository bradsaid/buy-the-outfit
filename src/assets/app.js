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

// Search page: loads search-index.json and ranks matches for the ?q= query.
(function () {
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  if (!input || !list) return;
  var status = document.getElementById('search-status');
  var base = document.body.getAttribute('data-base') || '';
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var rank = { 'Celebrity': 0, 'TV show': 1, 'Film': 1, 'Brand': 2 };
  var index = null;
  function run() {
    var q = norm(input.value).trim();
    var top = document.getElementById('q-top');
    if (top) top.value = input.value;
    if (!q) { list.innerHTML = ''; status.textContent = ''; return; }
    var words = q.split(/\s+/);
    var hits = index.map(function (e) {
      var name = norm(e.n), all = name + ' ' + norm(e.d) + ' ' + norm(e.k) + ' ' + norm(e.t);
      if (!words.every(function (w) { return all.indexOf(w) >= 0; })) return null;
      var score = (rank[e.t] !== undefined ? rank[e.t] : 3) * 10 - (name.indexOf(q) === 0 ? 5 : name.indexOf(q) >= 0 ? 3 : 0);
      return { e: e, s: score };
    }).filter(Boolean).sort(function (a, b) { return a.s - b.s; }).slice(0, 60);
    status.textContent = hits.length ? hits.length + (hits.length === 60 ? '+' : '') + ' results' : 'No matches. Try an actor, a show or a brand.';
    list.innerHTML = hits.map(function (h) {
      return '<li><a href="' + esc(h.e.u) + '"><span class="r-type">' + esc(h.e.t) + '</span><span class="r-name">' + esc(h.e.n) + '</span><span class="r-detail">' + esc(h.e.d) + '</span></a></li>';
    }).join('');
  }
  input.value = new URLSearchParams(location.search).get('q') || '';
  fetch(base + '/search-index.json').then(function (r) { return r.json(); }).then(function (d) { index = d; run(); });
  input.addEventListener('input', function () {
    if (!index) return;
    run();
    history.replaceState(null, '', input.value ? '?q=' + encodeURIComponent(input.value) : location.pathname);
  });
  input.closest('form').addEventListener('submit', function (e) { e.preventDefault(); });
  input.focus();
})();
