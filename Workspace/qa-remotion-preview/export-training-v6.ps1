param([switch]$Sample)

$ErrorActionPreference = 'Stop'
$work = Join-Path $PSScriptRoot 'out/hoaimy-v6'
$ffmpeg = Join-Path $PSScriptRoot '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe = Join-Path $PSScriptRoot 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$music = Join-Path $PSScriptRoot '../thu_video_media/music.wav'
$name = if ($Sample) { 'sample' } else { 'picture' }
$picture = Join-Path $work "$name.mp4"
$voice = if ($Sample) { Join-Path $work 'sample-narration.wav' } else { Join-Path $work 'narration.wav' }
$report = if ($Sample) { Join-Path $work 'voiced-sample' } else {
    Join-Path $PSScriptRoot '../../Reports/360Plus_QA_Training_HoaiMy_V6'
}
$culture = [Globalization.CultureInfo]::InvariantCulture
$duration = if ($Sample) { 10 } else {
    $timing = Get-Content -Raw -Encoding utf8 (Join-Path $work 'timing.json') | ConvertFrom-Json
    $timing.duration / $timing.fps
}
$length = $duration.ToString('0.000', $culture)
$fade = ($duration - 2).ToString('0.000', $culture)

$musicDuration = [double]::Parse((& $ffprobe -v error -show_entries format=duration -of csv=p=0 $music), $culture)
$crossfade = 3
$repeatCount = [Math]::Max(2, [Math]::Ceiling($duration / ($musicDuration - $crossfade)))
$inputLabels = @(for ($i = 0; $i -lt $repeatCount; $i++) { "[bed$i]" })
$filters = [Collections.Generic.List[string]]::new()
$filters.Add("[2:a]aresample=48000,asplit=$repeatCount$($inputLabels -join '')")
$prior = $inputLabels[0]
for ($i = 1; $i -lt $repeatCount; $i++) {
    $next = "[loop$i]"
    $filters.Add("$prior$($inputLabels[$i])acrossfade=d=$crossfade$next")
    $prior = $next
}
$filters.Add("${prior}atrim=duration=$length,afade=d=1,afade=t=out:st=${fade}:d=2,volume=10dB[bed]")
$filters.Add('[1:a]aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=0.13:ratio=2.1:attack=10:release=120:makeup=1.5,asplit[voice][trigger]')
$filters.Add('[bed][trigger]sidechaincompress=threshold=0.018:ratio=5:attack=25:release=480:link=maximum[ducked]')
$filters.Add('[voice][ducked]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.90:level=0:latency=1[mix]')

$chapterArgs = @()
if (!$Sample) {
    $chapters = @($timing.scenes | Group-Object section)
    if ($chapters.Count -ne 8) { throw 'V6 requires all eight chapters' }
    $chapterFile = Join-Path $work 'chapters.ffmetadata'
    $chapterLines = @(';FFMETADATA1')
    foreach ($chapter in $chapters) {
        $chapterLines += '[CHAPTER]', 'TIMEBASE=1/24', "START=$($chapter.Group[0].start)",
            "END=$($chapter.Group[-1].end)", "title=$($chapter.Name)"
    }
    [IO.File]::WriteAllLines($chapterFile, $chapterLines, [Text.UTF8Encoding]::new($false))
    $chapterArgs = @('-f', 'ffmetadata', '-i', $chapterFile, '-map_chapters', '3')
}
$pictureRate = & $ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 $picture
if ($LASTEXITCODE) { throw 'V6 picture probe failed' }
$videoArgs = if ($pictureRate -eq '24/1') { @('-c:v', 'copy') } else {
    @('-vf', 'fps=24', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p')
}
& $ffmpeg -nostdin -n -v error -i $picture -i $voice -i $music @chapterArgs -filter_complex ($filters -join ';') -map 0:v:0 -map '[mix]' @videoArgs -c:a aac -b:a 192k -t $length -movflags +faststart "$report.mp4"
if ($LASTEXITCODE) { throw 'V6 mix or encode failed' }
& $ffmpeg -nostdin -v error -xerror -i "$report.mp4" -f null -
if ($LASTEXITCODE) { throw 'V6 full decode failed' }
$metadata = & $ffprobe -v error -show_entries 'format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,duration' -of json "$report.mp4" | ConvertFrom-Json
if ($LASTEXITCODE) { throw 'V6 metadata probe failed' }
$video = $metadata.streams | Where-Object codec_type -eq video
$audio = $metadata.streams | Where-Object codec_type -eq audio
if ($video.nb_frames -ne [int][Math]::Round($duration * 24) -or $video.width -ne 1280 -or
    $video.height -ne 720 -or $video.r_frame_rate -ne '24/1' -or !$audio -or
    [Math]::Abs([double]$audio.duration - $duration) -gt 0.05) {
    throw 'V6 output did not match the recorded timeline'
}
if (!$Sample) {
    $chapterCheck = & $ffprobe -v error -show_chapters -of json "$report.mp4" | ConvertFrom-Json
    if ($LASTEXITCODE -or $chapterCheck.chapters.Count -ne 8) { throw 'MP4 chapter verification failed' }
    Copy-Item -LiteralPath (Join-Path $work 'training.srt') -Destination "$report.srt"
}
$metadata | ConvertTo-Json -Depth 5
