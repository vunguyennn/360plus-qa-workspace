$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_CreateInputCleanup_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_056CreateOutcome_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst);$s=$w.Worksheets.Item(1);$n=0
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++){if([string]$s.Cells($i,1).Value2 -eq 'TC-NAMCONV-056'){
    $v=[string]$s.Cells($i,6).Value2
    $a='4. Create a Point of Interest with the same name in the approved Project; record its ID. If required inputs are unknown, stop and record Q-031.'
    $b='4. Open authorized Point of Interest creation in the approved Project and prepare the same name. If required inputs are unknown, record Q-031, cancel without saving and verify the form closed; if closure is unverified, record unresolved and stop without changing settings. Once closed, verify it is safe to restore changed settings and known view; Save as needed, reload and reread, record unresolved if unverified, then stop. Otherwise Create once and record its ID. If completion or identity is uncertain, do not retry or assume failure; safely close the form if possible and inspect actual records in the approved Project. If form closure or outcome cannot be established, or a created subject cannot be identified, record unresolved and stop without changing records or restoring settings. If no subject was created and that outcome is verified, record the blocker, restore settings and known view only when safe, Save as needed, reload and reread, record unresolved if unverified, and stop.'
    if(-not $v.Contains($a)){throw 'Unexpected TC-056 steps'};$s.Cells($i,6).Value2=$v.Replace($a,$b);$n++
  }}
  if($n -ne 1){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
}finally{$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
