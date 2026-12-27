/* Limbile Bibliei cu BOBO: greacă și ebraică biblică (lecții, cartonașe cu repetare la interval, analiză, citire cuvânt cu cuvânt).
 * Fără cont și fără date personale: progresul și cheia stau doar în acest browser (localStorage).
 * Conținutul gratuit vine din ../date/gratuit.json; cel plătit, de la serverul de licențe, doar cu o cheie validă. */
(function () {
  'use strict';
  const API = String(window.EME_API || '/api/licente').replace(/\/+$/, '');
  const PREFIX = 'limbile-bibliei.';
  let plin = false;
  const LS = {
    get(k) { try { return JSON.parse(localStorage.getItem(PREFIX + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch (e) { plin = true; return false; } },
    del(k) { try { localStorage.removeItem(PREFIX + k); } catch (e) { /* nimic */ } }
  };
  const root = document.getElementById('eme');
  const NUME = { gr: 'Greacă', eb: 'Ebraică' };
  const LIMBA = { gr: 'el', eb: 'he' };
  let FREE = null, PREM = null, L = LS.get('limba') === 'eb' ? 'eb' : 'gr';

  // ---------------------------------------------------------------- utilitare DOM (doar textContent)
  function el(tag, attrs, ...copii) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'text') e.textContent = v;
      else if (k === 'cls') e.className = v;
      else if (k === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of copii.flat()) if (c !== null && c !== undefined && c !== false) e.append(c);
    return e;
  }
  const btn = (text, f, cls, attrs) => el('button', { type: 'button', cls: cls || 'btn ghost', on: { click: f }, ...(attrs || {}) }, text);
  const amesteca = (a) => { const o = a.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  const RE_LIMBA = /([\u0370-\u03ff\u1f00-\u1fff][\u0370-\u03ff\u1f00-\u1fff\u0300-\u036f’᾽·]*(?:[ ,]+[\u0370-\u03ff\u1f00-\u1fff][\u0370-\u03ff\u1f00-\u1fff\u0300-\u036f’᾽·]*)*|[\u0590-\u05ff][\u0590-\u05ff\u200d]*(?: +[\u0590-\u05ff][\u0590-\u05ff\u200d]*)*)/;
  /** Text cu **îngroșat** și cu cuvintele grecești/ebraice marcate cu limba și direcția lor. */
  function bogat(s) {
    const f = document.createDocumentFragment();
    s.split('**').forEach((p, i) => {
      const tinta = i % 2 ? el('b') : f;
      p.split(RE_LIMBA).forEach((x, j) => {
        if (!x) return;
        if (j % 2) { const eb = /[\u0590-\u05ff]/.test(x); tinta.append(el('span', { cls: eb ? 'eb' : 'gr', lang: eb ? 'he' : 'el', dir: eb ? 'rtl' : null, text: x })); }
        else tinta.append(x);
      });
      if (i % 2) f.append(tinta);
    });
    return f;
  }
  const cuv = (t, cls) => el('span', { cls: (L === 'eb' ? 'eb' : 'gr') + (cls ? ' ' + cls : ''), lang: LIMBA[L], dir: L === 'eb' ? 'rtl' : null, text: t });
  /** „41 de cuvinte”, „1 cuvânt”, „119 cuvinte”. */
  const nr = (n, unu, multe) => n === 1 ? '1 ' + unu : n + (n % 100 === 0 || n % 100 > 19 ? ' de ' : ' ') + multe;
  const ziua = (t) => { const d = new Date(t === undefined ? Date.now() : t); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };

  // ---------------------------------------------------------------- date și progres
  const curs = () => (PREM || FREE).curs[L];
  const cuprins = () => FREE.cuprins[L];
  const lectia = (id) => curs().lectii.find((x) => x.id === id) || null;
  const gol = () => ({ v: 1, lectii: {}, carti: {}, zile: {} });
  function prog() {
    const p = LS.get('progres');
    return p && typeof p === 'object' && p.lectii && p.carti && p.zile ? p : gol();
  }
  function salveaza(p) {
    p.zile[ziua()] = 1;
    if (LS.set('progres', p)) pastreaza();
    else anunt('Browserul nu mai are loc sau nu lasă salvarea, așa că progresul nu se păstrează. Salvează o copie din „Progres”.', true);
  }
  /** Cere browserului să nu șteargă singur datele (o dată pe vizită). */
  let cerut = false;
  function pastreaza() {
    if (cerut || !(navigator.storage && navigator.storage.persist)) return;
    cerut = true; navigator.storage.persist().catch(() => { /* opțional */ });
  }
  /** Zile la rând cu învățat, până azi sau până ieri. */
  function serie(p) {
    let z = ziua(), n = 0;
    if (!p.zile[z]) z--;
    while (p.zile[z]) { n++; z--; }
    return n;
  }
  const toateCuvintele = () => curs().lectii.flatMap((l) => l.voc.map((v, i) => ({ ...v, id: l.id + '.' + i, lec: l.id })));
  // Repetare la interval: treapta crește la un răspuns bun și scade la greșeală.
  const INTERVALE = [0, 1, 3, 7, 16, 35, 80, 180];
  function noteaza(id, nota) {
    const p = prog(), c = p.carti[id] || { t: 0, z: 0, g: 0 };
    if (nota === 0) { c.t = Math.max(0, Math.min(c.t - 2, 2)); c.g++; c.z = ziua(); }
    // un răspuns bun înainte de termen nu urcă treapta: altfel, exersând de mai multe ori într-o zi, cuvântul ar dispărea luni întregi
    else if (!p.carti[id] || c.z <= ziua()) { c.t = Math.min(INTERVALE.length - 1, c.t + nota); c.z = ziua() + INTERVALE[c.t]; }
    p.carti[id] = c; salveaza(p);
    return c;
  }
  const scadente = (p) => toateCuvintele().filter((v) => p.carti[v.id] && p.carti[v.id].z <= ziua());

  // ---------------------------------------------------------------- voce (din dispozitiv, pronunție modernă)
  function voce() {
    if (!('speechSynthesis' in window)) return null;
    const re = L === 'gr' ? /^el\b/i : /^(he|iw)\b/i;
    return speechSynthesis.getVoices().find((v) => re.test(v.lang) && v.localService !== false) || null;
  }
  function butonVoce(text) {
    const v = voce();
    if (!v) return null;
    return btn('🔊', (e) => {
      e.stopPropagation();
      const u = new SpeechSynthesisUtterance(text.replace(/[\u0591-\u05AF]/g, '')); u.voice = v; u.lang = v.lang; u.rate = 0.8;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    }, 'eme-voce', { 'aria-label': 'Ascultă (pronunție modernă)', title: 'Ascultă (pronunție modernă, vocea dispozitivului)' });
  }

  // ---------------------------------------------------------------- cheia
  let statusBox, msgBox, keyInput, nav, view, anuntBox;
  function anunt(t, err) { anuntBox.textContent = t || ''; anuntBox.className = 'eme-msg' + (err ? ' err' : ''); }
  function mesaj(t, err) { msgBox.textContent = t || ''; msgBox.className = 'eme-msg' + (err ? ' err' : ''); }
  function idDispozitiv() {
    let d = LS.get('dispozitiv');
    if (typeof d === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(d)) return d;
    d = Array.from(crypto.getRandomValues(new Uint8Array(18)), (x) => x.toString(16).padStart(2, '0')).join('');
    LS.set('dispozitiv', d);
    return d;
  }
  const bun = (c) => !!(c && c.produs === 'limbile-bibliei' && c.curs && ['gr', 'eb'].every((k) => c.curs[k] && Array.isArray(c.curs[k].lectii) && c.curs[k].lectii.length && Array.isArray(c.curs[k].lecturi)));
  const PIERDUTA = ['invalid_key', 'license_revoked', 'not_entitled'];
  // Unele antivirusuri care verifică traficul taie câte o cerere din două: cererea căzută se repetă, răspunsurile serverului nu.
  async function adu(url, opt) {
    for (let i = 0; ; i++) {
      try { return await fetch(url, opt); }
      catch (e) { if (i >= 3 || navigator.onLine === false) throw e; await new Promise((ok) => setTimeout(ok, 150 * (i + 1))); }
    }
  }
  async function cere(cale, corp) {
    const r = await adu(API + cale, { method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', body: JSON.stringify(corp) });
    let j = {};
    try { j = await r.json(); } catch (e) { /* răspuns fără JSON */ }
    return { ok: r.ok, j };
  }
  async function deblocheaza(cheie, tacut) {
    cheie = String(cheie || '').replace(/\s+/g, '').toUpperCase();
    if (!/^BOBO(-[A-Z0-9]{4}){4}$/.test(cheie)) {
      if (!tacut) mesaj('Cheia are forma BOBO-XXXX-XXXX-XXXX-XXXX. Verifică dacă ai copiat-o întreagă.', true);
      return;
    }
    // fără loc de salvare, fiecare deschidere ar ocupa încă un loc din cele 3: verificăm înainte de a întreba serverul
    const veche = LS.get('cheie'), d = idDispozitiv();
    if (!LS.set('cheie', cheie) || LS.get('dispozitiv') !== d) {
      if (veche) LS.set('cheie', veche); else LS.del('cheie');
      mesaj('Browserul nu lasă salvarea (spațiu plin sau fereastră privată), așa că aici cheia nu s-ar păstra. Nu am folosit niciun loc. Eliberează spațiu sau deschide cursul într-o fereastră obișnuită.', true);
      return;
    }
    if (veche) LS.set('cheie', veche); else LS.del('cheie');
    if (!tacut) mesaj('Verific cheia…');
    let r;
    try { r = await cere('/limbile-bibliei/continut', { cheie, dispozitiv: d }); }
    catch (e) { if (!tacut) mesaj('Nu am putut verifica cheia. Verifică legătura la internet și încearcă din nou.', true); return; }
    if (r.ok && bun(r.j.continut)) {
      const era = !!PREM;
      PREM = r.j.continut;
      LS.set('cheie', cheie);
      const incape = LS.set('continut', { t: Date.now(), c: PREM });
      if (!tacut) mesaj(incape ? 'Gata! Ai acces la tot cursul, și fără internet.' : 'Cheia e bună, dar browserul nu a putut păstra cursul pe dispozitiv: vei avea nevoie de internet la fiecare deschidere.', !incape);
      stare();
      if (!era) ruta();
      return;
    }
    const cod = r.j && r.j.error;
    if (PIERDUTA.includes(cod) || cod === 'too_many_devices') {
      // o cheie străină, venită dintr-un link sau lipită greșit, nu șterge cheia bună și cursul de aici
      if ((PREM || LS.get('cheie')) && (!veche || veche === cheie)) { LS.del('continut'); if (cod !== 'too_many_devices') LS.del('cheie'); PREM = null; stare(); ruta(); }
      mesaj(r.j.message || 'Cheia nu este valabilă.', true);
      if (keyInput) keyInput.value = cheie;
    } else if (!tacut) mesaj((r.j && r.j.message) || 'Serverul nu a răspuns corect. Încearcă din nou peste câteva minute.', true);
  }
  async function scoateCheia() {
    if (!LS.get('cheie')) return;
    const corp = { cheie: LS.get('cheie'), dispozitiv: idDispozitiv() };
    mesaj('Scot cheia…');
    let r = null;
    try { r = await cere('/limbile-bibliei/elibereaza', corp); } catch (e) { /* fără internet */ }
    LS.del('cheie'); LS.del('continut'); PREM = null; stare(); ruta();
    mesaj(r && r.ok ? 'Cheia a fost scoasă din acest browser, iar locul lui e liber. Progresul tău a rămas.' : r && r.j.error === 'too_many_releases' ? 'Cheia a fost scoasă din acest browser. Ai atins însă limita de eliberări pe luna aceasta, deci locul lui se eliberează singur după 60 de zile. Progresul tău a rămas.' : 'Cheia a fost scoasă din acest browser. Locul lui nu a putut fi eliberat acum; se eliberează singur după 60 de zile. Progresul tău a rămas.', !(r && r.ok));
  }
  function stare() {
    statusBox.replaceChildren();
    if (PREM) {
      statusBox.append(el('p', null, el('b', { cls: 'ok', text: '✓ Cursul complet e deblocat' })), btn('Scoate cheia din acest browser', scoateCheia));
      return;
    }
    keyInput = el('input', { type: 'text', id: 'emeCheie', placeholder: 'BOBO-XXXX-XXXX-XXXX-XXXX', autocomplete: 'off', spellcheck: 'false', maxlength: '40', on: { keydown: (e) => { if (e.key === 'Enter') deblocheaza(keyInput.value); } } });
    statusBox.append(
      el('p', null, el('b', { text: 'Varianta gratuită: ' }), 'primele 3 lecții și un text de citit, la fiecare limbă.'),
      el('div', { cls: 'eme-cheie' }, el('label', { for: 'emeCheie', text: 'Am o cheie:' }), keyInput, btn('Deblochează', () => deblocheaza(keyInput.value)), el('a', { cls: 'btn gold', href: '../index.html#pret' }, 'Vezi cursul complet')));
  }

  // ---------------------------------------------------------------- navigare
  const TABURI = [['lectii', 'Lecții'], ['cuvinte', 'Cuvinte'], ['litere', 'Litere'], ['citeste', 'Citește'], ['analiza', 'Analiză'], ['progres', 'Progres']];
  const PARINTE = { lectie: 'lectii', test: 'lectii', cartonase: 'cuvinte', text: 'citeste' };
  let ultima = 'lectii'; // ultima pagină bună
  let sesiune = 0; // crește la fiecare schimbare de pagină; oprește întârzierile rămase
  const mergi = (h) => { if (location.hash === '#' + h) ruta(); else location.hash = h; };
  function ruta() {
    let h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* link stricat */ }
    // „Sari la conținut” folosește și el partea de după #; nu e o pagină a aplicației
    if (h === 'continut') {
      history.replaceState(null, '', location.pathname + '#' + ultima);
      const m = document.getElementById('continut');
      if (m) { m.tabIndex = -1; m.focus(); }
      if (pornit) return;
      h = ultima;
    }
    sesiune++;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    let [p, a] = h.split('/');
    const VIEW = { lectii: vLectii, lectie: vLectie, test: vTest, cuvinte: vCuvinte, cartonase: vCartonase, litere: vLitere, citeste: vCiteste, text: vText, analiza: vAnaliza, progres: vProgres };
    if (!Object.hasOwn(VIEW, p)) { p = 'lectii'; a = undefined; }
    ultima = a ? p + '/' + a : p;
    // un link direct la o lecție sau la un text schimbă și limba
    if ((p === 'lectie' || p === 'test' || p === 'analiza' || p === 'cartonase') && /^[gh]\d+$/.test(a || '')) schimbaLimba(a[0] === 'g' ? 'gr' : 'eb', true);
    if (p === 'text') for (const k of ['gr', 'eb']) if (FREE.cuprins[k].lecturi.some((t) => t.id === a)) schimbaLimba(k, true);
    const tab = PARINTE[p] || p;
    nav.querySelectorAll('a').forEach((b) => { if (b.dataset.t === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    view.replaceChildren(); anunt(''); if (!msgBox.classList.contains('err')) mesaj('');
    VIEW[p](a);
    const cap = view.querySelector('h2');
    if (cap && pornit) { cap.tabIndex = -1; cap.focus({ preventScroll: true }); root.scrollIntoView({ block: 'start' }); }
    pornit = true;
  }
  let pornit = false;
  const limbaBtn = {};
  function schimbaLimba(k, faraRuta) {
    L = k; LS.set('limba', k);
    for (const x of ['gr', 'eb']) limbaBtn[x].setAttribute('aria-pressed', String(x === k));
    if (!faraRuta) { const t = ultima.split('/')[0]; mergi(PARINTE[t] || t); }
  }
  const inapoi = (h, t) => el('a', { cls: 'eme-inapoi', href: '#' + h }, '← ' + t);
  const inchis = (ce) => view.append(el('div', { cls: 'eme-inchis' }, el('p', { text: ce + ' face parte din cursul complet.' }), el('a', { cls: 'btn gold', href: '../index.html#pret' }, 'Vezi cursul complet')));

  // ---------------------------------------------------------------- lecții
  function vLectii() {
    const p = prog(), c = cuprins(), facute = c.lectii.filter((l) => p.lectii[l.id]).length, sc = scadente(p).length;
    const urm = c.lectii.find((l) => !p.lectii[l.id] && (PREM || l.gratuit));
    view.append(el('h2', { text: L === 'gr' ? 'Greaca Noului Testament' : 'Ebraica biblică' }),
      el('p', { cls: 'muted', text: `${facute} din ${c.lectii.length} lecții terminate` + (sc ? ` · ${nr(sc, 'cuvânt', 'cuvinte')} de repetat azi` : '') }),
      el('div', { cls: 'eme-bara', role: 'presentation' }, el('i', { style: `width:${100 * facute / c.lectii.length}%` })),
      el('div', { cls: 'eme-rand' }, urm && el('a', { cls: 'btn gold', href: '#lectie/' + urm.id }, facute ? 'Continuă: ' + urm.titlu : 'Începe cu prima lecție'), sc > 0 && el('a', { cls: 'btn ghost', href: '#cartonase/azi' }, 'Repetă cuvintele de azi')),
      el('ol', { cls: 'eme-lista' }, c.lectii.map((l, i) => {
        const r = p.lectii[l.id], deschis = PREM || l.gratuit;
        return el('li', null, el('a', { href: '#lectie/' + l.id, cls: 'eme-card' },
          el('span', { cls: 'nr' + (r ? ' ok' : ''), text: r ? '✓' : String(i + 1) }),
          el('span', { cls: 'tx' }, el('b', { text: l.titlu }), el('span', { text: l.sub })),
          el('span', { cls: 'st', text: r ? `${r.s}/${r.n}` : deschis ? (PREM ? '' : 'gratuit') : 'cu cheie' })));
      })));
  }
  function tabel(r) {
    const [cap, ...rest] = r;
    return el('div', { cls: 'eme-tabel', tabindex: '0', role: 'region', 'aria-label': 'Tabel' }, el('table', null,
      el('thead', null, el('tr', null, cap.map((x) => el('th', { scope: 'col' }, bogat(x))))),
      el('tbody', null, rest.map((l) => el('tr', null, l.map((x) => el('td', null, bogat(x))))))));
  }
  function vLectie(id) {
    const c = cuprins().lectii, i = c.findIndex((x) => x.id === id);
    if (i < 0) return vLectii();
    view.append(inapoi('lectii', 'Toate lecțiile'), el('p', { cls: 'eyebrow', text: `${NUME[L]} · lecția ${i + 1} din ${c.length}` }), el('h2', { text: c[i].titlu }));
    const l = lectia(id);
    if (!l) return inchis('Lecția aceasta');
    view.append(el('p', { cls: 'muted', text: l.sub }));
    const art = el('article', { cls: 'eme-text' });
    for (const [tip, x] of l.corp) art.append(tip === 'tab' ? tabel(x) : tip === 'ul' ? el('ul', null, x.map((s) => el('li', null, bogat(s)))) : el('p', null, bogat(x)));
    view.append(art, el('h3', { text: 'Din Biblie' }), el('p', { cls: 'muted', text: 'Apasă pe un cuvânt ca să-i vezi citirea și analiza.' }));
    l.ex.forEach((e) => view.append(verset(e.w, { ref: e.ref, trad: e.t, ascuns: false })));
    view.append(el('h3', { text: 'Cuvinte noi' }), listaCuvinte(l.voc),
      el('div', { cls: 'eme-rand' }, el('a', { cls: 'btn gold', href: '#test/' + id }, 'Fă testul lecției'), el('a', { cls: 'btn ghost', href: '#cartonase/' + id }, 'Învață cuvintele'),
        l.an.length > 0 && el('a', { cls: 'btn ghost', href: '#analiza/' + id }, 'Exersează analiza')));
  }
  function listaCuvinte(voc) {
    return el('div', { cls: 'eme-voc' }, voc.map((v) => el('div', null,
      el('span', { cls: 'cap' }, cuv(v.t, 'mare'), butonVoce(v.t)), v.f && el('small', null, bogat(v.f)), el('i', { text: v.r }), el('span', null, bogat(v.g)))));
  }
  /** Verset interactiv: apeși pe cuvânt, apar citirea, sensul, analiza și forma de dicționar. */
  function verset(ws, o) {
    const det = el('div', { cls: 'eme-det', 'aria-live': 'polite', hidden: true });
    let ales = null;
    const linie = el('p', { cls: 'eme-vers ' + (L === 'eb' ? 'eb' : 'gr'), lang: LIMBA[L], dir: L === 'eb' ? 'rtl' : 'ltr' });
    if (o.n) linie.append(el('sup', { text: o.n, 'aria-hidden': 'true' }));
    ws.forEach((w, i) => {
      const b = el('button', { type: 'button', cls: 'cv', 'aria-expanded': 'false', on: { click: () => {
        if (ales) { ales.classList.remove('sel'); ales.setAttribute('aria-expanded', 'false'); }
        if (ales === b) { ales = null; det.hidden = true; return; }
        ales = b; b.classList.add('sel'); b.setAttribute('aria-expanded', 'true');
        det.replaceChildren(el('div', { cls: 'cap' }, cuv(w.t.replace(/[,.;··׃־]+$/, ''), 'mare'), butonVoce(w.t), el('i', { text: w.r })),
          w.g && el('p', null, el('b', { text: w.g })), el('p', null, w.m), w.l && el('p', { cls: 'muted' }, 'În dicționar: ', cuv(w.l)));
        det.hidden = false;
      } } }, w.t);
      if (o.interlinear) linie.append(el('span', { cls: 'il' }, b, el('small', { lang: 'ro', dir: 'ltr', text: w.g || w.r })));
      else linie.append(b);
      if (!(L === 'eb' && w.t.endsWith('־'))) linie.append(i < ws.length - 1 ? ' ' : '');
    });
    const trad = o.trad ? el('p', { cls: 'eme-trad', text: o.trad, hidden: o.ascuns }) : null;
    return el('div', { cls: 'eme-verset' }, o.ref && el('small', { cls: 'ref', text: o.ref }), linie, det, trad);
  }

  // ---------------------------------------------------------------- întrebări (folosite la test, litere și analiză)
  const laTitlu = () => { const h = view.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  /** Mută focusul pe întrebarea (sau rezultatul) nou, ca să fie anunțat și de cititorul de ecran. */
  function laIntrebare(cutie) { const q = cutie.querySelector('.eme-q'); if (q) { q.tabIndex = -1; q.focus({ preventScroll: true }); } }
  /** qs: [{ intrebare: Node|string, o: [corect, …greșite], e?: string|Node, cheie? }] */
  function intreaba(qs, laFinal, laRaspuns) {
    const cutie = el('div', { cls: 'eme-test' }); view.append(cutie);
    let i = 0, bune = 0; const gresite = [];
    const arata = () => {
      cutie.replaceChildren();
      if (i >= qs.length) { laFinal(cutie, bune, qs.length, gresite); return laIntrebare(cutie); }
      const q = qs[i], ord = amesteca(q.o.map((t, k) => ({ t, ok: k === 0 })));
      const dupa = el('div', { 'aria-live': 'polite' });
      const butoane = ord.map((x) => btn('', () => raspunde(x), 'eme-opt'));
      butoane.forEach((b, k) => b.append(bogat(ord[k].t)));
      const raspunde = (x) => {
        if (x.ok) bune++; else gresite.push(q);
        if (laRaspuns) laRaspuns(q, x.ok);
        butoane.forEach((b, k) => { b.disabled = true; if (ord[k].ok) b.classList.add('da'); else if (ord[k] === x) b.classList.add('nu'); });
        const mai = btn(i + 1 < qs.length ? 'Următoarea' : 'Vezi rezultatul', () => { i++; arata(); }, 'btn gold');
        dupa.append(el('p', { cls: 'eme-expl' }, el('b', { text: x.ok ? 'Corect. ' : 'Nu. ' }), !x.ok && el('span', null, 'Răspunsul bun: ', bogat(q.o[0]), '. '), q.e ? bogat(q.e) : null), mai);
        mai.focus({ preventScroll: true }); mai.scrollIntoView({ block: 'nearest' });
      };
      cutie.append(el('p', { cls: 'muted', text: `Întrebarea ${i + 1} din ${qs.length}` }), el('div', { cls: 'eme-bara', role: 'presentation' }, el('i', { style: `width:${100 * i / qs.length}%` })),
        el('div', { cls: 'eme-q' }, typeof q.intrebare === 'string' ? bogat(q.intrebare) : q.intrebare), el('div', { cls: 'eme-opts' }, butoane), dupa);
      if (i > 0) laIntrebare(cutie);
    };
    arata();
  }
  // sinonime fără cuvinte comune în explicație: nu pot sta în aceeași întrebare
  const APROPIATE = ['jertfă|jertfă pentru păcat', 'a vedea|a privi|a arăta', 'a salva|a izbăvi|a scăpa|a fi scăpat|a răscumpăra|a mântui|salvare', 'a merge|a umbla|a pleca|a călători|a veni|a intra|a ieși|a urma', 'a zice|a spune|a vorbi|a vesti|a propovădui|a răspunde|a porunci|a mărturisi', 'a pune|a așeza|a arunca|a ședea|a sta|a rândui', 'domn|domnul|yhwh|stăpân|dumnezeu', 'a trimite|a elibera|a lăsa|a părăsi', 'a lua|a apuca|a primi|a ridica|a purta|a aduce|a duce', 'a ucide|a nimici|a muri|a pierde', 'suflet|viață|duh|suflare|ființă', 'trup|corp|carne', 'dreptate|drept|judecată', 'nu|nimeni|nimic|nu există', 'ca să|încât|că|căci|fiindcă|deci|așadar|de aceea|așa că|când|dacă', 'în|la|spre|către|pe|lângă|peste|din|de la|între|până la', 'cu|împreună cu|împreună', 'și|dar|iar|ci|de asemenea', 'acesta|acela|aceasta|ei|el', 'bun|frumos|drept|credincios|sfânt', 'bărbat|om|omenire', 'înger|mesager|trimis|apostol|sol', 'iubi|iubire|dragoste', 'har|bunăvoință|îndurare|bunătate statornică|a se îndura', 'putere|tărie|foarte', 'a se teme|teamă', 'pământ|țară|câmp', 'rege|căpetenie', 'a bea|a mânca', 'a cunoaște|a ști|a pricepe|a crede', 'rău|nelegiuit|păcat', 'a curăți|a sfinți|a fi sfânt', 'a umple|a împlini|a sfârși', 'a căuta|a cerceta|a cere', 'a se ruga|a se închina|a se pleca|a ruga'].map((x) => x.split('|'));
  const sensuri = (s) => new Set(s.toLowerCase().replace(/[„”«»!?]/g, '').replace(/\([^)]*\)/g, '').replace(/\b(nifal|piel|hifil):/g, '').split(/[,;/]/).map((x) => x.trim()).filter(Boolean));
  /** Adevărat dacă două explicații au un sens comun sau foarte apropiat. */
  function seamana(a, b) {
    const x = sensuri(a), y = sensuri(b);
    if ([...x].some((s) => y.has(s))) return true;
    return APROPIATE.some((g) => g.some((s) => x.has(s)) && g.some((s) => y.has(s)));
  }
  /** Trei variante greșite de sens, diferite de cea bună și între ele. */
  function altele(v, toate, camp) {
    const alese = [], o = [];
    // întâi variante care nu seamănă nici între ele; dacă nu ajung, măcar diferite de răspunsul bun
    for (const strict of [true, false]) for (const x of amesteca(toate)) {
      if (o.length === 3) return o;
      if (x.t === v.t || o.includes(x[camp]) || seamana(x[camp], v[camp]) || (strict && alese.some((y) => seamana(x[camp], y)))) continue;
      alese.push(x[camp]); o.push(x[camp]);
    }
    return o;
  }
  function vTest(id) {
    const l = lectia(id), i = cuprins().lectii.findIndex((x) => x.id === id);
    if (i < 0) return vLectii();
    view.append(inapoi('lectie/' + id, 'Înapoi la lecție'), el('h2', { text: 'Test: ' + cuprins().lectii[i].titlu }));
    if (!l) return inchis('Testul acesta');
    const poz = curs().lectii.indexOf(l), stiute = curs().lectii.slice(0, poz + 1).flatMap((x) => x.voc);
    const deSens = amesteca(l.voc).slice(0, 4).map((v) => ({ intrebare: el('span', null, 'Ce înseamnă ', cuv(v.t, 'mare'), '?'), o: [v.g, ...altele(v, stiute, 'g')], e: `Se citește ${v.r}.` }));
    intreaba(amesteca(l.q.map((q) => ({ intrebare: q.q, o: q.o, e: q.e })).concat(deSens)), (cutie, b, n) => {
      const trecut = b / n >= 0.7, p = prog();
      if (trecut && (!p.lectii[id] || b / n >= p.lectii[id].s / p.lectii[id].n)) p.lectii[id] = { s: b, n };
      if (trecut) l.voc.forEach((_, k) => { const c = id + '.' + k; if (!p.carti[c]) p.carti[c] = { t: 0, z: ziua() + 1, g: 0 }; });
      salveaza(p);
      const u = curs().lectii[poz + 1], uc = cuprins().lectii[i + 1];
      cutie.append(el('p', { cls: 'eme-q', text: `${b} din ${n}` }), el('p', { text: trecut ? 'Lecția e terminată. Cuvintele ei intră de mâine la repetare.' : 'Mai recitește lecția și încearcă din nou. Pentru a o termina ai nevoie de 7 răspunsuri bune din 10.' }),
        el('div', { cls: 'eme-rand' }, trecut && u && el('a', { cls: 'btn gold', href: '#lectie/' + u.id }, 'Lecția următoare: ' + u.titlu), trecut && !u && uc && el('a', { cls: 'btn gold', href: '../index.html#pret' }, 'Continuă cu cursul complet'), btn('Reia testul', ruta), el('a', { cls: 'btn ghost', href: '#lectie/' + id }, 'Recitește lecția')));
    });
  }

  // ---------------------------------------------------------------- cuvinte
  function vCuvinte() {
    const p = prog(), toate = toateCuvintele(), sc = scadente(p).length, stiute = toate.filter((v) => p.carti[v.id] && p.carti[v.id].t >= 3).length;
    const cauta = el('input', { type: 'search', id: 'emeCauta', placeholder: 'în română, în original sau cum se citește', autocomplete: 'off' });
    const lista = el('div'), fara = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7ʾʿ]/g, '').toLowerCase().replace(/ς/g, 'σ');
    const deseneaza = () => {
      const q = fara(cauta.value.trim()); lista.replaceChildren();
      if (q) { const g = toate.filter((v) => [v.t, v.r, v.g].some((x) => fara(x).includes(q))); lista.append(el('p', { cls: 'muted', text: g.length ? nr(g.length, 'cuvânt găsit', 'cuvinte găsite') : 'Niciun cuvânt găsit.' }), listaCuvinte(g)); return; }
      curs().lectii.forEach((l, i) => lista.append(el('details', null, el('summary', { text: `Lecția ${i + 1}: ${l.titlu} (${l.voc.length})` }), listaCuvinte(l.voc), el('a', { cls: 'btn ghost', href: '#cartonase/' + l.id }, 'Învață-le cu cartonașe'))));
    };
    cauta.addEventListener('input', deseneaza);
    view.append(el('h2', { text: 'Cuvinte' }), el('p', { cls: 'muted', text: `${nr(toate.length, 'cuvânt', 'cuvinte')} în lista ta · ${stiute} bine știute · ${sc} de repetat azi` }),
      el('div', { cls: 'eme-rand' }, sc > 0 ? el('a', { cls: 'btn gold', href: '#cartonase/azi' }, `Repetă ${nr(sc, 'cuvânt', 'cuvinte')}`) : null, el('a', { cls: sc ? 'btn ghost' : 'btn gold', href: '#cartonase/noi' }, 'Învață 10 cuvinte noi')),
      el('label', { for: 'emeCauta', text: 'Caută un cuvânt' }), cauta, lista);
    deseneaza();
  }
  function vCartonase(ce) {
    const p = prog(), toate = toateCuvintele();
    let set, titlu;
    if (ce === 'azi') { set = amesteca(scadente(p)).slice(0, 40); titlu = 'Repetarea de azi'; }
    else if (ce === 'noi') { set = toate.filter((v) => !p.carti[v.id]).slice(0, 10); titlu = 'Cuvinte noi'; }
    else { set = amesteca(toate.filter((v) => v.lec === ce)); titlu = 'Cuvintele lecției'; }
    view.append(inapoi('cuvinte', 'Cuvinte'), el('h2', { text: titlu }));
    if (!set.length) {
      if (ce !== 'azi' && ce !== 'noi') return cuprins().lectii.some((l) => l.id === ce) ? inchis('Lista aceasta de cuvinte') : view.append(el('p', { text: 'Lista nu există.' }));
      view.append(el('p', { text: ce === 'azi' ? 'Nu ai nimic de repetat azi. Întoarce-te mâine sau învață cuvinte noi.' : 'Ai început deja toate cuvintele din lista ta.' }));
      return;
    }
    const cutie = el('div', { cls: 'eme-test' }); view.append(cutie);
    const total = set.length, coada = set.map((v) => ({ v, invers: !!(p.carti[v.id] && p.carti[v.id].t >= 3 && Math.random() < 0.5), reluat: false }));
    let gata = 0;
    const arata = () => {
      cutie.replaceChildren();
      if (!coada.length) { cutie.append(el('p', { cls: 'eme-q', text: 'Gata!' }), el('p', { text: `Ai trecut prin ${nr(total, 'cuvânt', 'cuvinte')}. Aplicația ți le aduce din nou la momentul potrivit.` }), el('div', { cls: 'eme-rand' }, el('a', { cls: 'btn gold', href: '#lectii' }, 'La lecții'), el('a', { cls: 'btn ghost', href: '#cuvinte' }, 'La cuvinte'))); return laIntrebare(cutie); }
      const c = coada[0], v = c.v;
      const fata = c.invers ? el('div', { cls: 'fata', id: 'emeFata' }, bogat(v.g)) : el('div', { cls: 'fata', id: 'emeFata' }, cuv(v.t, 'mare'), butonVoce(v.t));
      const spate = el('div', { cls: 'spate', hidden: true }, c.invers ? cuv(v.t, 'mare') : el('b', null, bogat(v.g)), el('i', { text: v.r }), v.f && el('small', null, bogat(v.f)), el('small', { cls: 'muted', text: `apare de aproximativ ${nr(v.n, 'dată', 'ori')} în ${L === 'gr' ? 'Noul Testament' : 'Biblia ebraică'}` }));
      const raspuns = (n) => { coada.shift(); if (!c.reluat) noteaza(v.id, n); else if (n) { const q = prog(), k = q.carti[v.id]; if (k && k.z <= ziua()) { k.z = ziua() + 1; salveaza(q); } } /* știut la reluare: revine mâine, pe aceeași treaptă */ if (n === 0) coada.push({ v, invers: false, reluat: true }); else gata++; arata(); };
      const note = el('div', { cls: 'eme-rand', hidden: true }, btn('Nu l-am știut', () => raspuns(0), 'btn ghost'), btn('L-am știut', () => raspuns(1), 'btn gold'), !c.reluat && btn('Foarte ușor', () => raspuns(2), 'btn ghost'));
      const vezi = btn('Arată răspunsul', () => { spate.hidden = false; note.hidden = false; vezi.hidden = true; note.children[1].focus({ preventScroll: true }); }, 'btn gold', { 'aria-describedby': 'emeFata' });
      cutie.append(el('p', { cls: 'muted', text: `${gata} din ${total}` }), el('div', { cls: 'eme-carton', 'aria-live': 'polite' }, fata, spate), vezi, note);
      vezi.focus({ preventScroll: true });
    };
    arata();
  }

  // ---------------------------------------------------------------- litere
  const LITERE = {
    gr: 'Α α|alfa|a;Β β|beta|b;Γ γ|gamma|g;Δ δ|delta|d;Ε ε|epsilon|e scurt;Ζ ζ|zeta|z;Η η|eta|e lung;Θ θ|theta|th;Ι ι|iota|i;Κ κ|kappa|k;Λ λ|lambda|l;Μ μ|mi|m;Ν ν|ni|n;Ξ ξ|xi|x;Ο ο|omicron|o scurt;Π π|pi|p;Ρ ρ|ro|r;Σ σ/ς|sigma|s;Τ τ|tau|t;Υ υ|ipsilon|ü;Φ φ|fi|f;Χ χ|hi|h apăsat;Ψ ψ|psi|ps;Ω ω|omega|o lung',
    eb: 'א|alef|nu se aude;בּ/ב|bet|b / v;ג|ghimel|g;ד|dalet|d;ה|he|h;ו|vav|v;ז|zain|z;ח|het|h apăsat;ט|tet|t;י|iod|i scurt;כּ/כ|kaf|k / h apăsat;ל|lamed|l;מ/ם|mem|m;נ/ן|nun|n;ס|sameh|s;ע|ain|nu se aude (sunet din gât);פּ/פ|pe|p / f;צ/ץ|țade|ț;ק|qof|k;ר|reș|r;שׁ|șin|ș;שׂ|sin|s;ת|tav|t'
  };
  const litere = () => LITERE[L].split(';').map((x) => { const [t, n, s] = x.split('|'); return { t, n, s }; });
  function vLitere() {
    const ls = litere();
    view.append(el('h2', { text: L === 'gr' ? 'Alfabetul grec' : 'Alef-betul ebraic' }), el('p', { cls: 'muted', text: L === 'gr' ? 'Pronunția erasmiană, folosită în curs.' : 'Se citește de la dreapta la stânga. Unde sunt două forme despărțite de o bară, a doua este cea fără punct sau cea de la sfârșitul cuvântului.' }));
    const loc = el('div');
    const joc = (camp) => {
      loc.replaceChildren(); const vechi = view; view = loc;
      intreaba(amesteca(ls).slice(0, 12).map((v) => ({ intrebare: el('span', null, camp === 'n' ? 'Cum se numește ' : 'Cum se citește ', cuv(v.t, 'mare'), '?'), o: [v[camp], ...altele(v, ls, camp)], e: `${v.n}: ${v.s}.` })),
        (cutie, b, n) => { const p = prog(); salveaza(p); cutie.append(el('p', { cls: 'eme-q', text: `${b} din ${n}` }), el('div', { cls: 'eme-rand' }, btn('Încă o rundă', () => { joc(camp); laIntrebare(loc); }, 'btn gold'), btn('Vezi literele', () => { arata(); laTitlu(); }))); });
      view = vechi;
    };
    const arata = () => loc.replaceChildren(el('div', { cls: 'eme-litere', dir: L === 'eb' ? 'rtl' : 'ltr' }, ls.map((v) => el('div', { dir: 'ltr' }, cuv(v.t, 'mare'), el('b', { text: v.n }), el('small', { text: v.s })))));
    view.append(el('div', { cls: 'eme-rand' }, btn('Exersează numele', () => joc('n'), 'btn gold'), btn('Exersează sunetele', () => joc('s'))), loc);
    arata();
  }

  // ---------------------------------------------------------------- citește
  function vCiteste() {
    view.append(el('h2', { text: 'Citește din Biblie' }), el('p', { cls: 'muted', text: 'Pasaje din Biblie, cu sensul și analiza fiecărui cuvânt. Traducerile sunt făcute pentru acest curs, cât mai aproape de original.' }),
      el('ol', { cls: 'eme-lista' }, cuprins().lecturi.map((t) => el('li', null, el('a', { cls: 'eme-card', href: '#text/' + t.id }, el('span', { cls: 'tx' }, el('b', { text: t.ref }), el('span', { text: `${t.titlu} · ${nr(t.n, 'cuvânt', 'cuvinte')}` })), el('span', { cls: 'st', text: PREM ? '' : t.gratuit ? 'gratuit' : 'cu cheie' }))))));
  }
  function vText(id) {
    const c = cuprins().lecturi.find((x) => x.id === id);
    if (!c) return vCiteste();
    view.append(inapoi('citeste', 'Toate textele'), el('h2', { text: c.ref }), el('p', { cls: 'muted', text: c.titlu }));
    const t = curs().lecturi.find((x) => x.id === id);
    if (!t) return inchis('Textul acesta');
    const o = { interlinear: LS.get('interlinear') === true, trad: LS.get('traducere') !== false }, loc = el('div', { cls: 'eme-citire' });
    const deseneaza = () => loc.replaceChildren(...t.v.map((v) => verset(v.w, { n: v.n, interlinear: o.interlinear, trad: v.t, ascuns: !o.trad })));
    const comuta = (k, cheie, text) => { const b = btn(text, () => { o[k] = !o[k]; LS.set(cheie, o[k]); b.setAttribute('aria-pressed', String(o[k])); deseneaza(); }, 'btn ghost eme-comuta', { 'aria-pressed': String(o[k]) }); return b; };
    view.append(el('div', { cls: 'eme-rand' }, comuta('interlinear', 'interlinear', 'Sensul sub fiecare cuvânt'), comuta('trad', 'traducere', 'Traducerea')), loc,
      el('p', { cls: 'muted eme-sursa', text: L === 'gr' ? 'Text: Nestle 1904 (domeniu public).' : 'Text: Codicele din Leningrad, Open Scriptures Hebrew Bible (analiza: CC BY 4.0, vezi „Surse” la Progres). Accentele de cantilație sunt omise.' }));
    deseneaza();
  }

  // ---------------------------------------------------------------- analiză
  function vAnaliza(id) {
    const cu = curs().lectii.filter((l) => l.an.length);
    if (!id) {
      view.append(el('h2', { text: 'Analiză' }), el('p', { cls: 'muted', text: 'Vezi o formă reală din Biblie și îi găsești cazul, persoana, timpul sau tiparul. Folosește cuvinte învățate deja.' }));
      if (!cu.length) return inchis('Partea de analiză');
      view.append(el('ol', { cls: 'eme-lista' }, cu.map((l) => el('li', null, el('a', { cls: 'eme-card', href: '#analiza/' + l.id }, el('span', { cls: 'tx' }, el('b', { text: l.titlu }), el('span', { text: nr(l.an.length, 'formă', 'forme') })))))));
      return;
    }
    const l = cu.find((x) => x.id === id);
    view.append(inapoi('analiza', 'Toate exercițiile'), el('h2', { text: 'Analiză' + (l ? ': ' + l.titlu : '') }));
    if (!l) return inchis('Exercițiul acesta');
    intreaba(amesteca(l.an).map((a) => ({ intrebare: el('span', null, 'Ce formă este ', cuv(a.t, 'mare'), '? ', el('small', { cls: 'muted' }, `(${a.ref}; de la `, cuv(a.l), ')')), o: a.o })),
      (cutie, b, n) => { salveaza(prog()); cutie.append(el('p', { cls: 'eme-q', text: `${b} din ${n}` }), el('div', { cls: 'eme-rand' }, btn('Reia', ruta, 'btn gold'), el('a', { cls: 'btn ghost', href: '#lectie/' + id }, 'Recitește lecția'))); });
  }

  // ---------------------------------------------------------------- progres
  function copieBuna(d) {
    if (!d || d.aplicatie !== 'limbile-bibliei' || !d.progres || typeof d.progres !== 'object') return null;
    const n = gol(), ob = (x) => (x && typeof x === 'object' ? Object.entries(x) : []), int = Number.isInteger;
    for (const [k, v] of ob(d.progres.lectii)) if (/^[gh]\d{1,2}$/.test(k) && v && int(v.s) && int(v.n) && v.n > 0 && v.s >= 0 && v.s <= v.n) n.lectii[k] = { s: v.s, n: v.n };
    for (const [k, v] of ob(d.progres.carti)) if (/^[gh]\d{1,2}\.\d{1,2}$/.test(k) && v && int(v.t) && v.t >= 0 && v.t < INTERVALE.length && int(v.z)) n.carti[k] = { t: v.t, z: Math.min(v.z, ziua() + 180), g: int(v.g) ? v.g : 0 };
    for (const [k, v] of ob(d.progres.zile)) if (/^\d{4,6}$/.test(k) && v) n.zile[k] = 1;
    return n;
  }
  function vProgres() {
    const p = prog(), s = serie(p);
    view.append(el('h2', { text: 'Progresul tău' }), el('div', { cls: 'eme-cifre' },
      el('div', null, el('b', { text: String(s) }), s === 1 ? 'zi la rând' : (nr(s, '', 'zile la rând').includes(' de ') ? 'de ' : '') + 'zile la rând'),
      ['gr', 'eb'].map((k) => el('div', null, el('b', { text: `${FREE.cuprins[k].lectii.filter((l) => p.lectii[l.id]).length}/${FREE.cuprins[k].lectii.length}` }), 'lecții de ' + NUME[k].toLowerCase())),
      el('div', null, el('b', { text: String(Object.values(p.carti).filter((c) => c.t >= 3).length) }), 'cuvinte bine știute')));
    const fisier = el('input', { type: 'file', accept: '.json,application/json', id: 'emeFisier', hidden: true, on: { change: async () => {
      const f = fisier.files[0]; fisier.value = '';
      if (!f) return;
      let n = null;
      try { if (f.size < 2e6) n = copieBuna(JSON.parse(await f.text())); } catch (e) { /* nu e JSON */ }
      if (!n) return anunt('Fișierul nu este o copie Limbile Bibliei cu BOBO.', true);
      confirma('Înlocuiești progresul din acest browser cu cel din fișier?', 'Înlocuiește', () => { if (!LS.set('progres', n)) { zona.replaceChildren(); return anunt('Browserul nu mai are loc: progresul nu a fost adus.', true); } ruta(); anunt('Progresul a fost adus din fișier.'); });
    } } });
    const zona = el('div');
    function confirma(t, da, f) { const deLa = document.activeElement; zona.replaceChildren(el('div', { cls: 'eme-inchis', role: 'alertdialog', 'aria-label': t }, el('p', { text: t }), el('div', { cls: 'eme-rand' }, btn(da, f, 'btn gold'), btn('Renunță', () => { zona.replaceChildren(); if (deLa && deLa.isConnected) deLa.focus(); })))); zona.querySelector('button').focus(); }
    view.append(el('h3', { text: 'Copie de siguranță' }), el('p', { text: 'Progresul stă doar în acest browser, pe acest dispozitiv. Dacă ștergi datele browserului, dispare. Salvează din când în când o copie; o poți aduce și pe alt dispozitiv.' }),
      el('p', { text: 'Pe iPhone, iPad și în Safari, browserul poate șterge singur datele dacă nu deschizi cursul mai multe zile la rând. Pune aplicația pe ecranul principal (Partajează, apoi „Adaugă pe ecranul principal”) și păstrează o copie.' }),
      el('div', { cls: 'eme-rand' }, btn('Salvează o copie', () => {
        const u = URL.createObjectURL(new Blob([JSON.stringify({ aplicatie: 'limbile-bibliei', salvat: new Date().toISOString(), progres: prog() })], { type: 'application/json' }));
        const a = el('a', { href: u, download: `limbile-bibliei-progres-${new Date().toLocaleDateString('sv-SE')}.json` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000);
      }, 'btn gold'), btn('Adu o copie', () => fisier.click()), btn('Șterge progresul', () => confirma('Ștergi tot progresul, la ambele limbi? Nu se mai poate recupera fără o copie.', 'Șterge', () => { LS.del('progres'); ruta(); anunt('Progresul a fost șters.'); }))), fisier, zona,
      el('h3', { text: 'Surse' }),
      el('ul', { cls: 'eme-surse' },
        el('li', null, 'Textul grecesc: Nestle 1904; analiza morfologică: Ulrik Sandborg-Petersen, după Maurice A. Robinson (biblicalhumanities.org, CC0).'),
        el('li', null, 'Textul ebraic: Westminster Leningrad Codex. Analiza: „Original work of the Open Scriptures Hebrew Bible available at ', el('a', { href: 'https://github.com/openscriptures/morphhb', rel: 'noopener', target: '_blank' }, 'https://github.com/openscriptures/morphhb'), '”, ', el('a', { href: 'https://creativecommons.org/licenses/by/4.0/deed.ro', rel: 'noopener', target: '_blank' }, 'CC BY 4.0'), '. Am adaptat-o: codurile sunt traduse în română, accentele de cantilație sunt scoase.'),
        el('li', null, 'Formele de dicționar ebraice: STEP Bible, ', el('a', { href: 'https://www.stepbible.org', rel: 'noopener', target: '_blank' }, 'www.STEPBible.org'), ', ', el('a', { href: 'https://creativecommons.org/licenses/by/4.0/deed.ro', rel: 'noopener', target: '_blank' }, 'CC BY 4.0'), ', adaptate.'),
        el('li', null, 'Fonturi: Gentium Book Plus (SIL) și Noto Serif Hebrew, sub licența SIL Open Font.'),
        el('li', null, 'Lecțiile, sensurile și traducerile sunt scrise pentru acest curs cu ajutorul inteligenței artificiale și verificate cu textul și lexicoanele de mai sus. Dacă găsești o greșeală, scrie-ne: ', el('a', { href: 'mailto:grigore.bobo.d@gmail.com?subject=Limbile%20Bibliei%20cu%20BOBO' }, 'grigore.bobo.d@gmail.com'), '.')));
  }

  // ---------------------------------------------------------------- pornire
  async function porneste() {
    try { const r = await adu('../date/gratuit.json', { cache: 'no-cache' }); if (!r.ok) throw new Error(String(r.status)); FREE = await r.json(); }
    catch (e) { root.replaceChildren(el('p', { text: 'Nu am putut încărca lecțiile. Verifică legătura la internet.' }), btn('Încearcă din nou', () => location.reload(), 'btn gold')); return; }
    const c = LS.get('continut');
    if (LS.get('cheie') && c && bun(c.c)) PREM = c.c;
    statusBox = el('div', { cls: 'eme-stare' }); msgBox = el('p', { cls: 'eme-msg', role: 'status' }); anuntBox = el('p', { cls: 'eme-msg', role: 'status' });
    for (const k of ['gr', 'eb']) limbaBtn[k] = btn(NUME[k], () => schimbaLimba(k), 'eme-limba', { 'aria-pressed': String(L === k) });
    nav = el('nav', { cls: 'eme-nav', 'aria-label': 'Părțile aplicației' }, TABURI.map(([t, n]) => el('a', { href: '#' + t, 'data-t': t }, n)));
    view = el('div', { cls: 'eme-view' });
    root.replaceChildren(el('div', { cls: 'eme-sus' }, el('div', { cls: 'eme-limbi', role: 'group', 'aria-label': 'Limba studiată' }, limbaBtn.gr, limbaBtn.eb), nav), anuntBox, view, statusBox, msgBox);
    stare();
    // cheia venită din pagina de plată: #cheie=…
    const cheiaDinLink = () => {
      const m = /^#cheie=([^&]+)/.exec(location.hash);
      if (!m) return false;
      history.replaceState(null, '', location.pathname);
      let k = '';
      try { k = decodeURIComponent(m[1]); } catch (e) { /* link stricat */ }
      ruta(); deblocheaza(k);
      return true;
    };
    if (!cheiaDinLink()) {
      ruta();
      // reverificare rară, pe tăcute: aduce corecturile și observă o cheie anulată
      const k = LS.get('cheie');
      if (k && (!PREM || !c || Date.now() - c.t > 3 * 86400000 || c.t > Date.now())) deblocheaza(k, !!PREM);
    }
    window.addEventListener('hashchange', () => { if (!cheiaDinLink()) ruta(); });
    // în Chrome, vocile apar abia după pornire: redesenăm o dată paginile care au buton de ascultare
    if ('speechSynthesis' in window && !speechSynthesis.getVoices().length) speechSynthesis.addEventListener('voiceschanged', () => { if (/^(lectie|cuvinte)\b/.test(ultima) && scrollY < 50 && !view.contains(document.activeElement)) ruta(); }, { once: true });
    if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') (function sw(n) { navigator.serviceWorker.register('sw.js').catch(() => { if (n) setTimeout(() => sw(n - 1), 700); }); })(4); // merge și fără
    if (LS.get('cheie') || LS.get('progres')) pastreaza();
  }
  porneste();
})();
