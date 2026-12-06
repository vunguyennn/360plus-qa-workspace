$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveBlockedCancel_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveUnknownOutcome_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 $a='When allowed and enabled, Save the Move and wait for completion. Otherwise record the actual blocker'
 $b='When allowed and enabled, Save the Move and wait for completion. If completion is uncertain, do not retry Save or assume it failed; record the observed state, safely close the wizard if possible, reload and inspect the actual subject and reference by recorded IDs and scope, including any identifiable archive result. If closure, outcome or identity cannot be established, record unresolved and stop without restoring settings or changing records. If Move is not allowed or Save is disabled, record the actual blocker'
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){ $v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++} }
 if($n -ne 96){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
