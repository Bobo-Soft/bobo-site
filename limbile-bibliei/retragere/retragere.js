/* Pagina „Retrage-te din contract aici” (Limbile Bibliei cu BOBO): trimite cererea la serverul de licențe și arată confirmarea dată de server. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, val = function (id) { return $(id).value.trim(); };
  var f = $('retragere'), msg = $('rMsg'), gata = $('rGata'), btn = $('rTrimite');
  function spune(t, rau) { msg.textContent = t; msg.className = rau ? 'eme-err' : ''; }
  function pune(tag, text, cls) { var e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; gata.appendChild(e); return e; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { nume: val('rNume'), email: val('rEmail'), cheie: val('rCheie').replace(/\s+/g, '').toUpperCase(), data_platii: val('rData'), mesaj: val('rMesaj') };
    if (d.nume.length < 2) { spune('Scrie-ți numele.', true); $('rNume').focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { spune('Adresa de email nu pare corectă.', true); $('rEmail').focus(); return; }
    btn.disabled = true; spune('Trimit cererea…');
    fetch('/api/licente/limbile-bibliei/retragere', { method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        btn.disabled = false;
        if (!r.ok || !r.j.ok || !r.j.confirmare) { spune((r.j && r.j.message) || 'Cererea nu a putut fi trimisă. Încearcă din nou sau scrie-ne pe email.', true); return; }
        f.hidden = true; gata.hidden = false; gata.textContent = '';
        pune('h2', 'Am primit cererea ta de retragere');
        pune('p', 'Numărul cererii: ' + r.j.numar + '. Păstrează confirmarea de mai jos. O trimitem și pe email, la ' + d.email + ', în cel mult 24 de ore.');
        pune('pre', r.j.confirmare, 'eme-conf');
        var a = pune('a', 'Descarcă confirmarea (.txt)', 'btn gold');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + r.j.confirmare.replace(/\r?\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' }));
        a.download = 'Limbile-Bibliei-cu-BOBO-retragere-' + r.j.numar + '.txt';
        spune(''); gata.focus();
      })
      .catch(function () { btn.disabled = false; spune('Nu am putut trimite cererea (fără internet?). Încearcă din nou sau scrie-ne pe email.', true); });
  });
})();
