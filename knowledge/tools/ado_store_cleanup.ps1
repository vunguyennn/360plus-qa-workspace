# ado_store_cleanup.ps1 - reclaim space in F:\360Plus_QA_Knowledge (old layout). DRY RUN by default: lists what would go, deletes nothing.
#   .\ado_store_cleanup.ps1                 -> dry run, prints the plan and the space per category, writes a plan file
#   .\ado_store_cleanup.ps1 -KeepLast 5     -> keep the last 5 batches untouched (default 3)
#   .\ado_store_cleanup.ps1 -Apply          -> zip a backup of the master data, then delete/move (ask the user first)
# Categories (only copies; the master data is never touched):
#   A  Sync_State\batch_NNN\prior_snapshots\        full copies of raw/knowledge taken before each batch
#   B  ADO_Raw_Data\batch_NNN\latest_*.jsonl        full copies of work_items/comments per batch
#   C  *.transfer with a byte-identical .json twin   (SHA-256 checked)
#   D  root *.mjs per-batch scripts                  zipped into backup\scripts_<ts>.zip, then removed
#   E  Sync_State\batch_NNN\*_before_append*.jsonl  full copies of work_items/comments taken before each merge
# Kept on purpose (small, may be needed to resume): inventories, candidates/status json, item_*.json, checkpoint.json.
# Never touched: ADO_Knowledge\, Execution_Reports\, ADO_Raw_Data\work_items.jsonl + comments.jsonl, Sync_State root files,
#   business_rules.jsonl, workflows.json, checkpoint.json, and everything in the last -KeepLast batches.
# Spec: F:\Claude\Reports\ADO_Sync_Restructure\ADO_Sync_Structure_Spec.md
param([switch]$Apply, [int]$KeepLast = 3, [string]$Root = 'F:\360Plus_QA_Knowledge', [int]$QuietMinutes = 15)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object Text.UTF8Encoding($false)
$ts = Get-Date -Format 'yyyyMMdd_HHmm'
$planFile = "F:\Claude\Reports\ADO_Sync_Restructure\cleanup_plan_$ts.txt"
if (-not (Test-Path $Root)) { "Not found: $Root"; exit 2 }

# ---- batches to keep ----
function BatchNo([string]$name) { $m = [regex]::Match($name, '(?i)batch_(\d+)'); if ($m.Success) { [int]$m.Groups[1].Value } else { -1 } }
$all = @(Get-ChildItem "$Root\Sync_State", "$Root\ADO_Raw_Data" -Directory -Filter 'batch_*' -ErrorAction SilentlyContinue | ForEach-Object { BatchNo $_.Name } | Where-Object { $_ -ge 0 } | Sort-Object -Unique)
$keep = @($all | Select-Object -Last $KeepLast)
$minKeep = if ($keep.Count) { ($keep | Measure-Object -Minimum).Minimum } else { [int]::MaxValue }
function Old([string]$path) { $n = BatchNo $path; return ($n -ge 0 -and $n -lt $minKeep) }

# ---- safety: is the sync running? ----
# instruction files written by the QA side (spec, resume rules) and backup zips are not sync activity
$ignore = '\\(STORAGE_SPEC\.md|README_Resume\.md|Resume_History\.md)$|\\backup\\'
$recent = Get-ChildItem $Root -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-$QuietMinutes) -and $_.FullName -notmatch $ignore } | Select-Object -First 1
$busy = [bool]$recent

# ---- safety: master raw must contain at least the ids of the newest full copy ----
function UniqueIds([string]$f) {
  $set = New-Object 'System.Collections.Generic.HashSet[int]'
  $sr = New-Object IO.StreamReader($f, [Text.Encoding]::UTF8)
  while (($l = $sr.ReadLine()) -ne $null) { $m = [regex]::Match($l, '"id"\s*:\s*(\d+)'); if ($m.Success) { [void]$set.Add([int]$m.Groups[1].Value) } }
  $sr.Close(); return $set
}
$master = "$Root\ADO_Raw_Data\work_items.jsonl"
$newestCopy = Get-ChildItem "$Root\ADO_Raw_Data\batch_*\latest_work_items.jsonl" -ErrorAction SilentlyContinue | Sort-Object { BatchNo $_.DirectoryName } | Select-Object -Last 1
$masterOk = $false; $masterMsg = 'master work_items.jsonl missing'
if (Test-Path $master) {
  $mIds = UniqueIds $master
  if ($newestCopy) {
    $cIds = UniqueIds $newestCopy.FullName
    $missing = @($cIds | Where-Object { -not $mIds.Contains($_) })
    $masterOk = ($missing.Count -eq 0)
    $masterMsg = "master $($mIds.Count) unique ids; newest copy $(Split-Path $newestCopy.DirectoryName -Leaf) $($cIds.Count) ids; missing in master: $($missing.Count)"
  } else { $masterOk = $true; $masterMsg = "master $($mIds.Count) unique ids; no per-batch copy to compare" }
}

# ---- plan ----
$plan = New-Object System.Collections.Generic.List[object]
function Add($cat, $item, $bytes) { $plan.Add([pscustomobject]@{ cat = $cat; path = $item; bytes = $bytes }) }
foreach ($d in Get-ChildItem "$Root\Sync_State\batch_*\prior_snapshots" -Directory -ErrorAction SilentlyContinue) {
  if (Old $d.Parent.Name) { Add 'A' $d.FullName ((Get-ChildItem $d.FullName -Recurse -File | Measure-Object Length -Sum).Sum) }
}
if ($masterOk) {
  foreach ($f in Get-ChildItem "$Root\ADO_Raw_Data\batch_*\latest_*.jsonl" -ErrorAction SilentlyContinue) { if (Old $f.DirectoryName) { Add 'B' $f.FullName $f.Length } }
}
foreach ($f in Get-ChildItem "$Root\Sync_State\batch_*\*_before_append*.jsonl" -ErrorAction SilentlyContinue) { if ($masterOk -and (Old $f.DirectoryName)) { Add 'E' $f.FullName $f.Length } }
foreach ($t in Get-ChildItem $Root -Recurse -File -Filter '*.transfer' -ErrorAction SilentlyContinue) {
  if (-not (Old $t.FullName)) { continue }
  $j = [IO.Path]::ChangeExtension($t.FullName, '.json')
  if ((Test-Path $j) -and (Get-Item $j).Length -eq $t.Length -and (Get-FileHash $j).Hash -eq (Get-FileHash $t.FullName).Hash) { Add 'C' $t.FullName $t.Length }
}
foreach ($s in Get-ChildItem $Root -File -Filter '*.mjs') { if ((BatchNo $s.Name) -lt 0 -or (Old $s.Name)) { Add 'D' $s.FullName $s.Length } }

# ---- report ----
$names = @{ A = 'prior_snapshots (full copies before each batch)'; B = 'latest_*.jsonl (full raw copies per batch)'; C = '.transfer twins of .json'; D = 'root .mjs scripts (zipped, then removed)'; E = '*_before_append.jsonl (full copies before merge)' }
$out = New-Object System.Collections.Generic.List[string]
$out.Add("ADO store cleanup - $(if ($Apply) { 'APPLY' } else { 'DRY RUN' }) - $(Get-Date -Format 'yyyy-MM-dd HH:mm')")
$out.Add("Root $Root | batches $($all.Count) | kept untouched: $($keep -join ', ')")
$out.Add("Master check: $masterMsg -> $(if ($masterOk) { 'OK' } else { 'NOT OK: category B skipped' })")
$out.Add("Sync activity in the last $QuietMinutes min: $(if ($busy) { 'YES (' + $recent.FullName + ')' } else { 'no' })")
foreach ($g in ($plan | Group-Object cat | Sort-Object Name)) { $out.Add(('{0} {1,-50} {2,6} items {3,9:N1} MB' -f $g.Name, $names[$g.Name], $g.Count, (($g.Group | Measure-Object bytes -Sum).Sum / 1MB))) }
$total = ($plan | Measure-Object bytes -Sum).Sum
$out.Add(('Total to reclaim: {0:N2} GB in {1} items' -f ($total / 1GB), $plan.Count))
New-Item -ItemType Directory -Force (Split-Path $planFile) | Out-Null
[IO.File]::WriteAllLines($planFile, ($out + '' + '--- items' + ($plan | ForEach-Object { "$($_.cat) | $([math]::Round($_.bytes/1KB)) KB | $($_.path)" })), $utf8)
$out; "Plan file: $planFile"
if (-not $Apply) { 'Dry run only. Nothing was changed. Re-run with -Apply after the user agrees.'; exit 0 }

# ---- apply ----
if ($busy) { 'ABORT: the sync wrote files in the last minutes. Run again when it is idle.'; exit 3 }
$bk = "$Root\backup"; New-Item -ItemType Directory -Force $bk | Out-Null
$pre = @("$Root\ADO_Raw_Data\work_items.jsonl", "$Root\ADO_Raw_Data\comments.jsonl") + @(Get-ChildItem "$Root\Sync_State" -File | ForEach-Object FullName) | Where-Object { Test-Path $_ }
Compress-Archive -Path $pre -DestinationPath "$bk\pre_cleanup_$ts.zip" -CompressionLevel Optimal
if (-not (Test-Path "$bk\pre_cleanup_$ts.zip") -or (Get-Item "$bk\pre_cleanup_$ts.zip").Length -lt 1MB) { 'ABORT: backup zip missing or too small.'; exit 4 }
$mjs = @($plan | Where-Object cat -eq 'D' | ForEach-Object path)
if ($mjs.Count) { Compress-Archive -Path $mjs -DestinationPath "$bk\scripts_$ts.zip" -CompressionLevel Optimal }
$done = 0; $fail = 0
foreach ($p in $plan) {
  try { Remove-Item -LiteralPath $p.path -Recurse -Force -Confirm:$false; $done++ } catch { $fail++; Add-Content -LiteralPath $planFile -Value "FAILED $($p.path): $($_.Exception.Message)" -Encoding UTF8 }
}
$after = (Get-ChildItem $Root -Recurse -File | Measure-Object Length -Sum).Sum
$msg = "Applied: removed $done, failed $fail. Backup: $bk\pre_cleanup_$ts.zip$(if ($mjs.Count) { ", $bk\scripts_$ts.zip" }). Store size now {0:N2} GB." -f ($after / 1GB)
Add-Content -LiteralPath $planFile -Value $msg -Encoding UTF8
$msg
