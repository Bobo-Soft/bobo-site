/* BOBO — scriptul comun al site-ului. Fără dependențe.
   1) Stil Vintage/Modern, meniul pe telefon, limba RO/EN (doar pe paginile care au dicționar EN: window.BOBO_EN).
   2) Întrebări frecvente: deschide <details> din ancoră.
   3) BOBO Transcriere: descărcări din config/descarcari.json, plată din config/plati.json, cod de recomandare (?ref=COD).
   4) BOBO Browser: contoarele live (opționale; tac dacă API-ul nu răspunde).
   Pagina funcționează și fără JavaScript: valorile statice din HTML rămân vizibile. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stocare indisponibilă */ } }
  };
  // rădăcina site-ului, relativ la pagina curentă (pusă de șablon pe <body data-root="../">)
  var ROOT = document.body.getAttribute('data-root') || '';

  // ---------- stil ----------
  var stV = $('#stVintage'), stM = $('#stModern');
  function setStyle(s) {
    document.documentElement.dataset.style = s;
    if (stV) stV.setAttribute('aria-pressed', s === 'vintage');
    if (stM) stM.setAttribute('aria-pressed', s === 'modern');
    store.set('bobo-style', s);
  }
  if (stV) stV.onclick = function () { setStyle('vintage'); };
  if (stM) stM.onclick = function () { setStyle('modern'); };
  setStyle(store.get('bobo-style') || 'modern');

  // ---------- limbă (doar unde există traducere) ----------
  var EN = window.BOBO_EN, lang = 'ro', RO = {};
  var lnRo = $('#lnRo'), lnEn = $('#lnEn'), langSeg = $('#langSeg');
  function t(k) { return (lang === 'en' ? EN : RO)[k] || RO[k] || k; }
  window.boboT = t;
  if (EN && langSeg) {
    langSeg.hidden = false;
    $$('[data-i18n]').forEach(function (e) { RO[e.dataset.i18n] = e.textContent; });
    $$('[data-i18n-html]').forEach(function (e) { RO[e.dataset.i18nHtml] = e.innerHTML; });
    Object.assign(RO, window.BOBO_RO_EXTRA || {});
    var setLang = function (l) {
      lang = l; document.documentElement.lang = l;
      $$('[data-i18n]').forEach(function (e) { e.textContent = t(e.dataset.i18n); });
      $$('[data-i18n-html]').forEach(function (e) { e.innerHTML = t(e.dataset.i18nHtml); });
      lnRo.setAttribute('aria-pressed', l === 'ro'); lnEn.setAttribute('aria-pressed', l === 'en');
      store.set('bobo-lang', l);
    };
    lnRo.onclick = function () { setLang('ro'); };
    lnEn.onclick = function () { setLang('en'); };
    if (store.get('bobo-lang') === 'en') setLang('en');
  }

  // ---------- meniu ----------
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  if (menuBtn && nav) {
    var close = function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
    menuBtn.onclick = function () { var o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); };
    $$('a', nav).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menuBtn.focus(); } });
  }

  // ---------- <details> din ancoră ----------
  function openFromHash() {
    if (!location.hash) return;
    var el = null;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* ancoră scrisă greșit */ }
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // ---------- utilitare ----------
  function getJSON(path) {
    if (!window.fetch || location.protocol === 'file:') return Promise.reject(new Error('fetch indisponibil'));
    return fetch(ROOT + path, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function fmtSize(b) {
    if (typeof b !== 'number' || !isFinite(b) || b <= 0) return '';
    if (b >= 1073741824) return (b / 1073741824).toFixed(2).replace('.', ',') + ' GB';
    if (b >= 1048576) return (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
    return Math.round(b / 1024) + ' KB';
  }
  function setText(root, sel, v) { var e = $(sel, root); if (e && v !== undefined && v !== null && v !== '') e.textContent = v; }

  // ---------- cod de recomandare (preluat din mini-site-ul BOBO Transcriere) ----------
  var REF_KEY = 'bobo_transcriere_ref', REF_DAYS = 60, REF_OK = /^[A-Za-z0-9][A-Za-z0-9_-]{1,39}$/;
  function refLoad() {
    try {
      var raw = localStorage.getItem(REF_KEY); if (!raw) return null;
      var v = JSON.parse(raw);
      if (!v || !REF_OK.test(v.code)) return null;
      if (!v.acord) { localStorage.removeItem(REF_KEY); return null; } // păstrat înainte de întrebarea despre acord
      if (Date.now() - v.t > REF_DAYS * 864e5) { localStorage.removeItem(REF_KEY); return null; }
      return v.code;
    } catch (e) { return null; }
  }
  var ref = null, refTinut = refLoad();
  try { var fromUrl = new URLSearchParams(location.search).get('ref'); } catch (e) { fromUrl = null; }
  ref = fromUrl && REF_OK.test(fromUrl) ? fromUrl : refTinut;
  // Codul se ține în browser numai cu acordul vizitatorului (Legea 506/2004, art. 4 alin. (5)–(5^6)); fără el, merge mai departe doar prin linkurile paginii.
  function refUita() { try { localStorage.removeItem(REF_KEY); } catch (e) { /* stocare indisponibilă */ } }
  // și linkurile de plată (/api/licente/checkout/start) primesc codul, ca să ajungă în sesiunea Stripe
  function refPrinLinkuri() {
    $$('a[href]').forEach(function (a) {
      if (a.origin !== location.origin || (a.pathname.indexOf('/api/') === 0 && a.pathname.indexOf('/api/licente/checkout/start') !== 0) || /[?&]ref=/.test(a.search) || a.hasAttribute('download') || (a.pathname === location.pathname && a.hash)) return;
      a.search += (a.search ? '&' : '?') + 'ref=' + encodeURIComponent(ref);
    });
  }
  function refIntreaba() {
    var ro = document.documentElement.lang !== 'en', d = document.createElement('section'), p = document.createElement('p'), r = document.createElement('div');
    d.className = 'ref-acord'; d.setAttribute('aria-label', ro ? 'Codul de recomandare' : 'Referral code');
    p.textContent = ro ? 'Ai venit cu un cod de recomandare. Îl păstrăm 60 de zile în acest browser, ca să fie folosit dacă vei cumpăra? Poți renunța oricând, pe pagina de prețuri.'
      : 'You came with a referral code. May we keep it in this browser for 60 days, so it is used if you buy? You can withdraw at any time on the pricing page.';
    [[ro ? 'Da, păstrează-l' : 'Yes, keep it', true], [ro ? 'Nu, nu îl păstra' : 'No, do not keep it', false]].forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost'; b.textContent = x[0];
      b.onclick = function () { if (x[1]) { store.set(REF_KEY, JSON.stringify({ code: ref, t: Date.now(), acord: new Date().toISOString() })); refButon(); } else { refUita(); try { sessionStorage.setItem(REF_KEY + '_nu', '1'); } catch (e) { /* stocare indisponibilă */ } } d.remove(); };
      r.appendChild(b);
    });
    r.className = 'row'; d.appendChild(p); d.appendChild(r); document.body.appendChild(d);
  }
  function refButon() {
    $$('[data-ref-note]').forEach(function (e) {
      if ($('button', e)) return;
      var b = document.createElement('button'), ro = document.documentElement.lang !== 'en'; b.type = 'button'; b.className = 'leg-ref'; b.textContent = ro ? 'Șterge codul din browser' : 'Delete the code from this browser';
      b.onclick = function () { refUita(); b.textContent = ro ? 'Codul a fost șters' : 'Code deleted'; b.disabled = true; };
      e.appendChild(document.createTextNode(' ')); e.appendChild(b);
    });
  }
  if (ref) {
    refPrinLinkuri();
    if (refTinut) refButon();
    var refNu = null; try { refNu = sessionStorage.getItem(REF_KEY + '_nu'); } catch (e) { /* stocare indisponibilă */ }
    if (ref !== refTinut && !refNu) refIntreaba();
    $$('[data-ref-code]').forEach(function (e) { e.textContent = ref; });
    $$('[data-ref-note]').forEach(function (e) { e.hidden = false; });
    // linkurile de plată ale programelor (/api/licente/checkout/start?produs=…) primesc codul, ca să ajungă în sesiunea Stripe
    $$('a[href]').forEach(function (a) {
      if (a.origin !== location.origin || a.pathname.indexOf('/api/licente/checkout/start') !== 0 || /[?&]ref=/.test(a.search)) return;
      a.search += (a.search ? '&' : '?') + 'ref=' + encodeURIComponent(ref);
    });
  }

  // ---------- preț de lansare: după data din data-lansare-pana (ora României), oferta dispare singură ----------
  // (ca să nu rămână o ofertă expirată pe site dacă actualizarea paginilor întârzie)
  function lansareActiva(iso) { var t = Date.parse(iso || ''); return isFinite(t) && Date.now() < t; }
  $$('[data-lansare-pana]').forEach(function (e) { if (!lansareActiva(e.getAttribute('data-lansare-pana'))) e.hidden = true; });

  // ---------- plată: config/plati.json ----------
  var buyBtns = $$('[data-buy]');
  if (buyBtns.length || $$('[data-pret]').length) {
    getJSON('config/plati.json').then(function (cfg) {
      var url = (cfg && typeof cfg.checkout_url === 'string') ? cfg.checkout_url.trim() : '';
      // plata de TEST (Stripe sandbox) doar pe o pagină deschisă cu ?plata=test; publicul vede „Disponibil în curând”
      if (!url && /[?&]plata=test\b/.test(location.search) && cfg && cfg.checkout_url_test) url = cfg.checkout_url_test.trim();
      var P = cfg || {};
      // în perioada de lansare: prețurile de lansare; după pana_la: automat cele normale
      if (P.lansare && lansareActiva(P.lansare.pana_la)) P = P.lansare;
      var pret = P.pret || '49,45 € / 248 lei';
      // vizitatorii cu limba română văd întâi prețul în lei (serverul alege oricum lei pentru România)
      var ro = (navigator.languages || [navigator.language || '']).some(function (l) { return /^ro\b/i.test(l || ''); });
      if (ro && P.pret_ron && P.pret_eur) pret = P.pret_ron + ' / ' + P.pret_eur;
      $$('[data-pret]').forEach(function (e) { e.textContent = pret; });
      if (!/^https:\/\//.test(url)) return; // rămâne „Disponibil în curând”
      var q = [];
      if (ref) q.push('ref=' + encodeURIComponent(ref));
      q.push('lang=' + (document.documentElement.lang === 'en' ? 'en' : 'ro'));
      url += (url.indexOf('?') < 0 ? '?' : '&') + q.join('&');
      buyBtns.forEach(function (b) {
        b.href = url; b.removeAttribute('aria-disabled'); b.classList.remove('disabled'); b.rel = 'noopener';
        var lbl = $('[data-buy-label]', b); if (lbl) lbl.textContent = 'Cumpără licența pe viață — ' + pret;
        var soon = b.parentNode && $('[data-buy-soon]', b.parentNode); if (soon) soon.hidden = true;
      });
    }).catch(function () { /* fără config: rămâne varianta statică */ });
  }

  // ---------- descărcări: config/descarcari.json ----------
  var dlCards = $$('[data-download]');
  if (dlCards.length) {
    getJSON('config/descarcari.json').then(function (cfg) {
      dlCards.forEach(function (card) {
        var d = cfg && cfg[card.getAttribute('data-download')];
        if (!d) return;
        setText(card, '[data-f="versiune"]', d.versiune);
        setText(card, '[data-f="nume_fisier"]', d.nume_fisier);
        setText(card, '[data-f="marime"]', d.marime_text || fmtSize(d.marime_octeti));
        setText(card, '[data-f="sha256"]', d.sha256);
        setText(card, '[data-f="data"]', d.data);
        var a = $('[data-f="link"]', card), soon = $('[data-f="indisponibil"]', card);
        if (d.disponibil === true && /^https?:\/\//.test(d.url || '') ) {
          a.href = d.url; a.removeAttribute('aria-disabled'); a.classList.remove('disabled');
          if (soon) soon.hidden = true;
        } else {
          a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('disabled');
          if (soon) soon.hidden = false;
        }
      });
    }).catch(function () { /* fără config: rămâne textul static */ });
  }

  // ---------- BOBO Browser: contoare live (același API ca pe vechiul bobobrowser.eu) ----------
  var statsBox = $('[data-stats]');
  if (statsBox && window.fetch) {
    var API = statsBox.getAttribute('data-stats');
    var show = function () {
      fetch(API + '/api/stats', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d) return;
        ['visits', 'windows', 'android'].forEach(function (k) {
          var el = $('[data-stat="' + k + '"]', statsBox);
          if (el && typeof d[k] === 'number') el.textContent = d[k].toLocaleString('ro-RO');
        });
        statsBox.hidden = false;
      }).catch(function () {});
    };
    try {
      if (sessionStorage.getItem('bobo_visit_counted') !== '1') {
        sessionStorage.setItem('bobo_visit_counted', '1');
        fetch(API + '/api/hit?type=visit', { method: 'POST', keepalive: true }).catch(function () {});
      }
    } catch (e) {}
    $$('a[data-hit]').forEach(function (a) {
      a.addEventListener('click', function () {
        try { fetch(API + '/api/hit?type=' + a.getAttribute('data-hit'), { method: 'POST', keepalive: true }).catch(function () {}); } catch (e) {}
      });
    });
    show();
  }

  // ---------- prima pagină: file Gratuite / De vânzare / În lucru ----------
  $$('[data-tab]').forEach(function (b) {
    b.onclick = function () {
      $$('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', x === b); });
      $$('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== b.dataset.tab; });
    };
  });

  // ---------- capturi lipsă → înlocuitor ----------
  $$('img.shot').forEach(function (img) {
    img.addEventListener('error', function () {
      var d = document.createElement('div'); d.className = 'shot ph';
      d.innerHTML = '<div><b>' + (img.dataset.ph || 'BOBO') + '</b>' + (img.closest('.phone') ? '' : 'captură în curând') + '</div>';
      img.replaceWith(d);
    });
  });

  // ---------- galerii (atlasele de pe prima pagină) ----------
  var EXTRA = window.BOBO_GALLERIES || {};
  $$('[data-gallery]').forEach(function (g) {
    var main = $('img.main', g), th = $('[data-thumbs]', g), list = EXTRA[g.dataset.gallery];
    if (!main || !th || !list) return;
    list.forEach(function (f, i) {
      var im = new Image(); im.onerror = function () { if (window.boboReia) window.boboReia(im); }; im.alt = '';
      // miniatura de 240 px; captura mare (720 px sau originalul, după ecran) se încarcă abia la clic
      var mare = ROOT + 'img/' + f, mic = function (lat) { return ROOT + 'img/m/' + f.replace(/\.\w+$/, '-' + lat + '.webp'); };
      im.src = window.BOBO_GALERII_MICI ? mic(240) : mare;
      im.onload = function () {
        var b = document.createElement('button'); b.type = 'button';
        b.setAttribute('aria-label', 'Captura ' + (i + 1)); if (i === 0) b.setAttribute('aria-current', 'true');
        b.appendChild(im);
        b.onclick = function () { var m = $('img.main', g); if (m) { if (window.BOBO_GALERII_MICI) m.srcset = mic(720) + ' 720w, ' + mare + ' 1440w'; m.src = mare; } $$('button', th).forEach(function (x) { x.removeAttribute('aria-current'); }); b.setAttribute('aria-current', 'true'); };
        th.appendChild(b);
      };
    });
  });

  // ---------- cereri (ofertă pentru organizații, înscriere promotori): email sau WhatsApp, nimic salvat pe site ----------
  $$('form[data-cerere]').forEach(function (f) {
    function text() {
      var lines = [f.getAttribute('data-cerere')];
      $$('[data-camp]', f).forEach(function (i) { var v = (i.value || '').trim(); if (v) lines.push(i.getAttribute('data-camp') + ': ' + v); });
      return lines.join('\n');
    }
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-via]', f).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        if (!f.reportValidity()) return;
        var body = text();
        if (b.getAttribute('data-via') === 'whatsapp') window.open('https://wa.me/40758078781?text=' + encodeURIComponent(body), '_blank', 'noopener');
        else location.href = 'mailto:grigore.bobo.d@gmail.com?subject=' + encodeURIComponent(f.getAttribute('data-cerere')) + '&body=' + encodeURIComponent(body);
        var ok = $('[data-cerere-ok]', f); if (ok) ok.hidden = false;
      });
    });
  });

  // ---------- contact ----------
  var copyMail = $('#copyMail'), mail = $('#mail');
  if (copyMail && mail) copyMail.onclick = function () {
    var s = mail.textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(s).then(function () { copyMail.textContent = t('copied'); }, function () {});
  };
  var cform = $('#cform');
  if (cform) cform.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#cName').value.trim(), from = $('#cMail').value.trim(), msg = $('#cMsg').value.trim();
    var body = msg + '\n\n— ' + name + ' (' + from + ')';
    location.href = 'mailto:grigore.bobo.d@gmail.com?subject=' + encodeURIComponent('Mesaj de pe site — ' + name) + '&body=' + encodeURIComponent(body);
    var ok = $('#formOk'); if (ok) { ok.textContent = t('prepared'); ok.hidden = false; }
  });
})();
