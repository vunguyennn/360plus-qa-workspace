# Case Study - A Closed bug's symptom returns: comment on the original, annotated (CS-024)

## Context
TC-PROJECT-NOTES-042 run, 2026-11-26, build 5.0.0.1219 (QA URL, project AI_QA_TEST_ROUTE_DEFAULTS_20261119).

## Observed Problem (verified)
Selecting two Notes with the same title and exporting to PDF and to Word produced one file in the ZIP (the second note's content was lost) in both formats. ADO bug 138276 (2023, "Select 2 note duplicate title > Export word or PDF > Open file only show 1 file") was Closed as fixed and verified, so this is a regression of a Closed bug.

## Root Cause
The export names files by Title, so equal titles overwrite each other (client-side build; GetNoteCompression returned 200 for both ids). The old fix no longer holds on this build.

## Incorrect Approach
Opening a new bug for a symptom that already has an owner ticket; changing the state of the Closed bug; posting plain screenshots; claiming FAIL before opening the exported files and comparing their content.

## Improved Approach
1. Run the case, open the downloaded files and compare content (MARKER_A vs MARKER_B).
2. Search ADO including Closed; read the closing comment.
3. Post a **comment on the original bug** (rule 8: new bugs only when the user asks), with build, QA URL, account, steps, observed vs expected and two annotated inline images (originals kept).
4. Reopen the item and verify: one comment, images render (HTTP 200), State/Reason/Priority/Severity/Tags unchanged.
5. Report the untested neighbours as NOT TESTED (different titles, 3+ same-title notes, Operational Log notes, subsite/role scope).

## Permanent Rule
`.claude/rules/azure-devops-bugs.md` (no duplicates, annotate evidence), `qa-core` (failed Resolved/Closed fix goes to the original); skills `qa-azure-bug-filing`, `qa-testcase-run`.

## Verification Checklist
- [ ] Files opened and compared  - [ ] Closed bug and closing comment read  - [ ] Comment verified after save  - [ ] State unchanged  - [ ] Evidence annotated, original kept

## Sources
`Reports\TC-PROJECT-NOTES-042_Retest_20261126.md`; `Reports\Evidence_NOTES042_20261126\`; commits dcfd56f, 95d01df; memory `ado-evidence-annotate`.
