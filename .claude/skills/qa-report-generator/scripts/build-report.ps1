param(
  [Parameter(Mandatory=$true)][string]$InputJson,
  [string]$OutDir
)
# Builds an .xlsx (Excel COM) and optional .md from one results.json, then verifies the output.
$ErrorActionPreference = 'Stop'
$cfg = Get-Content -LiteralPath $InputJson -Raw -Encoding UTF8 | ConvertFrom-Json
if(-not $OutDir){ $OutDir = if($cfg.outDir){ $cfg.outDir } else { Split-Path -Parent (Resolve-Path -LiteralPath $InputJson) } }
New-Item -ItemType Directory -Force $OutDir | Out-Null
$xlsxPath = Join-Path $OutDir $cfg.xlsxName
$xl = $null; $wb = $null
try {
  $xl = New-Object -ComObject Excel.Application
  $xl.Visible = $false; $xl.DisplayAlerts = $false
  $wb = $xl.Workbooks.Add()
  $i = 0
  foreach($sh in $cfg.sheets){
    $i++
    if($i -gt $wb.Worksheets.Count){ $null = $wb.Worksheets.Add([System.Reflection.Missing]::Value, $wb.Worksheets.Item($wb.Worksheets.Count)) }
    $ws = $wb.Worksheets.Item($i)
    $name = [string]$sh.name; if($name.Length -gt 31){ $name = $name.Substring(0,31) }
    $ws.Name = $name
    $r = 1
    foreach($row in $sh.rows){
      $c = 1
      foreach($v in @($row)){ $ws.Cells.Item($r,$c).Value2 = [string]$v; $c++ }
      $r++
    }
    $ws.Rows.Item(1).Font.Bold = $true
    $ws.Columns.ColumnWidth = 36
    $ws.Cells.WrapText = $true
    $ws.Cells.VerticalAlignment = -4160
  }
  $wb.SaveAs($xlsxPath, 51)
} finally {
  if($wb){ $wb.Close($false) }
  if($xl){ $xl.Quit(); [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
}
if($cfg.mdName -and $cfg.markdown){ Set-Content -LiteralPath (Join-Path $OutDir $cfg.mdName) -Value ([string]$cfg.markdown) -Encoding UTF8 }

# ---- verification ----
"== Files =="
foreach($f in @($cfg.xlsxName, $cfg.mdName)){ if($f){ $p = Join-Path $OutDir $f; "{0}  exists={1}  bytes={2}" -f $p,(Test-Path $p),$(if(Test-Path $p){(Get-Item $p).Length}else{0}) } }
$xl2 = New-Object -ComObject Excel.Application; $xl2.Visible=$false; $xl2.DisplayAlerts=$false
try {
  $wb2 = $xl2.Workbooks.Open($xlsxPath, 0, $true)
  "== Sheets =="
  foreach($ws in $wb2.Worksheets){ "{0}: {1} rows x {2} cols" -f $ws.Name,$ws.UsedRange.Rows.Count,$ws.UsedRange.Columns.Count }
  "== Status counts (sheets with a Status column) =="
  foreach($ws in $wb2.Worksheets){
    $cols = $ws.UsedRange.Columns.Count; $rows = $ws.UsedRange.Rows.Count
    $sc = 0; for($c=1;$c -le $cols;$c++){ if($ws.Cells.Item(1,$c).Text -eq 'Status'){ $sc = $c } }
    if($sc){
      $cnt = @{}; for($r=2;$r -le $rows;$r++){ $t = $ws.Cells.Item($r,$sc).Text; if($t){ $cnt[$t] = 1 + [int]$cnt[$t] } }
      "{0}: {1}  (total {2})" -f $ws.Name, (($cnt.GetEnumerator() | Sort-Object Name | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join ', '), (($cnt.Values | Measure-Object -Sum).Sum)
    }
    $ec = 0; for($c=1;$c -le $cols;$c++){ if($ws.Cells.Item(1,$c).Text -eq 'Evidence'){ $ec = $c } }
    if($ec){
      for($r=2;$r -le $rows;$r++){ $e = $ws.Cells.Item($r,$ec).Text; if($e -and $e -notmatch '^(n/a|-)$'){ foreach($part in ($e -split '[;,]\s*')){ $pp = $part.Trim(); if($pp -match '\.(png|jpe?g|gif)$'){ $full = if([IO.Path]::IsPathRooted($pp)){$pp}else{ Join-Path $OutDir $pp }; if(-not (Test-Path -LiteralPath $full) -and -not (Test-Path -LiteralPath (Join-Path (Join-Path $OutDir 'Evidence') $pp))){ "MISSING EVIDENCE (sheet {0} row {1}): {2}" -f $ws.Name,$r,$pp } } } } }
    }
  }
  $wb2.Close($false)
} finally { $xl2.Quit(); [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($xl2) }
"== Done =="
