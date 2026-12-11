$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$work = 'out/hoaimy-v6'
$ffmpeg = '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$timing = Get-Content -LiteralPath "$work/timing.json" -Raw -Encoding utf8 | ConvertFrom-Json -AsHashtable
$frames = [Collections.Generic.SortedSet[int]]::new()
foreach ($scene in $timing.scenes) {
    foreach ($offset in @(0, 4, 8, 12, 14)) {
        if (($scene.start + $offset) -lt $scene.end) { [void]$frames.Add($scene.start + $offset) }
    }
    foreach ($cue in $scene.captions) {
        [void]$frames.Add($cue.start)
        if ($cue.end -lt $timing.duration) { [void]$frames.Add($cue.end) }
    }
}
$timing.snapshots = @($frames)
$timing | ConvertTo-Json -Depth 18 -Compress | Set-Content -LiteralPath "$work/snapshot-props.json" -Encoding utf8NoBOM
& node node_modules/@remotion/cli/remotion-cli.js render src/training-v6.jsx QATrainingV6Snapshots "$work/stills" "--props=$work/snapshot-props.json" --sequence --image-format=jpeg --jpeg-quality=94 --concurrency=4 --log=warn *> "$work/render.log"
if ($LASTEXITCODE) {
    Get-Content -LiteralPath "$work/render.log" -Tail 20
    throw 'Could not render V6 storyboard frames'
}
$files = @(Get-ChildItem -LiteralPath "$work/stills" -Filter 'element-*.jpeg' | Sort-Object Name)
if ($files.Count -ne $frames.Count) { throw "Expected $($frames.Count) stills, got $($files.Count)" }
$culture = [Globalization.CultureInfo]::InvariantCulture
$breaks = $timing.snapshots + @($timing.duration)
$lines = @('ffconcat version 1.0')
for ($i = 0; $i -lt $files.Count; $i++) {
    $seconds = ($breaks[$i + 1] - $breaks[$i]) / $timing.fps
    $lines += "file 'stills/$($files[$i].Name)'", 'option framerate 24', ("duration " + $seconds.ToString('0.000000', $culture))
}
$lines += "file 'stills/$($files[-1].Name)'", 'option framerate 24'
Set-Content -LiteralPath "$work/picture.ffconcat" -Value $lines -Encoding utf8NoBOM
& $ffmpeg -nostdin -n -v error -f concat -safe 0 -i "$work/picture.ffconcat" -vf fps=24 -frames:v $timing.duration -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p "$work/picture.mp4"
if ($LASTEXITCODE) { throw 'Could not assemble the V6 picture timeline' }
& ./export-training-v6.ps1
