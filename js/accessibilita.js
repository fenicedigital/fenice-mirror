/* Accessibilita' del sito pubblico — Sess.805, 24/12/2026.
   Lo stato aperto/chiuso di menu e domande vive nella classe «open»: qui lo si dice anche a chi non vede,
   osservando la classe, cosi' nessuna pagina deve ricordarsene. Esc chiude e riporta il fuoco al pulsante. */
(function () {
  function lega(pulsante, pannello, osservato) {
    if (!pulsante || !osservato) return;
    if (pannello && pannello.id) pulsante.setAttribute('aria-controls', pannello.id);
    function dici() { pulsante.setAttribute('aria-expanded', osservato.classList.contains('open') ? 'true' : 'false'); }
    dici();
    new MutationObserver(dici).observe(osservato, { attributes: true, attributeFilter: ['class'] });
  }
  var ham = document.getElementById('hamburger'), links = document.getElementById('nav-links');
  var dd = document.getElementById('settori-dd'), tr = dd && dd.querySelector('.nav-dd-trigger');
  lega(ham, links, links);
  lega(tr, document.getElementById('settori-menu'), dd);
  Array.prototype.forEach.call(document.querySelectorAll('.faq-question'), function (q, i) {
    var r = q.parentElement.querySelector('.faq-answer');
    if (r && !r.id) r.id = 'risposta-' + (i + 1);
    lega(q, r, q);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (dd && dd.classList.contains('open')) {
      dd.classList.remove('open');
      if (dd.contains(document.activeElement)) tr.focus();
    } else if (links && links.classList.contains('open') && window.closeMenu) {
      var dentro = links.contains(document.activeElement);
      window.closeMenu();
      if (dentro && ham) ham.focus();
    }
  });
  /* «Live» sfuma la pagina prima di uscire: tornando indietro restava invisibile. */
  window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.style.opacity = ''; });
})();
