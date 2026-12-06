$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_BulkDisabledCancel_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_TargetPositions_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
 $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
 for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
  $expected=[string]$s.Cells($i,7).Value2
  if(-not $expected.Contains('With Target None configured as Part 1, 2 or 3')) { continue }
  $v=[string]$s.Cells($i,6).Value2
  $v=[regex]::Replace($v,'(?s)2\. .*?(?=\r?\n3\.)','2. Check exact active bug exclusions and actual Part availability. For each configuration Target / Model / Project/Subsite, Project/Subsite / Target / Model, and Project/Subsite / Model / Target, separately set Rename On and the Parts, Save, reload and reread; verify both populated values are available. If configuration or safe restoration is unavailable, record BLOCKED under Q-036 before proceeding.')
  $v=[regex]::Replace($v,'(?s)(3\. .*?)(?=\r?\n4\.)', '$1 For each configuration, select the destination, verify Target None and record the generated name and separators. Cancel the wizard without Save before changing Parts; repeat the setup and preview for all three positions. If an entry is unavailable, record its Q-028/Q-029 blocker where applicable, safely restore changed settings and known view with Save/reload/reread, record unresolved if restoration cannot be verified, and stop.')
  $v=[regex]::Replace($v,'(?s)4\. .*?(?=\r?\n5\.)','4. For an authorized persistence check only, reopen the same entry and select the destination again. Only if safe, permitted and enabled, Save once, reload and inspect the original subject ID and persisted name; otherwise cancel without Save and record the actual blocker. Q-036 remains open for persistence and intended behavior.')
  $s.Cells($i,6).Value2=$v; $n++
 }
 if($n -ne 13){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
} finally {$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
