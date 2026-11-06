# make_tc_xlsx.ps1 - build a team-style test case workbook from a plain data file (Excel COM, no Python needed).
#   powershell -NoProfile -ExecutionPolicy Bypass -File make_tc_xlsx.ps1 -Data <file.txt>
# Data file lines:
#   @META Out=<xlsx path> | Prefix=<ID prefix> | Title=<text> | Summary=<text> | Legend=<text, repeatable>
#   @PRE KEY=<steps with ~ separators; may reference {OTHER}>
#   #SHEET <sheet name>
#   Priority|Test Type|Test Case Name|Test Data|Test Steps (~)|Expected Results (~)|Source|Automation Suitability|Note
#   @OQ ID|Area|Question|Source        @TD Fixture|Purpose|Notes
param([Parameter(Mandatory = $true)][string]$Data)
# IDs follow the order of case lines in the data file: append new cases at the END of the file so existing IDs never change.
$script:seq = 0
# IDs follow the order of case lines in the data file (append new cases at the end of the file to keep existing IDs stable).
$script:seq = 0
$meta = @{ Legend = New-Object System.Collections.Generic.List[string] }; $P = @{}
$sheets = [ordered]@{}; $cur = $null; $oq = New-Object System.Collections.Generic.List[object]; $td = New-Object System.Collections.Generic.List[object]
foreach ($line in [IO.File]::ReadAllLines($Data, [Text.Encoding]::UTF8)) {
  if (-not $line.Trim() -or $line.StartsWith('//')) { continue }
  if ($line -match '^@META (\w+)=(.*)$') { if ($Matches[1] -eq 'Legend') { $meta.Legend.Add($Matches[2]) } else { $meta[$Matches[1]] = $Matches[2] }; continue }
  if ($line -match '^@PRE (\w+)=(.*)$') { $P[$Matches[1]] = $Matches[2]; continue }
  if ($line -match '^@OQ (.*)$') { $oq.Add($Matches[1].Split('|')); continue }
  if ($line -match '^@TD (.*)$') { $td.Add($Matches[1].Split('|')); continue }
  if ($line -match '^#SHEET (.+)$') { $cur = $Matches[1].Trim(); if (-not $sheets.Contains($cur)) { $sheets[$cur] = New-Object System.Collections.Generic.List[object] }; continue }
  $f = $line.Split('|'); if ($f.Count -ne 9) { throw "Bad case line (fields=$($f.Count)): $line" }
  if (-not $cur) { throw 'Case before #SHEET' }
  $script:seq++; $sheets[$cur].Add(@($f + @($script:seq)))
}
function Expand([string]$s) { for ($k = 0; $k -lt 6; $k++) { foreach ($key in $P.Keys) { $s = $s.Replace('{' + $key + '}', $P[$key]) } }; if ($s -match '\{[A-Z]+\}') { throw "Unknown placeholder in: $s" }; return $s }
function Num([string]$s) { if (-not $s) { return '' }; $i = 0; return (($s -split '~' | Where-Object { $_.Trim() } | ForEach-Object { $i++; "$i. $($_.Trim())" }) -join "`n") }
$hdr = @('Test Case ID', 'Test Case Name', 'Priority', 'Test Type', 'Test Data', 'Test Steps', 'Expected Results', 'Source', 'Automation Suitability', 'Auto', 'Note')
$blue = 0x8B4513
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Add()
  while ($wb.Worksheets.Count -lt ($sheets.Count + 3)) { [void]$wb.Worksheets.Add([Type]::Missing, $wb.Worksheets.Item($wb.Worksheets.Count)) }
  $n = 0; $si = 2
  foreach ($name in $sheets.Keys) {
    $ws = $wb.Worksheets.Item($si); $ws.Name = $name; $si++
    $rows = $sheets[$name]
    $arr = New-Object 'object[,]' ($rows.Count + 1), $hdr.Count
    for ($j = 0; $j -lt $hdr.Count; $j++) { $arr[0, $j] = $hdr[$j] }
    for ($i = 0; $i -lt $rows.Count; $i++) {
      $n++; $f = $rows[$i]
      $arr[($i + 1), 0] = ('{0}-{1:000}' -f $meta.Prefix, [int]$f[9])
      $arr[($i + 1), 1] = $f[2]; $arr[($i + 1), 2] = $f[0]; $arr[($i + 1), 3] = $f[1]; $arr[($i + 1), 4] = $f[3]
      $arr[($i + 1), 5] = (Num (Expand $f[4])); $arr[($i + 1), 6] = (Num $f[5]); $arr[($i + 1), 7] = $f[6]; $arr[($i + 1), 8] = $f[7]; $arr[($i + 1), 9] = ''; $arr[($i + 1), 10] = $f[8]
    }
    $rng = $ws.Range($ws.Cells(1, 1), $ws.Cells($rows.Count + 1, $hdr.Count)); $rng.Value2 = $arr
    $rng.Font.Name = 'Arial'; $rng.Font.Size = 10; $rng.WrapText = $true; $rng.VerticalAlignment = -4160
    $h = $ws.Range($ws.Cells(1, 1), $ws.Cells(1, $hdr.Count)); $h.Font.Bold = $true; $h.Interior.Color = $blue; $h.Font.Color = 0xFFFFFF
    $widths = @(30, 48, 10, 13, 34, 70, 60, 22, 13, 8, 38); for ($j = 0; $j -lt $widths.Count; $j++) { $ws.Columns.Item($j + 1).ColumnWidth = $widths[$j] }
    $ws.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.FreezePanes = $true
    [void]$rng.AutoFilter(); $rng.Borders.LineStyle = 1; $rng.Borders.Color = 0xBFBFBF
  }
  $ws = $wb.Worksheets.Item(1); $ws.Name = 'Summary'
  $ws.Cells(1, 1).Value2 = $meta.Title; $ws.Cells(2, 1).Value2 = $meta.Summary
  $hdr2 = @('Sheet', 'Total', 'Critical', 'High', 'Medium', 'Low', 'Automation Yes', 'Automation Partial')
  for ($j = 0; $j -lt $hdr2.Count; $j++) { $ws.Cells(4, $j + 1).Value2 = $hdr2[$j] }
  $r = 5
  foreach ($name in $sheets.Keys) {
    $q = "'" + $name.Replace("'", "''") + "'"
    $ws.Cells($r, 1).Value2 = $name; $ws.Cells($r, 2).Formula = "=COUNTA($q!A:A)-1"
    $c = 3; foreach ($p in 'Critical', 'High', 'Medium', 'Low') { $ws.Cells($r, $c).Formula = "=COUNTIF($q!C:C,""$p"")"; $c++ }
    $ws.Cells($r, 7).Formula = "=COUNTIF($q!I:I,""Yes"")"; $ws.Cells($r, 8).Formula = "=COUNTIF($q!I:I,""Partial"")"; $r++
  }
  $ws.Cells($r, 1).Value2 = 'TOTAL'; for ($c = 2; $c -le 8; $c++) { $col = [char](64 + $c); $ws.Cells($r, $c).Formula = "=SUM($($col)5:$($col)$($r - 1))" }
  $ws.Range('A4:H4').Font.Bold = $true; $ws.Range("A$($r):H$($r)").Font.Bold = $true; $ws.Range('A1').Font.Bold = $true; $ws.Range('A1').Font.Size = 12
  $ws.Range('A4:H4').Interior.Color = $blue; $ws.Range('A4:H4').Font.Color = 0xFFFFFF
  $ws.UsedRange.Font.Name = 'Arial'; $ws.Columns.Item(1).ColumnWidth = 30; for ($c = 2; $c -le 8; $c++) { $ws.Columns.Item($c).ColumnWidth = 14 }
  $ws.Range('A2:H2').Merge(); $ws.Range('A2').WrapText = $true; $ws.Rows.Item(2).RowHeight = 78
  $lr = $r + 2; foreach ($t in $meta.Legend) { $ws.Cells($lr, 1).Value2 = $t; $ws.Range("A$($lr):H$($lr)").Merge(); $ws.Range("A$lr").WrapText = $true; $ws.Rows.Item($lr).RowHeight = 30; $ws.Range("A$lr").Font.Name = 'Arial'; $lr++ }
  $ws = $wb.Worksheets.Item($sheets.Count + 2); $ws.Name = 'Test Data'
  $ws.Cells(1, 1).Value2 = 'Fixture'; $ws.Cells(1, 2).Value2 = 'Purpose'; $ws.Cells(1, 3).Value2 = 'Notes'
  for ($i = 0; $i -lt $td.Count; $i++) { for ($j = 0; $j -lt 3; $j++) { $ws.Cells($i + 2, $j + 1).Value2 = $td[$i][$j] } }
  $ws.Range('A1:C1').Font.Bold = $true; $ws.Range('A1:C1').Interior.Color = $blue; $ws.Range('A1:C1').Font.Color = 0xFFFFFF
  $ws.UsedRange.Font.Name = 'Arial'; $ws.UsedRange.WrapText = $true; $ws.Columns.Item(1).ColumnWidth = 40; $ws.Columns.Item(2).ColumnWidth = 70; $ws.Columns.Item(3).ColumnWidth = 50
  $ws = $wb.Worksheets.Item($sheets.Count + 3); $ws.Name = 'Open Questions'
  $oh = @('ID', 'Area', 'Question for BA', 'Source', 'Answer', 'Status'); for ($j = 0; $j -lt $oh.Count; $j++) { $ws.Cells(1, $j + 1).Value2 = $oh[$j] }
  for ($i = 0; $i -lt $oq.Count; $i++) { for ($j = 0; $j -lt 4; $j++) { $ws.Cells($i + 2, $j + 1).Value2 = $oq[$i][$j] }; $ws.Cells($i + 2, 6).Value2 = 'OPEN' }
  $ws.Range('A1:F1').Font.Bold = $true; $ws.Range('A1:F1').Interior.Color = $blue; $ws.Range('A1:F1').Font.Color = 0xFFFFFF
  $ws.UsedRange.Font.Name = 'Arial'; $ws.UsedRange.WrapText = $true
  foreach ($c in @(@(1, 8), @(2, 24), @(3, 80), @(4, 22), @(5, 40), @(6, 10))) { $ws.Columns.Item($c[0]).ColumnWidth = $c[1] }
  $wb.Worksheets.Item(1).Activate(); $xl.Calculate()
  $sum = $wb.Worksheets.Item('Summary'); $errs = 0; $vals = @()
  for ($rr = 5; $rr -le $r; $rr++) { for ($cc = 2; $cc -le 8; $cc++) { $v = $sum.Cells($rr, $cc).Value2; if ($null -eq $v -or ($v -is [int] -and $v -lt -2000000000)) { $errs++ } }; $vals += "{0}: {1} (C {2} H {3} M {4} L {5})" -f $sum.Cells($rr, 1).Value2, $sum.Cells($rr, 2).Value2, $sum.Cells($rr, 3).Value2, $sum.Cells($rr, 4).Value2, $sum.Cells($rr, 5).Value2, $sum.Cells($rr, 6).Value2 }
  if (Test-Path $meta.Out) { Remove-Item $meta.Out -Force }
  $wb.SaveAs($meta.Out, 51); $wb.Close($false)
  "Saved $($meta.Out); cases $n; formula errors $errs"; $vals
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
