$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_EditSaveOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_MapRestoreFailure_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application;$x.Visible=$false;$x.DisplayAlerts=$false
try{$w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){$id=[string]$s.Cells($i,1).Value2;$v=[string]$s.Cells($i,6).Value2
    if($id -eq 'TC-NAMCONV-056'){$a='record any failure as unresolved.';$b='if the rename, Save, reload or reread fails or the collision cannot be verified removed, record unresolved and stop without restoring the originally On switch.';if(-not $v.Contains($a)){throw "Unexpected $id"};$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}
    elseif($id -match '^TC-NAMCONV-0(5[7-9]|60)$'){$a='if restoration fails, record the unresolved state.';$b='if restoration, Save, reload or reread fails or the original unique subject name cannot be verified by ID, record unresolved and stop without restoring settings.';if(-not $v.Contains($a)){throw "Unexpected $id"};$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}
  };if($n -ne 5){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
