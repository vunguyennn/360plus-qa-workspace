param()
$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$ffmpeg=Join-Path $root '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe=Join-Path $root 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$picture=Join-Path $root 'out/qa-approved-picture-v2.mp4'
$bed=Join-Path $root 'out/qa-training-motion-bed.m4a'
$output=Join-Path $root '../../Reports/360Plus_QA_AI_Approved_HoaiMy_V2.mp4'
$timeline=@(@(0,20),@(20,43),@(43,66),@(66,91),@(91,104),@(104,129),@(129,156),@(156,185),@(185,214),@(214,245),@(245,273),@(273,300))
$inputs=@('-i',$picture,'-i',$bed); $filters=@(); $labels=@(); $hashes=@{}; $culture=[Globalization.CultureInfo]::InvariantCulture
for($i=0;$i -lt $timeline.Count;$i++){
 $file=Join-Path $root ('out/approved-hoaimy/{0:00}.mp3' -f ($i+1)); if (!(Test-Path $file)) {throw "Missing $file"}
 $hash=(Get-FileHash $file -Algorithm SHA256).Hash; if($hashes.ContainsKey($hash)){throw "Duplicate audio $($i+1)"};$hashes[$hash]=$true
 $duration=[double]::Parse((& $ffprobe -v error -show_entries format=duration -of csv=p=0 $file),$culture); if($LASTEXITCODE){throw "Probe failed $file"}
 $slot=$timeline[$i][1]-$timeline[$i][0]-.55; $speed=[Math]::Max([double]1.0,[double]($duration/$slot)); if($speed -gt 1.38){throw "Chapter $($i+1) too long: $duration seconds"}
 $rate=$speed.ToString('0.000000',$culture); $delay=[int](1000*($timeline[$i][0]+.28));$idx=$i+2
 $inputs+=@('-i',$file);$labels+="[n$i]";$filters+="[$idx`:a]aresample=48000,aformat=channel_layouts=stereo,atempo=$rate,adelay=$delay`:all=1[n$i]"
 Write-Output ("{0:00}: {1:N2}s, speed {2}" -f ($i+1),$duration,$rate)
}
$filters += "$($labels -join '')amix=inputs=12:normalize=0,apad,acompressor=threshold=0.14:ratio=2.2:attack=8:release=100:makeup=1.4,asplit=2[voice][trigger]"
$filters += '[1:a]aresample=48000,volume=0.62[bed]'
$filters += '[bed][trigger]sidechaincompress=threshold=0.024:ratio=4:attack=30:release=420:link=maximum:level_sc=1.4[ducked]'
$filters += '[ducked][voice]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.92:level=0:latency=1[mix]'
& $ffmpeg -nostdin -n -v error @inputs -filter_complex ($filters -join ';') -map 0:v:0 -map '[mix]' -c:v copy -c:a aac -b:a 192k -t 300 -movflags +faststart $output
if($LASTEXITCODE){throw 'Mix failed'}
& $ffmpeg -nostdin -v error -xerror -i $output -f null -
if($LASTEXITCODE){throw 'Decode failed'}
& $ffprobe -v error -show_entries 'format=duration:stream=codec_name,width,height,nb_frames,duration' -of json $output
if($LASTEXITCODE){throw 'Probe failed'}
Write-Output $output

