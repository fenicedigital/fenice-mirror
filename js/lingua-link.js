/* La lingua segue chi arriva da un link ?lang=en e non ha scelto col clic — Sess.805, 25/12/2026.
   Non si salva niente nel browser: si aggiunge ?lang= al link interno nel momento in cui lo si usa.
   Nel sorgente gli indirizzi restano puliti, e chi ha gia' scelto la lingua col clic non vede parametri. */
(function () {
  var FUORI = /^\/(hq|login|aria-meeting)(\/|$)/, FILE = /\.(?!html?$|php$)[a-z0-9]+$/i;
  function salvata() { try { return localStorage.getItem('fenice-lang') || 'it'; } catch (e) { return 'it'; } }
  function sistema(ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    var pulito = a.getAttribute('data-href-pulito') || a.getAttribute('href');
    if (/^(#|[a-z]+:(?!\/\/))/i.test(pulito)) return;
    var u = new URL(pulito, location.href), lang = document.documentElement.lang;
    if (u.origin !== location.origin || FUORI.test(u.pathname) || FILE.test(u.pathname)) return;
    if ((lang === 'it' || lang === 'en') && lang !== salvata() && !u.searchParams.has('lang')) {
      u.searchParams.set('lang', lang);
      a.setAttribute('data-href-pulito', pulito);
      a.setAttribute('href', u.pathname + u.search + u.hash);
    } else if (a.hasAttribute('data-href-pulito')) {
      a.setAttribute('href', pulito);
      a.removeAttribute('data-href-pulito');
    }
  }
  // pointerdown copre anche il tasto centrale e «apri in un'altra scheda»; click copre la tastiera
  ['pointerdown', 'click'].forEach(function (t) { document.addEventListener(t, sistema, true); });
})();
