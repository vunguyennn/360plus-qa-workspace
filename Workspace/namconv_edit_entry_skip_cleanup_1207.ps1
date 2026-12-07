$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_056CreateOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_EditEntryCleanup_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  $a='If this entry or control is unavailable, stop and record Q-031.'
  $b='If this entry or control is unavailable, record Q-031; if an unsaved edit form is open, cancel without Save and verify closure. If closure cannot be established, record unresolved and stop without changing settings. Once any form is closed, restore changed settings and known search only when safe, Save as needed, reload and reread, record unresolved if unverified, then stop.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){ $id=[string]$s.Cells($i,1).Value2;$v=[string]$s.Cells($i,6).Value2;if($id -match '^TC-NAMCONV-0(5[7-9]|60)$'){
    if(-not $v.Contains($a) -or -not $v.Contains('4. Open the prepared ')){throw "Unexpected steps: $id"}
    $v=$v.Replace('4. Open the prepared ','4. Before entering any duplicate name, recheck the exact active-bug exclusion. If the scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, restore changed settings and known search only when safe, Save as needed, reload and reread, record unresolved if unverified, then stop. Otherwise open the prepared ').Replace($a,$b)
    $s.Cells($i,6).Value2=$v;$n++
  }}
  if($n -ne 4){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
