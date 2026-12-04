# Mutarea site-ului nou pe bobobrowser.eu

Azi (4 decembrie 2026) site-ul nou e publicat la **https://bobo-soft.github.io/bobo-site/**, iar bobobrowser.eu arată încă site-ul vechi al BOBO Browser.

Ambele site-uri sunt pe **GitHub Pages**, în același cont `Bobo-Soft`:

- site-ul vechi e în repo-ul `Bobo-Soft/bobo`;
- site-ul nou e în repo-ul `Bobo-Soft/bobo-site`.

De aceea mutarea **nu cere nicio schimbare de DNS**: înregistrările din Cloudflare arată deja spre GitHub Pages. Se mută doar „domeniul personalizat” de pe un repo pe celălalt. Durează în jur de 10 minute, plus până la o oră pentru certificatul HTTPS.

## Pașii (pe github.com, logat ca Bobo-Soft)

1. **Scoate domeniul de pe site-ul vechi.**
   - Deschide `https://github.com/Bobo-Soft/bobo/settings/pages`.
   - La „Custom domain”, apasă **Remove**.
   - Site-ul vechi nu se pierde: rămâne în repo și la `https://bobo-soft.github.io/bobo/`.
2. **Pune domeniul pe site-ul nou.**
   - Deschide `https://github.com/Bobo-Soft/bobo-site/settings/pages`.
   - La „Custom domain” scrie `bobobrowser.eu` și apasă **Save**.
   - Așteaptă bifa verde „DNS check successful”.
   - Apoi bifează **Enforce HTTPS**. Bifa devine activă după ce GitHub emite certificatul, în până la o oră.
3. **Actualizează adresele din sitemap.** Pe calculator, în `F:\DESKTOP\bobo-site`, rulează comenzile de mai jos. Pasul ăsta îl poate face și Claude.
   ```powershell
   node scripts/actualizeaza-pagini.mjs --domeniu https://bobobrowser.eu
   git add -A; git commit -m "Domeniul bobobrowser.eu"; git push
   ```
4. **Verifică site-ul.**
   - `https://bobobrowser.eu/` trebuie să arate pagina BOBO cu produsele.
   - `https://bobobrowser.eu/browser/` trebuie să arate pagina BOBO Browser.
   - Linkurile vechi de descărcare trebuie să meargă în continuare, de exemplu `https://bobobrowser.eu/downloads/bobo_browser_1.8.1.apk` și `https://bobobrowser.eu/BOBO_Browser_Android.apk`. Lista completă e în `docs/URL-URI-PASTRATE.md`.

## Ce se întâmplă cu adresele

- Adresa `https://bobo-soft.github.io/bobo-site/…` trimite automat la `https://bobobrowser.eu/…`. Așa că și mesajul din versiunea de test 0.9.7 (care arată spre adresa github.io) ajunge pe domeniu.
- `www.bobobrowser.eu` merge în continuare, prin redirecționarea din Cloudflare.
- Contoarele de vizite (`api.bobobrowser.eu`) acceptă doar cereri venite de pe bobobrowser.eu. Pe adresa github.io contoarele nu apar, iar după mutare apar singure.

## Revenirea la site-ul vechi

Faci pașii 1 și 2 invers:

1. Scoți domeniul de pe `Bobo-Soft/bobo-site`.
2. Îl pui la loc pe `Bobo-Soft/bobo`.

DNS-ul nu se atinge nici aici.

## Ce NU se poate pe GitHub Pages: serverul de licențe

GitHub Pages servește doar pagini statice. Serverul de licențe (FastAPI + PostgreSQL) are nevoie de unul dintre:

- **Un VPS** (de exemplu Hetzner CX22, aproximativ 4–5 €/lună). Varianta recomandată. Se instalează cu Docker (`server/docker-compose.yml` din bobo-transcriere), iar adresa ar fi `https://bobobrowser.eu/api/licente/`, printr-o regulă în Cloudflare, sau `licente.bobobrowser.eu`.
- **Serverul BOBO AI**, dacă Bogdan îl repornește și e de acord să găzduiască și licențele.
- **Cloudflare Workers + D1.** Ar cere rescrierea serverului, deci nu e recomandat.

Până atunci, pe site rămâne descărcarea gratuită a versiunii de test, iar versiunea completă apare ca „în curând”.
