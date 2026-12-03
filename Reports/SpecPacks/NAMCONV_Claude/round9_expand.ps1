$ErrorActionPreference='Stop'
$base='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Round8.xlsx'
$out='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_Round9.xlsx'
Copy-Item $base $out -Force
$xl=New-Object -ComObject Excel.Application; $xl.Visible=$false; $xl.DisplayAlerts=$false
try {
 $wb=$xl.Workbooks.Open($out); $ws=$wb.Worksheets.Item('Test Cases'); $last=$ws.UsedRange.Rows.Count
 $ids=@{}; for($i=2;$i -le $last;$i++){ $v=[string]$ws.Cells.Item($i,1).Value2; if($v -match '^TC-NAMCONV-(1441|1442|1445|1446|1447|1448|1449|1450|1451|1452|1453)$'){$ids[$matches[1]]=$i} }
 if($ids.Count -ne 11){throw 'Missing baseline cases'}
 $n=1454; $count=0
 foreach($loc in @('Manage > Devices','Main Map','Dashboard Device Tracker')) { foreach($type in @('Camera','Smartphone','Smartwatch','Tracker')) { foreach($seed in @('1441','1442','1445','1446','1447','1448','1449','1450','1451','1452','1453')) {
 $n++; $last++; $src=$ids[$seed]; $ws.Range("A${src}:J${src}").Copy($ws.Range("A${last}:J${last}")); $newid=('TC-NAMCONV-{0:000}' -f $n); $ws.Cells.Item($last,1).Value2=$newid
 $ws.Cells.Item($last,2).Value2=([string]$ws.Cells.Item($last,2).Value2)+" - $loc - $type"
 $td=[string]$ws.Cells.Item($last,5).Value2; $ws.Cells.Item($last,5).Value2=$td.Replace('360 Plus workspace and synthetic AI_QA_TEST_ fixtures as described in the steps.',"$type; AI_QA_TEST_NAMMOVE_${type}_A and AI_QA_TEST_NAMMOVE_${type}_B; destination project prepared for $loc.")
 $steps=[string]$ws.Cells.Item($last,6).Value2
 if($seed -eq '1446'){$steps=$steps.Replace('Model and a populated Model Part','Model and a populated Project/Subsite Part')}
 $steps=$steps.Replace('synthetic devices',"synthetic $type devices").Replace('synthetic device',"synthetic $type device").Replace('two synthetic devices',"two synthetic $type devices")
 if($loc -eq 'Manage > Devices'){$route='Manage > Devices'} elseif($loc -eq 'Main Map'){$route='Main Map > device > Manage Device > Access'} else {$route='Dashboard > Device Tracker > Actions'}
 $steps=$steps.Replace('From Manage > Devices open Bulk Move',"From $route, check whether Bulk Move is available and open it if available").Replace('Open single Move,',"From $route, open single Move if available,").Replace('Open Move to a valid destination',"From $route, open Move if available and select a valid destination")
 $ws.Cells.Item($last,6).Value2=$steps
 $note=[string]$ws.Cells.Item($last,10).Value2; $note=$note.Replace("COV-$seed",("COV-$n")); $mark='Execution: Not Run'; $scope="Entry and fixture availability: $loc / $type must be verified; if unavailable, record NOT TESTED. Existing probe evidence is limited to Camera in Manage; do not assume it applies to other types or entry points.`n"
 $note=$note.Replace($mark,$scope+$mark); $ws.Cells.Item($last,10).Value2=$note
 $count++
 } } }
 $wb.Save(); $wb.Close($false); "added=$count lastid=$n"
} finally {$xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl)}


