$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_ShortMoveOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_ShortDuplicateCancel_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  $a='Enter the reference device name, move focus away and record validation text and Save availability.'
  $b='Before entering the duplicate, check current exact active-bug exclusions. If the scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel without Save and verify wizard closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, restore settings and known view only when safe, Save as needed, reload and reread, record unresolved if unverified, and stop this case. Otherwise enter the reference device name, move focus away and record validation text and Save availability.'
  $c='Cancel without saving; record whether a blocking validation was actually observed.'
  $d='Cancel without saving and verify the wizard closed; if closure is unverified, record unresolved and stop without changing settings. Record whether a blocking validation was actually observed.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){if(-not $v.Contains($c)){throw "Unexpected cancellation at row $i"};$s.Cells($i,6).Value2=$v.Replace($a,$b).Replace($c,$d);$n++}}
  if($n -ne 5){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
