$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveUnknownOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MoveArchiveObservation_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
 $a='Reload and locate the destination Active record; record its ID and compare it with the original subject ID.'
 $b='Reload and identify the actual subject and scope. If a destination Active record exists, record its ID and compare it with the original subject ID; otherwise record the observed state without claiming a successful Move.'
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$v=[string]$s.Cells($i,6).Value2;if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}}
 if($n -ne 48){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
