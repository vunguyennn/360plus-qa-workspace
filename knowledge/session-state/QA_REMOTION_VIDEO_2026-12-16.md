# Training wide preview — 2026-12-16

- Composition `training-wide-preview` uses a native landscape layout for the first two Training lines. The 24-entry English adaptation is in `Workspace/qa-shorts/src/clips/training/wide/script.en.json`.
- Edge TTS voice `en-US-AvaMultilingualNeural` at +10%. Run `scripts/training-wide-preview.py` with the Codex runtime Python from `Workspace/qa-shorts` to regenerate the two voice assets, timing and SRT.
- Render from the project with `npx remotion render src/index.ts training-wide-preview out/training-wide-preview.mp4 --codec=h264 --crf=18`. The preview needs the existing `public/music.mp3` and `public/sfx/{chime,pop}.mp3`.
- Delivered MP4, SRT and thumbnail under `Reports/360Plus_QA_Training_Ava_Wide_Preview_v1`. The video has 300 frames at 1920×1080 and 30 fps. H.264 and AAC decode fully. Mean volume −20.4 dB, peak −3.2 dB. Five sampled speech checks found zero shift at 8 kHz.
- Visuals are drawn illustrations. Pronunciation and continuous playback have not been reviewed. The full landscape clip awaits feedback on the 10-second preview.
