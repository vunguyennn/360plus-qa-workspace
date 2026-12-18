param([string]$Pptx, [string]$OutDir)
# Export every slide to PNG through PowerPoint COM, to check the real layout.
New-Item -ItemType Directory -Force $OutDir | Out-Null
$app = New-Object -ComObject PowerPoint.Application
try {
  $pres = $app.Presentations.Open($Pptx, $true, $true, $false)
  $i = 0
  foreach ($s in $pres.Slides) { $i++; $s.Export((Join-Path $OutDir ("s{0:D2}.png" -f $i)), "PNG", 1600, 900) }
  $pres.Close()
  "exported $i"
} finally { $app.Quit() }
