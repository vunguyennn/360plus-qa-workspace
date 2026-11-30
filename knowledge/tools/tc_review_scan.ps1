<#
.SYNOPSIS
  Read-only coverage scan of a 360 Plus test-case workbook for the qa-testcase-review skill.
.DESCRIPTION
  Parses a workbook (dumped with dump_tc_xlsx.ps1) and reports, per case and in total:
  - CRUD operation (Create / Read / Update / Delete) guessed from title + steps,
  - COMMIT (a real Save/Create/Delete/Confirm/Submit/Send click) vs CANCEL-ONLY vs no action,
  - persistence check after a commit (reload / refresh / reopen / sign out),
  - failure-path cases (invalid, duplicate, limit, required, error),
  - vague Expected Results (banned words, lines with no literal value, quote or number),
  - default-value cases whose Test Data does not name a fresh item or the blank workspace,
  - committed cases with "Cleanup: None",
  - NEEDS CLARIFICATION count.
  With -SpecPack it also maps every Impacted-areas row (section 2B, "| S<n> |") and every
  CRUD-matrix row (section 3B) to candidate cases by keyword overlap. Matches are HINTS:
  the reviewer confirms each one by reading the case (the skill says how).
.EXAMPLE
  powershell -NoProfile -File knowledge\tools\tc_review_scan.ps1 -Xlsx <wb.xlsx> -SpecPack Reports\SpecPacks\X_SpecPack.md -Out <scratch>\scan.md
  powershell -NoProfile -File knowledge\tools\tc_review_scan.ps1 -Dump <dump.txt> -Out <scratch>\scan.md
#>
param(
  [string]$Xlsx,
  [string]$Dump,
  [string]$SpecPack,
  [Parameter(Mandatory = $true)][string]$Out
)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object Text.UTF8Encoding $false

if (-not $Dump) {
  if (-not $Xlsx) { throw 'Give -Xlsx or -Dump' }
  $Dump = [IO.Path]::ChangeExtension($Out, '.dump.txt')
  & powershell -NoProfile -File (Join-Path $PSScriptRoot 'dump_tc_xlsx.ps1') -Xlsx (Resolve-Path -LiteralPath $Xlsx).Path -Out $Dump | Out-Null
}
$lines = [IO.File]::ReadAllLines($Dump, $utf8)

# ---------- parse dump ----------
$cases = New-Object System.Collections.ArrayList
$group = ''; $cur = $null; $field = $null
foreach ($ln in $lines) {
  if ($ln -match '^== GROUP: (.*)$') { $group = $Matches[1]; $cur = $null; continue }
  if ($ln -match '^### (TC-\S+) \| ([^|]*) \| ([^|]*) \| (.*)$') {
    $cur = [ordered]@{ Id = $Matches[1]; Priority = $Matches[2].Trim(); Type = $Matches[3].Trim(); Title = $Matches[4].Trim(); Group = $group; F = @{} }
    [void]$cases.Add($cur); $field = $null; continue
  }
  if (-not $cur) { continue }
  if ($ln -match '^\[([A-Za-z /]+)\]$') { $field = $Matches[1]; $cur.F[$field] = ''; continue }
  if ($field) { $cur.F[$field] += $ln + "`n" }
}
function Get-F($c, $pat) { foreach ($k in $c.F.Keys) { if ($k -match $pat) { return $c.F[$k] } }; return '' }

# ---------- patterns ----------
$commitRx = '(?i)(click|press|tap)\s+(the\s+)?["“]?(save|save changes|create|add|update|apply|delete|remove|archive|unarchive|restore|confirm|submit|send|send now|schedule|yes|ok|done|finish|import|upload|publish|move|assign)\b'
$cancelRx = '(?i)(click|press|tap)\s+(the\s+)?["“]?(cancel|discard|close|no|x)\b|escape|esc key|navigate away'
$persistRx = '(?i)reload|refresh|re-?open|reopen|sign out|log out|f5|navigate (away|back)|open .* again|return to|open the (new|created|saved|moved|edited)|search (for|the list)|(list|grid|table) (shows|contains|lists)|audit log'
$failRx = '(?i)invalid|duplicate|already exists|limit|exceed|maximum|minimum|max\b|min\b|required|empty|blank|error|fail|validation|reject|not allowed|too long|whitespace|special character|boundary|256|255|51\b|401|403|404|500|offline'
$defaultRx = '(?i)\bdefault|initial (state|value|sort|page)|factory|first visit|out of the box'
$freshRx = '(?i)newly created|new (project|item|record|workspace|template|event)|fresh|blank workspace|vublank|no prior interaction|first visit'
$vagueRx = '(?i)\b(works?|working|correct(ly)?|proper(ly)?|as expected|as documented|according to (the )?(source|rule|spec)|successful(ly)?|appropriate(ly)?|consistent(ly)?|normal(ly)?|fine|accordingly|relevant|reasonable|valid data|no issues?|without issues?|behaves?)\b|đúng|bình thường|thành công|hợp lệ|như mong đợi|\bok\b'
$opRx = [ordered]@{
  Delete = '(?i)\b(delete|remove|archive|disable|turn off|switch off|clear|purge|deactivate)\b'
  Create = '(?i)\b(create|add|new|enable|turn on|switch on|copy|duplicate|import|upload|first save|make a copy)\b'
  Update = '(?i)\b(edit|update|change|rename|modify|toggle|re-?save|replace|reorder|move|set )\b'
}

# ---------- per-case analysis ----------
$rows = foreach ($c in $cases) {
  $steps = Get-F $c '^Test Steps'; $exp = Get-F $c '^Expected'; $td = Get-F $c '^Test Data'; $note = Get-F $c '^Note'
  $hay = "$($c.Title) $steps"
  $op = 'Read'; foreach ($k in $opRx.Keys) { if ($c.Title -match $opRx[$k]) { $op = $k; break } }
  if ($op -eq 'Read') { foreach ($k in $opRx.Keys) { if ($steps -match $opRx[$k]) { $op = $k; break } } }
  $commit = $steps -match $commitRx
  $cancel = $steps -match $cancelRx
  $mode = if ($commit) { 'COMMIT' } elseif ($cancel) { 'CANCEL-ONLY' } else { 'NO-ACTION' }
  $persist = ("$steps $exp") -match $persistRx
  $fail = $c.Title -match $failRx
  $nc = ([regex]::Matches("$exp $note", 'NEEDS CLARIFICATION')).Count
  $flags = New-Object System.Collections.ArrayList
  if ($op -ne 'Read' -and $mode -eq 'CANCEL-ONLY') { [void]$flags.Add('CRUD-CANCEL-ONLY') }
  if ($mode -eq 'COMMIT' -and -not $persist) { [void]$flags.Add('COMMIT-NO-PERSIST-CHECK') }
  if ($mode -eq 'COMMIT' -and $td -match '(?i)cleanup:\s*none' -and $note -notmatch '(?i)restore') { [void]$flags.Add('COMMIT-CLEANUP-NONE') }
  if ($c.Title -match $defaultRx -and $td -notmatch $freshRx) { [void]$flags.Add('DEFAULT-NOT-FRESH') }
  if (-not $exp.Trim()) { [void]$flags.Add('NO-EXPECTED') }
  $vague = New-Object System.Collections.ArrayList; $weak = 0
  foreach ($e in ($exp -split "`n")) {
    $t = $e.Trim(); if (-not $t) { continue }
    if ($t -match 'NEEDS CLARIFICATION') { continue }
    if ($t -match $vagueRx) { [void]$vague.Add($t.Substring(0, [Math]::Min(140, $t.Length))) }
    elseif ($t -notmatch '["“”''0-9]|=|:\s*\S' -and $t -notmatch '\b[A-Z][a-z]+ [A-Z][a-z]+') { $weak++ }
  }
  if ($vague.Count) { [void]$flags.Add("VAGUE-EXPECTED x$($vague.Count)") }
  if ($weak) { [void]$flags.Add("WEAK-EXPECTED x$weak") }
  if ($exp.Trim() -and $exp.Trim() -notmatch '^1\.') { [void]$flags.Add('EXPECTED-NOT-NUMBERED') }
  [pscustomobject]@{ Id = $c.Id; Pri = $c.Priority; Group = $c.Group; Title = $c.Title; Op = $op; Mode = $mode; Persist = $persist; Fail = $fail; NC = $nc; Flags = ($flags -join ', '); Vague = $vague; Text = ("$($c.Group) $($c.Title) $steps $exp $td").ToLower() }
}

# ---------- spec pack mapping ----------
$stop = @('the','and','for','with','from','that','this','into','của','và','các','trong','khi','một','những','panel','settings','page','list','tab','view','dialog','surface','khác','có','không','được')
function Get-Tokens([string]$s) {
  $s = ($s -replace '\*\*', '' -replace '[`()\[\]<>|,;:/"“”]', ' ').ToLower()
  @($s -split '\s+' | Where-Object { $_.Length -ge 4 -and $stop -notcontains $_ } | Select-Object -Unique)
}
function Find-Cases([string]$name) {
  $tok = Get-Tokens $name; if (-not $tok.Count) { return @() }
  $need = [Math]::Max(1, [Math]::Ceiling($tok.Count * 0.6))
  @($rows | Where-Object { $r = $_; (@($tok | Where-Object { $r.Text.Contains($_) })).Count -ge $need } | ForEach-Object { $_.Id })
}
$surf = @(); $crud = @()
if ($SpecPack) {
  $sp = [IO.File]::ReadAllLines((Resolve-Path -LiteralPath $SpecPack).Path, $utf8)
  $sec = ''
  foreach ($l in $sp) {
    if ($l -match '^## (\S+)') { $sec = $Matches[1]; continue }
    if ($sec -like '2B*' -and $l -match '^\|\s*(S\d+)\s*\|\s*([^|]+)\|(.*)\|\s*([^|]*)\|\s*$') {
      $cells = $l.Trim('|').Split('|')
      $name = $cells[1].Trim(); $probe = if ($cells.Count -ge 4) { $cells[3].Trim() } else { '' }
      $grp = $cells[$cells.Count - 1].Trim()
      $hit = Find-Cases $name
      $surf += [pscustomobject]@{ S = $Matches[1]; Surface = $name; Group = $grp; NotProbed = ($probe -match 'NOT PROBED'); Cases = $hit }
    }
    if ($sec -like '3B*' -and $l -match '^\|\s*\*{0,2}(Create|Read|Update|Delete|Save|Cancel)') {
      $cells = $l.Trim('|').Split('|'); $opn = $cells[0].Trim() -replace '\*', ''
      $kind = if ($opn -match '(?i)save th|fail|thất bại') { 'Fail' } elseif ($opn -match '(?i)cancel') { 'Cancel' } else { ($opn -split '\s')[0] }
      $cand = @($rows | Where-Object { if ($kind -eq 'Fail') { $_.Fail -and $_.Mode -eq 'COMMIT' -or $_.Fail } elseif ($kind -eq 'Cancel') { $_.Mode -eq 'CANCEL-ONLY' } elseif ($kind -eq 'Read') { $_.Op -eq 'Read' -and $_.Persist } else { $_.Op -eq $kind -and $_.Mode -eq 'COMMIT' } } | ForEach-Object { $_.Id })
      $crud += [pscustomobject]@{ Row = $opn.Substring(0, [Math]::Min(70, $opn.Length)); Kind = $kind; Cases = $cand }
    }
  }
}

# ---------- report ----------
$sb = New-Object Text.StringBuilder
function W($s) { [void]$sb.AppendLine($s) }
$n = @($rows).Count
W "# tc_review_scan $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
W "Workbook: $(if ($Xlsx) { Split-Path $Xlsx -Leaf } else { Split-Path $Dump -Leaf }) | cases: $n | groups: $(@($rows | Select-Object -ExpandProperty Group -Unique).Count)$(if ($SpecPack) { " | Spec Pack: $(Split-Path $SpecPack -Leaf)" })"
W 'Heuristic scan: every flag and every match is a hint to confirm by reading the case.'
W ''
W '## 1. CRUD x mode (case counts)'
W '| Op | COMMIT | COMMIT + reload/reopen | CANCEL-ONLY | NO-ACTION | Failure-path |'
W '|---|---|---|---|---|---|'
foreach ($o in 'Create', 'Read', 'Update', 'Delete') {
  $g = @($rows | Where-Object { $_.Op -eq $o })
  W "| $o | $(@($g | ? { $_.Mode -eq 'COMMIT' }).Count) | $(@($g | ? { $_.Mode -eq 'COMMIT' -and $_.Persist }).Count) | $(@($g | ? { $_.Mode -eq 'CANCEL-ONLY' }).Count) | $(@($g | ? { $_.Mode -eq 'NO-ACTION' }).Count) | $(@($g | ? { $_.Fail }).Count) |"
}
W ''
W "NEEDS CLARIFICATION: $(@($rows | ? { $_.NC -gt 0 }).Count) cases. Critical/High: $(@($rows | ? { $_.Pri -match 'Critical|High' }).Count)."
W ''
if ($SpecPack) {
  W '## 2. Impacted areas (Spec Pack 2B) -> candidate cases'
  W '| S | Surface | Pack group | Pack probe | Candidate cases | Verdict hint |'
  W '|---|---|---|---|---|---|'
  foreach ($s in $surf) {
    $v = if ($s.Cases.Count) { 'check' } else { 'LIKELY MISSING' }
    $ids = if ($s.Cases.Count -gt 8) { (($s.Cases | Select-Object -First 8) -join ' ') + " +$($s.Cases.Count - 8)" } else { $s.Cases -join ' ' }
    W "| $($s.S) | $($s.Surface) | $($s.Group) | $(if ($s.NotProbed) { 'NOT PROBED' } else { 'probed' }) | $ids | $v |"
  }
  if (-not $surf.Count) { W '| - | no 2B rows found (pack has no table "| S<n> |"): impacted areas cannot be checked, BLOCKER for the pack | | | | |' }
  W ''
  W '## 3. CRUD matrix (Spec Pack 3B) -> candidate cases'
  W '| Pack row | Kind | Candidate cases |'
  W '|---|---|---|'
  foreach ($r in $crud) { W "| $($r.Row) | $($r.Kind) | $(if ($r.Cases.Count) { ($r.Cases | Select-Object -First 10) -join ' ' } else { 'NONE' }) |" }
  if (-not $crud.Count) { W '| no 3B rows found | | |' }
  W ''
}
W '## 4. Flagged cases'
W '| ID | Pri | Op | Mode | Flags | Title |'
W '|---|---|---|---|---|---|'
foreach ($r in ($rows | Where-Object { $_.Flags })) { W "| $($r.Id) | $($r.Pri) | $($r.Op) | $($r.Mode) | $($r.Flags) | $($r.Title.Substring(0, [Math]::Min(90, $r.Title.Length))) |" }
W ''
W '## 5. Vague Expected Result lines'
foreach ($r in ($rows | Where-Object { $_.Vague.Count })) { foreach ($v in $r.Vague) { W "- $($r.Id): $v" } }
W ''
W '## 6. All cases (op / mode / persist)'
foreach ($r in $rows) { W "- $($r.Id) | $($r.Op) | $($r.Mode)$(if ($r.Persist) { ' +reload' }) | $($r.Group.Substring(0, [Math]::Min(50, $r.Group.Length)))" }
[IO.File]::WriteAllText($Out, $sb.ToString(), $utf8)
"cases=$n flagged=$(@($rows | ? { $_.Flags }).Count) surfaces=$($surf.Count) missing=$(@($surf | ? { -not $_.Cases.Count }).Count) crudRows=$($crud.Count) out=$Out"
