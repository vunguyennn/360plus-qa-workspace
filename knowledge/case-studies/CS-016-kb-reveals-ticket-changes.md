# Case Study - The daily ADO knowledge folder revealed changes to tickets I had filed (CS-016)

## Context
Bugs 163388 and 163389 (audit log format) were filed from build 942. Later the user asked to read `F:\360Plus_QA_Knowledge` (written daily by Codex from ADO via MCP).

## Observed (verified live in ADO on 2026-10-29)
- 163389: Closed (Verified) by the owner; 163229: Closed (Verified).
- 163466 (email Username "mobile"), 163467 (SMS, copied from 163466), 163468 (questionnaire comment, expected `[Question] - [Answer] - [Comment]`) and 163501 (Edit: Category/Priority as text, Resolved) track the same symptoms; Found In 5.0.0.972.
- 163388 returned 404 (not accessible: deleted or no permission; cause unknown).
- The digest also grew while I read it: batch 036 (881 dossiers) to batch 055 (1344 dossiers, 783 bug records).

## Root Cause
Several people file and close in the same cluster within a day; my duplicate search ran before the sibling bugs existed and nothing re-checked it afterwards. The knowledge folder updates daily but nobody compared it with the tickets we own.

## Incorrect Approach
Filing one bug that bundles columns and channels, then not looking at the cluster again; reading the knowledge folder once and treating the numbers as final.

## Improved Approach
- Split bugs by symptom and channel; after filing, re-search the cluster in ADO (WIQL on the area keyword, Id > floor) and look at `knowledge\ado_watchlist.txt` states.
- Daily mechanism: `kb_sync.ps1` (called by `preflight.ps1`) detects a changed source, rebuilds `ADO_Digest`, prepends an UNREVIEWED entry to `Changelog.md` with watchlist states, state changes, new bugs/rules/gaps/dossiers; skill `qa-kb-review` folds it into knowledge, then `-MarkReviewed`. A source updated within 3 minutes is not processed (Codex may still be writing).
- Retest a Closed fix on the current build (972 or later) before any new filing; fixes move builds quickly.

## Permanent Rule
`.claude\skills\qa-kb-review`, `knowledge\tools\kb_sync.ps1`, `knowledge\ado_watchlist.txt`; qa-core Build drift and Spec before PASS.

## Verification Checklist
- [ ] preflight shows the kb status  - [ ] UNREVIEWED entries reviewed or marked  - [ ] cluster re-searched in live ADO before filing

## Sources
ADO items 163229, 163388, 163389, 163466, 163467, 163468, 163501 (read 2026-10-29); `ADO_Digest\Changelog.md`.

## Confidence
Verified for states; the reason 163388 is inaccessible is unknown.
