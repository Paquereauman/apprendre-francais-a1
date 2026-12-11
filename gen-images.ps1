param(
  [Parameter(Mandatory)][string]$JobsFile,   # JSON: [{ "name": "...", "prompt": "..." }]
  [string]$OutDir = (Join-Path $PSScriptRoot 'images'),
  [string]$RefImage,                         # image de référence de style (optionnelle)
  [int]$Concurrency = 4,
  [string]$Model = 'gemini-3.1-flash-image'
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Net.Http
$envFile = Join-Path $env:USERPROFILE '.gemini\.env'
$key = ((Get-Content $envFile | Where-Object { $_ -match '^GEMINI_API_KEY=' }) -split '=', 2)[1]
$url = "http://127.0.0.1:8045/v1beta/models/${Model}:generateContent?key=$key"
New-Item -ItemType Directory -Force $OutDir | Out-Null

# PS 5.1 : ConvertFrom-Json renvoie le tableau comme un seul objet, on le déroule.
$jobs = @((Get-Content $JobsFile -Raw -Encoding UTF8 | ConvertFrom-Json) | ForEach-Object { $_ })
$ref = if ($RefImage) { [Convert]::ToBase64String([IO.File]::ReadAllBytes($RefImage)) }
$client = New-Object Net.Http.HttpClient
$client.Timeout = [TimeSpan]::FromSeconds(300)
$sw = [Diagnostics.Stopwatch]::StartNew()

function Send($job) {
  $parts = @()
  if ($ref) { $parts += @{ inlineData = @{ mimeType = 'image/jpeg'; data = $ref } } }
  $parts += @{ text = $job.prompt }
  $body = @{ contents = @(@{ role = 'user'; parts = $parts }); generationConfig = @{ responseModalities = @('TEXT', 'IMAGE') } } | ConvertTo-Json -Depth 8 -Compress
  $client.PostAsync($url, (New-Object Net.Http.StringContent($body, [Text.Encoding]::UTF8, 'application/json')))
}

for ($b = 0; $b -lt $jobs.Count; $b += $Concurrency) {
  $batch = $jobs[$b..([Math]::Min($b + $Concurrency, $jobs.Count) - 1)]
  $tasks = @($batch | ForEach-Object { Send $_ })
  for ($i = 0; $i -lt $tasks.Count; $i++) {
    $job = $batch[$i]
    try {
      $resp = $tasks[$i].GetAwaiter().GetResult()
      $raw = $resp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
      if (-not $resp.IsSuccessStatusCode) { "ECHEC $($job.name) : HTTP $([int]$resp.StatusCode) $($raw.Substring(0, [Math]::Min(200, $raw.Length)))"; continue }
      $img = ($raw | ConvertFrom-Json).candidates[0].content.parts | Where-Object { $_.inlineData } | Select-Object -First 1
      if (-not $img) { "ECHEC $($job.name) : pas d'image renvoyée"; continue }
      $ext = if ($img.inlineData.mimeType -match 'png') { 'png' } else { 'jpg' }
      $out = Join-Path $OutDir "$($job.name).$ext"
      [IO.File]::WriteAllBytes($out, [Convert]::FromBase64String($img.inlineData.data))
      "OK $($job.name).$ext ($([int]((Get-Item $out).Length / 1KB)) Ko)"
    } catch { "ECHEC $($job.name) : $($_.Exception.Message)" }
  }
}
"Terminé en $([int]$sw.Elapsed.TotalSeconds) s"
