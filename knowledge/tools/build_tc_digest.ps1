# build_tc_digest.ps1 - chat loc TANG DAN F:\Claude\Test Cases thanh F:\Claude\knowledge\Test_Cases (chi doc nguon)
#   TC_*.md         : tong quan tung bo (nhom, so case, Critical, ghi chu tester)
#   cache\cases.tsv : 1 dong moi case cho tc_lookup.ps1
#   Changelog.md    : moi lan co thay doi -> 1 muc (UNREVIEWED): file them/sua/xoa, ID case them/xoa/sua
# Chi file nao doi (ten, kich thuoc, thoi gian sua) moi duoc doc lai. -Force: doc lai tat ca. -MarkReviewed: danh dau changelog da doc.
param([switch]$Force, [switch]$MarkReviewed)
$src = 'F:\Claude\Test Cases'
$out = 'F:\Claude\knowledge\Test_Cases'
$fc = "$out\cache\files"
New-Item -ItemType Directory -Force $fc | Out-Null
$utf8 = New-Object Text.UTF8Encoding($false)
$log = "$out\Changelog.md"
if ($MarkReviewed) { if (Test-Path $log) { [IO.File]::WriteAllText($log, ([IO.File]::ReadAllText($log, [Text.Encoding]::UTF8)).Replace('(UNREVIEWED)', '(reviewed)'), $utf8) }; 'Test_Cases Changelog: da danh dau reviewed.'; exit 0 }

function Clean([string]$s) { if ($null -eq $s) { return '' }; return (($s -replace '\\([_<>\[\]*#|-])', '$1' -replace '[\r\n\t]+', ' / ') -replace '\s+', ' ').Trim() }
function Cut([string]$s, [int]$n) { $s = Clean $s; if ($s.Length -gt $n) { return $s.Substring(0, $n) + '...' } else { return $s } }
$trivial = '^(skip|no need|it.s not necessary|n/?a|-)$|^TC-[A-Z-]+\d+$|^Source:|^[A-Za-z ]{1,30}\s*\\?\|\s*Source:'
function New-Suite($file, $title) { [pscustomobject]@{ file = $file; title = $title; cases = New-Object System.Collections.Generic.List[object]; extra = New-Object System.Collections.Generic.List[string] } }
function New-Case($id, $name, $pri, $grp) { [pscustomobject]@{ id = $id; name = $name; pri = $pri; grp = $grp; auto = ''; suit = ''; note = ''; data = ''; steps = ''; exp = '' } }
function Key($f) { "$($f.Length)|$($f.LastWriteTimeUtc.Ticks)" }
function Safe($n) { $n -replace '[^A-Za-z0-9_.-]', '_' }

function Parse-Xlsx($f, $xl) {
  $suite = New-Suite $f.Name $f.BaseName
  $wb = $xl.Workbooks.Open($f.FullName, 0, $true)
  foreach ($ws in $wb.Worksheets) {
    $ur = $ws.UsedRange; $v = $ur.Value2; $rows = $ur.Rows.Count; $cols = $ur.Columns.Count
    if (-not ($v -is [array])) { continue }
    if ($ws.Name -in @('Merge Candidates', 'Summary')) { $suite.extra.Add("Sheet '$($ws.Name)' ($rows rows) not counted: helper sheet (merge suggestions / totals)."); continue }
    $h = @(); for ($j = 1; $j -le $cols; $j++) { $h += (Clean ([string]$v[1, $j])) }
    if ($h -contains 'Test Case ID') {
      $ix = @{}; for ($j = 0; $j -lt $h.Count; $j++) { $ix[$h[$j]] = $j + 1 }
      $get = { param($i, $name) if ($ix.ContainsKey($name)) { [string]$v[$i, $ix[$name]] } else { '' } }
      for ($i = 2; $i -le $rows; $i++) {
        $id = Clean (& $get $i 'Test Case ID'); if ($id -notmatch '^[A-Z][A-Z0-9-]+-\d+') { continue }
        $steps = & $get $i 'Test Steps'
        $grp = Clean (& $get $i 'Test Type')
        if (-not $grp -and $ws.Name -ne 'Automation Test Cases') { $grp = $ws.Name }
        if (-not $grp) { $m = [regex]::Match($steps, 'Select the (.+?) tab'); $grp = if ($m.Success) { 'Tab: ' + (Clean $m.Groups[1].Value) } else { 'General' } }
        $auto = Clean (& $get $i 'Auto'); if (-not $auto) { $auto = Clean (& $get $i 'Implement Auto') }
        $c = New-Case $id (Clean (& $get $i 'Test Case Name')) (Clean (& $get $i 'Priority')) $grp
        $c.auto = $auto.ToLower(); $c.suit = Clean (& $get $i 'Automation Suitability'); $c.note = Clean (& $get $i 'Note')
        $c.data = Clean (& $get $i 'Test Data'); $c.steps = Clean $steps; $c.exp = (Clean (& $get $i 'Expected Results')) + (Clean (& $get $i 'Expected Result'))
        $suite.cases.Add($c)
      }
    } elseif ($h[0] -match '^# Test Case List') {
      $hdr = $null
      for ($i = 1; $i -le $rows; $i++) {
        $line = [string]$v[$i, 1]
        if ($line -notmatch '^\|') { continue }
        $cc = @($line.Trim().Trim('|').Split('|') | ForEach-Object { $_.Trim() })
        if ($cc[0] -eq 'No.') { $hdr = $cc; continue }
        if ($cc[0] -notmatch '^\d+$') { continue }
        $m = [regex]::Match($cc[1], '^(TC-[A-Z]+-\d+)\s*-\s*(.*)$'); if (-not $m.Success) { continue }
        $rec = @{}; for ($k = 0; $k -lt $hdr.Count -and $k -lt $cc.Count; $k++) { $rec[$hdr[$k]] = $cc[$k] }
        $pri = if ($rec.ContainsKey('Priority')) { $rec['Priority'] } else { '' }
        $grp = if ($rec.ContainsKey('Source') -and $rec['Source']) { 'Spec: ' + $rec['Source'] } else { 'General' }
        $c = New-Case $m.Groups[1].Value (Clean $m.Groups[2].Value) ((Get-Culture).TextInfo.ToTitleCase($pri)) $grp
        $c.auto = 'automated spec'; $c.exp = if ($rec.ContainsKey('Description')) { Clean $rec['Description'] } else { '' }
        $suite.cases.Add($c)
      }
    }
  }
  $wb.Close($false)
  return $suite
}

function Parse-Md($f) {
  $suite = New-Suite $f.Name ($f.BaseName -replace '\s*\(\d+\)$', '')
  $lines = [IO.File]::ReadAllLines($f.FullName, [Text.Encoding]::UTF8)
  $sec = 'General'; $script:cur = $null; $blk = ''
  $buf = @{ data = New-Object System.Collections.Generic.List[string]; steps = New-Object System.Collections.Generic.List[string]; exp = New-Object System.Collections.Generic.List[string]; note = New-Object System.Collections.Generic.List[string] }
  $flush = { if ($script:cur) { foreach ($k in 'data', 'steps', 'exp', 'note') { $script:cur.$k = Clean ($buf[$k] -join ' / '); $buf[$k].Clear() } } }
  foreach ($l in $lines) {
    if ($l -match '^Supplement') { $suite.extra.Add((Cut $l 240)) }
    if ($l -match '^#{1,3} (.*)') { & $flush; $script:cur = $null; $blk = ''; if ($l -match '^### (.*)') { $sec = Clean $Matches[1] }; continue }
    $m = [regex]::Match($l, '^#### (TC-[A-Z-]+-\d+)\s+\S\s+(.*)$')
    if ($m.Success) { & $flush; $script:cur = New-Case $m.Groups[1].Value (Clean $m.Groups[2].Value) '' $sec; $suite.cases.Add($script:cur); $blk = ''; continue }
    if (-not $script:cur) { continue }
    if ($l -match '^\*\*Priority:\*\*\s*(.*)') { $script:cur.pri = Clean $Matches[1]; continue }
    if ($l -match '^\*\*Automation Suitability:\*\*\s*(.*)') { $script:cur.suit = Clean $Matches[1]; continue }
    if ($l -match '^\*\*Auto:\*\*\s*(.*)') { $script:cur.auto = (Clean $Matches[1]).ToLower(); continue }
    if ($l -match '^\*\*Tag:\*\*') { continue }
    if ($l -match '^\*\*Test Data\*\*') { $blk = 'data'; continue }
    if ($l -match '^\*\*Test Steps\*\*') { $blk = 'steps'; continue }
    if ($l -match '^\*\*Expected Results?\*\*') { $blk = 'exp'; continue }
    if ($l -match '^\*\*Note\*\*') { $blk = 'note'; continue }
    if ($blk -and $l.Trim()) { $buf[$blk].Add($l.Trim()) }
  }
  & $flush
  return $suite
}

function Write-Suite($s) {
  $c = $s.cases
  $prefix = ([regex]::Match($c[0].id, '^(.*)-\d+$')).Groups[1].Value
  $name = 'TC_' + (($prefix -replace '^TC-', '') -replace '[^A-Za-z0-9-]', '') + '.md'
  $rows = New-Object System.Collections.Generic.List[string]
  foreach ($x in $c) {
    if ($x.note -match $trivial) { $x.note = '' }
    $rows.Add(((@($x.id, $name, $x.grp, $x.pri, $x.auto, $x.name, $x.data, $x.steps, $x.exp, $x.note) | ForEach-Object { ([string]$_) -replace "[`t`r`n]+", ' ' }) -join "`t"))
  }
  $pri = ($c | Group-Object pri | Sort-Object Name | ForEach-Object { "$(if($_.Name){$_.Name}else{'(blank)'}) $($_.Count)" }) -join ', '
  $auto = ($c | Group-Object auto | ForEach-Object { "$(if($_.Name){$_.Name}else{'blank'}) $($_.Count)" }) -join ', '
  $sb = New-Object Text.StringBuilder
  [void]$sb.AppendLine("# Test cases: $($s.title)")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("Source: ``F:\Claude\Test Cases\$($s.file)`` (team test design; generated by tools\build_tc_digest.ps1 - do not edit by hand). IDs ``$prefix-NNN``. One case in full: ``knowledge\tools\tc_lookup.ps1 <ID>`` (do not open the source file). Expected results are the team's test design: a written requirement/AC wins on conflict; Auto/Automation Suitability are not execution results.")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("Total **$($c.Count)** | Priority: $pri | Auto: $auto")
  foreach ($x in $s.extra) { [void]$sb.AppendLine("Supplement: $x") }
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('## Groups')
  [void]$sb.AppendLine('| Group | Cases | Critical | High | ID range |')
  [void]$sb.AppendLine('|---|---|---|---|---|')
  foreach ($g in ($c | Group-Object grp)) {
    $cr = @($g.Group | Where-Object { $_.pri -eq 'Critical' }).Count; $hi = @($g.Group | Where-Object { $_.pri -eq 'High' }).Count
    [void]$sb.AppendLine("| $($g.Name) | $($g.Count) | $cr | $hi | $($g.Group[0].id) .. $($g.Group[-1].id) |")
  }
  [void]$sb.AppendLine('')
  $crit = @($c | Where-Object { $_.pri -eq 'Critical' })
  [void]$sb.AppendLine("## Critical cases ($($crit.Count)) - smoke candidates")
  foreach ($x in $crit) { [void]$sb.AppendLine("- $($x.id) [$($x.grp)] $($x.name)") }
  $notes = @($c | Where-Object { $_.note })
  if ($notes.Count) {
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine("## Tester notes ($($notes.Count), verbatim; observations are unverified until re-tested)")
    foreach ($x in $notes) { [void]$sb.AppendLine("- $($x.id) $($x.name): $(Cut $x.note 260)") }
  }
  [IO.File]::WriteAllText("$out\$name", $sb.ToString(), $utf8)
  $idx = "| [$($s.title)]($name) | ``$prefix`` | $($c.Count) | $($crit.Count) | $(@($c | Group-Object grp).Count) | $($s.file) |"
  return @{ rows = $rows; idx = $idx; name = $name }
}

# ---- state ----
$stateFile = "$out\cache\files.json"
$state = @{}
if ((Test-Path $stateFile) -and -not $Force) { (Get-Content $stateFile -Raw | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $state[$_.Name] = $_.Value } }
$oldRows = @{}
if (Test-Path "$out\cache\cases.tsv") { foreach ($l in [IO.File]::ReadLines("$out\cache\cases.tsv", [Text.Encoding]::UTF8)) { $t = $l.IndexOf("`t"); if ($t -gt 0) { $oldRows[$l.Substring(0, $t)] = $l } } }

$files = @(Get-ChildItem $src -File | Where-Object { $_.Extension -in '.xlsx', '.md' -and $_.Name -notlike '~$*' })
$changed = @($files | Where-Object { -not $state.ContainsKey($_.Name) -or $state[$_.Name].key -ne (Key $_) -or -not (Test-Path "$fc\$(Safe $_.Name).tsv") })
$added = @($changed | Where-Object { -not $state.ContainsKey($_.Name) } | ForEach-Object Name)
$edited = @($changed | Where-Object { $state.ContainsKey($_.Name) } | ForEach-Object Name)
$removed = @($state.Keys | Where-Object { $n = $_; -not ($files | Where-Object { $_.Name -eq $n }) })

$xl = $null
try {
  foreach ($f in $changed) {
    if ($f.Extension -eq '.xlsx') {
      if (-not $xl) { $xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false }
      $s = Parse-Xlsx $f $xl
    } else { $s = Parse-Md $f }
    if ($s.cases.Count -eq 0) { "WARN: $($f.Name) - khong doc duoc case nao (dinh dang moi?)"; continue }
    $r = Write-Suite $s
    [IO.File]::WriteAllLines("$fc\$(Safe $f.Name).tsv", [string[]]$r.rows, $utf8)
    [IO.File]::WriteAllText("$fc\$(Safe $f.Name).idx", $r.idx, $utf8)
    $state[$f.Name] = [pscustomobject]@{ key = (Key $f); digest = $r.name; cases = $s.cases.Count }
    "doc lai: $($f.Name) -> $($r.name) ($($s.cases.Count) case)"
  }
} finally { if ($xl) { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) } }
foreach ($n in $removed) {
  Remove-Item "$fc\$(Safe $n).tsv", "$fc\$(Safe $n).idx" -ErrorAction SilentlyContinue
  if ($state[$n].digest -and -not ($state.Values | Where-Object { $_ -ne $state[$n] -and $_.digest -eq $state[$n].digest })) { Remove-Item "$out\$($state[$n].digest)" -ErrorAction SilentlyContinue }
  $state.Remove($n); "da xoa khoi knowledge: $n"
}

# ---- assemble cache + index ----
$cache = New-Object System.Collections.Generic.List[string]
$cache.Add("id`tsuite`tgroup`tpriority`tauto`tname`tdata`tsteps`texpected`tnote")
$index = New-Object System.Collections.Generic.List[string]
$seen = @{}; $dups = New-Object System.Collections.Generic.List[string]
foreach ($f in ($files | Sort-Object Name)) {
  $p = "$fc\$(Safe $f.Name).tsv"; if (-not (Test-Path $p)) { continue }
  foreach ($l in [IO.File]::ReadAllLines($p, [Text.Encoding]::UTF8)) { $id = $l.Substring(0, $l.IndexOf("`t")); if ($seen.ContainsKey($id)) { $dups.Add("$id|$($seen[$id])|$($f.Name)") } else { $seen[$id] = $f.Name }; $cache.Add($l) }
  $index.Add([IO.File]::ReadAllText("$fc\$(Safe $f.Name).idx", [Text.Encoding]::UTF8))
}
[IO.File]::WriteAllLines("$out\cache\cases.tsv", [string[]]$cache, $utf8)
[IO.File]::WriteAllText("$out\_generated_index.md", "| Suite | ID prefix | Cases | Critical | Groups | Source file |`r`n|---|---|---|---|---|---|`r`n" + ($index -join "`r`n") + "`r`n", $utf8)
[IO.File]::WriteAllText($stateFile, ($state | ConvertTo-Json -Depth 3), $utf8)

# ---- delta -> changelog ----
$newRows = @{}; foreach ($l in $cache | Select-Object -Skip 1) { $t = $l.IndexOf("`t"); $newRows[$l.Substring(0, $t)] = $l }
$addIds = @($newRows.Keys | Where-Object { -not $oldRows.ContainsKey($_) } | Sort-Object)
$delIds = @($oldRows.Keys | Where-Object { $_ -ne 'id' -and -not $newRows.ContainsKey($_) } | Sort-Object)
$chgIds = @($newRows.Keys | Where-Object { $oldRows.ContainsKey($_) -and $oldRows[$_] -ne $newRows[$_] } | Sort-Object)
$baseline = ($oldRows.Count -le 1)
$dupTxt = ''; if ($dups.Count) { $dupTxt = (($dups | Group-Object { $x = $_.Split('|'); if ($x[1] -eq $x[2]) { "trong file $($x[1])" } else { "giua $($x[1]) va $($x[2])" } } | ForEach-Object { $ids = @($_.Group | ForEach-Object { $_.Split('|')[0] } | Select-Object -Unique); "$($_.Count) dong trung $($_.Name) ($($ids.Count) ID: $((($ids | Select-Object -First 6) -join ', ')))$(if($ids.Count -gt 6){', ...'})" }) -join '; '); "WARN: ID trung - $dupTxt" }
if (-not $changed.Count -and -not $removed.Count) { "Test Cases: khong doi ($($files.Count) file, $($newRows.Count) case)."; exit 0 }
if ($baseline) { $addIds = @() }
function Lst($a, $n) { if ($a.Count -gt $n) { (($a | Select-Object -First $n) -join ', ') + " ... (+$($a.Count - $n))" } else { $a -join ', ' } }
$e = New-Object Text.StringBuilder
# file doi (mtime/size) nhung khong co case nao them/sua/xoa -> khong bat agent duyet
$tcMark = if ($baseline -or $addIds.Count -or $chgIds.Count -or $delIds.Count -or $removed.Count) { '(UNREVIEWED)' } else { '(auto-reviewed: no case delta)' }
[void]$e.AppendLine("## $(Get-Date -Format 'yyyy-MM-dd HH:mm') - $(if($baseline){'baseline'}else{'delta'}) $tcMark")
[void]$e.AppendLine('')
[void]$e.AppendLine("Files: added $($added.Count) [$($added -join ', ')], edited $($edited.Count) [$($edited -join ', ')], removed $($removed.Count) [$($removed -join ', ')]. Total cases $($newRows.Count).")
if (-not $baseline) {
  [void]$e.AppendLine("Cases added ($($addIds.Count)): $(Lst $addIds 60)")
  [void]$e.AppendLine("Cases changed ($($chgIds.Count)): $(Lst $chgIds 60)")
  [void]$e.AppendLine("Cases removed ($($delIds.Count)): $(Lst $delIds 60)")
  [void]$e.AppendLine('Read only these: `tc_lookup.ps1 <IDs> -Part name` (list) or `-Part exp` (expected). Then update Observations/Open_BA_Questions if a tester note or expected result changed; run `build_tc_digest.ps1 -MarkReviewed`.')
}
if ($dupTxt) { [void]$e.AppendLine("Duplicate IDs: $dupTxt") }
[void]$e.AppendLine('')
$head = "# Test_Cases changelog (newest first)`r`n`r`n"
$old = ''; if (Test-Path $log) { $old = [IO.File]::ReadAllText($log, [Text.Encoding]::UTF8) -replace '^# Test_Cases changelog[^\r\n]*\r?\n\r?\n', '' }
[IO.File]::WriteAllText($log, $head + $e.ToString() + $old, $utf8)
"Test Cases: $(if($baseline){'baseline'}else{"them $($addIds.Count), sua $($chgIds.Count), xoa $($delIds.Count) case"}) (file: +$($added.Count) ~$($edited.Count) -$($removed.Count)). Xem knowledge\Test_Cases\Changelog.md"
