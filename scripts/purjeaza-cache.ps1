# Purjează din cache-ul Cloudflare fișierele statice ale site-ului care se schimbă la o publicare
# (CSS, JS, config/plati.json; HTML-ul nu e ținut în cache). Tokenul se citește din -secrete\cloudflare-token.txt
# (sau din variabila CLOUDFLARE_API_TOKEN) și nu se afișează.
# Rulare: powershell -ExecutionPolicy Bypass -File F:\DESKTOP\bobo-site\scripts\purjeaza-cache.ps1
param([string[]]$Fisiere = @("css/site.css", "js/site.js", "config/plati.json", "sitemap.xml"))
$ErrorActionPreference = "Stop"
$tok = $env:CLOUDFLARE_API_TOKEN
if (-not $tok) {
  $raw = Get-Content -LiteralPath (Join-Path $PSScriptRoot "..\-secrete\cloudflare-token.txt") -Raw
  $tok = ([regex]::Match($raw, '[A-Za-z0-9_\-]{30,}')).Value
}
if (-not $tok) { throw "Lipsește tokenul Cloudflare" }
$h = @{ Authorization = "Bearer $tok"; "Content-Type" = "application/json" }
$zone = (Invoke-RestMethod -Uri "https://api.cloudflare.com/client/v4/zones?name=bobobrowser.eu" -Headers $h).result[0].id
if (-not $zone) { throw "Nu găsesc zona bobobrowser.eu cu acest token" }
$urls = $Fisiere | ForEach-Object { "https://bobobrowser.eu/" + $_ }
$body = @{ files = $urls } | ConvertTo-Json
$r = Invoke-RestMethod -Method Post -Uri "https://api.cloudflare.com/client/v4/zones/$zone/purge_cache" -Headers $h -Body $body
if ($r.success) { Write-Host ("Purjat: " + ($urls -join ", ")) } else { throw ("Cloudflare a refuzat: " + ($r.errors | ConvertTo-Json -Compress)) }
