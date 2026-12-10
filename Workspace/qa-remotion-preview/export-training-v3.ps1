$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$work = Join-Path $root 'out/hoaimy-v3'
$ffmpeg = Join-Path $root '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe = Join-Path $root 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$music = Join-Path $root '../thu_video_media/music.wav'
$picture = Join-Path $work 'picture.mp4'
$voice = Join-Path $work 'narration.wav'
$report = Join-Path $root '../../Reports/360Plus_QA_AI_Training_HoaiMy_V3'
$timing = Get-Content -Raw -Encoding utf8 (Join-Path $work 'timing.json') | ConvertFrom-Json
$culture = [Globalization.CultureInfo]::InvariantCulture
$duration = $timing.duration / $timing.fps
$length = $duration.ToString('0.000', $culture)
$fade = ($duration - 2).ToString('0.000', $culture)

$filter = "[1:a]aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=0.13:ratio=2.1:attack=10:release=120:makeup=1.5,asplit[voice][trigger];" +
    "[2:a]aresample=48000,asplit=4[a][b][c][d];[a][b]acrossfade=d=3[ab];[ab][c]acrossfade=d=3[abc];[abc][d]acrossfade=d=3,atrim=duration=$length,afade=d=1,afade=t=out:st=${fade}:d=2,volume=10dB[bed];" +
    '[bed][trigger]sidechaincompress=threshold=0.018:ratio=5:attack=25:release=480:link=maximum[ducked];' +
    '[voice][ducked]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.90:level=0:latency=1[mix]'

& $ffmpeg -nostdin -n -v error -i $picture -i $voice -i $music -filter_complex $filter -map 0:v:0 -map '[mix]' -c:v copy -c:a aac -b:a 192k -t $length -movflags +faststart "$report.mp4"
if ($LASTEXITCODE) { throw 'Final mix failed' }

& $ffmpeg -nostdin -v error -xerror -i "$report.mp4" -f null -
if ($LASTEXITCODE) { throw 'Full decode failed' }

$metadata = & $ffprobe -v error -show_entries 'format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,duration' -of json "$report.mp4" | ConvertFrom-Json
if ($LASTEXITCODE) { throw 'Metadata probe failed' }
$video = $metadata.streams | Where-Object codec_type -eq video
$audio = $metadata.streams | Where-Object codec_type -eq audio
if ($video.nb_frames -ne $timing.duration -or $video.width -ne 1280 -or $video.height -ne 720 -or
    $video.r_frame_rate -ne '24/1' -or !$audio -or [Math]::Abs([double]$audio.duration - $duration) -gt 0.05) {
    throw 'Video and audio must match the recorded timeline'
}
Copy-Item -LiteralPath (Join-Path $work 'training.srt') -Destination "$report.srt"
$metadata | ConvertTo-Json -Depth 5
