# URL-uri păstrate de pe vechiul bobobrowser.eu

Sursa: pagina live https://bobobrowser.eu (4 dec 2026) și repo-ul ei local `C:\BOBO\BOBO_Site_GitHub` (GitHub Pages, `Bobo-Soft/bobo`, inclusiv tot istoricul git).
Pe vechiul site NU a existat nicio pagină de confidențialitate sau alte pagini legale (toate căile uzuale dau 404, iar istoricul git nu are alt HTML decât `index.html`).
Toate fișierele de mai jos au fost copiate identic (verificat cu `cmp`) din `C:\BOBO\BOBO_Site_GitHub`.

| URL vechi | Fișierul nou care îl servește | Observații |
|---|---|---|
| `/` și `/index.html` | `index.html` | Acum e prima pagină BOBO (toate produsele); BOBO Browser are card și pagină proprie: `/browser/` |
| `/downloads/bobo_browser_1.8.1.apk` | `downloads/bobo_browser_1.8.1.apk` | Linkul actual de descărcare Android (identic, SHA-256 `f55f35e2…d9ec4`) |
| `/downloads/bobo_browser_1.8.apk` | `downloads/bobo_browser_1.8.apk` | versiune veche |
| `/downloads/bobo_browser_1.7.2.apk` | `downloads/bobo_browser_1.7.2.apk` | versiune veche |
| `/downloads/bobo_browser_1.7.apk` | `downloads/bobo_browser_1.7.apk` | versiune veche |
| `/downloads/bobo_browser_1.6.apk` | `downloads/bobo_browser_1.6.apk` | versiune veche |
| `/downloads/bobo_browser_1.5.apk` | `downloads/bobo_browser_1.5.apk` | versiune veche |
| `/BOBO_Browser_Android.apk` | `BOBO_Browser_Android.apk` | era în repo (6 MB), nelegat din pagină; păstrat ca să nu se rupă linkuri vechi |
| `https://github.com/Bobo-Soft/bobo/releases/download/v1.6/BOBO_Browser_Setup.exe` | (extern, neschimbat) | folosit exact așa în `browser/index.html` |
| `/bobo_logo.png` | `bobo_logo.png` | folosit și în `browser/index.html` |
| `/bobo_icon_64.png` | `bobo_icon_64.png` | |
| `/favicon.ico` | `favicon.ico` | favicon pentru tot site-ul |
| `/icon-192.png`, `/icon-512.png` | `icon-192.png`, `icon-512.png` | |
| `/apple-touch-icon.png` | `apple-touch-icon.png` | |
| `/og-image.png` | `og-image.png` | imaginea de previzualizare (Facebook/WhatsApp) |
| `/site.webmanifest` | `site.webmanifest` | neschimbat |
| `/robots.txt` | `robots.txt` | conținutul vechiului fișier (fără partea gestionată de Cloudflare) |
| `/sitemap.xml` | `sitemap.xml` | refăcut de `scripts/actualizeaza-pagini.mjs` cu paginile noi |
| `https://api.bobobrowser.eu/api/...` | (extern, neschimbat) | contoarele de vizite/descărcări, folosite opțional de `browser/index.html`; răspund doar pentru originea `https://bobobrowser.eu` |

## Pagini noi cerute de magazine (nu existau înainte)

| URL nou | Fișier | Pentru |
|---|---|---|
| `/browser/confidentialitate/` | `browser/confidentialitate/index.html` | Politica de confidențialitate BOBO Browser (RO) |
| `/browser/privacy/` | `browser/privacy/index.html` | Privacy Policy BOBO Browser (EN) — de pus în Google Play Console |
| `/privacy-policy.html` | `privacy-policy.html` | redirecționare scurtă → `/browser/privacy/` |
| `/transcriere/legal/confidentialitate-store/` | generat | Politica de confidențialitate BOBO Transcriere, ediția Microsoft Store (RO) |
| `/transcriere/en/legal/privacy-store/` | generat | aceeași, EN — de pus în Partner Center |

## Adrese provizorii din listările Microsoft Store (`bobo-transcriere/store/LISTARE_*.md`)

Mini-site-ul vechi BOBO Transcriere folosea baza `/produse/transcriere/` (niciodată publicată, domeniu „DOMENIU-PROVIZORIU”). Ca să nu conteze ce adresă ajunge în listare, există redirecționări:

| URL | Fișier | Duce la |
|---|---|---|
| `/produse/transcriere/` | `produse/transcriere/index.html` | `/transcriere/` |
| `/produse/transcriere/legal/confidentialitate-store/` | `produse/transcriere/legal/confidentialitate-store/index.html` | `/transcriere/legal/confidentialitate-store/` |
| `/produse/transcriere/en/legal/privacy-store/` | `produse/transcriere/en/legal/privacy-store/index.html` | `/transcriere/en/legal/privacy-store/` |
