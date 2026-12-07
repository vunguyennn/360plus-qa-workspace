$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_SkipBranchScope_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_NoArchiveQScope_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  $a='confirm entry-point availability and, for archive, the expected Archived record naming.'
  $b='confirm entry-point availability.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) { $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,7).Value2; if($title -match 'without archive' -and $v.Contains($a)) { $s.Cells($i,7).Value2=$v.Replace($a,$b); $n++ } }
  if($n -ne 32) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
