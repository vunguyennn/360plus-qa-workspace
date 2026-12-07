$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_OffUniqueRestore_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_CreateInputCleanup_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  $a='if a required control or input is unknown, stop and record Q-031 rather than guessing.'
  $b='if a required control or input is unknown, record Q-031 rather than guessing, cancel the unsaved creation and verify the form closed. If closure cannot be verified, record unresolved and stop without changing settings. Once closed, restore changed settings and known search only when safe, Save as needed, reload and reread each original value; record unresolved if restoration is unverified, then stop this case.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){ $id=[string]$s.Cells($i,1).Value2;$v=[string]$s.Cells($i,6).Value2;if($id -match '^TC-NAMCONV-05[2-5]$'){if(-not $v.Contains($a)){throw "Unexpected steps: $id"};$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}}
  if($n -ne 4){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
