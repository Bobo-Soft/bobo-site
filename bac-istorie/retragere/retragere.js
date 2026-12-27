/* Pagina „Retrage-te din contract aici” (BAC Istorie cu BOBO): trimite cererea la serverul de licențe și arată confirmarea. */
(function () {
  'use strict';
  var API = (window.BAC_API || '/api/licente').replace(/\/+$/, '');
  var f = document.getElementById('retragere'), msg = document.getElementById('rMsg'), gata = document.getElementById('rGata');
  var btn = document.getElementById('rTrimite');
  function val(id) { return document.getElementById(id).value.trim(); }
  function say(t, err) { msg.textContent = t; msg.className = 'bac-msg' + (err ? ' err' : ''); }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { nume: val('rNume'), email: val('rEmail'), cheie: val('rCheie').replace(/\s+/g, '').toUpperCase(), data_platii: val('rData'), mesaj: val('rMesaj') };
    if (d.nume.length < 2) { say('Scrie-ți numele.', true); document.getElementById('rNume').focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { say('Adresa de email nu pare corectă.', true); document.getElementById('rEmail').focus(); return; }
    btn.disabled = true; say('Trimit cererea…');
    fetch(API + '/bac/retragere', { method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        btn.disabled = false;
        if (!res.ok || !res.j.ok) { say((res.j && res.j.message) || 'Cererea nu a putut fi trimisă. Încearcă din nou sau scrie-ne pe email.', true); return; }
        var cand = new Date(res.j.primit_la).toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest' });
        var text = [
          'Confirmarea cererii de retragere: BAC Istorie cu BOBO',
          'Numărul cererii: ' + res.j.numar,
          'Primită la: ' + cand + ' (ora României)',
          'Nume: ' + d.nume,
          'Email: ' + d.email,
          d.cheie ? 'Cheia: ' + d.cheie : '',
          d.data_platii ? 'Data plății: ' + d.data_platii : '',
          d.mesaj ? 'Mesaj: ' + d.mesaj.replace(/\s+/g, ' ') : '',
          '',
          'Ți-ai exercitat dreptul de retragere din contractul privind versiunea completă BAC Istorie cu BOBO.',
          'Rambursăm toți banii prin Stripe, pe aceeași cale de plată, în cel mult 14 zile de la primirea cererii; cheia se dezactivează.',
          'Furnizor: Denciuț Grigore Bogdan I.I., CUI 42531849, Baia Mare; grigore.bobo.d@gmail.com.'
        ].filter(function (x, i) { return x !== '' || i === 8; }).join('\r\n');
        f.hidden = true; gata.hidden = false;
        while (gata.firstChild) gata.removeChild(gata.firstChild);
        var h = document.createElement('h2'); h.textContent = 'Am primit cererea ta de retragere'; gata.appendChild(h);
        var p1 = document.createElement('p'); p1.textContent = 'Numărul cererii: ' + res.j.numar + ' · primită la ' + cand + ' (ora României).'; gata.appendChild(p1);
        var p2 = document.createElement('p'); p2.textContent = 'Îți trimitem confirmarea și pe email, la ' + d.email + ', în cel mult 24 de ore. Rambursăm toți banii în cel mult 14 zile de la primirea cererii, iar cheia se dezactivează.'; gata.appendChild(p2);
        var a = document.createElement('a'); a.className = 'btn ghost'; a.textContent = 'Descarcă confirmarea (.txt)';
        a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('\ufeff' + text); a.download = 'BAC-Istorie-retragere-' + res.j.numar + '.txt'; gata.appendChild(a);
        gata.setAttribute('tabindex', '-1'); gata.focus();
      })
      .catch(function () { btn.disabled = false; say('Nu am putut trimite cererea (fără internet?). Încearcă din nou sau scrie-ne pe email.', true); });
  });
})();
