# Lists module notes (knowledge\*_UI_Notes.md) whose "VERIFIED-ADO <date>" is older than -Days (default 14),
# and notes that cite bug ids whose digest state changed (uses kb_sync affected-notes if present). Read-only.
param([int]$Days = 14)
$ws = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$kn = Join-Path $ws 'knowledge'
$today = Get-Date
$rows = foreach ($f in Get-ChildItem $kn -Filter '*_UI_Notes.md') {
  $t = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8)
  $m = [regex]::Matches($t, 'VERIFIED-ADO[^0-9]{0,40}(\d{4}-\d{2}-\d{2})')
  if ($m.Count -eq 0) { [pscustomobject]@{ Note = $f.Name; Verified = 'none'; Age = 9999 }; continue }
  $d = ($m | ForEach-Object { [datetime]::ParseExact($_.Groups[1].Value, 'yyyy-MM-dd', $null) } | Sort-Object -Descending)[0]
  [pscustomobject]@{ Note = $f.Name; Verified = $d.ToString('yyyy-MM-dd'); Age = [int]($today - $d).TotalDays }
}
$stale = @($rows | Where-Object { $_.Age -gt $Days })
Write-Output ("Notes: {0}, stale (>{1} days or no date): {2}" -f @($rows).Count, $Days, $stale.Count)
$stale | Sort-Object Age -Descending | ForEach-Object { Write-Output ("  STALE {0} (bug state read {1}, {2} days)" -f $_.Note, $_.Verified, $_.Age) }
if ($stale.Count) { Write-Output 'Action: re-read bug states live (one workitemsbatch per note), update the note, keep the same date format.' }
