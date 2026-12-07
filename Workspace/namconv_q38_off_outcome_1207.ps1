$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38UniqueSafety_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38OffOutcome_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
    $id=[string]$s.Cells($i,1).Value2; $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,6).Value2
    if($id -match '^TC-NAMCONV-(\d+)$' -and [int]$Matches[1] -ge 1440 -and $title -match 'Unique Off on duplicate Move') {
      $lines=$v -split "`n"; $idx=-1; for($j=0;$j -lt $lines.Count;$j++){if($lines[$j] -like '4. If permitted and Save*'){$idx=$j}}
      if($idx -lt 0) { throw "Unexpected steps: $id" }
      $lines[$idx]='4. If the Move is permitted and Save is enabled, Save once and wait. If completion is uncertain, do not retry or assume failure; record the observed state, safely close the wizard if possible, reload and inspect the subject and reference by recorded IDs and scope. If closure, outcome or identity cannot be established, record unresolved and stop without changing records or restoring settings. Otherwise reload and compare the subject and reference IDs and names. If Move is not permitted or Save is disabled, record the actual blocker, cancel the wizard without Save and verify it closed; if closure cannot be verified, record unresolved and stop without changing settings. Then inspect actual records before cleanup.'
      $s.Cells($i,6).Value2=$lines -join "`n"; $n++
    }
  }
  if($n -ne 26) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
