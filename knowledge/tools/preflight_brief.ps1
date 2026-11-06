# preflight_brief.ps1 - ban gon cua preflight (1-3 dong) cho hook SessionStart hoac kiem tra nhanh.
# Khong chay browser. Neu kho ADO doi thi dong bo digest; neu Codex dang ghi (<3 phut) thi bao thu lai.
$ws = 'F:\Claude'
$last = (Get-Content "$ws\Workspace\QA_Build_Version.md" -Encoding UTF8 -Tail 1) -replace '\s+', ' '
$parts = $last.Split('|') | ForEach-Object { $_.Trim() } | Where-Object { $_ }
$build = if ($parts.Count -ge 2) { $parts[1] } else { '?' }
$when = if ($parts.Count -ge 1) { $parts[0] } else { '?' }
$null = & powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\kb_sync.ps1" -Check -Quiet
$code = $LASTEXITCODE
$kb = 'kho ADO khong doi'
if ($code -eq 10) {
  $null = & powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\kb_sync.ps1" -Quiet
  $kb = 'kho ADO DA DOI va da dong bo'
  if ($LASTEXITCODE -eq 3) { $kb = 'kho ADO dang duoc ghi (Codex?), thu lai sau vai phut' }
} elseif ($code -eq 3) { $kb = 'kho ADO dang duoc ghi (Codex?), thu lai sau vai phut' }
elseif ($code -ne 0) { $kb = "kho ADO: loi ma $code" }
$tcOut = & powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\build_tc_digest.ps1" | Select-Object -Last 1
$cl = "$ws\knowledge\ADO_Digest\Changelog.md"
$n = 0; if (Test-Path $cl) { $n = ([regex]::Matches([IO.File]::ReadAllText($cl, [Text.Encoding]::UTF8), '\(UNREVIEWED\)')).Count }
Write-Output "QA preflight: build log cuoi $build ($when) - phai doc lai Avatar > About. $kb; $n muc Changelog UNREVIEWED$(if ($n -gt 0) { ' -> dung skill qa-kb-review' }). $tcOut"
