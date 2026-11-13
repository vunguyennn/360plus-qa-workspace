# build_ado_digest.ps1 - chat loc F:\360Plus_QA_Knowledge thanh F:\Claude\knowledge\ADO_Digest (chi doc nguon, khong sua nguon).
# Chay lai khi kho ADO duoc dong bo them batch:  powershell -NoProfile -ExecutionPolicy Bypass -File .\build_ado_digest.ps1
# Nguon: business_rules.jsonl + workflows.json (cau truc), 10_Bug_Regression_Knowledge.md, 11_Knowledge_Gaps.md, module 0*.md.
# Duong dan qua ado_paths.ps1: cau truc moi (knowledge\, sync\) truoc, cu (ADO_Knowledge\, Sync_State\batch_*\) sau. -Out de thu ra thu muc khac.
param([string]$Out = 'F:\Claude\knowledge\ADO_Digest', [string]$Root = 'F:\360Plus_QA_Knowledge')
. "$PSScriptRoot\ado_paths.ps1"
$AdoP = Get-AdoPaths $Root
$out = $Out
New-Item -ItemType Directory -Force $out | Out-Null
$utf8 = New-Object Text.UTF8Encoding($false)

function Fix([string]$s) {
  if ($null -eq $s) { return '' }
  # UTF-8 text decoded as cp1252 (built from char codes so the script stays ASCII): dashes, quotes, degree sign
  $a = ([string][char]0xE2) + [char]0x20AC; $s = $s.Replace($a + [char]0x201C, "-").Replace($a + [char]0x201D, "-").Replace($a + [char]0x2122, "'").Replace($a + [char]0x0153, [string][char]34).Replace($a + [char]0x9D, [string][char]34).Replace($a, " ").Replace(([string][char]0xC2) + [char]0xB0, "deg").Replace([string][char]0xC2, "")
  return ($s -replace '\s+', ' ').Trim()
}
function Cut([string]$s, [int]$n) { $s = Fix $s; if ($s.Length -gt $n) { return $s.Substring(0, $n) + '...' } else { return $s } }

# ---- Rules (structured) ----
$rules = @{}
foreach ($p in $AdoP.RuleFiles) {
  Get-Content $p -Encoding UTF8 | Where-Object { $_.Trim() } | ForEach-Object {
    try { $o = $_ | ConvertFrom-Json } catch { return }
    $rules[$o.id] = $o
  }
}
# ---- Rules fallback: later batches write rules in the module markdown (#### ID blocks) more than in jsonl ----
foreach ($mf in Get-ChildItem $AdoP.Knowledge -Filter '0*.md' -File | Where-Object { $_.Name -notmatch '^00_' }) {
  $cur = $null; $cond = ''; $expc = ''; $rest = ''; $sid = ''
  $flushRule = {
    if ($cur -and $cond -and -not $rules.ContainsKey($cur)) {
      $rules[$cur] = [pscustomobject]@{ id = $cur; module = $mf.Name; sourceId = $sid; condition = $cond; expected = $expc; restrictions = $rest }
    }
  }
  foreach ($l in [IO.File]::ReadAllLines($mf.FullName, [Text.Encoding]::UTF8)) {
    if ($l -match '^#{1,4} ') {
      & $flushRule
      $cur = $null; $cond = ''; $expc = ''; $rest = ''; $sid = ''
      if ($l -match '^#### (\S+)\s*$') { $cur = $Matches[1] }
      continue
    }
    if (-not $cur) { continue }
    if ($l -match '^- Condition: (.*)') { $cond = $Matches[1] }
    elseif ($l -match '^- Expected behavior: (.*)') { $expc = $Matches[1] }
    elseif ($l -match '^- Restrictions: (.*)') { $rest = $Matches[1] }
    elseif ($l -match '^- Source: .*?ADO (\d{5,6})' -and -not $sid) { $sid = $Matches[1] }
  }
  & $flushRule
}
# normalise: jsonl rules carry "04_X", markdown fallback carries "04_X.md"; both must land in one group (else the later group overwrites the file)
# jsonl rules sometimes carry only the numeric prefix ("05_"); map it to the full module name seen in the markdown files (K1 fix 2026-11-13)
$fullNames = @{}
foreach ($mf in Get-ChildItem $AdoP.Knowledge -Filter '0*.md' -File | Where-Object { $_.Name -notmatch '^00_' }) { $b = $mf.BaseName; $fullNames[$b.Substring(0,2)] = $b }
$byMod = $rules.Values | Group-Object { $m = ([string]$_.module) -replace '\.md$', ''; if ($m -match '^(\d\d)_?$' -and $fullNames.ContainsKey($Matches[1])) { $fullNames[$Matches[1]] } else { $m } }
$modNames = @{}
foreach ($g in $byMod) {
  $mod = $g.Name; if (-not $mod) { $mod = 'unknown' }
  $sb = New-Object Text.StringBuilder
  [void]$sb.AppendLine("# ADO digest - rules: $mod")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('Machine-extracted from ADO requirements and historical reports (not tested, not current implementation). Closed/Resolved does not prove a fix. Use as reference; the written requirement and live ADO state win. Format: `ID (ADO source) Condition -> Expected [Restrictions]`. Open the dossier: `knowledge\tools\kb_lookup.ps1 <ADO id>`.')
  [void]$sb.AppendLine('')
  foreach ($o in ($g.Group | Sort-Object { $_.id })) {
    $cond = Cut $o.condition 110
    $exp = Cut $o.expected 300
    $res = ''
    if ($o.PSObject.Properties['restrictions'] -and $o.restrictions) { $res = ' [Restr: ' + (Cut $o.restrictions 150) + ']' }
    [void]$sb.AppendLine("- **$($o.id)** (ADO $($o.sourceId)) $cond -> $exp$res")
  }
  $name = 'Rules_' + ($mod -replace '\.md$', '') + '.md'
  [IO.File]::WriteAllText("$out\$name", $sb.ToString(), $utf8)
  $modNames[$name] = $g.Count
}

# ---- Workflows (names only) ----
$wf = @{}
foreach ($p in $AdoP.WorkflowFiles) {
  $j = Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($o in @($j)) { if ($o.name) { $wf["$($o.sourceId)|$($o.name)"] = $o } }
}
$sb = New-Object Text.StringBuilder
[void]$sb.AppendLine('# ADO digest - documented workflows (names only, not executed)')
[void]$sb.AppendLine('')
foreach ($g in ($wf.Values | Group-Object { $_.module } | Sort-Object Name)) {
  [void]$sb.AppendLine("## $($g.Name)")
  foreach ($o in ($g.Group | Sort-Object { $_.sourceId })) { [void]$sb.AppendLine("- $(Cut $o.name 140) (ADO $($o.sourceId))") }
  [void]$sb.AppendLine('')
}
[IO.File]::WriteAllText("$out\Workflows_Index.md", $sb.ToString(), $utf8)

# ---- Bugs index (grep-only) ----
$bugLines = Get-Content $AdoP.BugFile -Encoding UTF8
$bugs = [ordered]@{}
$cur = $null
foreach ($l in $bugLines) {
  if ($l -match '^## ADO (\d+)') { $cur = $Matches[1]; $bugs[$cur] = @{ id = $cur; cls = ''; state = ''; actual = '' }; continue }
  if (-not $cur) { continue }
  if ($l -match '^- Classification: (.*)') { $bugs[$cur].cls = Cut $Matches[1] 95 }
  elseif ($l -match '^- Source/state: .*?\b(New|Active|Resolved|Closed|Removed)\b') { $bugs[$cur].state = $Matches[1] }
  elseif ($l -match '^- Reproduction conditions / actual: (.*)') { $bugs[$cur].actual = Cut $Matches[1] 150 }
}
$sb = New-Object Text.StringBuilder
[void]$sb.AppendLine('# ADO digest - historical bug index (grep-only; state as of the sync, re-read ADO before use)')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('Format: `ADO id | state | classification | reproduction/actual`. Bug symptoms are not business rules. Dossier: `kb_lookup.ps1 <id>`.')
[void]$sb.AppendLine('')
foreach ($b in $bugs.Values) { [void]$sb.AppendLine("$($b.id) | $($b.state) | $($b.cls) | $($b.actual)") }
[IO.File]::WriteAllText("$out\Bugs_Index.md", $sb.ToString(), $utf8)

# ---- Gaps index (grep-only) ----
$gl = Get-Content $AdoP.GapFile -Encoding UTF8
$sb = New-Object Text.StringBuilder
[void]$sb.AppendLine('# ADO digest - knowledge gaps (unresolved questions; grep-only)')
[void]$sb.AppendLine('')
$id = ''; $st = ''; $txt = ''; $srcs = ''; $n = 0
function Flush { if ($script:id) { [void]$script:sb.AppendLine("$($script:id) | $($script:st) | $(Cut $script:txt 230) | $(Cut $script:srcs 90)"); $script:n++ } }
foreach ($l in $gl) {
  if ($l -match '^## (\S*GAP-\d+)') { Flush; $id = $Matches[1]; $st = ''; $txt = ''; $srcs = ''; continue }
  if ($l -match '^Status: (.*)') { $st = Cut $Matches[1] 40; continue }
  if ($l -match '^Sources: (.*)') { $srcs = (([regex]::Matches($Matches[1], 'ADO (\d{5,6})') | ForEach-Object { $_.Groups[1].Value }) -join ',') ; if (-not $srcs) { $srcs = Cut $Matches[1] 60 }; continue }
  if ($l.Trim() -and -not $txt -and $id) { $txt = $l }
}
Flush
[IO.File]::WriteAllText("$out\Gaps_Index.md", $sb.ToString(), $utf8)

# ---- Stats ----
"Rules: $($rules.Count) in $($modNames.Count) files; workflows: $($wf.Count); bugs: $($bugs.Count); gaps: $n"
$modNames.GetEnumerator() | Sort-Object Name | ForEach-Object { "  $($_.Name): $($_.Value)" }
Get-ChildItem $out | ForEach-Object { '{0}  {1:N0} KB' -f $_.Name, ($_.Length / 1KB) }
