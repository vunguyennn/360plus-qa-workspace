# Case Study — Session Token Optimization (CS-009)

## Context
One long Claude Code session (2026-10-19..21) running Operational Log retests, Task 161048, PLUS-5818 E2E, PLUS-6000/5552/5791 regressions, ADO bug filing and correction, and the knowledge-base build. Evidence: this session's visible tool calls and messages. No token metrics are available — everything numeric below is an approximate count from the visible conversation or a labeled estimate.

## Original Goal
Complete many real UI QA tasks reliably; this study finds avoidable cost.

## Observed Inefficient Patterns (verified from the session; counts approximate)
| # | Pattern | Evidence | Cause | Fix (rule) |
|---|---|---|---|---|
| 1 | Repeated identical Chrome-connection retries | The chrome skill/ToolSearch/tabs_context failed ~7 times in a row ("no tools", "not connected") before the user fixed the extension | Retrying without new information | R4 retry discipline; stop after 2 |
| 2 | Tool output BLOCKED by the cookie/query-string filter, forcing re-runs | ~a dozen cases (ADO descriptions, repro steps, audit rows, tab lists) each re-run 1-3 times with sanitising | Printing text with `?&=`/URLs | R6 pre-clean in the first call |
| 3 | Truncated outputs requiring follow-up reads | ADO bug lists/descriptions cut at ~1.2-3 K chars, 2-4 follow-up calls each | Large single outputs | R1/R6 small selective outputs |
| 4 | Multiple narrowing WIQL searches for one topic | Favorite / Rename / align / Audit / Operational Log queried separately, repeatedly | No broad query + ID floor | R1 one broad query |
| 5 | Coordinate clicks that missed after layout shifts or other testers' changes | Wrong row opened (shared list reordered), dialog not found, Delete clicked instead of Revisions, several re-screenshots | Fixed coordinates; shared env | R4 refs over coordinates |
| 6 | Screenshots after most steps, often at two scales | dozens of screenshots incl. many for passing steps | Habit of visual confirmation | R6 DOM text reads; screenshot for failures/layout |
| 7 | Typing into the ADO rich editor failed (auto-lists broke text) then redone via DOM | 163228 first attempt | Wrong tool for the editor | azure-devops-bugs technique notes |
| 8 | Invented/invalid tool names in a batch (`screenshot_placeholder`, `screenshot_skip`...) | 3 failed batches | Placeholder actions | R3 only real actions |
| 9 | Large report scripts re-written in full for small edits; fragile `-replace` chains failing | xlsx/md regenerated or patched 6+ times (e.g. R1 withdrawal, TC-26) | Results not held in structured data | R7 single data source + targeted edits |
| 10 | Repeated reading of the same ADO items across tasks | 160619/161680/163219/163224/163200 fetched several times | No session summary | R1 session summary |
| 11 | Long master prompts (~10-15 K chars) re-sent each task | same 84b8 pasted prompts | Prompt carries procedures that now live in rules | Put procedures in playbooks; send short intent + ID |
| 12 | Long final answers repeating report content | final summaries with tables duplicated in report files | Over-reporting | R9 |
| 13 | Work context lost at compaction/restart | session began from a summary; tab groups lost | No checkpoint | R8 + session-state |
| 14 | Unneeded new tabs/browser setups | extra tabs opened for Outlook/links, later closed | Not reusing | R4 |

## Root Causes (supported)
Uncontrolled output size and filter blocks; absence of a session summary/checkpoint; fixed coordinates; procedures re-stated in prompts instead of rules; retrying identical failures.

## Improved Workflow
1. Start: CLAUDE.md + matching rule/playbook (INDEX). 2. One broad ADO read + one WIQL; write the 10-20 line session summary/checkpoint. 3. Browser: one tabs_context, refs not coordinates, batch steps, DOM text reads, screenshots for failures/layout. 4. Record results in one structured list; generate xlsx/md once; verify once. 5. Checkpoint at milestones; resume from it.

## Before/After (measurable, approximate)
- Chrome retries: ~7 identical failing attempts → 2 then ask the user (−5 calls).
- Blocked/truncated reads: ~12 events × ~1.5 re-runs → target ≤ 2 (−~15 calls).
- WIQL searches for the same bug family: 3-5 → 1 (−2-4 per task).
- Screenshots for passing steps: dozens → mostly 0 (cannot quantify precisely).

## Estimated savings (estimate, not measured)
Roughly 15-30% fewer tool calls on a long regression task, with no change in coverage; token saving per call varies (screenshots and long outputs dominate). Cannot be quantified without usage metrics.

## Permanent rules introduced
`.claude/rules/token-optimization.md` R1-R10 + retry discipline; checkpoint strategy `knowledge/session-state/`; CLAUDE.md pointer.

## Lessons
Stop on identical failures; pre-clean outputs; read once and summarize; refs over coordinates; one source of truth for results; checkpoints beat restarts; accuracy rules still win over savings.

## Confidence
Verified (patterns); estimates labeled.
