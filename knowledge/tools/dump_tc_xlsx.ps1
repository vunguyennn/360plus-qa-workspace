<# Dump a test-case workbook (sheet 1) to a UTF-8 text file: one block per row. Usage: dump_tc_xlsx.ps1 -Xlsx <file> -Out <txt> #>
param([Parameter(Mandatory)][string]$Xlsx, [Parameter(Mandatory)][string]$Out)
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Open($Xlsx, 0, $true); $ws = $wb.Worksheets.Item(1); $v = $ws.UsedRange.Value2
  $R = $v.GetLength(0); $C = $v.GetLength(1); $hdr = @(); for ($j = 1; $j -le $C; $j++) { $hdr += "$($v[1,$j])" }
  $sb = New-Object Text.StringBuilder
  for ($i = 2; $i -le $R; $i++) {
    $id = "$($v[$i,1])"
    if ($id -notmatch '^TC-') { [void]$sb.AppendLine("== GROUP: $id"); continue }
    [void]$sb.AppendLine("### $id | $($v[$i,4]) | $($v[$i,3]) | $($v[$i,2])")
    for ($j = 5; $j -le $C; $j++) { if ($j -eq 8) { continue }; [void]$sb.AppendLine("[$($hdr[$j-1])]"); [void]$sb.AppendLine("$($v[$i,$j])") }
    [void]$sb.AppendLine('')
  }
  [IO.File]::WriteAllText($Out, $sb.ToString(), (New-Object Text.UTF8Encoding $false))
  $wb.Close($false); "rows=$($R-1) cols=$C"
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
