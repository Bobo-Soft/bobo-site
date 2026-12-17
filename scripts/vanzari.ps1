# Vânzările LIVE BOBO Transcriere, pe zile (ora României) și pe cod ref, cu totalul încasat.
# Citește tokenul de admin din -secrete\licente-admin-token.txt fără să-l afișeze.
# Rulare:  powershell -ExecutionPolicy Bypass -File F:\DESKTOP\bobo-site\scripts\vanzari.ps1
#          (opțional: -Ref LOT1-PODCAST  ca să vezi doar un canal; -CuRambursate ca să le vezi și pe cele rambursate)
param(
  [string]$Ref = "",
  [switch]$CuRambursate,
  [string]$Api = "https://bobobrowser.eu/api/licente"
)
$ErrorActionPreference = "Stop"
$tokFile = Join-Path $PSScriptRoot "..\-secrete\licente-admin-token.txt"
$raw = (Get-Content -LiteralPath $tokFile -Raw -Encoding UTF8)
$m = [regex]::Match($raw, '[A-Za-z0-9_\-\.]{20,}')
if (-not $m.Success) { throw "Nu găsesc tokenul de admin în $tokFile" }
$headers = @{ Authorization = "Bearer " + $m.Value }
$url = "$Api/admin/sales"
if ($Ref) { $url += "?ref=" + [uri]::EscapeDataString($Ref) }
$r = Invoke-RestMethod -Uri $url -Headers $headers -Method Get
$tz = [TimeZoneInfo]::FindSystemTimeZoneById("GTB Standard Time")  # ora României

$rows = @($r.sales | Where-Object { $_.livemode -eq $true -and -not $_.test_mode } | ForEach-Object {
  $valid = (-not $_.refunded_at) -and (-not $_.revoked_at)
  [pscustomobject]@{
    Zi     = [TimeZoneInfo]::ConvertTimeFromUtc(([datetime]::Parse($_.created_at)).ToUniversalTime(), $tz).ToString("yyyy-MM-dd")
    Ref    = if ($_.ref) { $_.ref } else { "(fără cod)" }
    Moneda = $_.currency
    Suma   = [math]::Round(($_.amount_cents / 100), 2)
    Valida = $valid
  }
})
if (-not $CuRambursate) { $rows = @($rows | Where-Object { $_.Valida }) }

if ($rows.Count -eq 0) { Write-Host "Nicio vânzare live$(if ($Ref) { " pentru $Ref" })."; return }

Write-Host "`n== Pe zile și cod ref ==" -ForegroundColor Yellow
$rows | Group-Object Zi, Ref, Moneda | ForEach-Object {
  $f = $_.Group[0]
  [pscustomobject]@{ Zi = $f.Zi; Ref = $f.Ref; Vanzari = $_.Count; Total = ($_.Group | Measure-Object Suma -Sum).Sum; Moneda = $f.Moneda }
} | Sort-Object Zi, Ref | Format-Table -AutoSize

Write-Host "== Pe cod ref (toată perioada) ==" -ForegroundColor Yellow
$rows | Group-Object Ref, Moneda | ForEach-Object {
  $f = $_.Group[0]
  [pscustomobject]@{ Ref = $f.Ref; Vanzari = $_.Count; Total = ($_.Group | Measure-Object Suma -Sum).Sum; Moneda = $f.Moneda }
} | Sort-Object Total -Descending | Format-Table -AutoSize

Write-Host "== Total încasat (cu TVA, înainte de comisionul Stripe) ==" -ForegroundColor Yellow
$rows | Group-Object Moneda | ForEach-Object {
  "{0} vânzări · {1:N2} {2}" -f $_.Count, ($_.Group | Measure-Object Suma -Sum).Sum, $_.Name
}
