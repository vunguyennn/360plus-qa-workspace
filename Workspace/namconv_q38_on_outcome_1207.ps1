$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38OffOutcome_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Q38OnOutcome_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
    $id=[string]$s.Cells($i,1).Value2; $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,6).Value2
    if($id -match '^TC-NAMCONV-(\d+)$' -and [int]$Matches[1] -ge 1440 -and $title -match 'Unique On on duplicate Move') {
      $lines=$v -split "`n"; $idx=-1; for($j=0;$j -lt $lines.Count;$j++){if($lines[$j] -like '4.*'){$idx=$j}}
      if($idx -lt 0 -or $lines[$idx] -notmatch 'skip.*active-bug') { throw "Unexpected steps: $id" }
      $lines[$idx]='4. Blur and record duplicate validation and Save availability. If an exact active bug covers this scenario, record SKIPPED_ACTIVE_BUG, cancel without Save and verify the wizard closed; if closure is unverified, record unresolved and stop without changing settings. Once closed, restore changed settings and known view safely by Save, reload and reread; record unresolved if restoration is unverified, then stop. Otherwise, if duplicate Save is enabled, preserve evidence and record server rejection and duplicate persistence as unverified; do not Save the duplicate. A disabled Save establishes UI blocking only. Enter a distinct unused name; if the authorized Move and Save are enabled, Save once and wait. If completion is uncertain, do not retry or assume failure; record the observed state, safely close the wizard if possible, reload and inspect subject and reference by recorded IDs and scope. If closure, outcome or identity cannot be established, record unresolved and stop without changing records or restoring settings. Otherwise reload and compare both IDs. If the unique Save is unavailable, record the blocker, cancel without Save and verify closure before inspecting both records; if closure cannot be verified, record unresolved and stop without changing settings.'
      $s.Cells($i,6).Value2=$lines -join "`n"; $n++
    }
  }
  if($n -ne 26) { throw "Unexpected count: $n" }; $w.Save(); $w.Close($false); "changed=$n"
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
