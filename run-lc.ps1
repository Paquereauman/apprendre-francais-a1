# Attend le retour du quota, génère la mascotte puis les 18 images, et relance les échecs.
$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot
$out = Join-Path $PSScriptRoot 'images-lc'
$deadline = (Get-Date).AddHours(7)
function Log($m) { "$(Get-Date -Format HH:mm:ss) $m" }

while (-not (Test-Path "$out\00-mascotte.jpg")) {
  if ((Get-Date) -gt $deadline) { Log 'abandon : quota toujours épuisé'; exit 1 }
  & .\gen-images.ps1 -JobsFile .\jobs-lc-mascotte.json -OutDir $out | ForEach-Object { Log $_ }
  if (-not (Test-Path "$out\00-mascotte.jpg")) { Start-Sleep 600 }
}

$all = @((Get-Content .\jobs-lc.json -Raw -Encoding UTF8 | ConvertFrom-Json) | ForEach-Object { $_ })
while ($true) {
  $missing = @($all | Where-Object { -not (Test-Path "$out\$($_.name).jpg") -and -not (Test-Path "$out\$($_.name).png") })
  if ($missing.Count -eq 0) { Log 'TOUT EST FAIT'; exit 0 }
  if ((Get-Date) -gt $deadline) { Log "abandon : $($missing.Count) image(s) manquante(s)"; exit 1 }
  [IO.File]::WriteAllText("$PSScriptRoot\jobs-lc-reste.json", (ConvertTo-Json @($missing) -Depth 4), (New-Object Text.UTF8Encoding $false))
  & .\gen-images.ps1 -JobsFile .\jobs-lc-reste.json -RefImage "$out\00-mascotte.jpg" -OutDir $out -Concurrency 3 | ForEach-Object { Log $_ }
  $left = @($all | Where-Object { -not (Test-Path "$out\$($_.name).jpg") -and -not (Test-Path "$out\$($_.name).png") }).Count
  if ($left -gt 0) { Start-Sleep 600 }
}
