param(
    [switch]$Synthesize,
    [string]$Voice = 'en-US-EmmaMultilingualNeural',
    [string]$OutputName = '360Plus_AI_QA_Thu_Remotion_EdgeTTS_Smooth.mp4'
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path "$PSScriptRoot/../..").Path
$media = Join-Path $root 'Workspace/thu_video_media'
$deps = Join-Path $root 'Workspace/thu_video_deps'
$ffmpeg = Join-Path $deps 'imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe = Join-Path $PSScriptRoot 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$tts = Join-Path $deps 'bin/edge-tts.exe'
$work = Join-Path $PSScriptRoot 'out/edge-narration'
[void](New-Item -ItemType Directory -Path $work -Force)
$scenes = Get-Content (Join-Path $media 'data.json') -Raw | ConvertFrom-Json
$terms = @{
    'Spec Pack' = 'Spec Pack'
    'test case' = 'test case'
    'QA Academy' = 'Q A Academy'
}
$pattern = '(?i)(Spec Pack|test case|QA Academy)'
$invariant = [Globalization.CultureInfo]::InvariantCulture

function Invoke-Media {
    & $ffmpeg -nostdin -y -v error @args
    if ($LASTEXITCODE -ne 0) { throw "FFmpeg failed with code $LASTEXITCODE." }
}

function Format-Number([double]$value) {
    $value.ToString('0.######', $invariant)
}

function Write-ConcatFile($path, $files) {
    $lines = foreach ($file in $files) { "file '$($file.Replace('\','/'))'" }
    Set-Content -LiteralPath $path -Value $lines -Encoding utf8NoBOM
}

if ($Synthesize) {
    $env:PYTHONPATH = $deps
    for ($i = 0; $i -lt $scenes.Count; $i++) {
        $part = 0
        foreach ($fragment in [regex]::Split($scenes[$i][-1], $pattern)) {
            if ($fragment -notmatch '\p{L}') { continue }
            $part++
            $spoken = $fragment.Trim()
            if ($terms.ContainsKey($spoken)) { $spoken = $terms[$spoken] }
            $path = Join-Path $work ('{0:00}-{1:00}.mp3' -f ($i+1), $part)
            if ((Test-Path -LiteralPath $path) -and (Get-Item -LiteralPath $path).Length -gt 1024) { continue }
            & $tts --voice $Voice --text $spoken --write-media $path
            if ($LASTEXITCODE -ne 0 -or !(Test-Path -LiteralPath $path) -or (Get-Item -LiteralPath $path).Length -le 1024) {
                throw "Edge TTS did not create scene $($i+1), part $part."
            }
        }
        Write-Output "Synthesized scene $($i+1)/$($scenes.Count)"
    }
    return
}

$rendered = @()
for ($i = 0; $i -lt $scenes.Count; $i++) {
    $scene = '{0:00}' -f ($i+1)
    $seconds = [int]$scenes[$i][0]
    $parts = @(Get-ChildItem -LiteralPath $work -Filter "$scene-*.mp3" | Sort-Object Name)
    $fragments = @([regex]::Split($scenes[$i][-1], $pattern) | Where-Object { $_ -match '\p{L}' })
    if ($parts.Count -ne $fragments.Count) { throw "Expected $($fragments.Count) voice files for scene $scene." }
    $joinedParts = for ($j = 0; $j -lt $parts.Count; $j++) {
        $part = $parts[$j]
        $wav = Join-Path $work ($part.BaseName + '.wav')
        $filter = 'silenceremove=start_periods=1:start_duration=0.012:start_threshold=-48dB'
        if ($parts.Count -gt 1) {
            $term = $fragments[$j].Trim()
            $gain = switch ($term) {
                'test case' { '1.5dB' }
                'Spec Pack' { '1dB' }
                default { '0dB' }
            }
            $filter += ":start_silence=0.018,afade=t=in:d=0.004,areverse,silenceremove=start_periods=1:start_duration=0.012:start_threshold=-48dB:start_silence=0.022,afade=t=in:d=0.004,areverse,volume=$gain,apad=pad_dur=0.016"
        } else {
            $filter += ':start_silence=0.035,areverse,silenceremove=start_periods=1:start_duration=0.012:start_threshold=-48dB:start_silence=0.055,areverse,apad=pad_dur=0.045'
        }
        Invoke-Media -i $part.FullName -af $filter -ar 48000 -ac 1 '-c:a' pcm_s16le $wav
        $wav
    }
    $list = Join-Path $work "$scene-parts.txt"
    Write-ConcatFile $list $joinedParts
    $joined = Join-Path $work "$scene-joined.wav"
    Invoke-Media -f concat -safe 0 -i $list '-c:a' copy $joined
    $durationText = & $ffprobe -v error -show_entries 'format=duration' -of 'default=noprint_wrappers=1:nokey=1' $joined
    if ($LASTEXITCODE -ne 0) { throw "Cannot measure scene $scene." }
    $duration = [double]::Parse($durationText, $invariant)
    $pace = Format-Number ([Math]::Max(1, $duration / ($seconds - 0.55)))
    $sceneWav = Join-Path $work "$scene-timed.wav"
    $samples = $seconds * 48000
    Invoke-Media -i $joined -af "atempo=$pace,adelay=200,apad=whole_len=$samples,atrim=end_sample=$samples,asetpts=N/SR/TB" '-c:a' pcm_s16le $sceneWav
    $rendered += $sceneWav
    Write-Output "Scene $scene : $duration seconds, pace ${pace}x, slot $seconds seconds"
}
$timeline = Join-Path $work 'scenes.txt'
Write-ConcatFile $timeline $rendered
$narration = Join-Path $work 'narration.wav'
Invoke-Media -f concat -safe 0 -i $timeline '-c:a' copy $narration
$picture = Join-Path $root 'Reports/360Plus_AI_QA_Thu_Remotion_Full.mp4'
$output = Join-Path (Join-Path $root 'Reports') $OutputName
Invoke-Media -i $picture -i $narration -i (Join-Path $media 'music.wav') -filter_complex '[1:a][2:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95:level=0:latency=1[a]' -map '0:v:0' -map '[a]' '-c:v' copy '-c:a' aac '-b:a' 192k -movflags +faststart $output
