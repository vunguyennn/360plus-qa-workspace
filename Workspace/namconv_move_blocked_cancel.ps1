$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_TargetLoopCleanup_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveBlockedCancel_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 $a='When allowed and enabled, Save the Move and wait for completion; otherwise record the actual blocker without claiming persistence.'
 $b='When allowed and enabled, Save the Move and wait for completion. Otherwise record the actual blocker without claiming persistence, cancel the wizard without Save and verify it closed before continuing to inspect the actual records and restore settings. If closure cannot be verified, record unresolved and stop without changing settings.'
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){ $v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++} }
 if($n -ne 96){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
