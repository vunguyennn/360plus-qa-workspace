---
name: qa-remotion-video
description: Build or revise short 360 Plus QA explainer videos with React and Remotion, including storyboards, retained narration and music, real screen recordings, animation, MP4 delivery and resumable checkpoints.
---

# QA video with Remotion

Start with the audience, requested segment and existing approved MP4 or narration. For the Thư clip, use Workspace/qa-remotion-preview/PLAN.md and the latest QA_REMOTION_VIDEO checkpoint under knowledge/session-state. Preserve the requested soundtrack when changing visuals. Extract the corresponding interval from the approved MP4, or use available stems if narration changes.

1. Make a shot list with cue times and identify the shots that need real footage. Confirm recordings show the right UI flow and workbook output belongs to the same example. Use an existing scoped demo or a synthetic example when a new run is authorized. During capture, show the relevant region and exclude unrelated tabs and account details. Follow the workspace UI and data rules. Label stills, placeholders and recreated interfaces accurately.
2. Define a composition with the target FPS and duration. Use frame-driven animation such as spring, interpolate and Sequence for motion and callouts. Import local assets with staticFile. Mute UI recordings when retaining a voice and music mix. Hold each zoom long enough to read the highlighted text.
3. Render a short sample first. Confirm the MP4 decodes fully, contains video and audio and matches timing. Inspect frames at transitions and in the zoomed region. Flag any missing real footage in the clip and handoff.
4. Deliver the MP4 and the source needed to regenerate it. Checkpoint the verified assets, composition, render command, capture status and next action. Keep dependencies, caches and raw private recordings out of version control. Check Remotion license eligibility for organizational workflows.

Full step-by-step pipeline (scripts, commands, checks, delivery) for every agent: `knowledge/Video_Production_Playbook.md`. Read it before building a new clip.
