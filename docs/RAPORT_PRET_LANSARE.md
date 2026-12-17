# Preț de lansare BOBO Transcriere + pagini de vânzare — raport (17.12.2026)

**Nimic nu e publicat.** Worker-ul nu e redeployat, site-ul nu e împins pe GitHub. Singurele schimbări în servicii online: două prețuri noi și un cupon nou în contul Stripe LIVE. Niciunul nu e folosit de nimic până la deploy-ul Worker-ului, deci clienții nu văd nicio schimbare.

## 1. Stripe LIVE (create, nefolosite încă)

| Ce | ID | Detalii |
|---|---|---|
| Preț lansare EUR | `price_1UndYrJPMfE9wXwDFbEhmoBP` | 29,90 € (2990), `tax_behavior=inclusive`, one_time, lookup_key `transcriere_lansare_eur` |
| Preț lansare RON | `price_1UndZFJPMfE9wXwDQ0dDLQXv` | 149 lei (14900), `tax_behavior=inclusive`, one_time, lookup_key `transcriere_lansare_ron` |
| Cupon promotor | `ps9V2N6Q` | 10%, `duration=once` |

Produsul e același (`prod_VmMrj2nN0G6H1g`). Prețurile normale (`price_1Ukoeh…SjPg` 49,45 €, `price_1Ukoeh…3M9A` 248 lei) au rămas active și neschimbate. Scripturile (idempotente, nu afișează cheia): `bobo-transcriere/server-worker/scripts/stripe_pret_lansare.py`, `stripe_cupon_promotor.py` (rulare cu `python -I -X utf8 …`).

**Cupoanele merg cu Managed Payments.** Am verificat în modul TEST: o sesiune Checkout cu `managed_payments[enabled]=true` acceptă atât `allow_promotion_codes=true`, cât și `discounts[0][coupon]` (49,45 € → 44,50 €). Sesiunile și cuponul de test au fost expirate sau șterse imediat.

## 2. Worker `bobo-licente` (ramura `pret-lansare` în bobo-transcriere, 2 commituri, fără deploy)

- Variabile noi în `wrangler.toml`: `PRICE_EUR_LANSARE="29.90"`, `PRICE_RON_LANSARE="149"`, `STRIPE_PRICE_EUR_LANSARE`, `STRIPE_PRICE_RON_LANSARE`, `LANSARE_PANA_LA="2027-01-01T00:00:00+02:00"`, `STRIPE_COUPON_PROMOTOR="ps9V2N6Q"`.
- Până la 31.12.2026 22:00 UTC (= 1 ianuarie 00:00, ora României) `/checkout/start` folosește prețurile de lansare. După aceea trece **singur** pe cele normale, fără redeploy. La fel `/prices`: în ofertă dă `{eur:"29.90", ron:"149", …, launch:{until, regular_eur, regular_ron}}`, iar după ofertă exact răspunsul de dinainte.
- Ca să nu se afișeze un preț și să se încaseze altul: o monedă intră în ofertă doar dacă are și prețul afișat, și ID-ul Stripe. O dată fără fus orar sau invalidă oprește oferta.
- **Cod de promotor → 10% reducere:** când `?ref=` este codul unui promotor înregistrat (`/admin/promoters`), sesiunea primește `discounts[0][coupon]`. Un cod inventat nu primește nimic. Reducerea se aplică peste prețul de lansare (149 → 134,10 lei). Comisionul se calculează din suma încasată efectiv.
- **Codurile de canal** (`FB-PAGINA`, `PRESA`, `LOT1-PODCAST`, `LOT1-CULTE`, `GRUPURI-FB` etc.) mergeau deja: ajung la Stripe (`client_reference_id`, `metadata[ref]`), se salvează pe vânzare și apar în `/admin/sales` și `/admin/sales?ref=…`, fără reducere. Am adăugat un test care confirmă asta.
- **Pagina de confirmare** (`/checkout/success`): butoanele „Copiază cheia” și „Descarcă cheia ca fișier .txt” (un fișier cu cheia și pașii de activare, care se descarcă și fără JavaScript), plus mesajul „Păstrează cheia: nu o trimitem pe email.” (RO/EN).
- **Teste:** `npm run typecheck` trece, iar `npx vitest run` dă **100/100** în 7 fișiere (au fost 90 înainte). Fișierul nou e `test/lansare.test.ts`: ceas simulat la 23:59 pe 31 decembrie și la 00:00 pe 1 ianuarie, ora României, checkout EUR/RON în ambele perioade, `/prices`, cupon, coduri de canal. `test/stripe.test.ts` verifică acum și butonul de descărcare și conținutul fișierului .txt.

## 3. Site (ramura `pret-lansare` în bobo-site, commit, fără push)

- `config/plati.json` are acum blocul `lansare` (prețuri, `pana_la`). `actualizeaza-pagini.mjs` umple blocurile `<!-- lansare:… -->` cât oferta e activă și le golește la prima rulare după expirare.
- **Banda** de deasupra sub-meniului, pe toate paginile BOBO Transcriere: „149 lei în loc de ~~248 lei~~ · 29,90 € în loc de ~~49,45 €~~ · preț de lansare până pe 31 decembrie · Vezi prețurile →”.
- **Prețuri:** prețul mare 149 lei / 29,90 €, rândul cu prețul vechi tăiat, butonul „Cumpără licența pe viață — 149 lei / 29,90 €”. **Garanția „14 zile, banii înapoi, fără întrebări” stă imediat sub buton.** Nota pentru codul de recomandare pomenește reducerea de 10%. Am adăugat și un link spre Organizații.
- **Descărcare, Prezentare, Funcții:** rândul cu prețul de lansare. Pe Descărcare, garanția stă lângă butonul de prețuri.
- **Prima pagină:** rândul de lansare pe cardul BOBO Transcriere, cu varianta EN în `BOBO_EN` (`trLaunch`). Celelalte pagini BOBO Transcriere sunt doar în română, ca până acum.
- **Scriptul de expirare** (`js/site.js`): după `2027-01-01T00:00:00+02:00` ascunde banda și rândurile de lansare și pune la loc prețul normal pe pagină și pe buton, chiar dacă paginile nu au fost refăcute. Verificat în browser cu ceasul mutat la 1 ianuarie 2027, 00:00:05: banda dispare, prețul și butonul arată 248 lei / 49,45 € (vezi capturile `preturi-dupa-1-ian-2027-*`).
- **Pagini noi:**
  - `/transcriere/organizatii/`: 5 licențe la 590 lei, 10 la 990 lei, 25 la 1.990 lei, licență de instituție de la 4.900 lei la cerere. Formularul are câmpurile organizație, CUI, număr de calculatoare, persoană de contact (plus contact și mesaj, opționale) și butoane pe email și pe WhatsApp. Nu salvează nimic pe site și merge și fără JS, ca simple linkuri. Pagina are link în sub-meniu, pe pagina de prețuri și în subsol.
  - `/transcriere/promotori/`: 30% din prețul fără TVA pentru licențele care trec de 14 zile, plată lunară prin transfer de la 100 lei, licență gratuită pentru promotor, 10% reducere pentru cumpărători, comisionul spus deschis, fără recenzii false, fără spam. Înscrierea se face pe email sau pe WhatsApp, iar pagina are link în subsol.
- `node scripts/actualizeaza-pagini.mjs` a mers. `node scripts/verifica-site.mjs` a dat „**OK: niciun link rupt, nicio derulare laterală**”: 3825 de linkuri interne în 90 de pagini, 86 de pagini × 2 lățimi. Subsolul s-a schimbat pe toate paginile (cele două linkuri noi), de aici cele 84 de fișiere modificate.
- **Capturi:** `docs/capturi/pret-lansare/` (1366 px și 375 px, la scară 2×) pentru prețuri, bandă, descărcare, prima pagină, organizații, promotori și prețuri după expirare. Le refaci cu `node scripts/capturi-pret-lansare.mjs`.

## 4. Aplicația (doar raportez, nu am recompilat)

Aplicația afișează prețul vechi, scris direct în cod, în trei locuri:
- `app/src/views/Settings.tsx:16`: `PRICE = "49,45 € / 248 lei"`, folosit pe butonul de cumpărare din Setări → Licență;
- `app/src/i18n/ro.ts:113`: `buyLifetime: "Cumpără licența pe viață (49,45 €)"`;
- `app/src/i18n/en.ts:115`: `buyLifetime: "Buy the lifetime license (€49.45)"`. Acest text apare și în `App.tsx:271` și `Queue.tsx:106`.

Butoanele duc la `/checkout/start`, deci cumpărătorul **plătește prețul de lansare**, dar în aplicație vede 49,45 €. Pentru o versiune viitoare ar fi bine ca prețul să fie citit din `/prices`.

## 5. De verificat de tine (n-am schimbat)

- `transcriere/legal/termeni/` (și EN `terms`) spune „în prezent 49,45 € sau 248 lei”. Termenii spun și că prețul final e cel afișat la comandă, deci oferta e acoperită, dar fraza „în prezent” e inexactă până pe 31 decembrie. N-am atins textele legale aprobate.
- Pachetele pentru organizații: am scris „Factura, modul de plată (transfer bancar) și termenul de livrare a cheilor sunt trecute în oferta scrisă”. N-am scris nimic despre TVA pe facturile directe; asta trebuie hotărât de tine sau de contabil.
- Aplicația (punctul 4).

## 6. Comenzile de publicare (de rulat doar după aprobare)

```powershell
# 1) Worker-ul (serverul de licențe)
cd F:\DESKTOP\bobo-transcriere
git checkout pret-lansare
cd server-worker
npx vitest run
npx wrangler deploy
# verificare: trebuie să apară "launch"
Invoke-RestMethod https://bobobrowser.eu/api/licente/prices
```

```powershell
# 2) Site-ul (GitHub Pages, gata în ~30 s)
cd F:\DESKTOP\bobo-site
git checkout main
git merge --ff-only pret-lansare
git push origin main
```

```powershell
# 3) Purjarea cache-ului Cloudflare pentru CSS/JS/JSON (HTML-ul nu e ținut în cache)
powershell -ExecutionPolicy Bypass -File F:\DESKTOP\bobo-site\scripts\purjeaza-cache.ps1
```

Ordinea recomandată: întâi Worker-ul, apoi site-ul. Așa, cine apasă „Cumpără 149 lei” plătește deja 149.

Pe 1 ianuarie nu e nevoie de nimic: Worker-ul și site-ul revin singure. Ca paginile să nu mai conțină deloc oferta: `node scripts/actualizeaza-pagini.mjs`, apoi commit și push.

## 7. Revenirea

```powershell
# Worker-ul: redeploy de pe main (fără ofertă) SAU revenire la versiunea anterioară din Cloudflare
cd F:\DESKTOP\bobo-transcriere
git checkout main
cd server-worker
npx wrangler deploy
# alternativ: npx wrangler rollback
```

```powershell
# Site-ul: anulează commitul de merge, cu un commit nou (fără rescrierea istoriei)
cd F:\DESKTOP\bobo-site
git revert --no-edit -m 1 HEAD   # dacă merge-ul a fost fast-forward: git revert --no-edit <commit-ul pret-lansare>
git push origin main
powershell -ExecutionPolicy Bypass -File scripts\purjeaza-cache.ps1
```

Ca să oprești doar oferta, mai devreme: în `wrangler.toml` golește `LANSARE_PANA_LA` și dă `npx wrangler deploy`. În `config/plati.json` pune `pana_la` la o dată din trecut, rulează `actualizeaza-pagini.mjs`, apoi push.

Prețurile și cuponul Stripe se pot arhiva oricând din Dashboard (Products → BOBO Transcriere → prețul → Archive; Coupons → `ps9V2N6Q` → Delete). Nu e nevoie, pentru că nimic nu le folosește fără Worker-ul nou.

## 8. Vânzările pe zile și pe canale

```powershell
powershell -ExecutionPolicy Bypass -File F:\DESKTOP\bobo-site\scripts\vanzari.ps1
powershell -ExecutionPolicy Bypass -File F:\DESKTOP\bobo-site\scripts\vanzari.ps1 -Ref LOT1-PODCAST
```

Scriptul citește tokenul de admin din `-secrete\licente-admin-token.txt` fără să-l afișeze. Arată doar vânzările LIVE, valide (`-CuRambursate` le include și pe cele rambursate), pe zile (ora României) și pe cod `ref`, cu totalul pe monedă. L-am rulat azi și a răspuns: „Nicio vânzare live.”
