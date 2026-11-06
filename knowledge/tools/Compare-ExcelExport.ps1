# Compare-ExcelExport.ps1 - doc nhanh file export Excel (COM, chi doc) de doi chieu voi UI.
#   .\Compare-ExcelExport.ps1 -Path "F:\...\export.xlsx" [-ExpectedRows 25] [-ExpectedColumns 'Title','Status'] [-Show 6]
# In: ten sheet, so dong du lieu (khong tinh header), cac dong dau, dong "Date Range:" neu co, ket qua so voi ky vong.
# Luu y: file CSV Broadcast la UTF-16 LE; xlsx doc bang Excel COM (khong parse XML). Dong Excel sau khi doc.
param(
  [Parameter(Mandatory = $true)][string]$Path,
  [int]$ExpectedRows = -1,
  [string[]]$ExpectedColumns = @(),
  [int]$Show = 6
)
$ExpectedColumns = @($ExpectedColumns | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
if (-not (Test-Path -LiteralPath $Path)) { Write-Output "Khong thay file: $Path"; exit 2 }
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Open($Path, 0, $true)
  foreach ($ws in $wb.Worksheets) {
    $ur = $ws.UsedRange
    $rows = $ur.Rows.Count; $cols = $ur.Columns.Count
    Write-Output "== Sheet '$($ws.Name)': $rows dong x $cols cot"
    # tim dong header = dong dau tien co >= 2 o khong rong sau cac dong thong tin (Date Range, Include Header...)
    $headerRow = 1
    for ($i = 1; $i -le [Math]::Min($rows, 10); $i++) { $n = 0; for ($j = 1; $j -le $cols; $j++) { if ([string]$ur.Cells($i, $j).Text) { $n++ } }; if ($n -ge [Math]::Max(2, [int]($cols / 2))) { $headerRow = $i; break } }
    $meta = @(); for ($i = 1; $i -lt $headerRow; $i++) { $meta += ([string]$ur.Cells($i, 1).Text) }
    if ($meta.Count) { Write-Output ('Dong thong tin truoc header: ' + ($meta -join ' || ')) }
    $hdr = @(); for ($j = 1; $j -le $cols; $j++) { $hdr += ([string]$ur.Cells($headerRow, $j).Text) }
    Write-Output ('Header (dong ' + $headerRow + '): ' + ($hdr -join ' | '))
    $dataRows = $rows - $headerRow
    Write-Output "So dong du lieu: $dataRows"
    for ($i = $headerRow + 1; $i -le [Math]::Min($rows, $headerRow + $Show); $i++) {
      $r = @(); for ($j = 1; $j -le $cols; $j++) { $v = ([string]$ur.Cells($i, $j).Text); if ($v.Length -gt 28) { $v = $v.Substring(0, 28) + '...' }; $r += $v }
      Write-Output ('  ' + ($r -join ' | '))
    }
    if ($ExpectedRows -ge 0) { $ok = ($dataRows -eq $ExpectedRows); Write-Output ("So dong: ky vong $ExpectedRows, thuc te $dataRows -> " + ($(if ($ok) { 'KHOP' } else { 'LECH' }))) }
    foreach ($c in $ExpectedColumns) { $f = ($hdr -contains $c); Write-Output ("Cot '$c': " + ($(if ($f) { 'co' } else { 'THIEU' }))) }
  }
  $wb.Close($false)
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
