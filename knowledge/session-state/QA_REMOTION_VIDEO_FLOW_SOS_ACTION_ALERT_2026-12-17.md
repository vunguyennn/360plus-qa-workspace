# SOS Action Alert flow preview

Vu approved the English script and Ava voice and requested a 16:9 preview covering all nine Step 2 triggers.

- Script: `Workspace/qa-shorts/flows/project-subsite-sos-action-alert-script.en.md`.
- Preview builder: `Workspace/qa-shorts/scripts/sos-action-alert-preview.py` (Pillow and FFmpeg). It reads the approved local Ava MP3 and the checked-in Ava word timestamps. Run from the repository with the Codex runtime Python.
- Local inputs: approved Ava narration in `Reports/` and the December 17 references in `Downloads/360Plus_References/`. The builder uses selected UI crops and reconstructs the other screens with demo data. The map is illustrative. The mobile countdown follows the supplied recording and is recreated at the three countdown beats.
- Review output: `Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Preview_v11.mp4`. The final Remotion composition and production render follow preview approval.

- V2 uses the generated playbook music and stock chime, swipe, pop, click, and ding. Music is ducked under the approved Ava track and fades out on the end card. The preview adds scene-entry motion, a two-second hook, and a 100-frame recap.

- V3 updates When These Devices to show one individual smartphone, with All devices reserved for project/subsite-wide rules. The replacement Ava cue is in Reports and its timestamps are checked in. The edit preserves the rest of the approved voice, restores the prototype's horizontal trigger selector, and adds timed pointers and click rings.

- V4 adds an Alert Type choice beat showing Info Alert and Action Alert, keeps Action Alert as the worked SOS example, and uses New York City schematics in every map shot. Two new Ava cues replace only the relevant parts of the original narration. Motion includes map markers, alert handoff, and three timed countdown states.

- V5 removes explanatory text cards, uses unframed icons and moving signals, and puts the emphasis directly on the product controls and map actions. Captions use outlined text. It retains the V4 narration and New York map work.

- V6 uses wide reframed and locally sanitized prototype wizard screenshots, reconstructs Manage and Rules around the reference navigation, zooms the Manhattan schematics in, and uses a vector cursor with a fine click ring. English captions use a low boxed treatment. No source screenshot is committed.

- V7 removes per-shot screen zoom, animates event sources and outcomes in Step 2, and updates the recipient and result cues to show Kelly receiving an Activity notification. Only Kelly is selected; email and SMS are illustrated as separately configured delivery channels.

- V8 reframes the intro and recap around Set Up a Rule, Receive an Alert, restores all three recipient channels for Kelly using demo contact details, and animates the notification in the Activity drawer. Caption styling follows Move Device v5. Only the opening, Recipients, and Activity Ava cues were regenerated.

- V9 uses the light Move Device palette for all scenes, including the opening and close. Web views and dialog close-ups include a demo Kelly avatar. Open Project restores the two navigation rails and grouped sidebar. Kelly’s Activity shows demo notifications modeled on the prototype. Caption type is 36 px in the existing white panel; the Ava track is unchanged.

- V10 keeps product masthead and avatar on grid views, removes the added masthead from wizard close-ups, anchors UI panels to a consistent top edge, spaces the title and captions, and breaks the opening and close into three timed UI states on the existing light background.

- V11 uses the supplied prototype glyphs in both sidebars and the primary toolbar, changes the Outlook button to Open 360 Plus and revoices its cue, and restores the approved Move Device v5 33 px caption design with staggered word entrance. Grid screenshots are reconstructed with demo data. Wizard close-ups stay free of the product toolbar.

## Final delivery

- Vu approved preview V11 for final export. The final MP4, English SRT and thumbnail are in Reports under 360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final. The MP4 was packaged with eight chapters anchored to the approved narration. Compressed video and audio SHA-256 stream hashes match the approved preview. The export retains all nine trigger beats, the Move Device caption treatment and 33 px type, and the approved motion.

**Refined final V12.** Vu requested a full final with more engaging visuals and close prototype fidelity. The cut opens with the SOS handoff, highlights controls using enlarged crops of the approved UI, and uses the same Kelly demo identity through Activity, email and SMS. The walkthrough runs to 2:27.567. All nine triggers follow as a reference chapter, with a 2.4-second closing hold. The approved Ava narration was re-ordered at the chapter boundary and mixed with the kit music and effects.

- Delivery files in Reports share the stem `360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v12` and use `.mp4`, `.en.srt` and `.jpg`. Copies matched their source SHA-256 hashes.
- Rebuild from the repository with the Codex runtime Python and `Workspace/qa-shorts/scripts/sos-action-alert-refined.py`. The builder expects the approved clean plates, shot metadata and narration stem at `Workspace/qa-shorts/out/sos-preview-v11`. Use `--sample` for nine 1080p inspection frames. Full renders land in `Workspace/qa-shorts/out/sos-refined-final`.
- Verification covered a full decode of 6,336 frames, 1920×1080 at 30 fps, 3:31.200, H.264 video, AAC stereo, nine chapters and 82 ordered English subtitle cues. Audio measured −18.8 dB mean and −2.3 dB peak. Ten final audio windows matched the remixed narration at zero measured offset. Visual inspection covered sampled frames across the recut and the new closing hold. Listening and continuous visual playback remain unchecked.

**Refined final V13.** The editor pass retimes scene changes to the Ava narration and maps each pointer tip, press ring and focus area through the displayed prototype crop. The editorial icons use richer colors while the product control glyphs stay sourced from the prototype. Overview follows Vu’s populated example, with the Info Alerts empty state, dummy Action Alerts and Files, and two SOS recording cards in Collects. The desktop Live Map and three location-trigger examples use Vu’s flat Lower Manhattan satellite reference. The mobile plates use the original recording for app controls, countdown and status, with a light street map and a demo position at City Hall, New York, USA in place of the captured location. Ava’s SOS spellings were tightened and the two subtitle cues that split the acronym were merged.

- Rebuild with `scripts/sos-action-alert-refined.py` using the V11 clean plates and narration, the original mobile prototype video in the local Downloads reference folder, and the supplied map reference at `out/sos-refined-v13/prototype-live-map-2d.png`. Those reference assets and rendered media remain local. The V13 delivery files share the stem `Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v13`.
- Verified the delivered 1920×1080, 30 fps final by decoding all 6,336 frames across 3:31.200 and nine chapters. Checked 24 extracted frames, including the ten pointer landings and the separately anchored mobile tap. Verified 80 ordered subtitle cues, timing for twelve SOS pronunciations, and zero measured audio offset at eleven tested windows. The copy hashes match and the mean volume is −18.8 dB. Direct listening and continuous visual playback remain unchecked.

**Refined final V14.** Removed screen dimming from all timed emphasis. The prototype-style Rules grid now includes selection checkboxes, device columns, Created sorting, row actions and pagination. The opening, confirmation and Activity use this same screen. Activity opens as a right drawer with the unread SOS alert, a timestamp and older demo notifications. Editorial icons use flat fills and outlines, and maps omit added city labels. The City Hall demo position and the approved Ava audio remain in the cut.

- Rebuild with `scripts/sos-action-alert-refined.py` from the same local inputs as V13. The script loads Vu’s supplied map from `out/sos-refined-v13/prototype-live-map-2d.png` and writes the new release to `out/sos-refined-v14`.
- The delivered MP4, SRT and thumbnail are in Reports with the `Final_v14` suffix. Verified by full decode of 6,336 frames across 3:31.200, 26 sampled frames, ten cursor landings and one mobile tap. Three before/during comparisons found no measurable dimming outside the focus regions. The AAC stream and the 80-cue English SRT match V13 by hash. Direct listening and continuous visual playback remain unchecked.

**Voice polish V15.** Vu approved the overall cut and requested smoother SOS pronunciation. `scripts/sos-action-alert-voice-polish.py` re-records 11 complete sentences in Ava English +10%, sending SOS as one speech-engine token in context. It reuses the V14 picture stream, chapters, English SRT and thumbnail. The MP4, SRT and thumbnail are in Reports with the `Final_v15` suffix.

- Verified 12 SOS tokens against an explicit letter pronunciation and a single-syllable control. All 12 were closer to the letter reference, with no internal low-energy gap at the 10 ms analysis resolution. The largest modeled caption boundary change was 169 ms. Decoded all 6,336 frames in the delivered 3:31.200 MP4 and verified the video stream and SRT hashes against V14. Mean audio level was −18.9 dB and peak was −2.2 dB. Direct listening remains unchecked.

**Voice cadence V16.** Vu reported uneven delivery and lag in Send SOS on the Phone. A single Ava take now covers its three sentences. The phone section places the spoken SOS over the tap, the countdown wording during the countdown, and the confirmation sentence at approximately 1:40.51, within one video frame of the initiated state at 1:40.53. Waveform analysis located seven other long mid-sentence gaps, which were shortened without changing the cut.

- Build with `scripts/sos-action-alert-cadence.py`, the V15 narration stem, the V14 interaction timing and the V15 delivery. V16 MP4, SRT and thumbnail are in Reports. Verified all 6,336 frames and nine chapters, identical V15 picture and SRT hashes, and zero measured audio offset at 12 tested windows. The phone gap after “smartphone” went from 460 ms to 320 ms. Mean audio level was −18.8 dB and peak was −2.2 dB. Direct listening remains unchecked.

**Voice-only phone scene V17.** Vu reported interference in Send SOS on the Phone. At the SOS tap, the residual from the V16 backing and effects measured −21.5 dBFS while narration measured −29.8 dBFS in the same window. `scripts/sos-action-alert-clean-phone.py` uses one uninterrupted Ava take with fixed gain and no time stretching. It fades out the existing mix before the take and restores it after the words finish. The V16 PCM outside those fades is exact, and the replacement interval contains only the new centered narration.

- V17 MP4, SRT and thumbnail are in Reports. Verified 6,336 fully decoded frames, nine chapters, and picture and SRT hashes identical to V16. In 35 voiced-gap windows the level went from −19.4 dBFS in the previous pre-master mix to −56.2 dBFS in the final MP4. The final decoded AAC matched the new voice at nine measured windows. Direct listening remains unchecked.

**Phone remix V18.** Vu reported that removing the music made the chapter sound wrong and the narration still felt unnatural. The phone chapter now uses three newly written, shorter sentences from one Ava take at her normal rate. The original soundtrack is continuous at a fixed level under the voice, using the same music position as the surrounding scenes. The loud click is absent from this chapter. The five phone subtitle cues were rebuilt from the new word timing. Build with `scripts/sos-action-alert-phone-remix.py` using the V14 clean plates and overlay tracks, the V16 mix, the local soundtrack and the V17 SRT.

- Delivered MP4, SRT and thumbnail in Reports with suffix `Final_v18`. Verified full decode of 6,336 frames, 3:31.200 duration and nine chapters. The decoded music bed measured −32.5 dBFS, with about 11 dB of separation from the voice. The mix matched the expected waveform at ten tested phone windows. Checked eight phone frames for captions and states and eight outside frames against V17. Outside the phone window the pre-encode mix matches V16, and the other 75 subtitle cues match V17. Direct listening remains unchecked.
