# tc_lookup.ps1 - tra test case cua team ma KHONG mo file goc (doc knowledge\Test_Cases\cache\cases.tsv).
#   .\tc_lookup.ps1 TC-PROJECT-161                    -> 1 case, rut gon (ten, data, steps, expected, note)
#   .\tc_lookup.ps1 TC-PROJECT-161 TC-PROJECT-162 -Part exp   -> chi Expected (re nhat, dung khi doi chieu ket qua)
#   .\tc_lookup.ps1 SITE-AUTO-001..005 -Part name     -> khoang ID, moi case 1 dong
#   .\tc_lookup.ps1 duplicate project name            -> tim tu khoa (tat ca tu phai khop ten/nhom), tra danh sach ID 1 dong
#   .\tc_lookup.ps1 delete -Suite PROJECT -Priority Critical -Max 20
#   -Full: khong cat ngan. Cache tu tao lai boi build_tc_digest.ps1 (preflight chay khi Test Cases doi).
param(
  [Parameter(Position = 0, ValueFromRemainingArguments = $true)][string[]]$Query,
  [ValidateSet('all', 'exp', 'steps', 'data', 'name')][string]$Part = 'all',
  [string]$Suite = '',
  [string]$Priority = '',
  [int]$Max = 15,
  [switch]$Full
)
$cache = 'F:\Claude\knowledge\Test_Cases\cache\cases.tsv'
if (-not (Test-Path $cache)) { Write-Output 'Chua co cache: chay knowledge\tools\build_tc_digest.ps1'; exit 2 }
if (-not $Query) { Write-Output 'Dung: tc_lookup.ps1 <ID | ID..NNN | tu khoa> [-Part exp|steps|data|name] [-Suite X] [-Priority Critical] [-Max N] [-Full]'; exit 1 }
function Cut([string]$s, [int]$n) { if ($Full -or $s.Length -le $n) { return $s } else { return $s.Substring(0, $n) + '...' } }

# expand IDs and ranges (SITE-AUTO-001..005 or SITE-AUTO-001..SITE-AUTO-005)
$ids = New-Object System.Collections.Generic.List[string]
$words = New-Object System.Collections.Generic.List[string]
foreach ($q in $Query) {
  $m = [regex]::Match($q, '^([A-Z][A-Z0-9-]*?-)(\d+)\.\.(?:[A-Z][A-Z0-9-]*?-)?(\d+)$', 'IgnoreCase')
  if ($m.Success) {
    $p = $m.Groups[1].Value.ToUpper(); $a = [int]$m.Groups[2].Value; $b = [int]$m.Groups[3].Value; $w = $m.Groups[2].Value.Length
    for ($n = $a; $n -le $b -and $ids.Count -lt 200; $n++) { $ids.Add($p + $n.ToString().PadLeft($w, '0')) }
  } elseif ($q -match '^[A-Z][A-Z0-9]*(-[A-Z0-9]+)*-\d+$') { $ids.Add($q.ToUpper()) }
  else { $words.Add($q.ToLower()) }
}

$hits = New-Object System.Collections.Generic.List[string[]]
$want = @{}; foreach ($i in $ids) { $want[$i] = $true }
$first = $true
foreach ($line in [IO.File]::ReadLines($cache, [Text.Encoding]::UTF8)) {
  if ($first) { $first = $false; continue }
  $tab = $line.IndexOf("`t"); if ($tab -lt 0) { continue }
  $id = $line.Substring(0, $tab)
  if ($ids.Count) { if (-not $want.ContainsKey($id)) { continue } }
  $c = $line.Split("`t")
  if ($Suite -and $c[1] -notlike "*$Suite*") { continue }
  if ($Priority -and $c[3] -ne $Priority) { continue }
  if ($words.Count) { $hay = ($c[5] + ' ' + $c[2]).ToLower(); $ok = $true; foreach ($w in $words) { if (-not $hay.Contains($w)) { $ok = $false; break } }; if (-not $ok) { continue } }
  $hits.Add($c)
}

if (-not $hits.Count) { Write-Output "Khong tim thay: $($Query -join ' ')"; exit 0 }
$listMode = ($words.Count -gt 0 -and $ids.Count -eq 0) -or $Part -eq 'name'
if ($listMode) {
  foreach ($c in ($hits | Select-Object -First $Max)) { Write-Output ("{0} | {1} | {2} | {3}" -f $c[0], $c[3], $c[2], (Cut $c[5] 110)) }
  if ($hits.Count -gt $Max) { Write-Output "... $($hits.Count) khop, hien $Max (dung -Max hoac them tu khoa/-Suite/-Priority)" }
  exit 0
}
foreach ($c in $hits) {
  Write-Output ("{0} | {1} | {2} | {3}" -f $c[0], $c[3], $c[2], $c[5])
  if ($Part -in @('all', 'data') -and $c[6]) { Write-Output ('D: ' + (Cut $c[6] 220)) }
  if ($Part -in @('all', 'steps') -and $c[7]) { Write-Output ('S: ' + (Cut $c[7] 520)) }
  if ($Part -in @('all', 'exp') -and $c[8]) { Write-Output ('E: ' + (Cut $c[8] 420)) }
  if ($Part -eq 'all' -and $c.Count -gt 9 -and $c[9]) { Write-Output ('N: ' + (Cut $c[9] 220)) }
}
$miss = @($ids | Where-Object { -not ($hits | Where-Object { $_[0] -eq $_ }) })
if ($ids.Count -and $hits.Count -lt $ids.Count) { $found = @{}; foreach ($c in $hits) { $found[$c[0]] = 1 }; $nf = @($ids | Where-Object { -not $found.ContainsKey($_) }); if ($nf.Count) { Write-Output ("Khong co: " + (($nf | Select-Object -First 10) -join ', ')) } }
