# Device Move video guide

- Deliverable: English landscape video for moving one smartphone between Projects or Subsites in the same workspace, with and without archive.
- Figma workflow node `8:2`; the Devices list and row menu are `7:3` and `7:4`, Archive is `7:5`, and Access is `7:2`.
- Source: `Workspace/qa-shorts/flows/device-move.en.json` and `Workspace/qa-shorts/src/device-move-wide.tsx`. The composition uses the shared Devices laptop with demo data.
- Narration: From `Workspace/qa-shorts`, use the Codex runtime Python to run `scripts/device-move-narration.py`. This generates 10 Ava English cues in `public/flow-device-move`, plus `out/device-move-timing.json` and `out/device-move.en.srt`.
- Render: `npx remotion render src/device-move-wide.tsx device-move-wide ../../Reports/360Plus_Device_Move_Ava_Wide.mp4 --codec=h264 --crf=18 --concurrency=6 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=90000`.
- Knowledge boundary: Both move outcomes were documented for a Project destination. The Subsite archive outcome is illustrated using the same wizard and remains unverified on live QA for this guide.
- Verified final MP4: 81 seconds, H.264 1920×1080 at 30 fps, 2,430 decoded frames, one AAC stereo stream. All 10 narration envelopes matched the source at their expected cue positions with 10 ms measurement resolution. External subtitles match the English script. Six extracted frames inspected. The list behind the sample wizard uses generic device names. Pronunciation and continuous playback were not reviewed by ear.

## Revision with music and effects

- The previous cut omitted the music and sound effects specified by Production Playbook §8. V3 uses `VoiceTrack` for the series music at base volume 0.7, a 72% reduction under narration, six-frame ramps and a 24-frame fade. It uses the existing click, swipe, chime and ding sounds at scene and action cues.
- Visuals follow the landscape flow-guide pattern from Smartphone Registration v8. The changes include an opening device frame, animated background, pointing and click rings, word-by-word captions with accent, progress bar, results transition, and a connected recap with EndCard. The simulated list and wizard now share the same demo device names.
- To reproduce: use the render command above with output `out/device-move-wide-v3-render.mp4` and a scoped public directory containing `music.mp3`, `sfx/`, and `flow-device-move/`. Add chapter starts 0, 9, 18, 40 and 72 seconds during the FFmpeg packaging step. Deliver the versioned MP4, SRT and thumbnail in Reports.
- V3 verification: `Reports/360Plus_Device_Move_Ava_Wide_v3.mp4` decodes all 2,430 frames in 81 seconds, 1920×1080/30 fps, with five chapter markers and AAC stereo. Packaging adds +1.4 dB gain. Final mean is −18.8 dBFS and peak −0.6 dBFS. Ten narration cues align at 10 ms resolution, music matched its source in three speech gaps, and a click was detected at 54.20 seconds. Inspected ten sampled scenes, plus dense frames at full resolution. Listening review and continuous playback remain pending.

## V4 with explicit post-move verification

- User approved render from `Workspace/qa-shorts/flows/device-move-script.en.md`. Its 11 storyboard rows are staged as 14 visual beats, with Ava English voice at +10%. The opening clause is voiced as a standalone sentence over the intro.
- Run `scripts/device-move-narration.py` from the Remotion workspace with the Codex runtime Python. It generates `public/flow-device-move-v4`, `out/device-move-v4-timing.json` and `out/device-move-v4.en.srt` from the storyboard. The SRT has 29 captions split within the measured narration cues.
- Render composition `device-move-wide` from `src/device-move-wide.tsx`. Use the Chrome executable and H.264 settings above with `--concurrency=8 --public-dir=out/device-move-v4-public`. The scoped public directory contains `music.mp3`, `sfx/` and `flow-device-move-v4/`. Package with FFmpeg chapters at 0, 18, 37, 51, 76, 101, 123 and 137 seconds.
- Each branch shows the assignment in the Manage Devices Subsite/Project column and the Active record on the destination Devices page. The archive branch also shows the Archived record on the source Project Devices page. Product screens are redrawn with demo data from the supplied references.
- Verified v4 in Reports: 4,530 decoded frames, 151 seconds, H.264 1920×1080 at 30 fps, AAC stereo, eight chapters, −18.8 dBFS mean and −0.9 dBFS peak. All 14 narration cues matched with no measured shift at 10 ms resolution. The 29 SRT cues match the embedded caption text without overlap. Music matched its source at three speech gaps, and the Archive Next click was measured. Inspected ten sampled frames and the archive scene at 1080p. Listening and continuous playback remain pending.

## V5 visual pass

- User approved the v4 clip and requested more motion and a fuller composition. V5 adds numbered step markers, animated edge graphics, status transitions in the option comparison, animated connectors between device rows and callouts, click spotlights, verification checks and continuous progress.
- Render the `device-move-wide` composition with the same v4 timing and `--muted` to `out/device-move-wide-v5-picture.mp4`. Package with FFmpeg using the v5 picture and the approved v4 AAC stream, metadata and eight chapters. Keep the same English SRT and extract a new thumbnail from v5.
- Verified v5 in Reports: 4,530 decoded frames, 151 seconds, 1920×1080 at 30 fps, eight chapters, −18.8 dBFS mean and −0.9 dBFS peak. The AAC stream SHA-256 and all 7,080 packet hashes and timestamps match v4. A 1080p verification scene and ten frames from the exported MP4 were inspected. Continuous playback was not reviewed.
