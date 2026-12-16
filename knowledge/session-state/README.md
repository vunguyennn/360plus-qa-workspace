# Session Checkpoints (long QA tasks)

Purpose: survive context compaction / restarts without repeating work. File per task: `session-state\<TASK>_<yyyy-mm-dd>.md` (copy `_template.md`).

## When to write (milestones only)
requirements read · bug review/exclusion matrix done · each test group done · synthetic data created/deleted · bug filed/updated · report generated · blocker found. NOT after every click.

## What to store (no secrets, no screenshots, no credentials/tokens/response links)
Story/Task, QA URL, build, requirement sources reviewed, bug IDs + state + time read, completed TC IDs with status, remaining TC IDs, blockers, synthetic data IDs, report/evidence paths, next action, tab roles (not tab IDs — they expire).

## Resume procedure

For 360 Plus Runner, apply the [standing handoff](QA_RUNNER_RESUME.md) and use the current Runner queue to determine whether to start fresh or resume.

For Remotion video work, read the [video playbook](../Video_Production_Playbook.md) once and open the newest checkpoint matching the clip. For the English Training landscape preview, start at [the Training checkpoint](QA_REMOTION_VIDEO_2026-12-16.md).

1. Read the newest checkpoint for the task.
2. Re-verify only volatile items: Chrome connectivity (tabs_context), bug states for formal tests/retests if older than ~1 day, and before filing, build (Avatar > About), that synthetic records still exist.
   UI probes (including Runner P1) resume directly in QA without an ADO preflight, even if a historical checkpoint lists ADO as a blocker.
3. If something differs, update the checkpoint and adjust; then continue at "Next action". Do not re-run completed TCs.
4. When the task ends, mark the checkpoint DONE (keep as history; do not bulk-read old checkpoints).
