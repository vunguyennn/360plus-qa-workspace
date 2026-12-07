$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_SkipVerifyClosed_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38UniqueSafety_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
    $id=[string]$s.Cells($i,1).Value2; $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,6).Value2
    if($id -match '^TC-NAMCONV-(\d+)$' -and [int]$Matches[1] -ge 1440 -and $title -match 'Unique On on duplicate Move') {
      if(-not $v.Contains('2. Set Rename ')) { throw "Unexpected steps: $id" }
      $guard='2. If Unique Device was originally Off, verify enabling it and restoring the original state are safe in the approved workspace; otherwise record BLOCKED before saving any setting. Set Rename '
      $s.Cells($i,6).Value2=$v.Replace('2. Set Rename ',$guard); $n++
    }
  }
  if($n -ne 26) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
