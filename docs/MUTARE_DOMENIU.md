# bobobrowser.eu: site-ul nou BOBO Soft

**Starea de azi (5 decembrie 2026): mutarea e făcută.** bobobrowser.eu arată site-ul nou (hub-ul BOBO Soft cu toate produsele), din repo-ul `Bobo-Soft/bobo-site`. Vechea pagină unică BOBO Browser nu mai e pe domeniu. Raportul complet: `docs/RAPORT_MUTARE.md`.

## Cum e legat acum

- **GitHub Pages:** domeniul personalizat `bobobrowser.eu` e pus pe `Bobo-Soft/bobo-site` (publicare prin GitHub Actions, `.github/workflows/pages.yml`). În rădăcina repo-ului există și fișierul `CNAME` cu `bobobrowser.eu`.
- **Repo-ul vechi `Bobo-Soft/bobo`:** fără domeniu personalizat (GitHub a șters singur fișierul `CNAME`, commit `f93b6ec`). Rămâne ca arhivă și e încă vizibil la `https://bobo-soft.github.io/bobo/`. README-ul spune că site-ul s-a mutat.
- **DNS (Cloudflare):** neschimbat. Cele 4 înregistrări A spre GitHub Pages (185.199.108–111.153) și `www` → `bobo-soft.github.io`, toate prin proxy Cloudflare.
- **Adrese:**
  - `https://bobo-soft.github.io/bobo-site/…` trimite automat la `bobobrowser.eu/…`, deci și linkul din versiunea de test 0.9.7/0.9.8 ajunge pe domeniu.
  - `www.bobobrowser.eu/…` trimite la `bobobrowser.eu/…`.
- **Sitemap și robots:** `sitemap.xml` are adresele `https://bobobrowser.eu/…`. Se refac cu `node scripts/actualizeaza-pagini.mjs`, care are implicit domeniul bobobrowser.eu.

## Revenirea la site-ul vechi (testată ca pași, nefolosită)

DNS-ul nu se atinge. Cu `gh`, logat pe Bobo-Soft:

```powershell
'{"cname":null}' | gh api -X PUT repos/Bobo-Soft/bobo-site/pages --input -
'{"cname":"bobobrowser.eu"}' | gh api -X PUT repos/Bobo-Soft/bobo/pages --input -
```

Apoi:

1. Golești memoria Cloudflare pentru zona bobobrowser.eu („Purge Everything” din panoul Cloudflare, sau API cu tokenul din `-secrete\`).
2. Pe `Bobo-Soft/bobo-site` scoți fișierul `CNAME` (altfel, la următoarea publicare, se încearcă din nou legarea).
3. Verifici că `https://bobobrowser.eu/` arată iar vechea pagină.

Pe github.com, același lucru se face din **Settings → Pages → Custom domain**: Remove pe un repo, Save pe celălalt. Copia completă a site-ului vechi, făcută înainte de mutare, e în `F:\DESKTOP\bobo-site\backup-bobobrowser-2026-12-05\` (în afara git).

## Ce NU se poate pe GitHub Pages: serverul de licențe

GitHub Pages servește doar pagini statice. Serverul de licențe (FastAPI + PostgreSQL) are nevoie de unul dintre:

- **Un VPS** (de exemplu Hetzner CX22, aproximativ 4–5 €/lună). Varianta recomandată. Se instalează cu Docker (`server/docker-compose.yml` din bobo-transcriere), iar adresa ar fi `licente.bobobrowser.eu`, sau `bobobrowser.eu/api/licente/` printr-o regulă în Cloudflare.
- **Serverul BOBO AI**, dacă Bogdan îl repornește și e de acord să găzduiască și licențele.
- **Cloudflare Workers + D1.** Ar cere rescrierea serverului, deci nu e recomandat.

Până atunci, pe site rămâne descărcarea gratuită a versiunii de test, iar versiunea completă apare ca „în curând”.
