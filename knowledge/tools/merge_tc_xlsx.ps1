<#
Append the rows (group header rows and cases) of an add-on ten-column TC workbook (built by build_tc_xlsx.ps1 with START:) to a copy of a base workbook.
Usage: merge_tc_xlsx.ps1 -Base <xlsx> -Add <xlsx> -Out <xlsx>
Checks: both files have a 'Test Cases' sheet with the ten-column header; no case ID of the add-on already exists in the base. Base is never modified (Out is a copy).
#>
param([Parameter(Mandatory)][string]$Base, [Parameter(Mandatory)][string]$Add, [Parameter(Mandatory)][string]$Out)
$ErrorActionPreference = 'Stop'
# Excel resolves relative paths against its own folder, so convert every path to absolute first.
function Abs([string]$p) { if ([IO.Path]::IsPathRooted($p)) { $p } else { [IO.Path]::GetFullPath((Join-Path (Get-Location).Path $p)) } }
$Base = Abs $Base; $Add = Abs $Add; $Out = Abs $Out
Copy-Item -LiteralPath $Base -Destination $Out -Force
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Open($Out); $wa = $xl.Workbooks.Open($Add, 0, $true)
  $sb = $wb.Worksheets.Item('Test Cases'); $sa = $wa.Worksheets.Item('Test Cases')
  $lastB = $sb.UsedRange.Rows.Count; $lastA = $sa.UsedRange.Rows.Count
  $ids = @{}; for ($i = 2; $i -le $lastB; $i++) { $v = "$($sb.Cells($i, 1).Value2)".Trim(); if ($v -match '^TC-') { $ids[$v] = $true } }
  $dups = @(); for ($i = 2; $i -le $lastA; $i++) { $v = "$($sa.Cells($i, 1).Value2)".Trim(); if ($ids.ContainsKey($v)) { $dups += $v } }
  if ($dups.Count) { throw "Duplicate IDs already in base: $($dups -join ', ')" }
  $hadFilter = $sb.AutoFilterMode
  [void]$sa.Range($sa.Cells(2, 1), $sa.Cells($lastA, 10)).Copy($sb.Cells($lastB + 1, 1))
  for ($i = $lastB + 1; $i -le $lastB + $lastA - 1; $i++) { [void]$sb.Rows.Item($i).AutoFit() }
  if ($hadFilter) { $sb.AutoFilterMode = $false; [void]$sb.Range('A1:J1').AutoFilter() }
  $wa.Close($false); $wb.Save(); $wb.Close($true)
  "Merged $($lastA - 1) rows into $Out (base rows: $($lastB - 1))"
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
