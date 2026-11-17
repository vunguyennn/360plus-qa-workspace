<#
.SYNOPSIS
  Read-only structural check of a GPT V3.5 one-sheet test case workbook (.xlsx).
.DESCRIPTION
  Opens the xlsx as a zip (no Excel needed), reads the sheet XML and checks GPT Rules V3.5
  R8.1a / R9.1: one sheet "Test Cases", 9 ordered headers, unique TC IDs, Steps start "1." with
  no Preconditions, numbered Expected Results, Priority-to-@smoke mapping, required Note fields,
  NEED VERIFICATION last line, blank Auto, no Fixture ID / Role-access boilerplate, no URL/secret
  patterns, no formulas. Structural only: it cannot prove assertions match the Spec Pack.
.EXAMPLE
  powershell -File F:\Claude\knowledge\tools\check_tc_xlsx.ps1 -Path C:\x\TC_ROUTES.xlsx
  powershell -File ... -Path C:\x\TC_ROUTES.xlsx -OutJson C:\x\TC_ROUTES.check.json
#>
param(
  [Parameter(Mandatory = $true)][string]$Path,
  [string]$OutJson
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Read-Entry($zip, $name) {
  $e = $zip.GetEntry($name)
  if (-not $e) { return $null }
  $sr = New-Object System.IO.StreamReader($e.Open())
  try { return $sr.ReadToEnd() } finally { $sr.Close() }
}
function Col-Index([string]$ref) {
  $letters = ($ref -replace '[0-9]', '')
  $n = 0
  foreach ($ch in $letters.ToCharArray()) { $n = $n * 26 + ([int][char]$ch - 64) }
  return $n - 1
}
function Node-Text($node) {
  if (-not $node) { return '' }
  $sb = New-Object System.Text.StringBuilder
  foreach ($t in $node.SelectNodes('.//*[local-name()="t"]')) { [void]$sb.Append($t.InnerText) }
  return $sb.ToString()
}

$full = (Resolve-Path -LiteralPath $Path).Path
$zip = [System.IO.Compression.ZipFile]::OpenRead($full)
$results = New-Object System.Collections.ArrayList
function Add-Check($name, $ok, $detail) {
  [void]$results.Add([pscustomobject]@{ Check = $name; Result = $(if ($ok) { 'PASS' } else { 'FAIL' }); Detail = $detail })
}
try {
  [xml]$wb = Read-Entry $zip 'xl/workbook.xml'
  $sheets = @($wb.SelectNodes('//*[local-name()="sheet"]'))
  $names = ($sheets | ForEach-Object { $_.GetAttribute('name') }) -join ', '
  $hidden = @($sheets | Where-Object { $_.GetAttribute('state') -in @('hidden', 'veryHidden') }).Count
  Add-Check 'C01 One worksheet named "Test Cases"' (($sheets.Count -eq 1) -and ($sheets[0].GetAttribute('name') -eq 'Test Cases')) "sheets=$($sheets.Count) [$names]; hidden=$hidden"

  # resolve first sheet path through relationships
  [xml]$rels = Read-Entry $zip 'xl/_rels/workbook.xml.rels'
  $rid = $sheets[0].GetAttribute('id', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
  $target = ($rels.SelectNodes('//*[local-name()="Relationship"]') | Where-Object { $_.GetAttribute('Id') -eq $rid }).GetAttribute('Target')
  $target = $target.TrimStart('/'); if ($target -notlike 'xl/*') { $target = 'xl/' + $target }

  $shared = @()
  $sstXml = Read-Entry $zip 'xl/sharedStrings.xml'
  if ($sstXml) { [xml]$sst = $sstXml; $shared = @($sst.SelectNodes('//*[local-name()="si"]') | ForEach-Object { Node-Text $_ }) }

  [xml]$ws = Read-Entry $zip $target
  $formulaCount = @($ws.SelectNodes('//*[local-name()="f"]')).Count
  $rows = @()
  foreach ($r in $ws.SelectNodes('//*[local-name()="sheetData"]/*[local-name()="row"]')) {
    $vals = @('') * 12
    foreach ($c in $r.SelectNodes('*[local-name()="c"]')) {
      $i = Col-Index $c.GetAttribute('r')
      if ($i -ge 12) { $vals += @('') * ($i - 11) }
      $t = $c.GetAttribute('t')
      $v = $c.SelectSingleNode('*[local-name()="v"]')
      if ($t -eq 's' -and $v) { $vals[$i] = $shared[[int]$v.InnerText] }
      elseif ($t -eq 'inlineStr') { $vals[$i] = Node-Text $c.SelectSingleNode('*[local-name()="is"]') }
      elseif ($v) { $vals[$i] = $v.InnerText }
    }
    $rows += , $vals
  }
}
finally { $zip.Dispose() }

$hdr = if ($rows.Count) { @($rows[0][0..11] | ForEach-Object { "$_".Trim() }) } else { @() }
# V3.5 amendment 2026-11-12: ten columns with a separate Tag column (legacy nine-column layout still accepted)
$tenCol = ($hdr[8] -eq 'Tag')
$expected = if ($tenCol) { @('Test Case ID', 'Test Case Name', 'Test Type', 'Priority', 'Test Data', 'Test Steps', 'Expected Result', 'Auto', 'Tag', 'Note') } else { @('Test Case ID', 'Test Case Name', 'Test Type', 'Priority', 'Test Data', 'Test Steps', 'Expected Result', 'Auto', 'Note') }
$ncols = $expected.Count
$hdrOk = $true
for ($i = 0; $i -lt $ncols; $i++) { if ($hdr[$i] -ne $expected[$i]) { $hdrOk = $false } }
$extra = @($hdr[$ncols..11] | Where-Object { $_ }).Count
Add-Check 'C02 Exact headers in order (ten with Tag; legacy nine accepted), no extra columns' ($hdrOk -and $extra -eq 0) ("row1=[" + (($hdr[0..($ncols-1)]) -join ' | ') + "]; extra=$extra")
Add-Check 'C03 No formulas' ($formulaCount -eq 0) "formulas=$formulaCount"

$body = @($rows | Select-Object -Skip 1 | Where-Object { ($_[0..($ncols-1)] -join "").Trim() })
$groupRows = @($body | Where-Object { "$($_[0])".Trim() -notmatch "^TC-" -and -not (($_[1..($ncols-1)] -join "").Trim()) })
$data = @($body | Where-Object { "$($_[0])".Trim() -match "^TC-" -or (($_[1..($ncols-1)] -join "").Trim()) })
$ids = @($data | ForEach-Object { "$($_[0])".Trim() })
$badId = @($ids | Where-Object { $_ -notmatch '^TC-[A-Z0-9]+(-[A-Z0-9]+)*-\d{3,}$' })
$dup = @($ids | Group-Object | Where-Object { $_.Count -gt 1 } | ForEach-Object { $_.Name })
$prefixes = @($ids | ForEach-Object { $_ -replace '-\d+$', '-' } | Select-Object -Unique)
Add-Check 'C04 IDs TC-<AREA>-NNN, unique, one prefix' (($badId.Count -eq 0) -and ($dup.Count -eq 0) -and ($prefixes.Count -le 1)) "rows=$($data.Count); bad=$($badId -join ',' ); dup=$($dup -join ','); prefixes=$($prefixes -join ',')"

$f = @{}
function Flag($key, $id) { if (-not $f.ContainsKey($key)) { $f[$key] = New-Object System.Collections.ArrayList }; [void]$f[$key].Add($id) }
$prio = @{}; $smoke = 0; $needV = 0
$noteFields = @('Source:', 'Coverage:', 'Assertion evidence:', 'Phase:', 'Basis:', 'Scope:', 'Design status:', 'Readiness:', 'Automation rationale:', 'Cleanup:', 'Execution: Not Run')
$types = @('UI', 'Functional', 'Validation', 'Permission', 'Navigation', 'Filter', 'Lifecycle', 'Regression', 'Data', 'Export', 'Notification', 'Time-Format')
$secret = '(?i)(https?://|www\.|password\s*[:=]|passwd|token\s*[:=](?!\s*\[)|bearer\s|cookie\s*[:=]|api[_-]?key)'
foreach ($r in $data) {
  $id = "$($r[0])".Trim(); $name = "$($r[1])"; $type = "$($r[2])".Trim(); $p = "$($r[3])".Trim()
  $td = "$($r[4])"; $st = "$($r[5])"; $er = "$($r[6])"; $auto = "$($r[7])"; if ($tenCol) { $tagCol = "$($r[8])".Trim(); $note = "$($r[9])" } else { $tagCol = $null; $note = "$($r[8])" }
  if ($name -notmatch '^\s*Verify\b') { Flag 'Title does not start with Verify' $id }
  if ($types -notcontains $type) { Flag "Test Type not controlled value" $id }
  if (@('Critical', 'High', 'Medium', 'Low') -notcontains $p) { Flag 'Priority not Critical/High/Medium/Low' $id }
  $prio[$p] = 1 + [int]$prio[$p]
  if (-not $td.Trim()) { Flag 'Test Data empty' $id }
  if ($td -match '(?im)^\s*Fixture ID\s*:' -or $td -match '(?im)^\s*Role\s*/\s*access\s*:') { Flag 'Fixture ID / Role-access boilerplate in Test Data' $id }
  if ($td -notmatch '(?i)Record type\s*/\s*visible Name\s*:|Record\s*/\s*Name\s*:') { Flag 'Test Data lacks Record type / visible Name' $id }
  $stLines = @($st -split "`r?`n" | Where-Object { $_.Trim() })
  if (-not $stLines.Count -or $stLines[0] -notmatch '^\s*1\.\s') { Flag 'Steps do not start with "1."' $id }
  if ($st -match '(?i)precondition') { Flag 'Steps contain Preconditions' $id }
  if ($st -match '(?i)getByTestId|page\.|locator\(|expect\(') { Flag 'Steps contain automation code' $id }
  $n = 0; $seqOk = $true
  foreach ($l in $stLines) { if ($l -match '^\s*(\d+)\.') { $n++; if ([int]$Matches[1] -ne $n) { $seqOk = $false } } }
  if (-not $seqOk) { Flag 'Step numbering not sequential' $id }
  $erLines = @($er -split "`r?`n" | Where-Object { $_.Trim() })
  if (-not $erLines.Count -or $erLines[0] -notmatch '^\s*1\.\s') { Flag 'Expected Result not numbered from 1.' $id }
  if ($er -match '(?i)\b(works|correctly|properly|as expected|as documented|according to source|remains usable)\b') { Flag 'Vague wording in Expected Result' $id }
  if ($auto.Trim()) { Flag 'Auto not blank' $id }
  foreach ($nf in $noteFields) { if ($note -notmatch [regex]::Escape($nf)) { Flag "Note missing '$nf'" $id } }
  if ($note -notmatch '(?i)Automation Suitability\s*:\s*(Yes|Partial|No|Not Assessed)') { Flag 'Note missing Automation Suitability value' $id }
  if ($note -notmatch 'Source:\s*\S+.*\|') { Flag 'Source line lacks "anchors | filename"' $id }
  $tagLines = @([regex]::Matches($note, '(?im)^s*Tags*:.*$') | ForEach-Object { $_.Value.Trim() })
  if ($tenCol) {
    if ($tagLines.Count -ne 0) { Flag 'Tag column invalid or Tag line in Note' $id }
    $isSmoke = ($tagCol -eq '@smoke')
    if ($tagCol -and $tagCol -ne '@smoke') { Flag 'Tag column invalid or Tag line in Note' $id }
  } else {
    if ($tagLines.Count -ne 1) { Flag 'Tag column invalid or Tag line in Note' $id }
    $isSmoke = ($tagLines -join ' ') -match '@smoke'
  }
  if ($isSmoke) { $smoke++ }
  $retired = $note -match '(?i)Design status:\s*Retired'
  if (($p -in @('Critical', 'High')) -and -not $retired -and -not $isSmoke) { Flag 'Critical/High without @smoke' $id }
  if (($p -in @('Medium', 'Low') -or $retired) -and $isSmoke) { Flag 'Medium/Low/Retired tagged @smoke' $id }
  if ($isSmoke -and $note -notmatch '(?i)Smoke rationale\s*:') { Flag 'Smoke case lacks Smoke rationale' $id }
  if (-not $isSmoke -and $note -match '(?i)Smoke rationale\s*:') { Flag 'Smoke rationale on untagged case' $id }
  $unres = ($er + $note) -match 'NEEDS CLARIFICATION' -or $note -match '(?i)Basis:\s*Need Verification'
  if ($unres) {
    $needV++
    $last = @($note -split "`r?`n" | Where-Object { $_.Trim() })[-1]
    if ($last.Trim() -ne 'NEED VERIFICATION: do not treat as confirmed bug.') { Flag 'Unresolved case: Note last line is not NEED VERIFICATION' $id }
  }
  if (($td + $st + $er + $note) -match $secret) { Flag 'URL or secret-like pattern' $id }
  if (($td + $st + $er + $note) -match '(?i)\b(PASS|FAIL)\b' -and $note -notmatch 'Execution: Not Run') { Flag 'Execution verdict text' $id }
}
$rowChecks = @('Title does not start with Verify', 'Test Type not controlled value', 'Priority not Critical/High/Medium/Low', 'Test Data empty',
  'Fixture ID / Role-access boilerplate in Test Data', 'Test Data lacks Record type / visible Name', 'Steps do not start with "1."', 'Steps contain Preconditions',
  'Steps contain automation code', 'Step numbering not sequential', 'Expected Result not numbered from 1.', 'Vague wording in Expected Result', 'Auto not blank',
  'Note missing Automation Suitability value', 'Source line lacks "anchors | filename"', 'Tag column invalid or Tag line in Note', 'Critical/High without @smoke',
  'Medium/Low/Retired tagged @smoke', 'Smoke case lacks Smoke rationale', 'Smoke rationale on untagged case', 'Unresolved case: Note last line is not NEED VERIFICATION',
  'URL or secret-like pattern', 'Execution verdict text') + ($noteFields | ForEach-Object { "Note missing '$_'" })
$k = 5
foreach ($c in $rowChecks) {
  $hit = if ($f.ContainsKey($c)) { @($f[$c]) } else { @() }
  $shown = ($hit | Select-Object -First 15) -join ','
  if ($hit.Count -gt 15) { $shown += ",... (+$($hit.Count - 15))" }
  Add-Check ('C{0:D2} {1}' -f $k, $c) ($hit.Count -eq 0) $(if ($hit.Count) { "rows=$($hit.Count): $shown" } else { 'ok' })
  $k++
}
$planned = [int]$prio['Critical'] + [int]$prio['High']
Add-Check ('C{0:D2} Smoke total = Critical + High' -f $k) ($smoke -eq $planned) "smoke=$smoke; critical+high=$planned (retired cards excluded only if marked Design status: Retired)"
$summary = [pscustomobject]@{
  File = $full; Cases = $data.Count; GroupRows = $groupRows.Count; Critical = [int]$prio['Critical']; High = [int]$prio['High']; Medium = [int]$prio['Medium']; Low = [int]$prio['Low']
  SmokeTagged = $smoke; PlannedSmoke = $planned; NeedVerification = $needV
  Failed = @($results | Where-Object { $_.Result -eq 'FAIL' }).Count; Passed = @($results | Where-Object { $_.Result -eq 'PASS' }).Count
}
$results | Format-Table -AutoSize -Wrap | Out-String -Width 220 | Write-Output
$summary | Format-List | Out-String | Write-Output
if ($OutJson) { [pscustomobject]@{ Summary = $summary; Checks = $results } | ConvertTo-Json -Depth 4 | Out-File -LiteralPath $OutJson -Encoding utf8 }
if ($summary.Failed -gt 0) { exit 1 } else { exit 0 }
