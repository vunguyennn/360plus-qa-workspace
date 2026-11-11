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
$ws = 'F:\Claude'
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
  if (Test-Path $p) { foreach ($l in [IO.File]::ReadAllLines($p, [Text.Encoding]::UTF8)) { $m = [regex]::Match($l, '^(\d+) \| ([^|]*) \| ([^|]*) \| (.*)$'); if ($m.Success) { $d.bugs[$m.Groups[1].Value] = @{ state = $m.Groups[2].Value.Trim(); cls = $m.Groups[3].Value.Trim(); txt = $m.Groups[4].Value.Trim() } } } }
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
# noi dung dong bug doi (class/title) ma state giu nguyen: so ca dong, khong chi state
$txtBugs = @($new.bugs.Keys | Where-Object { $old.bugs.ContainsKey($_) -and $old.bugs[$_].state -eq $new.bugs[$_].state -and ($old.bugs[$_].cls -ne $new.bugs[$_].cls -or $old.bugs[$_].txt -ne $new.bugs[$_].txt) } | Sort-Object)
$newGaps = @($new.gaps.Keys | Where-Object { -not $old.gaps.ContainsKey($_) } | Sort-Object)
$chgGaps = @($new.gaps.Keys | Where-Object { $old.gaps.ContainsKey($_) -and $old.gaps[$_].status -ne $new.gaps[$_].status } | Sort-Object)
$newDossiers = @()
if ($prev -and $prev.syncTimeUtc) {
  $t0 = [datetime]::Parse($prev.syncTimeUtc).ToUniversalTime()
  $touched = @(Get-ChildItem $AdoP.Sources -File -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTimeUtc -gt $t0 })
  # mtime chi la bo loc; hash xac nhan noi dung that su doi (Codex hay ghi lai file khong doi noi dung)
  $hashFile = "$dig\.dossier_hash.json"; $hs = @{}
  if (Test-Path $hashFile) { (Get-Content $hashFile -Raw | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $hs[$_.Name] = $_.Value } }
  $md5 = [Security.Cryptography.MD5]::Create()
  foreach ($f in $touched) {
    $h = [BitConverter]::ToString($md5.ComputeHash([IO.File]::ReadAllBytes($f.FullName))).Replace('-', '').Substring(0, 16)
    if ($hs[$f.BaseName] -ne $h) { $newDossiers += $f.BaseName; $hs[$f.BaseName] = $h }
  }
  $newDossiers = @($newDossiers | Sort-Object)
  $touchedOnly = $touched.Count - $newDossiers.Count
}
# ---- ghi chu cua minh bi anh huong: ID doi trong nguon ma knowledge\*.md co nhac toi (nguon -> ghi chu) ----
$hitIds = @(@($chgBugs) + @($txtBugs) + @($chgGaps) + @($newDossiers) + @($chgRules) + @($chgRules | ForEach-Object { ($new.rules[$_] -split ' ')[0] }) | Where-Object { $_ } | Select-Object -Unique)
$affected = @()
if ($hitIds.Count) {
  $rx = '(?<![\w-])(' + (($hitIds | ForEach-Object { [regex]::Escape($_) }) -join '|') + ')(?![\w-])'
  $notes = Get-ChildItem "$ws\knowledge" -Recurse -File -Filter *.md | Where-Object { $_.FullName -notmatch '\\(ADO_Digest|session-state|cache)\\' }
  $affected = @($notes | ForEach-Object {
    $ids = @(Select-String -Path $_.FullName -Pattern $rx -AllMatches -Encoding UTF8 | ForEach-Object { $_.Matches.Value } | Select-Object -Unique)
    if ($ids.Count) { "- $($_.FullName.Substring($ws.Length + 11)) : $(($ids | Select-Object -First 12) -join ', ')$(if($ids.Count -gt 12){" (+$($ids.Count-12))"})" }
  })
}
$watch = @()
if (Test-Path $watchFile) { $watch = @(Get-Content $watchFile | ForEach-Object { ($_ -replace '#.*$', '').Trim() } | Where-Object { $_ -match '^\d+$' }) }

function Cap($arr, $n) { if ($arr.Count -gt $n) { return ($arr | Select-Object -First $n) } else { return $arr } }
$sb = New-Object Text.StringBuilder
$nowL = Get-Date -Format 'yyyy-MM-dd HH:mm'
$baseline = (-not $prev)
$label = if ($baseline) { 'baseline' } else { 'delta' }
$delta = $newBugs.Count + $chgBugs.Count + $txtBugs.Count + $newRules.Count + $chgRules.Count + $newGaps.Count + $chgGaps.Count + $newDossiers.Count
$mark = if ($baseline -or $delta) { '(UNREVIEWED)' } else { '(auto-reviewed: no content delta)' }
[void]$sb.AppendLine("## $nowL - sync batch $lastBatch ($label) $mark")
[void]$sb.AppendLine('')
[void]$sb.AppendLine("Totals:rules $($new.rules.Count) ($(($new.rules.Count - $old.rules.Count).ToString('+0;-0;0'))), bug records $($new.bugs.Count) ($(($new.bugs.Count - $old.bugs.Count).ToString('+0;-0;0'))), gaps $($new.gaps.Count) ($(($new.gaps.Count - $old.gaps.Count).ToString('+0;-0;0'))), dossiers $srcCount.")
if ($baseline) { [void]$sb.AppendLine('Baseline entry: no delta computed.') }
else {
  # doc phan nay truoc: chi nhung ghi chu nay can xem lai
  [void]$sb.AppendLine('')
  if ($affected.Count) { [void]$sb.AppendLine("Affected notes ($($affected.Count)) - our knowledge files citing a changed ID; review only these:"); foreach ($a in (Cap $affected 15)) { [void]$sb.AppendLine($a) } }
  else { [void]$sb.AppendLine('Affected notes: none (no changed ID is cited in knowledge\*.md).') }
  if ($watch.Count) {
    # chi in muc doi; muc khong doi gop 1 dong
    $wm = @($watch | Where-Object { -not $new.bugs.ContainsKey($_) -or -not $new.bugs[$_].state })
    $wc = @($watch | Where-Object { $wm -notcontains $_ -and (($chgBugs -contains $_) -or ($txtBugs -contains $_) -or ($newBugs -contains $_)) })
    [void]$sb.AppendLine("Watchlist: $($watch.Count) items, $($wc.Count) changed$(if($wm.Count){", $($wm.Count) not in digest: $($wm -join ', ')"}).")
    foreach ($w in $wc) { $ch = if ($chgBugs -contains $w) { " CHANGED from $($old.bugs[$w].state)" } elseif ($newBugs -contains $w) { ' NEW' } else { ' text changed' }; [void]$sb.AppendLine("- $w : $($new.bugs[$w].state)$ch - $($new.bugs[$w].cls)") }
  }
  if ($newDossiers.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Dossiers with changed content ($($newDossiers.Count); $touchedOnly more rewritten without change): " + ((Cap $newDossiers 60) -join ', ')) }
  if ($txtBugs.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Bug text/class changes, same state ($($txtBugs.Count)): " + ((Cap $txtBugs 40) -join ', ')) }
  if ($chgBugs.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Bug state changes ($($chgBugs.Count)):"); foreach ($i in (Cap $chgBugs 40)) { [void]$sb.AppendLine("- $i : $($old.bugs[$i].state) -> $($new.bugs[$i].state) - $($new.bugs[$i].cls)") } }
  if ($newBugs.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New bug records ($($newBugs.Count)):"); foreach ($i in (Cap $newBugs 40)) { [void]$sb.AppendLine("- $i | $($new.bugs[$i].state) | $($new.bugs[$i].cls)") } }
  if ($newRules.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New rules ($($newRules.Count)):"); foreach ($i in (Cap $newRules 40)) { $t = $new.rules[$i]; if ($t.Length -gt 200) { $t = $t.Substring(0, 200) + '...' }; [void]$sb.AppendLine("- $i (ADO $t") } }
  if ($chgRules.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Changed rules ($($chgRules.Count)): " + ((Cap $chgRules 40) -join ', ')) }
  if ($newGaps.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("New gaps ($($newGaps.Count)):"); foreach ($i in (Cap $newGaps 25)) { $t = $new.gaps[$i].txt; if ($t.Length -gt 180) { $t = $t.Substring(0, 180) + '...' }; [void]$sb.AppendLine("- $i | $($new.gaps[$i].status) | $t") } }
  if ($chgGaps.Count) { [void]$sb.AppendLine(''); [void]$sb.AppendLine("Gap status changes ($($chgGaps.Count)): " + ((Cap $chgGaps 40) -join ', ')) }
  if (-not $delta) { [void]$sb.AppendLine('No content delta (source timestamps changed only).') }
}
[void]$sb.AppendLine('')
$head = '# ADO digest changelog (newest first). Agent: read UNREVIEWED entries at session start, update Learned_Summary / Open_BA_Questions / Coverage / Defect_Patterns when relevant, then run kb_sync.ps1 -MarkReviewed.' + "`r`n`r`n"
$oldLog = ''
if (Test-Path $log) { $oldLog = [IO.File]::ReadAllText($log, [Text.Encoding]::UTF8); $oldLog = $oldLog -replace '^# ADO digest changelog[^\r\n]*\r?\n\r?\n', '' }
[IO.File]::WriteAllText($log, $head + $sb.ToString() + $oldLog, $utf8)

# moc chi doi khi run xong tron ven (hash + state ghi cuoi cung)
if ($hashFile) { [IO.File]::WriteAllText($hashFile, ($hs | ConvertTo-Json -Compress), $utf8) }
$state = [ordered]@{ fingerprint = $fp; batch = $lastBatch; sources = $srcCount; syncTime = $nowL; syncTimeUtc = (Get-Date).ToUniversalTime().ToString('o'); reviewed = $(if ($delta -or $baseline) { $false } elseif ($prev) { [bool]$prev.reviewed } else { $true }); rules = $new.rules.Count; bugs = $new.bugs.Count; gaps = $new.gaps.Count }
[IO.File]::WriteAllText($stateFile, ($state | ConvertTo-Json), $utf8)
Say "Dong bo xong (batch $lastBatch). Moi: rules +$($newRules.Count) (doi $($chgRules.Count)), bug +$($newBugs.Count) (doi state $($chgBugs.Count)), gaps +$($newGaps.Count), dossier moi $($newDossiers.Count). Xem ADO_Digest\Changelog.md"
