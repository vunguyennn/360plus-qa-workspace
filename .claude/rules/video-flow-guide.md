# Rule — Video flow guide (always on; Vu 2026-12-16)

**Trigger:** Vu says "làm video flow guide" (or video hướng dẫn / guide video cho một component, flow, chức năng 360 Plus) and gives steps as bullets.
- Method bridge (Vu 2026-12-17): `knowledge\Video_Build_Method_Bridge.md`, build exactly like Claude's v20 (Remotion + kit, per-cue voice, word-anchored beats, acceptance gates); no Pillow/ffmpeg image stitching or audio patching.
- Procedure for every agent (Claude, Codex, agy): `knowledge\Video_Flow_Guide_Playbook.md` (flow spec -> storyboard for Vu to approve -> preview -> render only on "ok render"). Rendering/tech: `knowledge\Video_Production_Playbook.md` (sections 17, 18, 19). Project `Workspace\qa-shorts`, specs in `Workspace\qa-shorts\flows\`.
- Vu only supplies the title and bullets; ask ONE combined question for anything missing (language, 16:9 default, length). Unknown UI labels are marked `?` and asked, never guessed.
- Illustration style only (testcase/training look), generic data, no fake product UI, no real data or credentials. STOP for Vu approval after the storyboard; no full render until Vu says so.
- Commit and push each finished batch (COMMIT.md); checkpoint in `knowledge\session-state\`.
Related: [[token-optimization]]. Skill: `qa-video-flow-guide`, `qa-remotion-video`.
