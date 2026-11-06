# kb_lookup.ps1 - tra nhanh F:\360Plus_QA_Knowledge\ADO_Knowledge (CS-015). Chi doc, khong sua.
#   .\kb_lookup.ps1 161508                 -> 45 dong dau cua dossier Sources\161508.md
#   .\kb_lookup.ps1 "Questionnaire" -Max 10 -> toi da 10 dong khop trong cac module 01..09 (+ -IncludeBugs cho file 10/11)
# Ket qua chi la tri thuc tham khao (khong phai PASS/FAIL). Luon doc lai requirement goc va state ADO hien tai.
param(
  [Parameter(Mandatory = $true)][string]$Query,
  [int]$Max = 8,
  [switch]$IncludeBugs
)
. "$PSScriptRoot\ado_paths.ps1"
$root = (Get-AdoPaths).Knowledge   # knowledge\ (cau truc moi) hoac ADO_Knowledge\ (cu)
if (-not (Test-Path $root)) { Write-Output "Khong thay $root"; exit 1 }

if ($Query -match '^\d{5,6}$') {
  $f = Join-Path $root "Sources\$Query.md"
  if (Test-Path $f) {
    Get-Content $f -Encoding UTF8 -TotalCount 45 | ForEach-Object { if ($_.Length -gt 220) { $_.Substring(0, 220) + '...' } else { $_ } }
  } else { Write-Output "Khong co dossier cho $Query (chua duoc dong bo hoac ID ngoai pham vi)." }
  exit 0
}

$files = Get-ChildItem $root -Filter '0*.md' -File
if ($IncludeBugs) { $files += Get-ChildItem $root -Filter '1[01]_*.md' -File }
$hits = foreach ($f in $files) {
  Select-String -Path $f.FullName -Pattern $Query -SimpleMatch -Encoding UTF8 |
    ForEach-Object { '{0}:{1}  {2}' -f $f.Name, $_.LineNumber, ($_.Line.Trim() -replace '\s+', ' ').PadRight(1).Substring(0, [Math]::Min(170, ($_.Line.Trim() -replace '\s+', ' ').Length)) }
}
$total = @($hits).Count
$hits | Select-Object -First $Max
Write-Output "--- $total dong khop, hien $([Math]::Min($Max,$total)). Mo them: Get-Content <file> | Select -Skip <line-5> -First 25"
