/* BAC Istorie cu BOBO: aplicația (fișe, teste grilă, eseuri și variante cu autoevaluare pe barem, progres).
 * Fără cont și fără date personale: progresul și cheia stau doar în acest browser (localStorage).
 * Conținutul gratuit vine din ../date/gratuit.json; cel plătit, de la serverul de licențe, doar cu o cheie validă. */
(function () {
  'use strict';
  var API = (window.BAC_API || '/api/licente').replace(/\/+$/, '');
  var INFO = '../#pret'; // ce conține versiunea completă (cumpărarea se face de pe pagina de prezentare)
  var LS = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('bac.' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('bac.' + k, JSON.stringify(v)); } catch (e) { /* plin sau blocat */ } },
    del: function (k) { try { localStorage.removeItem('bac.' + k); } catch (e) { /* nimic */ } }
  };
  var root = document.getElementById('bac');
  var FREE = null, PREM = null;

  // ------------------------------------------------------------------ utilitare DOM (doar textContent: fără HTML injectat)
  function el(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] === null || attrs[k] === undefined) continue;
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'cls') e.className = attrs[k];
      else if (k === 'on') { for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); }
      else e.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) e.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); });
      else e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return e;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  function deviceId() {
    var d = LS.get('dispozitiv');
    if (typeof d === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(d)) return d;
    var b = new Uint8Array(18); crypto.getRandomValues(b);
    d = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    LS.set('dispozitiv', d);
    return d;
  }
  function temaById(id) { return FREE.teme.filter(function (t) { return t.id === id; })[0]; }
  function grileFor(id) { return (PREM ? PREM.grile[id] : FREE.grile[id]) || []; }
  function eseuById(id) {
    var list = PREM ? PREM.eseuri : FREE.eseuri;
    return list.filter(function (e) { return e.id === id; })[0] || null;
  }
  function varById(id) { return PREM ? PREM.variante.filter(function (v) { return v.id === id; })[0] : null; }
  function prog() { return LS.get('progres') || { grile: {}, eseuri: {}, variante: {} }; }
  function saveProg(p) { LS.set('progres', p); }
  // cel mai bun rezultat se ține separat pentru testul gratuit și pentru cel complet: nu se compară 4 întrebări cu 10
  function bestFor(p, id, n) { var a = p.grile[id + '|' + n], b = p.grile[id]; return a || (b && b.n === n ? b : null); }
  function bestAny(p, id) {
    var b = bestFor(p, id, grileFor(id).length); if (b) return b;
    for (var k in p.grile) if (k === id || k.indexOf(id + '|') === 0) if (!b || p.grile[k].n > b.n) b = p.grile[k];
    return b;
  }

  // ------------------------------------------------------------------ cheia și conținutul plătit
  var statusBox, msgBox, keyInput;
  function setMsg(t, err) { msgBox.textContent = t || ''; msgBox.className = 'bac-msg' + (err ? ' err' : ''); }

  function validPrem(c) {
    return !!(c && typeof c === 'object' && c.grile && typeof c.grile === 'object' && Array.isArray(c.eseuri) && Array.isArray(c.variante));
  }
  var KEY_GONE = { invalid_key: 1, license_revoked: 1, not_entitled: 1, access_expired: 1 };

  function unlock(key, quiet) {
    key = String(key || '').replace(/\s+/g, '').toUpperCase();
    if (!/^BOBO-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)) {
      if (!quiet) setMsg('Cheia are forma BOBO-XXXX-XXXX-XXXX-XXXX. Verifică dacă ai copiat-o întreagă.', true);
      return Promise.resolve(false);
    }
    if (!quiet) setMsg('Verific cheia…');
    var wasLoaded = !!PREM;
    return fetch(API + '/bac/continut', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
      body: JSON.stringify({ cheie: key, dispozitiv: deviceId() })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; });
    }).then(function (res) {
      if (res.ok && res.j && validPrem(res.j.continut)) {
        PREM = res.j.continut;
        LS.set('cheie', key);
        LS.set('cache', { t: Date.now(), acces: res.j.acces_pana_la || null, continut: PREM });
        setMsg(quiet ? '' : 'Gata! Ai acces la tot conținutul.');
        renderStatus();
        if (!(quiet && wasLoaded)) route(); // la reverificarea zilnică nu redesenăm peste munca elevului
        return true;
      }
      var m = (res.j && res.j.message) || 'Cheia nu a putut fi verificată.';
      var err = res.j && res.j.error;
      if (KEY_GONE[err]) { LS.del('cheie'); LS.del('cache'); PREM = null; renderStatus(); route(); }
      else if (err === 'too_many_devices' && PREM) { LS.del('cache'); PREM = null; renderStatus(); route(); }
      else if (quiet) { var c0 = LS.get('cache'); if (c0) { c0.t = Date.now(); LS.set('cache', c0); } } // server indisponibil: reîncercăm mâine
      if (keyInput && !PREM) keyInput.value = key;
      if (!quiet || KEY_GONE[err] || err === 'too_many_devices') setMsg(m, true);
      return false;
    }).catch(function () {
      if (keyInput && !PREM) keyInput.value = key;
      if (!quiet) setMsg('Nu am putut verifica cheia (fără internet?). Încearcă din nou.', true);
      return false;
    });
  }

  function forget() {
    var key = LS.get('cheie');
    LS.del('cheie'); LS.del('cache'); PREM = null; renderStatus(); route();
    if (!key) { setMsg('Cheia a fost scoasă din acest browser.'); return; }
    setMsg('Scot cheia și eliberez locul acestui browser…');
    // eliberează locul acestui browser pe server (cheia poate fi folosită apoi în alt browser)
    fetch(API + '/bac/elibereaza', { method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
      body: JSON.stringify({ cheie: key, dispozitiv: deviceId() }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok) setMsg(res.j && res.j.eliberat === false ? 'Cheia a fost scoasă din acest browser.' : 'Cheia a fost scoasă din acest browser, iar locul lui a fost eliberat.');
        else setMsg('Cheia a fost scoasă din acest browser. ' + ((res.j && res.j.message) || 'Locul nu a putut fi eliberat acum; se eliberează singur după 60 de zile de nefolosire.'), true);
      })
      .catch(function () { setMsg('Cheia a fost scoasă din acest browser. Fără internet nu am putut elibera locul; se eliberează singur după 60 de zile de nefolosire.', true); });
  }

  function renderStatus() {
    clear(statusBox);
    var key = LS.get('cheie');
    if (PREM && key) {
      var c = LS.get('cache') || {};
      var until = c.acces ? new Date(c.acces).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Bucharest' }) : '';
      statusBox.appendChild(el('p', null, el('span', { cls: 'ok', text: '✓ Versiunea completă e deblocată' }), until ? ' · acces până pe ' + until : ''));
      statusBox.appendChild(el('button', { type: 'button', cls: 'btn ghost', on: { click: forget } }, 'Scoate cheia din acest browser'));
    } else {
      statusBox.appendChild(el('p', null, el('b', { text: 'Versiunea gratuită. ' }), 'Toate fișele, 4 întrebări pe temă și un eseu cu barem. Restul se deblochează cu o cheie.'));
      keyInput = el('input', { type: 'text', id: 'bacCheie', placeholder: 'BOBO-XXXX-XXXX-XXXX-XXXX', autocomplete: 'off', spellcheck: 'false', maxlength: '40' });
      keyInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') unlock(keyInput.value); });
      statusBox.appendChild(el('label', { 'for': 'bacCheie', cls: 'bac-label', text: 'Am o cheie de acces:' }));
      statusBox.appendChild(el('div', { cls: 'bac-key' },
        keyInput,
        el('button', { type: 'button', cls: 'btn ghost', on: { click: function () { unlock(keyInput.value); } } }, 'Deblochează'),
        el('a', { cls: 'btn gold', href: INFO }, 'Ce conține versiunea completă')));
    }
  }

  // ------------------------------------------------------------------ navigare (#teme, #tema/ID, #test/ID, #eseuri, #eseu/ID, #variante, #varianta/ID, #progres)
  var tabs = [['teme', 'Fișe pe teme'], ['teste', 'Teste grilă'], ['eseuri', 'Eseuri'], ['variante', 'Variante BAC'], ['progres', 'Progresul meu']];
  var tabBar, view, userNav = false;
  function go(h) { if (location.hash === '#' + h) { userNav = true; route(); } else location.hash = h; }
  function route() {
    var h = location.hash.replace(/^#/, '');
    if (/^cheie=/.test(h)) return;
    var parts = h.split('/'); var p = parts[0] || 'teme'; var id = decodeURIComponent(parts[1] || '');
    var tab = { tema: 'teme', test: 'teste', eseu: 'eseuri', varianta: 'variante' }[p] || p;
    if (!tabs.some(function (t) { return t[0] === tab; })) { tab = 'teme'; p = 'teme'; }
    Array.prototype.forEach.call(tabBar.querySelectorAll('button'), function (b) {
      var sel = b.dataset.tab === tab;
      b.setAttribute('aria-selected', sel ? 'true' : 'false'); b.tabIndex = sel ? 0 : -1;
      if (sel) view.setAttribute('aria-labelledby', b.id);
    });
    clear(view);
    var fn = { teme: vTeme, tema: vTema, teste: vTeste, test: vTest, eseuri: vEseuri, eseu: vEseu, variante: vVariante, varianta: vVarianta, progres: vProgres }[p] || vTeme;
    fn(id);
    if (userNav) { // focus și derulare doar la navigarea făcută de utilizator
      if (!tabBar.contains(document.activeElement)) view.focus({ preventScroll: true });
      if (parts.length > 1) view.scrollIntoView({ block: 'start' });
    }
    userNav = false;
  }
  function back(h, t) { return el('button', { type: 'button', cls: 'bac-back', on: { click: function () { go(h); } } }, '← ' + t); }
  function locked(what) {
    return el('div', { cls: 'bac-locked' },
      el('p', null, el('b', { text: what + ' e în versiunea completă.' })),
      el('p', { text: 'Versiunea completă are 90 de grile, 9 eseuri cu barem și 3 variante complete, cu o singură plată.' }),
      el('a', { cls: 'btn gold', href: INFO }, 'Ce conține versiunea completă'));
  }

  // ------------------------------------------------------------------ fișe
  function vTeme() {
    view.appendChild(el('h2', { text: 'Fișe pe cele 9 teme din programă' }));
    view.appendChild(el('p', { cls: 'muted', text: 'Gratuit, pentru toată lumea. Fiecare fișă are ideile principale, cronologia, termenii de știut și greșelile frecvente.' }));
    view.appendChild(el('div', { cls: 'bac-cards' }, FREE.teme.map(function (t) {
      return el('button', { type: 'button', cls: 'bac-card', on: { click: function () { go('tema/' + t.id); } } },
        el('span', { text: t.nr + '. ' + t.domeniu }), el('b', { text: t.scurt }));
    })));
  }
  function vTema(id) {
    var t = temaById(id); if (!t) return vTeme();
    view.appendChild(back('teme', 'Toate temele'));
    view.appendChild(el('p', { cls: 'eyebrow', text: 'Tema ' + t.nr + ' · ' + t.domeniu }));
    view.appendChild(el('h2', { text: t.titlu }));
    view.appendChild(el('p', { text: t.rezumat }));
    t.sectiuni.forEach(function (s) {
      view.appendChild(el('h3', { text: s.titlu }));
      view.appendChild(el('ul', { cls: 'bac-list' }, s.puncte.map(function (x) { return el('li', { text: x }); })));
    });
    view.appendChild(el('h3', { text: 'Cronologie' }));
    view.appendChild(el('ul', { cls: 'bac-time' }, t.cronologie.map(function (c) { return el('li', null, el('b', { text: c.an }), ' ' + c.ev); })));
    view.appendChild(el('h3', { text: 'Termeni de știut' }));
    view.appendChild(el('div', { cls: 'bac-terms' }, t.termeni.map(function (x) { return el('div', null, el('b', { text: x.t }), ': ' + x.d); })));
    view.appendChild(el('h3', { text: 'Greșeli frecvente' }));
    view.appendChild(el('div', { cls: 'bac-warn' }, el('ul', { cls: 'bac-list' }, t.greseli.map(function (g) { return el('li', { text: g }); }))));
    view.appendChild(el('h3', { text: 'Vezi pe hartă' }));
    view.appendChild(el('div', { cls: 'bac-row' }, t.atlas.map(function (a) { return el('a', { cls: 'btn ghost', href: a.url, target: '_blank', rel: 'noopener' }, a.text + ' ↗'); })));
    view.appendChild(el('div', { cls: 'bac-row' }, el('button', { type: 'button', cls: 'btn gold', on: { click: function () { go('test/' + t.id); } } }, 'Fă testul pe această temă')));
  }

  // ------------------------------------------------------------------ teste grilă
  function vTeste() {
    view.appendChild(el('h2', { text: 'Teste grilă pe teme' }));
    view.appendChild(el('p', { cls: 'muted', text: PREM ? '10 întrebări pe fiecare temă, cu explicații.' : 'În versiunea gratuită ai primele 4 întrebări din fiecare temă. Versiunea completă are 10 pe temă.' }));
    var p = prog();
    view.appendChild(el('div', { cls: 'bac-cards' }, FREE.teme.map(function (t) {
      var best = bestAny(p, t.id);
      return el('button', { type: 'button', cls: 'bac-card', on: { click: function () { go('test/' + t.id); } } },
        el('b', { text: t.scurt }),
        el('span', { text: grileFor(t.id).length + ' întrebări' + (best ? ' · cel mai bun rezultat: ' + best.c + '/' + best.n : '') }));
    })));
  }
  function vTest(id) {
    var t = temaById(id); if (!t) return vTeste();
    var qs = grileFor(id).slice();
    var i = 0, correct = 0;
    view.appendChild(back('teste', 'Toate testele'));
    view.appendChild(el('h2', { text: 'Test: ' + t.scurt }));
    var box = el('div', { cls: 'bac-quiz' }); view.appendChild(box);
    function show() {
      clear(box);
      if (i >= qs.length) {
        var p = prog(); var prev = bestFor(p, id, qs.length);
        if (!prev || correct >= prev.c) p.grile[id + '|' + qs.length] = { c: correct, n: qs.length, t: Date.now() };
        saveProg(p);
        box.appendChild(el('h3', { text: 'Rezultat: ' + correct + ' din ' + qs.length }));
        box.appendChild(el('p', { text: correct === qs.length ? 'Excelent! Ai răspuns corect la tot.' : 'Recitește fișa temei pentru întrebările greșite, apoi reia testul.' }));
        box.appendChild(el('div', { cls: 'bac-row' },
          el('button', { type: 'button', cls: 'btn gold', on: { click: function () { i = 0; correct = 0; show(); } } }, 'Reia testul'),
          el('button', { type: 'button', cls: 'btn ghost', on: { click: function () { go('tema/' + id); } } }, 'Citește fișa')));
        if (!PREM) box.appendChild(locked('Încă ' + ((FREE.grile_total[id] || 10) - qs.length) + ' întrebări pe această temă'));
        return;
      }
      var q = qs[i];
      var order = shuffled(q.o.length); // ordinea variantelor se amestecă la fiecare afișare
      box.appendChild(el('div', { cls: 'bac-cd', text: 'Întrebarea ' + (i + 1) + ' din ' + qs.length }));
      box.appendChild(el('div', { cls: 'bac-progress' }, el('i', { style: 'width:' + Math.round(i / qs.length * 100) + '%' })));
      box.appendChild(el('p', { cls: 'bac-q', text: q.q }));
      var opts = el('div', { cls: 'bac-opts', role: 'group', 'aria-label': 'Variante de răspuns' });
      var btns = order.map(function (k, pos) {
        return el('button', { type: 'button', cls: 'bac-opt', on: { click: function () { answer(pos); } } }, String.fromCharCode(97 + pos) + ') ' + q.o[k]);
      });
      btns.forEach(function (b) { opts.appendChild(b); });
      box.appendChild(opts);
      var after = el('div'); box.appendChild(after);
      function answer(pos) {
        var ok = order[pos] === q.a;
        btns.forEach(function (b, j) { b.disabled = true; if (order[j] === q.a) b.classList.add('right'); if (j === pos && !ok) b.classList.add('wrong'); });
        if (ok) correct++;
        after.appendChild(el('div', { cls: 'bac-expl', role: 'status' }, el('b', { text: ok ? 'Corect. ' : 'Greșit. ' }), q.e));
        var next = el('button', { type: 'button', cls: 'btn gold', on: { click: function () { i++; show(); } } }, i + 1 < qs.length ? 'Următoarea întrebare' : 'Vezi rezultatul');
        after.appendChild(next); next.focus();
      }
    }
    show();
  }

  // ------------------------------------------------------------------ autoevaluare pe barem (comună pentru eseuri și variante)
  function baremBox(items, store, onChange, noteKey) { // punctele date se păstrează în browser, ca ciornele
    var wrap = el('div', { cls: 'bac-barem' });
    items.forEach(function (b, idx) {
      var choices = [0]; if (b.partial) choices.push(b.partial); choices.push(b.p);
      var pts = el('div', { cls: 'bac-pts', role: 'group', 'aria-label': 'Punctajul acordat pentru: ' + b.t });
      choices.forEach(function (v) {
        var btn = el('button', { type: 'button', 'aria-label': v + (v === 1 ? ' punct' : ' puncte'), 'aria-pressed': store[idx] === v ? 'true' : 'false', on: { click: function () {
          store[idx] = v; LS.set(noteKey, store);
          Array.prototype.forEach.call(pts.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
          btn.setAttribute('aria-pressed', 'true');
          onChange(Object.keys(store).length === items.length);
        } } }, String(v));
        pts.appendChild(btn);
      });
      wrap.appendChild(el('div', { cls: 'bac-item' },
        el('p', null, el('b', { text: b.p + 'p · ' }), b.t),
        pts,
        b.ex ? el('p', { cls: 'ex', text: 'Exemple acceptate: ' + b.ex }) : null));
    });
    return wrap;
  }
  function gata(store, items) { return Object.keys(store).length === items.length; }
  function noteSalvate(k, items) { // doar puncte care există în barem (baremul se poate schimba între versiuni)
    var s = LS.get(k), o = {};
    if (s && typeof s === 'object') items.forEach(function (b, i) { if (s[i] === 0 || s[i] === b.p || (b.partial && s[i] === b.partial)) o[i] = s[i]; });
    return o;
  }
  function reia(keys) { // șterge punctele date, nu și textele scrise
    return el('button', { type: 'button', cls: 'btn ghost', on: { click: function () { keys.forEach(function (k) { LS.del('note.' + k); }); route(); } } }, 'Șterge punctele și notează din nou');
  }
  function shuffled(n) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; }
    return a;
  }
  function sum(o) { var s = 0; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) s += Number(o[k]) || 0; return s; }

  // ------------------------------------------------------------------ eseuri
  function vEseuri() {
    view.appendChild(el('h2', { text: 'Eseuri (Subiectul al III-lea) cu barem' }));
    view.appendChild(el('p', { cls: 'muted', text: 'Scrii eseul, apoi te verifici singur pe barem, punct cu punct, ca la corectură. Primești și un plan model.' }));
    var p = prog();
    view.appendChild(el('div', { cls: 'bac-cards' }, FREE.eseuri_lista.map(function (e) {
      var free = FREE.eseuri.some(function (x) { return x.id === e.id; });
      var sc = p.eseuri[e.id];
      return el('button', { type: 'button', cls: 'bac-card', on: { click: function () { go('eseu/' + e.id); } } },
        el('b', { text: e.titlu }),
        el('span', { text: sc ? 'Ultima autoevaluare: ' + sc.s + '/30' : 'Încă nescris' }),
        !free && !PREM ? el('span', { cls: 'lock', text: '🔒 versiunea completă' }) : el('span', { cls: 'lock', text: free && !PREM ? 'Gratuit' : '' }));
    })));
  }
  function vEseu(id) {
    view.appendChild(back('eseuri', 'Toate eseurile'));
    var e = eseuById(id);
    if (!e) { view.appendChild(locked('Acest eseu')); return; }
    view.appendChild(el('h2', { text: e.titlu }));
    view.appendChild(essayBlock(e, 'eseu.' + e.id, function (s, complet) { if (!complet) return; var p = prog(); p.eseuri[e.id] = { s: s, t: Date.now() }; saveProg(p); }));
    view.appendChild(el('div', { cls: 'bac-row' }, reia(['eseu.' + e.id])));
  }
  function essayBlock(e, draftKey, onScore) {
    var box = el('div', { cls: 'bac-essay' });
    box.appendChild(el('p', null, el('b', { text: e.cerinta })));
    box.appendChild(el('ul', { cls: 'bac-list' }, e.repere.map(function (r) { return el('li', { text: r }); })));
    box.appendChild(el('p', { cls: 'muted small', text: 'Notă: se punctează și utilizarea limbajului istoric adecvat, structurarea prezentării, evidențierea relației cauză-efect, argumentul istoric (fapt relevant + conectori de cauzalitate și concluzie), succesiunea cronologică/logică și încadrarea în aproximativ două pagini.' }));
    var ta = el('textarea', { 'aria-label': 'Eseul tău', placeholder: 'Scrie aici eseul (se salvează automat în acest browser)…' });
    ta.value = LS.get('ciorna.' + draftKey) || '';
    var wc = el('p', { cls: 'bac-cd' });
    function count() { var n = (ta.value.match(/\S+/g) || []).length; wc.textContent = n + ' cuvinte · două pagini de examen înseamnă de obicei 450-650 de cuvinte'; }
    ta.addEventListener('input', function () { LS.set('ciorna.' + draftKey, ta.value); count(); });
    count();
    box.appendChild(ta); box.appendChild(wc);
    var noteKey = 'note.' + draftKey, store = noteSalvate(noteKey, e.barem); var scoreEl = el('b');
    function scor(complet) { scoreEl.textContent = sum(store) + ' / 30 puncte' + (complet ? '' : ' (notează toate cerințele ca să apară la progres)'); }
    var barem = baremBox(e.barem, store, function (complet) { scor(complet); onScore(sum(store), complet); }, noteKey);
    var plan = el('div', { cls: 'bac-model', hidden: 'hidden' }, el('b', { text: 'Plan model' }), el('ol', { cls: 'bac-list' }, e.plan.map(function (x) { return el('li', { text: x }); })));
    var shown = false;
    var checkBtn = el('button', { type: 'button', cls: 'btn gold', on: { click: function () {
      if (shown) return; shown = true; checkBtn.hidden = true;
      box.appendChild(el('h3', { text: 'Verifică-te pe barem' }));
      box.appendChild(el('p', { cls: 'muted small', text: 'Recitește eseul și acordă-ți pentru fiecare cerință punctajul pe care l-ar da un corector. Fii sever: la BAC nu se dau fracțiuni de punct și nici punctaje intermediare în afara celor din barem.' }));
      box.appendChild(barem);
      box.appendChild(el('div', { cls: 'bac-row' }, el('button', { type: 'button', cls: 'btn ghost', on: { click: function () { plan.hidden = !plan.hidden; } } }, 'Arată / ascunde planul model')));
      box.appendChild(plan);
      box.appendChild(el('div', { cls: 'bac-score', role: 'status' }, el('span', { text: 'Punctajul tău pe Subiectul al III-lea:' }), scoreEl));
      scor(gata(store, e.barem));
    } } }, 'Am terminat: verifică-mă pe barem');
    box.appendChild(el('div', { cls: 'bac-row' }, checkBtn));
    if (Object.keys(store).length) checkBtn.click();
    return box;
  }

  // ------------------------------------------------------------------ variante complete
  function vVariante() {
    view.appendChild(el('h2', { text: 'Variante complete de antrenament' }));
    view.appendChild(el('p', { cls: 'muted', text: 'În formatul modelului oficial BAC 2027: Subiectul I (surse, 30p), Subiectul al II-lea (sursă, 30p), Subiectul al III-lea (eseu, 30p) și 10 puncte din oficiu. Ai 3 ore. Textele-sursă sunt scrise de BOBO pentru antrenament.' }));
    view.appendChild(el('p', { cls: 'muted small' }, 'Subiectele oficiale din anii trecuți le găsești gratuit pe ', el('a', { href: 'https://subiecte.edu.ro', target: '_blank', rel: 'noopener' }, 'subiecte.edu.ro'), '.'));
    var p = prog();
    view.appendChild(el('div', { cls: 'bac-cards' }, FREE.variante_lista.map(function (v) {
      var sc = p.variante[v.id];
      return el('button', { type: 'button', cls: 'bac-card', on: { click: function () { go('varianta/' + v.id); } } },
        el('b', { text: v.titlu }),
        el('span', { text: sc ? 'Ultima notă: ' + sc.nota : 'Nelucrată' }),
        PREM ? null : el('span', { cls: 'lock', text: '🔒 versiunea completă' }));
    })));
  }
  function vVarianta(id) {
    view.appendChild(back('variante', 'Toate variantele'));
    var v = varById(id);
    if (!v) { view.appendChild(locked('Această variantă')); return; }
    view.appendChild(el('h2', { text: v.titlu }));
    view.appendChild(el('p', { cls: 'muted', text: 'Toate subiectele sunt obligatorii. Se acordă zece puncte din oficiu. Timpul de lucru efectiv este de trei ore.' }));
    var scores = { s1: {}, s2: {}, s3: 0 };
    var done = {}, needed = v.s1.cerinte.length + v.s2.cerinte.length + 1; // nota se salvează doar când toate cerințele sunt notate
    var total = el('b'), noteKeys = [];
    function upd(save) {
      var pts = sum(scores.s1) + sum(scores.s2) + scores.s3 + 10;
      var nota = (pts / 10).toFixed(2).replace('.', ',');
      total.textContent = pts + ' puncte · nota ' + nota;
      var complet = Object.keys(done).length === needed;
      total.textContent += complet ? '' : ' (provizoriu: notează toate cerințele ca să apară la progres)';
      if (save !== false && complet) { var p = prog(); p.variante[v.id] = { pts: pts, nota: nota, t: Date.now() }; saveProg(p); }
    }
    [['s1', 'SUBIECTUL I (30 de puncte)', 'Citiți, cu atenție, sursele de mai jos:'], ['s2', 'SUBIECTUL al II-lea (30 de puncte)', 'Citiți, cu atenție, sursa de mai jos:']].forEach(function (S) {
      var s = v[S[0]];
      view.appendChild(el('h3', { text: S[1] }));
      view.appendChild(el('p', { text: S[2] }));
      s.surse.forEach(function (src) {
        view.appendChild(el('div', { cls: 'bac-source' }, src.lit ? el('b', { text: src.lit + '. ' }) : null, src.text, el('small', { text: '(' + src.autor + ')' })));
      });
      view.appendChild(el('p', { text: S[0] === 's1' ? 'Pornind de la aceste surse, răspundeți la următoarele cerințe:' : 'Pornind de la această sursă, răspundeți la următoarele cerințe:' }));
      s.cerinte.forEach(function (c) {
        var key = 'var.' + v.id + '.' + S[0] + '.' + c.n;
        var ta = el('textarea', { 'aria-label': 'Răspunsul la cerința ' + c.n });
        ta.value = LS.get('ciorna.' + key) || '';
        ta.addEventListener('input', function () { LS.set('ciorna.' + key, ta.value); });
        var noteKey = 'note.' + key, store = noteSalvate(noteKey, c.barem); var shown = false; noteKeys.push(key);
        // regula din baremul oficial: fără punctul de vedere sau fără nicio informație, cerința nu se punctează
        function noteaza() { scores[S[0]][c.n] = S[0] === 's2' && c.n === 5 && !(store[0] && (store[1] || store[2])) ? 0 : sum(store); if (gata(store, c.barem)) done[S[0] + c.n] = 1; }
        noteaza();
        var area = el('div');
        var btn = el('button', { type: 'button', cls: 'btn ghost', on: { click: function () {
          if (shown) return; shown = true; btn.hidden = true;
          area.appendChild(baremBox(c.barem, store, function () { noteaza(); upd(); }, noteKey));
          if (c.nota_barem) area.appendChild(el('p', { cls: 'muted small', text: c.nota_barem }));
          area.appendChild(el('div', { cls: 'bac-model' }, el('b', { text: 'Răspuns model: ' }), c.raspuns));
        } } }, 'Verifică-mă pe barem');
        view.appendChild(el('div', { cls: 'bac-req' },
          el('p', null, el('b', { text: c.n + '. ' }), c.text, ' ', el('span', { cls: 'pts', text: c.p + ' puncte' })),
          ta, el('div', { cls: 'bac-row' }, btn), area));
        if (Object.keys(store).length) btn.click();
      });
    });
    view.appendChild(el('h3', { text: 'SUBIECTUL al III-lea (30 de puncte)' }));
    var e = eseuById(v.s3);
    if (e) { var s3 = noteSalvate('note.var.' + v.id + '.s3', e.barem); scores.s3 = sum(s3); if (gata(s3, e.barem)) done.s3 = 1; noteKeys.push('var.' + v.id + '.s3'); }
    if (e) view.appendChild(essayBlock(e, 'var.' + v.id + '.s3', function (s, complet) { scores.s3 = s; if (complet) done.s3 = 1; upd(); }));
    view.appendChild(el('div', { cls: 'bac-score', role: 'status' }, el('span', { text: 'Total (cu 10 puncte din oficiu):' }), total));
    view.appendChild(el('div', { cls: 'bac-row' }, reia(noteKeys)));
    upd(false);
  }

  // ------------------------------------------------------------------ progres
  function vProgres() {
    var p = prog();
    view.appendChild(el('h2', { text: 'Progresul meu' }));
    view.appendChild(el('p', { cls: 'muted', text: 'Progresul și ciornele se păstrează doar în acest browser; nu le trimitem nicăieri.' }));
    var rows = FREE.teme.map(function (t) {
      var g = bestAny(p, t.id);
      return el('tr', null, el('td', { text: t.scurt }), el('td', { text: g ? g.c + ' / ' + g.n : '-' }));
    });
    view.appendChild(el('h3', { text: 'Teste grilă (cel mai bun rezultat)' }));
    view.appendChild(el('table', { cls: 'bac-table' }, el('thead', null, el('tr', null, el('th', { text: 'Tema' }), el('th', { text: 'Rezultat' }))), el('tbody', null, rows)));
    view.appendChild(el('h3', { text: 'Eseuri și variante' }));
    var items = [];
    FREE.eseuri_lista.forEach(function (e) { if (p.eseuri[e.id]) items.push(el('li', { text: e.titlu + ': ' + p.eseuri[e.id].s + '/30' })); });
    FREE.variante_lista.forEach(function (v) { if (p.variante[v.id]) items.push(el('li', { text: v.titlu + ': nota ' + p.variante[v.id].nota })); });
    view.appendChild(items.length ? el('ul', { cls: 'bac-list' }, items) : el('p', { cls: 'muted', text: 'Încă nimic. Începe cu un test grilă.' }));
    view.appendChild(el('div', { cls: 'bac-row' }, el('button', { type: 'button', cls: 'btn ghost', on: { click: function () {
      if (window.confirm('Ștergi tot progresul și ciornele din acest browser?')) {
        Object.keys(localStorage).forEach(function (k) { if (/^bac\.(progres|ciorna\.)/.test(k)) localStorage.removeItem(k); });
        route();
      }
    } } }, 'Șterge progresul')));
  }

  // ------------------------------------------------------------------ pornire
  function countdown() {
    var bac = new Date('2027-06-15T09:00:00+03:00'), sim = new Date('2027-03-23T09:00:00+02:00');
    var now = new Date(), days = function (d) { return Math.ceil((d - now) / 86400000); };
    var parts = [];
    if (days(sim) > 0) parts.push('Simularea: ' + days(sim) + ' zile');
    if (days(bac) > 0) parts.push('Proba de istorie (15 iunie 2027): ' + days(bac) + ' zile');
    return parts.join(' · ');
  }
  function keyFromHash() {
    if (!/^#cheie=/.test(location.hash)) return false;
    var m = /^#cheie=([A-Za-z0-9-]{10,40})$/.exec(location.hash);
    if (!m) { history.replaceState(null, '', location.pathname + location.search); setMsg('Linkul cu cheia nu e complet. Copiază cheia de pe pagina de plată sau din fișierul .txt și lipește-o mai jos.', true); route(); return true; }
    history.replaceState(null, '', location.pathname + location.search);
    unlock(decodeURIComponent(m[1]));
    return true;
  }
  function start() {
    clear(root);
    statusBox = el('div', { cls: 'bac-status' });
    msgBox = el('p', { cls: 'bac-msg', role: 'status', 'aria-live': 'polite' });
    tabBar = el('div', { cls: 'bac-tabs', role: 'tablist', 'aria-label': 'Secțiuni' }, tabs.map(function (t) {
      return el('button', { type: 'button', role: 'tab', id: 'tab-' + t[0], 'aria-controls': 'bacView', 'data-tab': t[0], on: { click: function () { go(t[0]); } } }, t[1]);
    }));
    tabBar.addEventListener('keydown', function (e) { // săgețile mută între secțiuni (model ARIA pentru tab-uri)
      var bs = Array.prototype.slice.call(tabBar.querySelectorAll('button'));
      var i = bs.indexOf(document.activeElement); if (i < 0) return;
      var j = e.key === 'ArrowRight' ? (i + 1) % bs.length : e.key === 'ArrowLeft' ? (i - 1 + bs.length) % bs.length : e.key === 'Home' ? 0 : e.key === 'End' ? bs.length - 1 : -1;
      if (j < 0) return; e.preventDefault(); bs[j].focus(); go(bs[j].dataset.tab);
    });
    view = el('div', { cls: 'bac-view', id: 'bacView', role: 'tabpanel', tabindex: '-1' });
    root.appendChild(el('p', { cls: 'bac-cd', text: countdown() }));
    root.appendChild(statusBox); root.appendChild(msgBox); root.appendChild(tabBar); root.appendChild(view);
    var c = LS.get('cache');
    if (c && validPrem(c.continut) && LS.get('cheie')) {
      PREM = c.continut;
      if (c.acces && Date.now() > Date.parse(c.acces)) { PREM = null; LS.del('cache'); }
    }
    renderStatus();
    window.addEventListener('hashchange', function () { if (!keyFromHash()) { userNav = true; route(); } });
    if (keyFromHash()) { /* deblocare din linkul de pe pagina de plată */ } else if (LS.get('cheie') && (!c || Date.now() - c.t > 86400000)) {
      unlock(LS.get('cheie'), true); // reverificare zilnică (cheia poate fi revocată la rambursare)
    }
    route();
  }
  // pagina se deschide și fără internet
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) (function sw(n) { navigator.serviceWorker.register('sw.js').catch(function () { if (n) setTimeout(function () { sw(n - 1); }, 700); }); })(4);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* opțional */ }
  fetch('../date/gratuit.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) { FREE = j; LS.set('gratuit', j); start(); })
    .catch(function () {
      var j = LS.get('gratuit'); // fără internet: pornim din copia salvată
      if (j && j.teme) { FREE = j; start(); return; }
      root.textContent = 'Aplicația nu s-a putut încărca. Verifică internetul și reîncarcă pagina.';
    });
})();
