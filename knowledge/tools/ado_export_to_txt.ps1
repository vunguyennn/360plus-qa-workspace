# ado_export_to_txt.ps1 - turn the JSON from ado_export_stories.js into one compact text digest per group.
#   .\ado_export_to_txt.ps1 -Json <scratchpad>\ado_export.json [-TaskChars 2200] [-StoryChars 1500]
# Writes <group>.txt next to the JSON and prints the bugs that are not Closed (to exclude or retest).
# BE/mobile/QA tasks are listed by title only. Read each txt once; do not copy secrets found in task text.
param([Parameter(Mandatory = $true)][string]$Json, [int]$TaskChars = 2200, [int]$StoryChars = 1500)
$ErrorActionPreference = 'Stop'
$dir = Split-Path $Json
$j = [IO.File]::ReadAllText($Json, [Text.Encoding]::UTF8) | ConvertFrom-Json
$enc = New-Object Text.UTF8Encoding($false)
function Cut([string]$s, [int]$n) { if ($s.Length -gt $n) { $s.Substring(0, $n) + ' ...' } else { $s } }
foreach ($g in $j.PSObject.Properties.Name) {
  $sb = New-Object Text.StringBuilder
  foreach ($s in $j.$g) {
    [void]$sb.AppendLine("=== $($s.id) $($s.state) $($s.title)")
    $sd = ($s.desc + "`n" + $s.ac) -replace '\s*\n\s*', ' | '
    if ($sd.Trim(' |')) { [void]$sb.AppendLine('S: ' + (Cut $sd $StoryChars)) }
    $ts = @($s.tasks | Where-Object { $_.title -notmatch '(?i)\b(BE|backend|mobile|android|ios|QA|test)\b' })
    if ($ts.Count -eq 0) { $ts = @($s.tasks) }
    foreach ($t in $ts) {
      $x = ($t.desc + "`n" + $t.ac) -replace '\s*\n\s*', ' | '
      [void]$sb.AppendLine("T $($t.id) $($t.state) $($t.title)")
      [void]$sb.AppendLine('  ' + (Cut $x $TaskChars))
    }
    $o = @($s.tasks | Where-Object { $ts -notcontains $_ } | ForEach-Object { "$($_.id) $($_.title)" })
    if ($o) { [void]$sb.AppendLine('Other tasks: ' + ($o -join '; ')) }
    $b = @($s.bugs)
    [void]$sb.AppendLine("Bugs($($b.Count)): " + (($b | Select-Object -First 25 | ForEach-Object { Cut $_ 90 }) -join ' ; '))
  }
  $p = Join-Path $dir "$g.txt"; [IO.File]::WriteAllText($p, $sb.ToString(), $enc)
  '{0}: {1} stories, {2:N0} KB -> {3}' -f $g, @($j.$g).Count, ((Get-Item $p).Length / 1KB), $p
}
'--- bugs not Closed (exclude Active/New scenarios, retest Resolved)'
foreach ($g in $j.PSObject.Properties.Name) {
  foreach ($s in $j.$g) { $s.bugs | Where-Object { $_ -notmatch '^\d+ Closed' } | ForEach-Object { "$g $($s.id): " + (Cut $_ 100) } }
}
