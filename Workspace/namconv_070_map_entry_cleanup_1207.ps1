$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MapRestoreFailure_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MapEntryCleanup_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  $a='record BLOCKED pending Q-028 rather than substituting another entry.'
  $b='record BLOCKED pending Q-028 rather than substituting another entry. In this unavailable-entry branch, restore changed settings and known view state only when safe; Save as needed, reload and reread each original value, record unresolved if restoration is unverified, then stop this case.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}}
  if($n -ne 12){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
