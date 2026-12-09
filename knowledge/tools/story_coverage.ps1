# story_coverage.ps1 - which ADO user stories already have test cases, and the new-story scan state.
#   .\story_coverage.ps1                 -> print the scan state (SINCE date for ado_new_stories.js)
#   .\story_coverage.ps1 -Ids "1,2,3"    -> for each story ID: COVERED (file) or NO SUITE
#   .\story_coverage.ps1 -MarkScanned [-Ids ...]  -> set LastScanDate to today (after the uncovered ones were noted in Coverage_Gaps.md)
# Coverage = the ID appears in a Claude data file (Reports\*_TC\*.txt) or in a team digest (knowledge\Test_Cases\TC_*.md),
# or in knowledge\Test_Cases\Coverage_Gaps.md as COVERED. Task IDs are not resolved: a story counts only by its own ID.
param([string]$Ids, [switch]$MarkScanned)
$ws = 'F:\Claude'
$state = "$ws\knowledge\Test_Cases\story_scan_state.txt"
$enc = New-Object Text.UTF8Encoding($false)
if (-not $Ids -or $MarkScanned) {
  if (-not (Test-Path $state)) { [IO.File]::WriteAllText($state, "LastScanDate=2026-10-29`r`n# broad scan of all stories since 2025-01-01 done 2026-10-29 (Coverage_Gaps.md)`r`n", $enc) }
  $since = ([IO.File]::ReadAllLines($state) | Where-Object { $_ -match '^LastScanDate=' }) -replace '^LastScanDate=', ''
}
if ($Ids) {
  $srcs = @(Get-ChildItem "$ws\Reports\*_TC\*.txt" -File) + @(Get-ChildItem "$ws\knowledge\Test_Cases\TC_*.md" -File)
  $text = @{}; foreach ($f in $srcs) { $text[$f.FullName] = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8) }
  $gaps = [IO.File]::ReadAllText("$ws\knowledge\Test_Cases\Coverage_Gaps.md", [Text.Encoding]::UTF8)
  $no = 0
  foreach ($id in ($Ids -split '[,; ]+' | Where-Object { $_ -match '^\d+$' })) {
    $hit = $text.Keys | Where-Object { $text[$_] -match "\b$id\b" } | Select-Object -First 1
    if (-not $hit -and $gaps -match "(?m)^\|[^\n]*\b$id\b[^\n]*COVERED") { $hit = 'Coverage_Gaps.md' }
    if ($hit) { "$id COVERED  ($(Split-Path $hit -Leaf))" } else { "$id NO SUITE"; $no++ }
  }
  "--- $no story(ies) without test cases. Skip KVD/Logistics/infra/mobile-only; add the rest to Coverage_Gaps.md."
}
if ($MarkScanned) {
  $today = Get-Date -Format 'yyyy-MM-dd'
  $lines = [IO.File]::ReadAllLines($state) | ForEach-Object { if ($_ -match '^LastScanDate=') { "LastScanDate=$today" } else { $_ } }
  [IO.File]::WriteAllLines($state, $lines + "# scanned $today (from $since)", $enc)
  "LastScanDate -> $today"
} elseif (-not $Ids) { "New-story scan: SINCE=$since (set it in ado_new_stories.js)" }
