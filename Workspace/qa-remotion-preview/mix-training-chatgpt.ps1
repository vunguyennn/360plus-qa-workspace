param([switch]$Preview)

$ErrorActionPreference = 'Stop'
$reports = Join-Path $PSScriptRoot '../../Reports'
$picture = Join-Path $PSScriptRoot 'out/qa-training-chatgpt-bed.mp4'
$ffmpeg = Join-Path $PSScriptRoot '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe = Join-Path $PSScriptRoot 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$audioDir = Join-Path $PSScriptRoot 'out/lan-training-chatgpt'

Push-Location $PSScriptRoot
try {
    $manifest = node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --input-type=module -e "import {cues} from './training-lan-script.mjs'; console.log(JSON.stringify(cues.map(({id,start,end})=>({id,start,end}))));"
    if ($LASTEXITCODE) { throw 'Could not read the narration cue list.' }
} finally {
    Pop-Location
}
$cues = @($manifest | ConvertFrom-Json)
$output = Join-Path $reports '360Plus_QA_AI_Training_5Min_ChatGPT.mp4'
if ($Preview) {
    $cues = @($cues[0])
    $output = Join-Path $audioDir 'opening-preview.mp4'
}

$inputs = @('-i', $picture)
$filters = @()
$labels = @()
$recordingHashes = @{}
$invariant = [Globalization.CultureInfo]::InvariantCulture
foreach ($cue in $cues) {
    $file = Join-Path $audioDir "$($cue.id).mp3"
    if (!(Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing Lan recording: $file" }
    $hash = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
    if ($recordingHashes.ContainsKey($hash)) {
        throw "Chapters $($recordingHashes[$hash]) and $($cue.id) have the same recording."
    }
    $recordingHashes[$hash] = $cue.id
    $duration = & $ffprobe -v error -show_entries format=duration -of 'csv=p=0' $file
    if ($LASTEXITCODE) { throw "Unable to probe $file" }
    $seconds = [double]::Parse($duration, $invariant)
    if ($seconds -le 0) { throw "Invalid duration: $file" }
    $offset = 0.28
    $slot = $cue.end - $cue.start - $offset - 0.24
    $speed = [Math]::Max(1.0, $seconds / $slot)
    if ($speed -gt 1.38) {
        throw "Chapter $($cue.id) is $seconds s for a $slot s slot. Regenerate at a faster setting."
    }
    $index = $labels.Count
    $delay = [int](1000 * ($cue.start + $offset))
    $tempo = $speed.ToString('0.000000', $invariant)
    Write-Host "$($cue.id)  $seconds s  $($cue.start)-$($cue.end) s  tempo $tempo"
    $inputs += @('-i', $file)
    $labels += "[n$index]"
    $filters += "[$($index + 1):a]aresample=48000,aformat=channel_layouts=stereo,atempo=$tempo,adelay=${delay}:all=1[n$index]"
}

$filters += @(
    "$($labels -join '')amix=inputs=$($labels.Count):normalize=0,apad,acompressor=threshold=0.14:ratio=2.2:attack=8:release=100:makeup=1.4,asplit=2[voice][trigger]"
    '[0:a]aresample=48000,volume=0.62[bed]'
    '[bed][trigger]sidechaincompress=threshold=0.024:ratio=4:attack=30:release=420:link=maximum:level_sc=1.4[ducked]'
    '[ducked][voice]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.92:level=0:latency=1[mix]'
)
& $ffmpeg -nostdin -n -v error @inputs -filter_complex ($filters -join ';') -map 0:v:0 -map '[mix]' -c:v copy -c:a aac -b:a 192k -t $cues[-1].end -movflags +faststart $output
if ($LASTEXITCODE) { throw 'MP4 export failed.' }
& $ffmpeg -nostdin -v error -xerror -i $output -f null -
if ($LASTEXITCODE) { throw 'MP4 decoding failed.' }
$metadata = & $ffprobe -v error -show_entries 'stream=codec_name,width,height,duration,nb_frames:format=duration' -of json $output
if ($LASTEXITCODE) { throw 'MP4 verification failed.' }
$metadata
if (!$Preview) {
    $streams = ($metadata | ConvertFrom-Json).streams
    $video = $streams | Where-Object codec_name -eq 'h264'
    $audio = $streams | Where-Object codec_name -eq 'aac'
    if ($video.nb_frames -ne 7200 -or $video.duration -ne '300.000000' -or $audio.duration -ne '300.000000') {
        throw 'The finished video must contain 7200 frames and 300 seconds of video and audio.'
    }
    $sourceHash = & $ffmpeg -nostdin -v error -i $picture -map 0:v:0 -c copy -f streamhash -
    if ($LASTEXITCODE) { throw 'Source video hash failed.' }
    $outputHash = & $ffmpeg -nostdin -v error -i $output -map 0:v:0 -c copy -f streamhash -
    if ($LASTEXITCODE -or !$outputHash -or $sourceHash -ne $outputHash) {
        throw 'The encoded video differs from the updated master.'
    }
    Write-Output $outputHash
}
Write-Output $output


