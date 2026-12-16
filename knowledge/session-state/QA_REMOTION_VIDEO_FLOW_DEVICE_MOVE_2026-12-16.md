# Device Move video guide

- Deliverable: English landscape video for moving one smartphone between Projects or Subsites in the same workspace, with and without archive.
- Figma workflow node `8:2`; the Devices list and row menu are `7:3` and `7:4`, Archive is `7:5`, and Access is `7:2`.
- Source: `Workspace/qa-shorts/flows/device-move.en.json` and `Workspace/qa-shorts/src/device-move-wide.tsx`. The composition uses the shared Devices laptop with demo data.
- Narration: From `Workspace/qa-shorts`, use the Codex runtime Python to run `scripts/device-move-narration.py`. This generates 10 Ava English cues in `public/flow-device-move`, plus `out/device-move-timing.json` and `out/device-move.en.srt`.
- Render: `npx remotion render src/device-move-wide.tsx device-move-wide ../../Reports/360Plus_Device_Move_Ava_Wide.mp4 --codec=h264 --crf=18 --concurrency=6 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=90000`.
- Knowledge boundary: Both move outcomes were documented for a Project destination. The Subsite archive outcome is illustrated using the same wizard and remains unverified on live QA for this guide.
- Verified final MP4: 81 seconds, H.264 1920×1080 at 30 fps, 2,430 decoded frames, one AAC stereo stream. All 10 narration envelopes matched the source at their expected cue positions with 10 ms measurement resolution. External subtitles match the English script. Six extracted frames inspected. The list behind the sample wizard uses generic device names. Pronunciation and continuous playback were not reviewed by ear.
