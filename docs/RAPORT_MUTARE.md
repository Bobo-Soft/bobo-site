# Raport: mutarea site-ului nou BOBO Soft pe bobobrowser.eu

Data: 5 decembrie 2026

## Pe scurt

- **bobobrowser.eu arată acum site-ul nou BOBO Soft:** hub-ul cu toate produsele, din `Bobo-Soft/bobo-site`.
- **Vechea pagină unică BOBO Browser nu mai e pe domeniu.** Repo-ul ei, `Bobo-Soft/bobo`, a rămas ca arhivă.
- **Nu a fost nevoie de revenire.**
- **DNS-ul nu a fost atins.**

## 1. Pregătirea

- **Backup al site-ului vechi:** `F:\DESKTOP\bobo-site\backup-bobobrowser-2026-12-05\` (în afara git). Conține:
  - `bobo\`: copie de lucru a ramurii publicate `main`, ultimul commit `08bcb81`;
  - `bobo.git\`: copie completă a repo-ului, cu tot istoricul;
  - `pages-bobo.json`: setarea veche, adică domeniul `bobobrowser.eu`, „Enforce HTTPS” bifat, publicare din ramura `main`, rădăcina `/`.
- **DNS (Cloudflare), notat ca referință și nemodificat** (`dns-records.json` în backup):
  - 4 × A `bobobrowser.eu` → 185.199.108–111.153 (GitHub Pages), prin proxy;
  - CNAME `www` → `bobo-soft.github.io`, prin proxy;
  - AAAA `api` → `100::`, prin proxy (contoarele, Worker);
  - 5 × MX (redirecționarea emailului de la registrar), TXT SPF și TXT google-site-verification, fără proxy.
- **Tokenul Cloudflare:** am folosit tokenul din `-secrete\`. E activ.
  - Folderul se numește `-secrete`, nu `_secrete` cum scria în sarcină, și **nu era în `.gitignore`**.
  - Am verificat că n-a ajuns niciodată în git, apoi am adăugat `-secrete/` și `_secrete/` în `.gitignore`.
- **Site-ul nou era complet:** toate paginile, descărcările (1.9 + adresele vechi) și paginile legale. `verifica-site.mjs` a trecut cu 675 de linkuri și 22 de pagini × telefon/desktop.

## 2. Ce s-a reconstruit pentru rădăcină

- **Căile:** site-ul folosea deja căi relative, iar `404.html` căi de la rădăcină. Nu existau `<base href>` sau căi `/bobo-site/` în pagini. Singurul loc cu `bobo-soft.github.io/bobo-site` era `sitemap.xml`.
- **`CNAME`** cu `bobobrowser.eu`, adăugat în rădăcina repo-ului.
- **`sitemap.xml`:** regenerat cu `https://bobobrowser.eu/…`. `robots.txt` avea deja `Sitemap: https://bobobrowser.eu/sitemap.xml`.
- **Scripturile** (`scripts/lib/sablon.mjs`) ignoră acum folderele `backup-*` și `-secrete`/`_secrete`. La prima regenerare, backup-ul intrase în sitemap. Am reparat înainte de mutare, iar copia din backup a fost readusă la original.
- **Commituri în `Bobo-Soft/bobo-site`:** `a0f80d5`, `c08c644` (publicate prin GitHub Actions, cu succes).

## 3. Mutarea

1. **Scos** domeniul de pe `Bobo-Soft/bobo` (API GitHub Pages). GitHub a șters singur fișierul `CNAME` din repo (commit `f93b6ec`).
2. **Pus** `bobobrowser.eu` pe `Bobo-Soft/bobo-site`.
3. **Golit memoria Cloudflare** pentru zona bobobrowser.eu (purge everything): reușit.
4. **Regulile Cloudflare** n-au încurcat nimic. Am observat, fără să schimb nimic:
   - `www` → apex merge (301);
   - `robots.txt` primește în față textul „content signals” gestionat de Cloudflare;
   - **http://bobobrowser.eu nu e redirecționat la https** (vezi §6).

## 4. Verificări (online, cu browserul integrat și curl)

| Ce | Rezultat |
|---|---|
| `https://bobobrowser.eu/` | site-ul nou, titlul „BOBO Soft” ✅ |
| `/browser/`, `/transcriere/`, `/browser/privacy/`, `/privacy-policy.html`, `/produse/transcriere/` | 200 ✅ |
| Pagină inexistentă | pagina 404 a site-ului nou, cu stil corect ✅ |
| Certificat HTTPS | valid, Google Trust Services (Cloudflare), expiră 24.02.2027 ✅ |
| Derulare laterală | niciuna la 375 px (telefon) și desktop: acasă, browser, transcriere ✅ |
| Consola browserului | fără erori ✅ |
| `bobo-soft.github.io/bobo-site/…` | 301 spre `bobobrowser.eu/…` ✅ |
| `www.bobobrowser.eu/browser/` | 301 spre `https://bobobrowser.eu/browser/` ✅ |
| Stabilitate | reverificat după ~30 de minute: tot site-ul nou ✅ |

Capturile (local, `docs/capturi/mutare/`): `acasa-desktop.jpg`, `acasa-telefon.jpg`, `browser-desktop.jpg`, `transcriere-desktop.jpg`, `404.jpg`. M-am uitat la toate.

### Adresele vechi păstrate (din `URL-URI-PASTRATE.md`)

Am comparat SHA-256 între fișierul descărcat de pe bobobrowser.eu și fișierul din repo: **toate identice**.

- `/downloads/bobo_browser_{1.5, 1.6, 1.7, 1.7.2, 1.8, 1.8.1}.apk` și `/BOBO_Browser_Android.apk`: toate dau APK-ul 1.9.
- `/bobo_logo.png`, `/bobo_icon_64.png`, `/favicon.ico`, `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png`, `/site.webmanifest`, `/og-image.png`, `/sitemap.xml`, `/robots.txt`: 200.
- Installerul Windows `github.com/Bobo-Soft/bobo/releases/download/v1.6/BOBO_Browser_Setup.exe`: 200, 140 MB (installerul 1.9).
- **Confidențialitate:** pe vechiul site nu exista. Cea nouă e la `/browser/privacy/` și `/browser/confidentialitate/`.

## 5. Repo-ul vechi `Bobo-Soft/bobo`

- **Nu l-am șters.** Are un README nou (commit `6bb8af2`): site-ul s-a mutat în `Bobo-Soft/bobo-site`, iar repo-ul rămâne arhivă.
- **GitHub Pages pe el e lăsat pornit**, fără domeniu: vechea pagină se vede la `https://bobo-soft.github.io/bobo/`. Așa, revenirea înseamnă doar mutarea domeniului înapoi.
- Release-ul `v1.6` (cu installerul 1.9) rămâne acolo, pentru linkurile vechi.

## 6. Ce n-a mers sau a rămas

- **„Enforce HTTPS” pe GitHub nu s-a putut activa.** GitHub n-a emis certificatul propriu pentru bobobrowser.eu în ~30 de minute de încercări („The certificate does not exist yet”). Cel mai probabil, proxy-ul Cloudflare din față îi încurcă verificarea.
  - **Vizitorii nu sunt afectați:** https merge, cu certificatul Cloudflare.
  - **Efectul:** `http://bobobrowser.eu` (fără „s”) se deschide pe http, fără redirecționare spre https. Și redirecționarea de pe github.io duce întâi la `http://`.
  - **Repararea, un clic în Cloudflare:** SSL/TLS → Edge Certificates → **Always Use HTTPS** = On. N-am făcut-o eu: tokenul are doar DNS + Cache, iar sarcina cerea să nu schimb setări care nu țin de mutare.
- **Contoarele de vizite** (`api.bobobrowser.eu`): pagina `/browser/` nu face cereri spre ele în versiunea actuală, deci nu am ce verifica.
- **Mesajul de expirare din versiunea de test** (0.9.7/0.9.8) arată spre `bobo-soft.github.io/bobo-site/transcriere/`. Ajunge corect pe bobobrowser.eu prin redirecționare, așa că nu e nevoie de reconstruire.

## 7. Revenire

Nu a fost nevoie. Pașii reali sunt în `docs/MUTARE_DOMENIU.md`.
