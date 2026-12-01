<#
Revise selected cases of a ten-column TC workbook in place (IDs kept): replace Expected Result, mark resolved, add a clarification line.
Usage: revise_tc_xlsx.ps1 -In <xlsx> -Out <xlsx> -Rev <rev.txt>
rev.txt blocks:
  ### TC-XXX-001 | resolved   (or: | keep  -> only ER replaced, stays Need Verification)
  E: 1. ...
  E: 2. ...
  N: <line added to Note before "Execution: Not Run">
  S: <step line>   (repeatable: REPLACES the whole Test Steps cell; include the number, e.g. S: 1. Click ...)
  K: <text>  U: <text>  I: <text>   (replace the Context / Setup / Input line of Test Data)
  C: <text>   (replaces the Cleanup: line of the Note)
  Z: <old text> => <new text>   (a literal \n in <new text> becomes a line break; optional, repeatable: replace text in name, test data, steps, expected result and note; E: lines are optional when only Z: is needed)
#>
param([Parameter(Mandatory)][string]$In, [Parameter(Mandatory)][string]$Out, [Parameter(Mandatory)][string]$Rev)
$ErrorActionPreference = 'Stop'
$revs = @{}; $cur = $null
foreach ($l in (Get-Content -LiteralPath $Rev -Encoding UTF8)) {
  if ($l -match '^###\s+(TC-[A-Z0-9-]+)\s*\|\s*(resolved|keep)') { $cur = @{ Mode = $Matches[2]; E = @(); N = @(); Z = @(); S = @(); K = $null; U = $null; I = $null; C = $null }; $revs[$Matches[1]] = $cur; continue }
  if (-not $cur) { continue }
  if ($l -match '^E:\s*(.*)$') { $cur.E += $Matches[1] } elseif ($l -match '^S:\s*(.*)$') { $cur.S += $Matches[1] } elseif ($l -match '^K:\s*(.*)$') { $cur.K = $Matches[1] } elseif ($l -match '^U:\s*(.*)$') { $cur.U = $Matches[1] } elseif ($l -match '^I:\s*(.*)$') { $cur.I = $Matches[1] } elseif ($l -match '^C:\s*(.*)$') { $cur.C = $Matches[1] } elseif ($l -match '^N:\s*(.*)$') { $cur.N += $Matches[1] }
  elseif ($l -match '^Z:\s*(.*?)\s*=>\s*(.*)$') { $cur.Z += , @($Matches[1], $Matches[2].Replace('\n', "`n")) }   # "\n" in the new text inserts a line break (new step lines)   # text replacement in name, data, steps, expected, note (applied in order)
}
Copy-Item -LiteralPath $In -Destination $Out -Force
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false
$done = @()
try {
  $wb = $xl.Workbooks.Open($Out); $ws = $wb.Worksheets.Item('Test Cases'); $rowCount = $ws.UsedRange.Rows.Count
  for ($i = 2; $i -le $rowCount; $i++) {
    $id = "$($ws.Cells($i, 1).Value2)".Trim(); if (-not $revs.ContainsKey($id)) { continue }
    $r = $revs[$id]
    if ($r.E.Count) { $ws.Cells($i, 7).Value2 = ($r.E -join "`n") }
    if ($r.S.Count) { $ws.Cells($i, 6).Value2 = ($r.S -join "`n") }
    if ($r.K -or $r.U -or $r.I) {
      $td = @("$($ws.Cells($i, 5).Value2)" -split "`r?`n") | ForEach-Object {
        if ($r.K -and $_ -match '^Context / initial state:') { 'Context / initial state: ' + $r.K }
        elseif ($r.U -and $_ -match '^Setup / dependencies and cleanup:') { 'Setup / dependencies and cleanup: ' + $r.U }
        elseif ($r.I -and $_ -match '^Input values:') { 'Input values: ' + $r.I }
        else { $_ } }
      $ws.Cells($i, 5).Value2 = ($td -join "`n")
    }
    foreach ($z in $r.Z) { foreach ($c in 2, 5, 6, 7) { $v = "$($ws.Cells($i, $c).Value2)"; if ($v.Contains($z[0])) { $ws.Cells($i, $c).Value2 = $v.Replace($z[0], $z[1]) } } }
    $note = "$($ws.Cells($i, 10).Value2)" -split "`r?`n"
    $lst = New-Object Collections.Generic.List[string]
    foreach ($ln in $note) {
      foreach ($z in $r.Z) { $ln = $ln.Replace($z[0], $z[1]) }
      if ($r.Mode -eq 'resolved') {
        if ($ln -match '^NEED VERIFICATION:') { continue }
        $ln = $ln -replace '^Basis:\s*Need Verification', 'Basis: Observed in source' -replace '^Design status:\s*Needs clarification', 'Design status: Defined' -replace 'NEEDS CLARIFICATION', 'answered (see Clarification)'
        if ($ln -match '^Q IDs:') { $ln = $ln + ' (answered, see Clarification)' }
      } elseif ($ln -match '^NEED VERIFICATION:') { continue }
      if ($r.C -and $ln -match '^Cleanup:') { $ln = 'Cleanup: ' + $r.C }
      if ($ln -match '^Execution: Not Run') { foreach ($n in $r.N) { $lst.Add($n) } }
      $lst.Add($ln)
    }
    if ($r.Mode -eq 'keep') { $lst.Add('NEED VERIFICATION: do not treat as confirmed bug.') }
    $ws.Cells($i, 10).Value2 = ($lst -join "`n")
    $done += $id
  }
  $wb.Save(); $wb.Close($false)
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
$miss = @($revs.Keys | Where-Object { $done -notcontains $_ })
"revised=$($done.Count) missing=$($miss -join ',')"

