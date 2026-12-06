$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveArchiveObservation_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkManageCancel_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$id=[string]$s.Cells($i,1).Value2;if($id -notin @('TC-NAMCONV-1441','TC-NAMCONV-1442')){continue};$v=[string]$s.Cells($i,6).Value2
 $a='If Save is disabled, record BLOCKED and the observed state';$b='If Save is disabled, record BLOCKED and the observed state, cancel the Bulk Move wizard without Save and verify it closed before restoring settings; if closure cannot be verified, record unresolved and stop without changing settings'
 if(-not $v.Contains($a)){throw "Missing branch $id"};$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}
 if($n -ne 2){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
