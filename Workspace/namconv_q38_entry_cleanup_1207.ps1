$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38OnOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38EntryCleanup_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
    $id=[string]$s.Cells($i,1).Value2; $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,6).Value2
    if($id -match '^TC-NAMCONV-(\d+)$' -and [int]$Matches[1] -ge 1440 -and $title -match 'Unique (On|Off) on duplicate Move') {
      foreach($q in @('Q-028','Q-029')) {
        $a="if unavailable record BLOCKED under $q."
        $b="if unavailable record BLOCKED under $q; restore changed settings and known view only when safe, Save, reload and reread each restored value, record unresolved if unverified, then stop this case."
        if($v.Contains($a)){$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++}
      }
    }
  }
  if($n -ne 32) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
