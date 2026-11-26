---
name: qa-testcase-run
description: Execute existing test cases (by TC ID, range, suite or @smoke) from a team/GPT/Claude workbook in the real 360 Plus QA UI, record PASS/FAIL/BLOCKED/NOT TESTED per case with measured evidence, write the status back to the workbook, and handle a failure (comment on the original bug, or file only when asked). Use for "chạy TC-XXX-NNN", "test luôn case này", "run these test cases", "chạy lại case ... trên build mới", "execute the suite".
---

# QA Test Case Run

Only for a **run** request ("chạy / test thật / run"). A request to write or revise cases stays in files (`qa-testcase-author`, CS-022). Unclear wording: ask once.

1. **Scope and case text** - resolve the IDs (`knowledge\tools\tc_lookup.ps1 <ID or range> -Part all`, or `-Suite <S> -Priority Critical`). Read each case once; keep Context, Preconditions, Steps, Expected. Case marked NEEDS CLARIFICATION / has an open OQ = no Expected to judge: run it as OBSERVE (record what you see) and never mark PASS/FAIL against an invented expected.
2. **Environment** - QA URL (or blank workspace only if the case Context says so, say it in the report). Read Avatar > About, append `Workspace\QA_Build_Version.md`. Re-read the build before judging a failure.
3. **Existing bugs first** - one ADO read with State + Title for the case's symptom (also Closed). Active exact scenario = SKIPPED_ACTIVE_BUG. A Closed/Resolved bug with the same symptom is a candidate regression: read its closing comment first.
4. **Data** - rules `test-data-safety` + `default-values-fresh-item`: a DEFAULT is read on a newly created `AI_QA_TEST_` item; modify only your own items; sends only to the approved recipient and only when the request authorizes them (read Review counts first). Settings you change: record the original, restore, re-read. List everything in `Workspace\Test_Data_Ledger.md`.
5. **Execute** - real clicks (find ref + left_click ref), one case at a time, record as you go. Per case: status, observed (measured values for layout, counts, file contents; a downloaded file is opened and compared field by field), evidence file. An unexecuted step makes the case NOT TESTED or BLOCKED, never PASS.
6. **Failure** - repeat once with a real click before calling it a defect (retract if it was your interaction). Then: Active bug = reference it. Closed/Resolved bug = **comment on the original** (CS-024), no new bug. New symptom = report it and ask; file only when the user said so. Annotate evidence before any upload (box/arrow + label, keep original). All ADO writes go through `qa-azure-bug-filing`.
7. **Write back** - save one report `Reports\<TC-ID or suite>_Run_<yyyymmdd>.md` (build, URL, account, data, table ID | status | observed | evidence, NOT TESTED list with the reason); with several cases use `qa-report-generator`. Update the Status/Actual cells of the workbook only if the user asked for it (keep IDs, same file pattern as `revise_tc_xlsx.ps1`).
8. **Close** - ledger line, `Workspace\Run_Log.md` line, commit the unit (report + evidence + ledger) and push. Quote counts only from the saved report.

Never change ADO State/Reason/Priority/Severity; running a case is not closing a task. Related: CS-021 (CRUD Save), CS-022 (write vs run), CS-024 (regression of a Closed bug).
