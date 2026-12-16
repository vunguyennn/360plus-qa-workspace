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
