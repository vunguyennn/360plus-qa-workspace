# QA Remotion Video Flow — device-register-mobile — 2026-12-16

- Vu approved the 65-second English storyboard, Ava voice, and illustrative treatment of unconfirmed labels.
- Delivered a 12-second preview of storyboard steps 6–7 under Reports/360Plus_QA_Device_Register_Mobile_Ava_Preview_v1 (MP4, SRT and JPG).
- In Workspace/qa-shorts, use the Codex runtime Python to run scripts/device-register-mobile-preview.py for Ava audio and timings. With the existing music and SFX assets, run the command below.
- Checked H.264, AAC, 1920×1080, 30 fps, 360 rendered frames, full error-free decode and six sampled frames. Measured five narration alignment points with zero detected shift. Mean audio level −22.6 dBFS and peak −2.5 dBFS. Listening and continuous playback review are pending.
- Next action is to collect preview feedback before advancing to the full video. Full render requires Vu's “ok render”.

```powershell
npx remotion render src/index.ts device-register-mobile-preview out/device-register-mobile-preview.mp4 --codec=h264 --crf=18 --concurrency=2
```

## Full guide delivered

- Vu authorized the full render using the three web screenshots and the mobile registration recording. The guide uses only drawn illustrations, sample data, and the visible control labels.
- Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v1.mp4 plus matching .srt and .jpg. English Ava, 10 scenes, 12 narration cues, four chapter markers.
- Full decode passed. Verified 65.00 seconds, H.264 and AAC, 1920×1080, 30 fps, 1,950 frames, 14 sampled frames plus a full-scale Details check. Observed no offset at 12 measured narration points. Mean −20.9 dBFS, peak −2.0 dBFS. Human listening and continuous playback review are pending.
- Regenerate the voice and SRT with the Codex runtime Python and scripts/device-register-mobile-full.py from Workspace/qa-shorts. With the existing music and SFX, run the command below.
- TypeScript still reports the two existing TS2783 errors in bcevent/Beats.tsx.

```powershell
npx remotion render src/index.ts flow-device-register-mobile out/flow-device-register-mobile.mp4 --codec=h264 --crf=18 --concurrency=4
```

## Full guide v2 delivered

- Web appears inside a laptop and the app inside a portrait phone. In shared scenes the laptop is on the left and the phone is on the right. Removed the on-screen illustration label. Recorded the rule in both video playbooks.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v2.mp4 and matching .srt and .jpg.
- Verified complete decode, four chapters, 65.00 seconds, 1,950 frames at 1920×1080/30 fps, 14 visually checked frames including all three shared scenes, and a full-scale Invite Code view. Checked subtitle alignment at all 12 narration cues.

## Full guide v3 delivered

- Vu approved mockup 2. Applied 16:10 laptop and 9:19.5 phone frames throughout, with shared device widths of 760 px and 188 px. The phone and separate close-up show the same typed Invite Code. The close-up follows the Register tap into the registering state.
- Updated both playbooks with device proportions and guidance on using a linked close-up.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v3.mp4 and matching .srt and .jpg.
- Verified full decode, four chapters, 65.00 seconds, 1,950 frames at 1920×1080/30 fps. Inspected 15 frame samples and the full-size code-entry view, and verified subtitle alignment with all 12 narration cues.

## Figma storyboard v4 delivered

- Read the 10 scenes and motion cues from the supplied Figma storyboard. The flow spec links to the storyboard frame.
- Matched the navy split title, pale blue body, three device setup cards, and four recap cards. Used drawn product UI with sample data. Preserved approved device proportions, zoomed controls, Ava narration, and timing.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v4.mp4 and matching .srt and .jpg. Verified full decode, 4 chapters, 1,950 frames at 1920×1080/30 fps, 15 visually inspected frames, and alignment with all 12 narration cues.
- Remotion rendered using the installed Chrome executable with chrome-for-testing mode after the bundled headless browser timed out on the short sample. Use the full composition above with that browser configuration if needed.

## Product-reference guide v5 delivered

- New Smartphone Details shows the eight fields in reference order, including the country-code control within Device Mobile Number. Fixed Asset ID stays empty and is marked optional. Regenerated only the Ava line for that scene and updated its subtitle.
- The Android install shot uses an App Store-style product layout with Play Store and Install wording. Mobile screens follow the supplied recording for Invite Code, Domain Name, REGISTER, Registering Device, and Welcome. Values are generic.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v5.mp4 and matching .srt and .jpg. Verified full decode, four chapters, 65 seconds, 1,950 frames at 1920×1080/30 fps, 15 sample frames, full-size Details, and alignment at all 12 narration cues.

## Prototype navigation and motion guide v6 delivered

- Used Figma scenes 2:372 and 2:546 to redraw the command bar, left Manage rail, Devices selection, device grid, add button, and opening device-type menu with generic data.
- Added movement in the light multicolor background, color-coded title and subtitle accents, and click cues. The light final sequence shows four connected icons.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v6.mp4 and matching .srt and .jpg. Verified after the pointer correction using full decode, four chapters, 65 seconds, 1,950 frames at 1080p/30 fps, 16 sampled frames, a full-size device-picker check and all 12 narration cues.

## Devices grid and navigation v7 delivered

- Updated both left menus, device-type picker and grid from the Figma storyboard. Reused the same web layout for the new device row, Invite Code, and Last Report. Updated the New Smartphone Access tab with example project/subsite choices and the prototype controls.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v7.mp4 and matching .srt and .jpg. Verified full decode, four chapters, 65 seconds, 1,950 frames at 1080p/30 fps, 16 sampled frames, two full-size navigation/picker frames, and all 12 narration cues.

## Android and iPhone installation v8 delivered

- Regenerated Ava cues 1 and 2 for both platforms. The installation scene names Google Play for Android and the App Store for iPhone. The supplied App Store image is cropped to the store listing and rendered inside the phone frame.
- The blank Details field shows only “Fixed Asset ID”. The script omits filling that field.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v8.mp4 and matching .srt and .jpg. Verified full decode, four chapters, 65 seconds, 1,950 frames at 1080p/30 fps, 16 sampled frames, full-size install and Details views, and alignment of all 12 cues.

## Final acceptance

- Vu approved v8 as final and selected it as the default style for later flow guides.
- Updated the flow spec to mark final acceptance. The two playbooks capture the visual standard, prototype mapping, limits on reference data, rendering issues and verification checklist.
- The accepted MP4, SRT and thumbnail remain under the Full_v8 filenames. No render was requested for this documentation update.

**2026-12-17 · v9**. Vu requested the Device Move format for the existing registration flow. The v8 original remains available. The v9 composition register-v9 uses the new PlusLogo and 44 px Add button. The store image is replaced by two React cards. Details and Access have separate scenes. The demo code is DEMO123. The Register control and phone show the same registration state.
- Delivered Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v9.mp4, .en.srt and .jpg. 12 scenes, 13 Ava cues, 19 caption chunks, 1722 frames at 30 fps (57.4 seconds). No timing fallback, voiced −19.5 to −19.3 dB.
- Reviewed 51 stills, 8 follow-up stills and 11 encoded samples. Corrected the Smartphone menu target, the Register pointer and Last Report caption break. Full decode clean. H.264, 1080p TV BT.709, AAC 48 kHz. −17.9 LUFS, 2.9 LU range, peak −2.8 dBFS. 13/13 onset checks passed, 0 ms peak correlation lag. Only the two existing bcevent/Beats diagnostics remain. No listening or continuous playback review.
