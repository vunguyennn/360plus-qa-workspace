$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkUnknown_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkGeneralUnknown_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  $a='Otherwise Save, wait for completion, reload and inspect each original ID and destination name.'
  $b='If Save is enabled and the Move is authorized, Save once and wait. If completion is uncertain, do not retry or assume failure; record the observed state, safely close the wizard if possible, reload and inspect each selected record by its recorded ID and actual scope. If closure, any outcome or identity cannot be established, record unresolved and stop without changing records or restoring settings. Otherwise reload and inspect each original ID and destination name.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) { $v=[string]$s.Cells($i,6).Value2; if($v.Contains($a)) { $s.Cells($i,6).Value2=$v.Replace($a,$b); $n++ } }
  if($n -ne 2) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
