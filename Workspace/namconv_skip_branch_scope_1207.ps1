$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38EntryCleanup_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_SkipBranchScope_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  $a='If the exact scenario is covered by an active bug, record SKIPPED_ACTIVE_BUG, cancel the Move wizard without Save and verify it closed; if closure cannot be verified, record unresolved and stop without changing settings. Once closure is verified, restore changed settings and known view safely with Save, reload and reread; if restoration cannot be verified record unresolved, then stop this case; otherwise record the actual validation and whether Save is disabled.'
  $b='If the exact scenario is covered by an active bug, record SKIPPED_ACTIVE_BUG and cancel the Move wizard without Save. In that skip branch, verify it closed; if closure cannot be verified, record unresolved and stop without changing settings. Once closure is verified, restore changed settings and known view safely with Save, reload and reread; record unresolved if restoration cannot be verified. Stop this case after the skip cleanup. If the scenario is not covered by an active bug, record the actual validation and whether Save is disabled.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) { $v=[string]$s.Cells($i,6).Value2; if($v.Contains($a)) { $s.Cells($i,6).Value2=$v.Replace($a,$b); $n++ } }
  if($n -ne 24) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
