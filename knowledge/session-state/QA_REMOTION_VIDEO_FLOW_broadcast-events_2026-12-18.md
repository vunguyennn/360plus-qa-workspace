# Broadcast Events guide · 2026-12-18

- Vu approved English Ava, 16:9, 6–7 minutes, diagrams for missing screens, storyboard and full production.
- Inputs are the 11-part brief, diagram and 32 relevant UI references. Ignore image 6. No live QA or sends.
- Spec and shot list in Workspace/qa-shorts/flows/broadcast-events.md.
- Script in Workspace/qa-shorts/src/clips/broadcast-events/script.en.json. 23 scenes, 98 cues, estimated 06:38.
- Keep Standard, survey and reminder records separate. Use fictional data only.
- Follow Video_Build_Method_Bridge.md A and C. Reuse device-move-v6 and sos-rule-voice.py.
- Measured 12,117 frames at 30 fps. 98 voiced cues from −19.6 to −19.2 dB. 151 subtitle intervals.
- Reviewed 121 sampled stills, corrected pointer and footer positions, decoded the 150-frame preview. Only the two known bcevent/Beats TS2783 errors.
- Revision after approval uses five additional wizard references, New Question, answer variants, an animated sender and Kelly, notification motion and the conditional field reveal. Reviewed 20 wizard samples and 26 character samples. Removed a stray glyph spotted at full scale.
- Full render started for flow-broadcast-events. See out/be-v4.log. Next run scripts/broadcast-events-check.py on the MP4, inspect encoded frames and deliver.
