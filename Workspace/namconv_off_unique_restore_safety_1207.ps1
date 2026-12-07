$src='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_NoArchiveQScope_Partial.xlsx'
$dst='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_OffUniqueRestore_Partial.xlsx'
Copy-Item -LiteralPath $src -Destination $dst
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
try {
  $w=$x.Workbooks.Open($dst); $s=$w.Worksheets.Item(1); $n=0
  $a='Set Require Unique Device Names Off and Rename Device When Moved Off as separate saves if needed;'
  $b='If Unique Device was originally On, verify before changing settings that restoring it to On after the planned Move can be done safely; otherwise record BLOCKED before saving any setting. Set Require Unique Device Names Off and Rename Device When Moved Off as separate saves if needed;'
  $c='Restore any changed settings and known view state; Save as needed, reload and reread each original value.'
  $d='Before restoring an originally On Unique Device switch, verify the actual subject and reference by recorded identity and scope and confirm that restoring On is safe; if identity or safety cannot be established, record unresolved and stop without restoring that switch. Restore any changed settings and known view state only when safe; Save as needed, reload and reread each original value.'
  for($i=2;$i -le $s.UsedRange.Rows.Count;$i++) {
    $id=[string]$s.Cells($i,1).Value2; $title=[string]$s.Cells($i,2).Value2; $v=[string]$s.Cells($i,6).Value2
    if($id -match '^TC-NAMCONV-(\d+)$' -and [int]$Matches[1] -ge 203 -and [int]$Matches[1] -le 298 -and $title -match 'Unique Off unique') {
      if(-not $v.Contains($a) -or -not $v.Contains($c)){throw "Unexpected steps: $id"}; $s.Cells($i,6).Value2=$v.Replace($a,$b).Replace($c,$d);$n++
    }
  }
  if($n -ne 24){throw "Unexpected count: $n"};$w.Save();$w.Close($false);"changed=$n"
} finally {$x.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)}
