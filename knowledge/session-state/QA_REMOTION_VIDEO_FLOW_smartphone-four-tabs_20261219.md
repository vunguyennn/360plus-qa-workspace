# Smartphone four tabs | 2026-12-19
- Storyboard v1 awaiting Vu. Source Guides/Smartphone_4_Tabs.pdf pp. 1–44. Story follows Sam and Kelly at Gate 3 with demo IDs 701/702.
- Workspace/qa-shorts/flows/smartphone-four-tabs.md and src/clips/smartphone-four-tabs/script.en.json. Nine scenes, 41 English cues, estimate 2:36.
- From Workspace/qa-shorts set NODE_PATH to F:/AI-Workspace/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules and run node flows/smartphone-four-tabs.cjs to regenerate spec, script and Reports/Smartphone_Four_Tabs_Storyboard_v1.{html,png}. Edit TSX first. Inspected nine drawings. No live capture, app operations, TTS or MP4.
- After approval copy Device Move v6 and SOS per-cue voice tooling per Bridge A. Use full web frame and word highlights in preview. Check license eligibility, then preview and await ok render before full export and Bridge C.

## Preview v1
Vu requested production after the board. Await "ok render" for full export. Delivered Reports/360Plus_Smartphone_Four_Tabs_Ava_Wide_Preview_v1.{mp4,en.srt,jpg}. Artwork is recreated with React/SVG and demo data. No live app actions.
- From Workspace/qa-shorts use runtime Python -X utf8 scripts/sos-rule-voice.py smartphone-four-tabs (cached 41 cues, no mismatches, voiced -19.5 to -19.2). Keep raw files local.
- Preview command: node node_modules/@remotion/cli/remotion-cli.js render src/index.ts four-tabs-preview out/ft-preview.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709. Then runtime Python scripts/four-tabs-check.py. Full composition four-tabs. Before full export align the longer menu sequence, phone app transition, navigation and Files detail with the approved board. Regenerate full SRT from the actual edit offsets and check Bridge C.
- Preview 2353 frames at 30 fps 1080p TV BT.709, 48 kHz AAC. 22 cues, 26 captions, 11 encoded frames inspected, decode clean. Integrated -17.6 LUFS, peak -2.2 dBFS, LRA 2.5 LU. All 22 speech onsets above preceding gaps. No uninterrupted viewing or listening. Organizational Remotion license status unknown.

## Expanded storyboard v2 — awaiting review
- Vu requested all 21 commands and deeper four-tab explanations. Per Vu, Log records device history including new location reports, sent commands and config updates. Scene 28 is a separate illustrated timeline, with demo times and no invented product event strings.
- Use flows/four-tabs-v2.txt and flows/four-tabs-v2.tsx from Workspace/qa-shorts. Set NODE_PATH as above and run node flows/four-tabs-v2.cjs to rebuild HTML, contact sheets, flows/smartphone-four-tabs-v2.md and flows/four-tabs-v2.en.json. No v1 media or timing replaced.
- Reports/Smartphone_Four_Tabs_Storyboard_v2.html has 48 scenes, 194 English cues, estimated 12:52. PDF pages 41–44 match all 21 titles. Checked anchor targets and Log timeline. Render a new preview only after storyboard approval. Do not reuse v1 cut ranges for the new script.

## V3 full video requested
Vu explicitly requested the full export after edits. Four contiguous tab sections, all 21 commands, per-command character gestures. Record Only uploads to Files after stopping, Stream Only uploads to Collects, combined mode uploads both. This applies to audio and video. Cancel SOS uses generic permission wording. Source PDF plus Vu’s corrections take precedence over v1/v2.
- Storyboard Reports/Smartphone_Four_Tabs_Storyboard_v3.html, source src/clips/four-tabs-v3/script.en.json. From Workspace/qa-shorts run runtime Python scripts/sos-rule-voice.py four-tabs-v3 then node scripts/four-tabs-v3-check.mjs. Set NODE_PATH as above and run node flows/four-tabs-v3.cjs. Run node scripts/four-tabs-v3-review.mjs to stage exact media, render stills and a three-second sample. No operational device actions or recordings. No real identifiers.
- 49 scenes, 199 Ava cues, 287 captions, 23206 frames. No boundary mismatch. Per-cue voiced RMS -19.6 to -19.2. Sample decoded. TypeScript only two pre-existing bcevent/Beats errors. Render in progress, log out/ft3-render.log.
- Render command: node node_modules/@remotion/cli/remotion-cli.js render src/clips/four-tabs-v3/entry.ts four-tabs-v3 out/ft3.mp4 --public-dir=out/v3-public --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709
- Next run runtime Python scripts/four-tabs-v3-verify.py, review out/ft3-check.png, copy versioned MP4, thumbnail and disjoint SRT to Reports and verify.

## V3 delivered
- Reports/360Plus_Smartphone_Four_Tabs_Ava_Wide_Final_v3.mp4 (173282141 bytes, hash matches export), .en.srt and .jpg. Command at 00:12, Log at 06:50, Collects at 09:04, Files at 11:01, recap at 12:35.
- Full decode passed 23206 frames, 773.55 s, 1080p30 H.264 yuv420p TV BT.709, AAC 48 kHz stereo. -17.4 LUFS, LRA 2.6 LU, true peak -2.0 dBFS. Inspected 12 exported frames. 196 of 199 onsets above the prior gap. Verified the three quiet starts by waveform correlation (0.989 or greater, 0 ms lag), plus distributed samples including the revised Cancel SOS cue. No continuous listening or viewing. All 287 SRT captions checked against source. No further render pending.

## V4 | Changes from Vu's nine reference images
- Preserve V3 deliverables. New composition four-tabs-v4 uses a seated Sam with feet under the desk, headset and open palm poses, Kelly with a shared hair/head pivot, one trouser color, revised steps and a wrist-anchored phone grip. Both intro and recap now use the action characters.
- The seven prototype shortcuts run left to right as Take Photo, Start Audio, Start Video, Start/Stop Live Tracking, Vibrate, Toggle Camera, Quick Actions. The two start menus have the requested three modes in prototype order. Show only Queued and Processed on the same queue ID. Preserve the prior terminology exclusion.
- Regenerate from Workspace/qa-shorts using the previous procedure with four-tabs-v4. Run scripts/sos-rule-voice.py four-tabs-v4, node scripts/four-tabs-v4-check.mjs, node flows/four-tabs-v4.cjs, node scripts/four-tabs-v4-review.mjs. 202 Ava cues (-19.6 to -19.2 voiced RMS), 287 captions, no boundary mismatches. The sample decoded and character poses were inspected before small final shoe, grip and stride adjustments. No raw screenshot assets in the video.
- Full export in progress, out/ft4-render.log. Command: node node_modules/@remotion/cli/remotion-cli.js render src/clips/four-tabs-v4/entry.ts four-tabs-v4 out/ft4.mp4 --public-dir=out/v4-public --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709
- Next run scripts/four-tabs-v4-verify.py, inspect encoded frames and verify delivery files.

## V4 delivered
- Reports/360Plus_Smartphone_Four_Tabs_Ava_Wide_Final_v4.mp4 (167814995 bytes, hash matches), .en.srt and .jpg. All 23316 frames decoded, 12:57.22, H.264 1080p30 TV BT.709 and AAC 48 kHz stereo. Integrated -17.4 LUFS, LRA 2.6 LU, peak -2.1 dBFS.
- Reviewed 12 encoded frames. Waveform checks against the 7 shortcut cues, corrected queue cue and six distributed points had 0 ms measured offset. The additional quiet-onset checks also matched. Checked 287 captions and all 49 storyboard links. No uninterrupted viewing or listening. V3 remains available.

## V5 | Beginner guide script for review
- Script rewrite only. No new video, TTS, live actions or link sharing. Retain v4 character motion and toolbar art for production. Source is src/clips/four-tabs-v5/script.en.json. Run node flows/four-tabs-v5.mjs in Workspace/qa-shorts to rebuild flows/smartphone-four-tabs-v5.md and Reports/Smartphone_Four_Tabs_Script_v5.html.
- 22 scenes, 115 English cues, estimate 7:57 based on v4 speech rate. Checked all 21 command labels, four contiguous sections, excluded utility topics, navigation targets. Use the five new reference images only for layout. Live has Share Live Link and no Download or Delete. Permissions and expiry are configurable. Demo names and drawn map only.
- Next after review, build a new composition for these 22 scenes. Do not apply v4 scene numbers to v5. Preserve the mode destinations specified by Vu.

## V5 | Full render approved and delivered
- Vu approved the full render and sending the English lines to Edge TTS for Ava. Used four-tabs-v5/entry.ts, shared v4 actors, new 22-scene composition and prototype toolbar. All activity is simulated. No live requests or shares.
- Reports/360Plus_Smartphone_Four_Tabs_Ava_Wide_Final_v5.mp4 (90,120,340 bytes), .en.srt and .jpg matched source hashes. Full decode 13,251 frames, 7:21.71, H.264 TV BT.709 1920x1080 30 fps, AAC stereo 48 kHz. Audio measured -17.3 LUFS and peak -2.1 dBFS. All 115 speech checks matched with 0 ms measured offset, minimum correlation 0.9436. 166 captions checked. Reviewed stills across 22 scenes, a short Send sample and 12 encoded frames. No continuous viewing or listening.
- Run scripts/four-tabs-v5-check.mjs after generating voice, scripts/four-tabs-v5-review.mjs before rendering, and scripts/four-tabs-v5-verify.py on out/ft5.mp4 after rendering. Existing unrelated tsc diagnostics in bcevent/Beats.tsx at 283 and 322.
