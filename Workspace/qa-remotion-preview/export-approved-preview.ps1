param([switch]$Sample)
$ErrorActionPreference='Stop'
$ffmpeg=Join-Path $PSScriptRoot '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
$ffprobe=Join-Path $PSScriptRoot 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'
$picture=Join-Path $PSScriptRoot 'out/qa-approved-picture-v2.mp4'
$bed=Join-Path $PSScriptRoot 'out/qa-training-motion-bed.m4a'
$output=Join-Path $PSScriptRoot '../../Reports/360Plus_QA_AI_Approved_Visual_Review_V2.mp4'
& $ffmpeg -nostdin -n -v error -i $picture -i $bed -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 160k -t 300 -movflags +faststart $output
if ($LASTEXITCODE) { throw 'Export failed.' }
& $ffmpeg -nostdin -v error -xerror -i $output -f null -
if ($LASTEXITCODE) { throw 'Decode failed.' }
& $ffprobe -v error -show_entries 'format=duration:stream=codec_name,width,height,nb_frames,duration' -of json $output
if ($LASTEXITCODE) { throw 'Probe failed.' }

