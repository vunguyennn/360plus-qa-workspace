$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_TargetPositions_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_TargetLoopCleanup_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try {
 $w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){
  if(-not ([string]$s.Cells($i,7).Value2).Contains('With Target None configured as Part 1, 2 or 3')){continue}
  $v=[string]$s.Cells($i,6).Value2
  $a='For each configuration Target / Model / Project/Subsite, Project/Subsite / Target / Model, and Project/Subsite / Model / Target, separately set Rename On and the Parts, Save, reload and reread; verify both populated values are available. If configuration or safe restoration is unavailable, record BLOCKED under Q-036 before proceeding.'
  $b='Before any setting change, verify restoring the original settings is safe; if not, record BLOCKED under Q-036 and stop. For each configuration in turn (Target / Model / Project/Subsite, Project/Subsite / Target / Model, then Project/Subsite / Model / Target), set Rename On and the Parts, Save, reload and reread; verify both populated values are available, then perform step 3 before starting the next configuration. If setup or verification fails, record BLOCKED and restore changed settings and known view only when safe; Save, reload and reread, record unresolved if restoration cannot be verified, then stop.'
  if(-not $v.Contains($a)){throw "Missing setup at row $i"};$v=$v.Replace($a,$b)
  $a='Cancel the wizard without Save before changing Parts; repeat the setup and preview for all three positions.'
  $b='Cancel the wizard without Save and verify it closed before changing Parts; repeat steps 2 and 3 for all three positions. If cancellation or closure cannot be verified, record unresolved and stop without changing settings.'
  if(-not $v.Contains($a)){throw "Missing cancellation at row $i"};$v=$v.Replace($a,$b)
  $s.Cells($i,6).Value2=$v;$n++
 }
 if($n -ne 13){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
