/* Fenice — Settori dropdown. Populates #settori-menu from /sectors.json.
   Live sectors = clickable links · coming = greyed "Presto". Shared by home + sector pages. */
(function () {
  var dd = document.getElementById('settori-dd');
  var menu = document.getElementById('settori-menu');
  if (!dd || !menu) return;

  function isEN() { return document.body.classList.contains('lang-en'); }
  var norm = function (p) { return (p || '').replace(/\.(php|html)$/, '').replace(/\/$/, '') || '/'; };

  fetch('sectors.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var en = isEN();
      var soon = en ? 'Soon' : 'Presto';
      menu.textContent = '';
      (data.sectors || []).forEach(function (s) {
        var name = en ? (s.name_en || s.name_it) : s.name_it;
        if (s.status === 'live') {
          var a = document.createElement('a');
          a.href = s.url;
          a.className = 'dd-item';
          if (norm(location.pathname) === norm(s.url)) a.classList.add('active');
          a.textContent = name;
          menu.appendChild(a);
        } else {
          var sp = document.createElement('span');
          sp.className = 'dd-item dd-soon';
          var t = document.createElement('span'); t.textContent = name;
          var em = document.createElement('em'); em.textContent = soon;
          sp.appendChild(t); sp.appendChild(document.createTextNode(' ')); sp.appendChild(em);
          menu.appendChild(sp);
        }
      });
    })
    .catch(function () {});

  window.toggleSettori = function (e) {
    e.preventDefault(); e.stopPropagation();
    dd.classList.toggle('open');
  };
  document.addEventListener('click', function (e) {
    if (!dd.contains(e.target)) dd.classList.remove('open');
  });
})();
