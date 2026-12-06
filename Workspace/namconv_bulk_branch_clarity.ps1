$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkManageCancel_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkBranchClarity_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 $a='If Save is disabled, record BLOCKED and the observed state without assuming cause; cancel the Bulk Move wizard without Save before restoring settings. If the wizard cannot be closed safely, record unresolved and stop. Otherwise Save, wait, reload and compare each original ID, destination and name.'
 $b='If Save is disabled, record BLOCKED and the observed state without assuming cause; cancel the Bulk Move wizard without Save and verify it closed before restoring settings. If closure cannot be verified, record unresolved and stop. In the separate branch where Save was enabled and the Move is authorized, Save once, wait, reload and compare each original ID, destination and name.'
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}}
 if($n -ne 24){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
