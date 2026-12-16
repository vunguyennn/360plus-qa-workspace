---
name: qa-video-flow-guide
description: Make a step-by-step guide video for one 360 Plus component or flow (web + mobile) from bullets Vu supplies - flow spec, storyboard for approval, Remotion preview, render only on approval. Use for "làm video flow guide", "video hướng dẫn flow/component", "guide video".
---

# QA video flow guide

1. Read `knowledge/Video_Flow_Guide_Playbook.md` (this skill is only its pointer), then `knowledge/Video_Production_Playbook.md` sections 17-19 once.
2. Write `Workspace/qa-shorts/flows/<flow-id>.md` from Vu bullets (template in the playbook, section 4); ask one combined question for missing language/frame/length; mark unknown UI labels `?`.
3. Stop for Vu to approve the storyboard. Then build composition `flow-<id>` in the illustration style, render a short preview, wait for feedback. Full render only on "ok render".
4. Verify, commit + push per batch, checkpoint. First sample flow: `device-register-mobile`.
