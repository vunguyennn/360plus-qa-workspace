# Device Move v6 · full render

Vu approved the storyboard and full render. The v5 MP4 and its source remain unchanged.
- Source in Workspace/qa-shorts/src/clips/device-move-v6. The starting point was the five-file sos-rule template and its voice script. Use the v6 JSON, timing and voice assets together.
- English Ava +10%, 14 scenes, 38 per-sentence recordings, 61 one-line captions. The raw cache stays local. Re-render from the normalized files to preserve this performance.
- 90 initial stills, 107 revised stills including 17 extra interaction frames, 13 caption boundaries and 9 field-label checks. Fixed split location names, idle pointer position and outline clearance above floating labels.
- The first encode revealed an outline touching Archive Name at full size. The second encode uses extra space around all four field labels. No audio patching.
- Composition device-move-v6, 4555 frames. Use the render command in HANDOFF.md. Verification files are local under out/move6-review.
- Final files in Reports/360Plus_Device_Move_Ava_Wide_Final_v6 with extensions .mp4, .en.srt and .jpg. The thumbnail comes from frame 260 of the final MP4.
- Full decode succeeded. H.264 1920×1080 30 fps, yuv420p TV BT.709, 151.833 s, AAC 48 kHz. Reviewed 11 final MP4 samples and four full-size field crops.
- All 38 cues measured −19.5 to −19.3 dB voiced RMS. No fallback word timings. All 61 captions match. Mix −17.3 LUFS, LRA 2.8 LU, peak −2.2 dBFS. All 38 onsets exceeded their preceding windows. Cross-correlation against the first second of each normalized cue at 12 kHz peaked at 0 ms lag.
- TypeScript diagnostics limited to two existing bcevent/Beats.tsx errors. No listening or continuous playback review.
