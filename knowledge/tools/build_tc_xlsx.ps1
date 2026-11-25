<#
Build a V3.5 ten-column test-case workbook (one sheet "Test Cases", group header rows) from a compact source file.
Usage: powershell -File build_tc_xlsx.ps1 -Src <cases_src.txt> -Out <file.xlsx>
Source format: see header of Reports\SpecPacks\DLA_Claude\DLA_cases_src.txt.
#>
param([Parameter(Mandatory)][string]$Src, [Parameter(Mandatory)][string]$Out)
$ErrorActionPreference = 'Stop'
$lines = Get-Content -LiteralPath $Src -Encoding UTF8

$tok = @{
  '{DA}'   = '00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset'
  '{DB}'   = 'Vu CP02 S25'
  '{PRIV}' = 'Signed in with the privileged QA account (Devices > Archive = All).'
  '{NONE}' = 'Signed in as a QA user without Archive Records (Devices > Archive = None; the QA lead''s restricted account, shown as Vu Nguyen@appvity.com, probed on 5.0.0.1211).'
}
# Per-suite tokens/macros in the source file:  TOKEN: {X} = value   and   MACRO: @name = step 1 || step 2 || ...
$userMacro = @{}
foreach ($l in $lines) {
  if ($l -match '^TOKEN:\s*(\{\w+\})\s*=\s*(.+)$') { $tok[$Matches[1]] = $Matches[2].Trim() }
  elseif ($l -match '^MACRO:\s*(@\w+)\s*=\s*(.+)$') { $userMacro[$Matches[1]] = @($Matches[2] -split '\s*\|\|\s*') }
}
function Expand([string]$s) { foreach ($k in $tok.Keys) { $s = $s.Replace($k, $tok[$k]) }; $s }
function Macro([string]$m) {
  if ($userMacro.ContainsKey($m)) { $r = @(); foreach ($x in $userMacro[$m]) { if ($x -match '^@\w+$') { $r += Macro $x } else { $r += $x } }; return $r }
  switch -regex ($m) {
    '^@nav (\w+)$' { $d = Expand ('{' + $Matches[1] + '}'); return @('Click "Manage" in the application navigation.', 'Click "Devices".', "Click the device `"$d`" in the Devices list.", 'Click the "Log" tab.') }
    '^@filter$' { return @('Click the filter button above the grid ("1 filter applied" or "Filter") to open the Filters panel.') }
    '^@audit$' { return @('Click "Reports" in the application navigation.', 'Click "Audit Logs".', 'Click "Record Management".', 'Check that the "Entity Types" filter is "All" (select "All" if another value is set).') }
    '^@roles$' { return @('Click "Settings" in the application navigation.', 'Click "Security Policies".', 'Click "Security Roles".') }
    '^@newrole$' { return @('Click "Settings" in the application navigation.', 'Click "Security Policies".', 'Click "Security Roles".', 'Click the "+" (Add) button.', 'Click "Site Custom Security Role".') }
    default { throw "Unknown macro $m" }
  }
}
$phase = @{ '1' = 'Phase 1 - Basic UI and settings'; '2' = 'Phase 2 - Core functionality'; '3' = 'Phase 3 - Entry points and display'; '4' = 'Phase 4 - Direct impact and cross-module'; '5' = 'Phase 5 - Permissions'; '6' = 'Phase 6 - Deep and edge' }
$basis = @{ 'D' = 'Documented'; 'DR' = 'Documented (raw Spec Pack)'; 'O' = 'Observed in source'; 'DQ' = 'Documented + QA derived'; 'NV' = 'Need Verification' }
$dataLbl = @{ 'R' = 'Record type / visible Name: '; 'C' = 'Context / initial state: '; 'I' = 'Input values: '; 'U' = 'Setup / dependencies and cleanup: ' }

$prefix = 'TC-X-'; $spec = ''; $rows = New-Object System.Collections.ArrayList; $cur = $null; $grp = ''; $n = 0
function Flush {
  if (-not $script:cur) { return }
  $c = $script:cur; $f = $c.F
  $steps = @(); $i = 0; foreach ($s in $c.S) { $i++; $steps += "$i. $s" }
  $er = @(); $i = 0; foreach ($e in $c.E) { $i++; $t = $e -replace '^\d+\.\s*', ''; $er += "$i. $t" }
  $isSmoke = $c.P -in @('Critical', 'High')
  $b = $basis[$f['B']]; if (-not $b) { throw "Bad basis in $($c.Id)" }
  $repl = ' | ' + $script:spec + ' ('
  $srcLine = 'Source: ' + ($f['Src'] -replace '\s*\|\s*', $repl) + ')'
  $note = @("Feature Group: $($c.G)", "Original Test Type: $($c.T)", "Automation Suitability: $($f['AS'])", $srcLine,
    "Coverage: COV-$($c.Num)", "Assertion evidence: $($f['AE'])", "Phase: $($phase[$f['Ph']])", "Basis: $b",
    "Scope: $(if ($f['Sc']) { $f['Sc'] } else { 'Core' })", "Design status: $($f['DS'])", "Readiness: $($f['Rd'])",
    "Automation rationale: $($f['AR'])")
  if ($isSmoke) { if (-not $f['SR']) { throw "Missing SR in $($c.Id)" }; $note += "Smoke rationale: $($f['SR'])" }
  if ($f['Q']) { $note += "Open Question(s): $($f['Q'])" }
  if ($f['X']) { $note += $f['X'] }
  $note += "Cleanup: $($f['CL'])"; $note += 'Execution: Not Run'
  $unres = ($b -eq 'Need Verification') -or (($er -join ' ') -match 'NEEDS CLARIFICATION')
  if ($unres) { $note += 'NEED VERIFICATION: do not treat as confirmed bug.' }
  [void]$script:rows.Add(@($c.Id, $c.Title, $c.T, $c.P, (Expand ($c.D -join "`n")), (Expand ($steps -join "`n")), (Expand ($er -join "`n")), '', $(if ($isSmoke) { '@smoke' } else { '' }), (Expand ($note -join "`n"))))
  $script:cur = $null
}
foreach ($l in $lines) {
  if ($l -match '^#(?!#)' -or -not $l.Trim()) { continue }
  if ($l -match '^(TOKEN|MACRO):') { continue }
  if ($l -match '^PREFIX:\s*(\S+)') { $prefix = $Matches[1]; continue }
  if ($l -match '^SPEC:\s*(.+)$') { $spec = $Matches[1].Trim(); continue }
  if ($l -match '^START:\s*(\d+)') { $n = [int]$Matches[1] - 1; continue }   # first case number (for add-on suites merged into an existing workbook)
  if ($l -match '^@@\s*(.+)$') { Flush; $grp = $Matches[1].Trim(); [void]$rows.Add(@($grp, '', '', '', '', '', '', '', '', '')); continue }
  if ($l -match '^##\s*(\w+)\s*\|\s*([\w-]+)\s*\|\s*(.+)$') {
    Flush; $n++
    $gname = ($grp -split ':')[0] -replace '^.*? - ', ''
    $cur = @{ Num = '{0:D3}' -f $n; Id = $prefix + ('{0:D3}' -f $n); P = $Matches[1]; T = $Matches[2]; Title = $Matches[3].Trim(); G = $gname; D = @(); S = @(); E = @(); F = @{} }
    continue
  }
  if (-not $cur) { continue }
  if ($l -match '^([RCIU]):\s*(.*)$') { $cur.D += $dataLbl[$Matches[1]] + $Matches[2]; continue }
  if ($l -match '^S:\s*(@.+)$') { $cur.S += Macro $Matches[1].Trim(); continue }
  if ($l -match '^S:\s*(.*)$') { $cur.S += $Matches[1]; continue }
  if ($l -match '^E:\s*(.*)$') { $cur.E += $Matches[1]; continue }
  if ($l -match '^(Src|AE|Ph|B|DS|Rd|AS|AR|SR|CL|Q|X|Sc):\s*(.*)$') { $cur.F[$Matches[1]] = $Matches[2]; continue }
  throw "Unparsed line: $l"
}
Flush

$hdr = @('Test Case ID', 'Test Case Name', 'Test Type', 'Priority', 'Test Data', 'Test Steps', 'Expected Result', 'Auto', 'Tag', 'Note')
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Add(); while ($wb.Worksheets.Count -gt 1) { $wb.Worksheets.Item($wb.Worksheets.Count).Delete() }
  $ws = $wb.Worksheets.Item(1); $ws.Name = 'Test Cases'
  $R = $rows.Count + 1
  $arr = New-Object 'object[,]' $R, 10
  for ($j = 0; $j -lt 10; $j++) { $arr[0, $j] = $hdr[$j] }
  for ($i = 0; $i -lt $rows.Count; $i++) { for ($j = 0; $j -lt 10; $j++) { $arr[($i + 1), $j] = [string]$rows[$i][$j] } }
  $rng = $ws.Range($ws.Cells(1, 1), $ws.Cells($R, 10)); $rng.NumberFormat = '@'; $rng.Value2 = $arr
  $rng.WrapText = $true; $rng.VerticalAlignment = -4160
  $h = $ws.Range('A1:J1'); $h.Font.Bold = $true; $h.Interior.Color = 0x7F3F1F; $h.Font.Color = 0xFFFFFF
  $widths = @(14, 45, 12, 10, 55, 60, 60, 8, 9, 70); for ($j = 0; $j -lt 10; $j++) { $ws.Columns.Item($j + 1).ColumnWidth = $widths[$j] }
  for ($i = 0; $i -lt $rows.Count; $i++) {
    if ($rows[$i][0] -notmatch '^TC-') {
      $gr = $ws.Range($ws.Cells($i + 2, 1), $ws.Cells($i + 2, 10)); $gr.Font.Bold = $true; $gr.Interior.Color = 0xF2E6DA
      $ws.Cells($i + 2, 1).WrapText = $false; $ws.Rows.Item($i + 2).RowHeight = 20
    }
  }
  [void]$ws.Range('A1:J1').AutoFilter()
  $ws.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.FreezePanes = $true
  if (Test-Path -LiteralPath $Out) { Remove-Item -LiteralPath $Out -Force }
  $wb.SaveAs($Out, 51); $wb.Close($false)
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
"Built $Out : cases=$n rows=$($rows.Count)"
