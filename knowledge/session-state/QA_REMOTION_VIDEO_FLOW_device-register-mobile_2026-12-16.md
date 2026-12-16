# QA Remotion Video Flow — device-register-mobile — 2026-12-16

- Vu approved the 65-second English storyboard, Ava voice, and illustrative treatment of unconfirmed labels.
- Delivered a 12-second preview of storyboard steps 6–7 under Reports/360Plus_QA_Device_Register_Mobile_Ava_Preview_v1 (MP4, SRT and JPG).
- In Workspace/qa-shorts, use the Codex runtime Python to run scripts/device-register-mobile-preview.py for Ava audio and timings. With the existing music and SFX assets, run the command below.
- Checked H.264, AAC, 1920×1080, 30 fps, 360 rendered frames, full error-free decode and six sampled frames. Measured five narration alignment points with zero detected shift. Mean audio level −22.6 dBFS and peak −2.5 dBFS. Listening and continuous playback review are pending.
- Next action is to collect preview feedback before advancing to the full video. Full render requires Vu's “ok render”.

```powershell
npx remotion render src/index.ts device-register-mobile-preview out/device-register-mobile-preview.mp4 --codec=h264 --crf=18 --concurrency=2
```
