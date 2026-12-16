# Broadcast Event wide mockup — 2026-12-16

The 15-second variant uses composition `bcevent-wide-preview-15s-en` and `script.15s.en.json`. It retains the US English Ava voice and uses a smaller floating form crop next to the animated QA checklist. Run `scripts/bcevent-wide-preview.py --15s` from the project with the Codex runtime Python. Delivery files use the stem `Reports/360Plus_QA_BroadcastEvent_Ava_Wide_15s_Preview_v1`.

- Composition `bcevent-wide-preview-en` in `Workspace/qa-shorts/src/clips/bcevent/wide` covers Schedule for Later, the 14:30 and 13:30 examples against 14:00, the past-time validation message, and Save as Draft with an empty schedule. The Alert Center shell uses the product kit. The form and QA notes are drawn illustrations.
- The four-line English script is `script.en.json` in the composition folder. From `Workspace/qa-shorts`, run `scripts/bcevent-wide-preview.py` with the Codex runtime Python to create Edge TTS audio (`en-US-AvaMultilingualNeural`, +10%), frame timings and the SRT.
- Render with `npx remotion render src/index.ts bcevent-wide-preview-en out/bcevent-wide-preview-en.mp4 --codec=h264 --crf=18`. Keep the existing music and chime/pop assets available in the project public folder.
- Delivery files are MP4, SRT and JPG under `Reports/360Plus_QA_BroadcastEvent_Ava_Wide_Preview_v1`. Verified full H.264/AAC decode, 600 frames at 1920×1080 and 30 fps, one chapter, eight frame samples, and five audio anchors with no measured offset. Mean volume −19.7 dB, peak −2.0 dB. Pronunciation and continuous playback have not been reviewed.
