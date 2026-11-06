# kb_sync.ps1 - dong bo tang dan F:\360Plus_QA_Knowledge -> F:\Claude\knowledge\ADO_Digest (chi doc nguon).
#   .\kb_sync.ps1              : neu nguon doi thi chay lai digest va ghi muc moi vao ADO_Digest\Changelog.md (UNREVIEWED)
#   .\kb_sync.ps1 -Check       : chi bao nguon co doi hay khong (khong ghi gi)
#   .\kb_sync.ps1 -Force       : chay du khong doi
#   .\kb_sync.ps1 -MarkReviewed: danh dau cac muc UNREVIEWED da duoc agent doc va cap nhat knowledge
# Chay duoc bang Task Scheduler (khong can AI). Agent doc Changelog o dau phien (preflight.ps1) va cap nhat knowledge da duyet.
param([switch]$Check, [switch]$Force, [switch]$MarkReviewed, [switch]$Quiet)
$ErrorActionPreference = 'Stop'
$src = 'F:\360Plus_QA_Knowledge'
$dig = 'F:\Claude\knowledge\ADO_Digest'
$tool = 'F:\Claude\knowledge\tools'
$stateFile = "$dig\.sync_state.json"
$log = "$dig\Changelog.md"
$watchFile = 'F:\Claude\knowledge\ado_watchlist.txt'
$utf8 = New-Object Text.UTF8Encoding($false)
function Say($m) { if (-not $Quiet) { Write-Output $m } }

if ($MarkReviewed) {
  if (Test-Path $log) {
    $t = [IO.File]::ReadAllText($log, [Text.Encoding]::UTF8).Replace('(UNREVIEWED)', '(reviewed)')
    [IO.File]::WriteAllText($log, $t, $utf8)
  }
  if (Test-Path $stateFile) { $s = Get-Content $stateFile -Raw | ConvertFrom-Json; $s.reviewed = $true; [IO.File]::WriteAllText($stateFile, ($s | ConvertTo-Json), $utf8) }
  Say 'Changelog: tat ca muc UNREVIEWED da duoc danh dau reviewed.'
  exit 0
}

if (-not (Test-Path $src)) { Say "Khong thay $src"; exit 2 }

# ---- fingerprint nguon ----
# duong dan qua ado_paths.ps1: cau truc moi (knowledge\, sync\state.json, reports\) truoc, cu (ADO_Knowledge\, Execution_Reports\) sau
. "$tool\ado_paths.ps1"
$AdoP = Get-AdoPaths $src
$lastBatch = $AdoP.LastBatch
$keyFiles = @($AdoP.MasterIndex, $AdoP.BugFile, $AdoP.GapFile) | Where-Object { Test-Path $_ }
$stamp = ($keyFiles | ForEach-Object { (Get-Item $_).LastWriteTimeUtc.Ticks } | Measure-Object -Maximum).Maximum
$srcCount = (Get-ChildItem $AdoP.Sources -File -ErrorAction SilentlyContinue | Measure-Object).Count
$fp = "$lastBatch|$srcCount|$stamp"
$newest = ($keyFiles | ForEach-Object { (Get-Item $_).LastWriteTime } | Measure-Object -Maximum).Maximum
$prev = $null
if (Test-Path $stateFile) { $prev = Get-Content $stateFile -Raw | ConvertFrom-Json }

if (-not $Force -and $prev -and $prev.fingerprint -eq $fp) { Say "Khong doi: batch $lastBatch, $srcCount dossier. Digest khop nguon (dong bo $($prev.syncTime))."; exit 0 }
if ($Check) { Say "NGUON DA DOI (batch $lastBatch, $srcCount dossier, truoc: $(if($prev){$prev.fingerprint}else{'chua co'})). Chay kb_sync.ps1 de cap nhat."; exit 10 }
if (-not $Force -and ((Get-Date) - $newest).TotalMinutes -lt 3) { Say 'Nguon vua duoc ghi (<3 phut), co the Codex dang chay. Thu lai sau hoac dung -Force.'; exit 3 }

# ---- parse digest (cu) ----
function Read-Digest([string]$dir) {
  $d = @{ rules = @{}; bugs = @{}; gaps = @{}; wf = 0 }
  foreach ($f in Get-ChildItem $dir -Filter 'Rules_*.md' -File -ErrorAction SilentlyContinue) {
    foreach ($l in [IO.File]::ReadAllLines($f.FullName, [Text.Encoding]::UTF8)) {
      $m = [regex]::Match($l, '^- \*\*(\S+)\*\* \(ADO (\d+)\) (.*)$'); if ($m.Success) { $d.rules[$m.Groups[1].Value] = $m.Groups[2].Value + ' ' + $m.Groups[3].Value }
    }
  }
  $p = Join-Path $dir 'Bugs_Index.md'
  if (Test-Path $p) { foreach ($l in [IO.File]::ReadAllLines($p, [Text.Encoding]::UTF8)) { $m = [regex]::Match($l, '^(\d+) \| ([^|]*) \| ([^|]*) \| (.*)$'); if ($m.Success) { $d.bugs[$m.Groups[1].Value] = @{ state = $m.Groups[2].Value.Trim(); cls = $m.Groups[3].Value.Trim() } } } }
  $p = Join-Path $dir 'Gaps_Index.md'
  if (Test-Path $p) { foreach ($l in [IO.File]::ReadAllLines($p, [Text.Encoding]::UTF8)) { $m = [regex]::Match($l, '^(\S*GAP-\d+) \| ([^|]*) \| (.*)$'); if ($m.Success) { $d.gaps[$m.Groups[1].Value] = @{ status = $m.Groups[2].Value.Trim(); txt = $m.Groups[3].Value } } } }
  return $d
}
$old = Read-Digest $dig

# ---- chay lai digest ----
$null = & powershell -NoProfile -ExecutionPolicy Bypass -File "$tool\build_ado_digest.ps1"
$new = Read-Digest $dig

# ---- delta ----
$newRules = @($new.rules.Keys | Where-Object { -not $old.rules.ContainsKey($_) } | Sort-Object)
$chgRules = @($new.rules.Keys | Where-Object { $old.rules.ContainsKey($_) -and $old.rules[$_] -ne $new.rules[$_] } | Sort-Object)
$newBugs = @($new.bugs.Keys | Where-Object { -not $old.bugs.ContainsKey($_) } | Sort-Object)
$chgBugs = @($new.bugs.Keys | Where-Object { $old.bugs.ContainsKey($_) -and $old.bugs[$_].state -ne $new.bugs[$_].state } | Sort-Object)
$newGaps = @($new.gaps.Keys | Where-Object { -not $old.gaps.ContainsKey($_) } | Sort-Object)
$chgGaps = @($new.gaps.Keys | Where-Object { $old.gaps.ContainsKey($_) -and $old.gaps[$_].status -ne $new.gaps[$_].status } | Sort-Object)
$newDossiers = @()
if ($prev -and $prev.syncTimeUtc) {
  $t0 = [datetime]::Parse($prev.syncTimeUtc).ToUniversalTime()
  $newDossiers = @(Get-ChildItem $AdoP.Sources -File -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTimeUtc -gt $t0 } | ForEach-Object { $_.BaseName } | Sort-Object)
}
$watch = @()
if (Test-Path $watchFile) { $watch = @(Get-Content $watchFile | ForEach-Object { ($_ -replace '#.*$', '').Trim() } | Where-Object { $_ -match '^\d+$' }) }

function Cap($arr, $n) { if ($arr.Count -gt $n) { return ($arr | Select-Object -First $n) } else { return $arr } }
$sb = New-Object Text.StringBuilder
$nowL = Get-Date -Format 'yyyy-MM-dd HH:mm'
$baseline = (-not $prev)
$label = if ($baseline) { 'baseline' } else { 'delta' }
[void]$sb.AppendLine("## $nowL - sync batch $lastBatch ($label) (UNREVIEWED)")
[void]$sb.AppendLine('')
[void]$sb.AppendLine("Totals: rules $($new.rules.Count) ($(($new.rules.Count - $old.rules.Count).ToString('+0;-0;0'))), bug records $($new.bugs.Count) ($(($new.bugs.Count - $old.bugs.Count).ToString('+0;-0;0'))), gaps $($new.gaps.Count) ($(($new.gaps.Count - $old.gaps.Count).ToString('+0;-0;0'))), dossiers $srcCount.")
if ($baseline) { [void]$sb.AppendLine('Baseline entry: no delta computed.') }
else {
  $wl = @($watch | Where-Object { ($chgBugs -contains $_) -or ($newBugs -contains $_) })
  if ($watch.Count) {
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine('Watchlist (knowledge\ado_watchlist.txt) - current state / changed this sync:')
    foreach ($w in $watch) { if ($new.bugs.ContainsKey($w)) { $ch = if ($chgBugs -contains $w) { " CHANGED from $($old.bugs[$w].state)" } else { '' }; [void]$sb.AppendLine("- $w : $($new.bugs[$w].state)$ch - $($new.bugs[$w].cls)") } else { [void]$sb.AppendLine("- $w : not in digest") } }
  }
  if ($newDossiers.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New/updated dossiers ($($newDossiers.Count)): " + ((Cap $newDossiers 60) -join ', ')) }
  if ($chgBugs.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Bug state changes ($($chgBugs.Count)):"); foreach ($i in (Cap $chgBugs 40)) { [void]$sb.AppendLine("- $i : $($old.bugs[$i].state) -> $($new.bugs[$i].state) - $($new.bugs[$i].cls)") } }
  if ($newBugs.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New bug records ($($newBugs.Count)):"); foreach ($i in (Cap $newBugs 40)) { [void]$sb.AppendLine("- $i | $($new.bugs[$i].state) | $($new.bugs[$i].cls)") } }
  if ($newRules.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New rules ($($newRules.Count)):"); foreach ($i in (Cap $newRules 40)) { $t = $new.rules[$i]; if ($t.Length -gt 200) { $t = $t.Substring(0, 200) + '...' }; [void]$sb.AppendLine("- $i (ADO $t") } }
  if ($chgRules.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Changed rules ($($chgRules.Count)): " + ((Cap $chgRules 40) -join ', ')) }
  if ($newGaps.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New gaps ($($newGaps.Count)):"); foreach ($i in (Cap $newGaps 25)) { $t = $new.gaps[$i].txt; if ($t.Length -gt 180) { $t = $t.Substring(0, 180) + '...' }; [void]$sb.AppendLine("- $i | $($new.gaps[$i].status) | $t") } }
  if ($chgGaps.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Gap status changes ($($chgGaps.Count)): " + ((Cap $chgGaps 40) -join ', ')) }
  if (-not ($newDossiers.Count + $chgBugs.Count + $newBugs.Count + $newRules.Count + $chgRules.Count + $newGaps.Count + $chgGaps.Count)) { [void]$sb.AppendLine('No content delta (source timestamps changed only).') }
}
[void]$sb.AppendLine('')
$head = '# ADO digest changelog (newest first). Agent: read UNREVIEWED entries at session start, update Learned_Summary / Open_BA_Questions / Coverage / Defect_Patterns when relevant, then run kb_sync.ps1 -MarkReviewed.' + "`r`n`r`n"
$oldLog = ''
if (Test-Path $log) { $oldLog = [IO.File]::ReadAllText($log, [Text.Encoding]::UTF8); $oldLog = $oldLog -replace '^# ADO digest changelog[^\r\n]*\r?\n\r?\n', '' }
[IO.File]::WriteAllText($log, $head + $sb.ToString() + $oldLog, $utf8)

$state = [ordered]@{ fingerprint = $fp; batch = $lastBatch; sources = $srcCount; syncTime = $nowL; syncTimeUtc = (Get-Date).ToUniversalTime().ToString('o'); reviewed = $false; rules = $new.rules.Count; bugs = $new.bugs.Count; gaps = $new.gaps.Count }
[IO.File]::WriteAllText($stateFile, ($state | ConvertTo-Json), $utf8)
Say "Dong bo xong (batch $lastBatch). Moi: rules +$($newRules.Count) (doi $($chgRules.Count)), bug +$($newBugs.Count) (doi state $($chgBugs.Count)), gaps +$($newGaps.Count), dossier moi $($newDossiers.Count). Xem ADO_Digest\Changelog.md"
