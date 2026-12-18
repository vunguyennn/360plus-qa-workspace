Smartphone Overview | 2026-12-18 | Awaiting storyboard approval
Source Guides/Smartphone_Overview.pdf pages 1–19. Vu chose Ava and English captions, wide, about three minutes.
Workspace/qa-shorts/flows/smartphone-overview.md and .board.tsx, src/clips/smartphone-overview/script.en.json.
Reviewed Reports/Smartphone_Overview_Storyboard_v1.png locally. Ten scenes. Alex and Kelly are fictional.
No live capture. Last three expanded panels use guide references only. No audio, timing, composition or video yet.
After storyboard approval use Device Move v6 and SOS per-cue pipeline per Video_Build_Method_Bridge. Preview first. Full render only on ok render.

V2 supersedes v1. Vu requested detailed training with 360° Plus as the focus and the Broadcast Events v4 character on the right.
18 scenes, 127 cues verified against HTML and Markdown. Estimated 08:53 from Broadcast Events v4. Not timed audio.
Run node flows/smartphone-training.cjs from Workspace/qa-shorts with sharp in NODE_PATH. Edit flows/smartphone-training.txt and .tsx first.
Reports/Smartphone_Overview_Training_v2.html and three PNG sheets reviewed via SVG output. No video rendered. Awaiting storyboard approval.
V3 replaces scene 5 with five illustrated actions, one per matching Activity State icon and spoken cue. Reviewed Reports/Smartphone_Overview_Training_v3_Activity.png and verified 18 scenes, 130 cues in v3 HTML. Estimated 08:59. Storyboard approval pending. No animation or audio rendered.

Production v1 requested 2026-12-18. Entry src/clips/smartphone-overview/entry.ts, registered as flow-smartphone-overview.
Use scripts/smartphone-overview-voice.py (Demo Park is one boundary), scripts/smartphone-stills.mjs, scripts/smartphone-overview-check.py out/so-v1.mp4.
Render from Workspace/qa-shorts with node node_modules/@remotion/cli/remotion-cli.js render src/clips/smartphone-overview/entry.ts flow-smartphone-overview out/so-v1.mp4 --public-dir=out/so-public --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709
Copy brand, sfx, music.mp3 and normalized smartphone-overview/*.mp3 from public to the same paths in out/so-public before rebuilding.
130 cues at -19.5 to -19.2 dB voiced RMS. No boundary mismatches. 15,545 frames. Only two existing Beats.tsx TS2783 errors.
Reviewed 261 sampled stills across all scenes. Decoded 450-frame activity preview, adjusted foot contact, reviewed updated poses. Full render log out/so-v1.log.
Delivered Reports/360Plus_Smartphone_Overview_Ava_Wide_Final_v1.{mp4,en.srt,jpg}. All three SHA-256 comparisons passed. MP4 stays local.
Full decode 15,545 frames at 30 fps, 1920x1080 H.264 yuv420p(tv, bt709), 518.19 seconds. AAC stereo 48 kHz, -17.3 LUFS, LRA 2.6 LU, peak -1.2 dBFS.
130/130 cue correlations matched at 0 ms measured offset. 201 non-overlapping subtitles matched script. Reviewed 12 MP4 frames plus full-scale logo and character crops. No subjective audio review or continuous viewing. Await viewer feedback.

V2, 2026-12-18. User revisions override v1. Keep the v1 video and original guide intact.
Speed (Metric, Imperial, Knots) and independent Distance (Metric, Imperial) by workspace administrator. Gray badge when tracking is off even at 0m 2s. Upright running and cycling, phone Settings to Camera Off, Playback history, Go Invisible hides the marker.
Display Attributes based on the supplied GIF. Current Location to 10 Minutes, close/reopen, Breadcrumbs controls arrows, Tails controls the line. No private imagery in output.
One live collect at a time. Separate Live audio and video, normal PNG/JPEG and saved video, SOS audio versus ordinary audio. All landscapes drawn in SVG.
Use current src/clips/smartphone-overview/script.en.json as master. Historical v3 storyboard generator predates these edits. Current voice 151 cues, no timing fallbacks, -19.5 to -19.2 dB voiced. 18,208 frames, 233 caption chunks.
Decoded 266-frame movement sample. Render command as v1 with out/so-complete-v2.mp4 after refreshing out/so-public. Full render log out/so-complete-v2.log. Next verify MP4 and generate updated guide from its actual frames.

Final v2 includes the New York demonstration from frames 2969 to 4060 on a schematic Fifth Avenue by Central Park. Variable imperial speed, nearest cross street and synthetic coordinates follow the marker. At frame 3852 speed reaches zero while reports continue. Render output out/so-ny-v2.mp4. Check with scripts/smartphone-overview-check.py and scripts/smartphone-trace-check.cjs.
159 spoken cues and 249 captions across 19,298 frames. No boundary fallback. Expanded 29-page Vietnamese guide to be generated with scripts/smartphone-guide.py --video out/so-ny-v2.mp4 after encoding. Original PDF and v1 video preserved.

Delivered Reports/360Plus_Smartphone_Overview_Ava_Wide_Final_v2.{mp4,en.srt,jpg} and Guides/Smartphone_Overview_v2.pdf with verified SHA-256 copies. Local MP4 only. Original files preserved.
Full decode 19,298 frames, 643.29s, 1080p30 H.264 yuv420p(tv, bt709), AAC stereo 48kHz. -17.3 LUFS, LRA 2.6 LU, peak -1.2 dBFS. 159/159 cues matched at measured 0 ms lag and 249 subtitle intervals matched, no overlap. Visual sample grids and encoded frames reviewed. No subjective listening or uninterrupted playback.
Guide 29 pages, all 27 section times checked, original 34 distinct source URLs retained. Rebuild using scripts/smartphone-guide.py --video out/so-ny-v2.mp4.
