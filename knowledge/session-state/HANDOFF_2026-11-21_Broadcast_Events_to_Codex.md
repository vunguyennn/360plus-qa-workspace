# Handoff 2026-11-21 - Claude Code -> Codex: Broadcast Events test case suite

Read first: `F:\Claude\AGENTS.md` (or `CLAUDE.md`), then this file. Re-verify volatile facts (build, bug states, Chrome connection) before using anything below.

## Goal (QA lead)
One complete, accurate test case workbook for 360 Plus Broadcast Events, as fast as possible, **no unnecessary work**. The QA lead needs the cases **written correctly** (Expected from the spec), not executed. Run the UI only when the lead asks to run or probe.

## Where things are
| Item | Path |
|---|---|
| Source of truth (edit this) | `Reports\Broadcast_Events_TC\broadcast_events_tc.txt` |
| Workbook (generated, one file, 9 columns) | `Test Cases\Broadcast_Events_Automation_Test_Cases.xlsx` |
| Build the workbook | `powershell -NoProfile -ExecutionPolicy Bypass -File knowledge\tools\make_tc_xlsx.ps1 -Data Reports\Broadcast_Events_TC\broadcast_events_tc.txt` (prints cases per sheet and TOTAL) |
| Plan and progress log | `Reports\SpecPacks\Broadcast_Events_Full_Suite_Plan_20261120.md` |
| Old-to-new ID map (28 duplicates removed) | `Reports\SpecPacks\Broadcast_Events_ID_Map_20261120.tsv` |
| Spec Pack (updates a to d) | `Reports\SpecPacks\Broadcast_Events_SpecPack.md` |
| Probe notes (response page, History, Recipient, Activity, export) | `Reports\Broadcast_Response_Page_Probe_20261120.md` |
| Knowledge note with spec text and deltas | `knowledge\Broadcast_Events_161037\Broadcast_Events_161037_Knowledge.md` (task specs: 161039 List, 161040 Details, 161134/161135 Quick Actions, 161136 Follow-Up dialog, 161203 Delivery, 161204 Recipients, 161205 Receipt, 161563 Activity mockup, 161602 History, 162077 Questions; bug 163033 titles) |
| Rules added this work | `.claude\rules\tc-option-combinations.md`, case study `knowledge\case-studies\CS-019-option-combination-coverage.md` |

## Format of the txt (do not break it)
- Case line = 9 fields separated by `|`: Priority | Type | Title | Test Data | Steps (`~` separated, macros `{L}` `{N}` `{DT}` `{H}` `{A}` `{TS}` ...) | Expected (`~` separated) | Source | Automation (Yes/Partial) | Note. No `|` or tabs inside fields.
- Sheets start with `#SHEET <name>`; the same sheet name may appear again later. `@PRE KEY=...` macros, `@TD` test data rows, `@OQ OQ-nn|Area|text|source` open questions.
- IDs follow file order: **append new cases at the end of the file**; a removal renumbers every later case, so write an id map if you delete.
- After editing, check the 9 fields (`awk -F'|' '/^(Critical|High|Medium|Low)\|/{if(NF!=9)print NR}'`), rebuild, then commit and push (stage only the batch files).
- The workbook format is the old 9-column format (QA lead chose to keep it); the V3.5 validator does not apply.

## Current state (build 5.0.0.1199, 2026-11-21)
- **506 cases** in 25 sheets: List (about 307 incl. wizard, Follow-Up/Complete/Cancel, Delivery), Recipient 66, History 43, Response page 62, Activity 22. Critical 81, High 283, Medium 141, Low 1.
- Expected is written from the task specs; where the build differs the case says "Observed on 1199 ... DIFFERS" and keeps the spec Expected.
- 164 cases are Partial (need a real send or UI run); 25 have `NEEDS CLARIFICATION` in Expected; 31 notes say NEED VERIFICATION; 18 say NOT TESTED with a reason.

## QA lead rules and answers (2026-11-20/21)
- List sorting is plain A-Z / Z-A on displayed text (Priority order Critical, High, Low, Normal is correct); every column except Delivery Channels sorts; Recipient question columns do not sort; Recipient search matches name, email, mobile only (not answers).
- Default Items per page 10; after a custom Date Range the arrows are disabled and no preset is selected (intended).
- Response Mode None: email and link exist, the recipient cannot respond; Details of a None event show the response cards and Follow-Up options (intended).
- The email always shows the line Additional Info (PDF); the file is linked only when a PDF exists (not a defect).
- The Event Response webpage opened from the email must show Completed Broadcast and Canceled Broadcast (and Updated Broadcast, Respond to Broadcast, Broadcast Event) by state (bug 163033, confirmed). Build 1199 keeps the old title after Complete and Cancel: regression candidate, not filed.
- No bug creation unless asked. One ADO bug was filed on request: **163996** (Questionnaire response page: a question whose parent is hidden stays visible and Required, Submit stays disabled; New, assigned to Vu Nguyen).

## Open work
| Item | Next action |
|---|---|
| Spec traceability not yet done for wizard (161040), Questionnaire (162077), Follow-Up/Complete/Cancel dialogs (161136, 161134, 161135), Quick Actions, Make a Copy, Access | Read the task text in the knowledge note, compare field by field with the case Expected, fix and add cases. Done already: History (161602), Recipient (161204), List (161039), Delivery (161203), Activity (161563) |
| 25 cases with `NEEDS CLARIFICATION` | `grep -n "NEEDS CLARIFICATION" Reports\Broadcast_Events_TC\broadcast_events_tc.txt`; ask the QA lead for each decision, then update Expected and the matching `@OQ` row |
| Build differs from spec (not filed): Response Rate at activity time (OQ-02/27), Activity Date and Sent Date of Scheduled (OQ-39), Delivery Channels/Response Mode dashes on Draft Saved and Event Scheduled (OQ-41), Performed By System for automatic sends (OQ-42), Need Help on Questionnaire (OQ-40), Responded unit (OQ-44), webpage title after Complete/Cancel (OQ-33) | Ask the QA lead before filing any bug |
| NOT TESTED | Activity items Updated/Completed/Canceled (the QA account user fans out to 16 push devices: Review showed Total 18, Push 16, so nothing was sent; pick another approved app user), export file contents (encrypted zip), phone/tablet layout (browser window maximized, resize had no effect), SMS and push |
| 164 Partial cases | Run only when the QA lead asks; every send needs Review Total 1 and the approved recipient |

## Safety and test data
- Sends only to `vunguyen@appvity.com` (Email only, Push and SMS off), Review Total must be 1 (templates add recipients; users and security roles fan out to devices, CS-007, CS-011). Never send to unverified recipients; never type passwords.
- Data created and still in QA (prefix `AI_QA_TEST_`): 9 Drafts `AI_QA_TEST_BECP_D01..D09`; response probe events `AI_QA_TEST_RESP_STD/QST/NONE/QST2_20261120`; 10 sent matrix events `AI_QA_TEST_MX_S01..S10_*` and 1 scheduled `AI_QA_TEST_MX_C01_*` (05:00 on 2026-11-21, its Edit dialog may still be open in the Chrome tab); ledger `Workspace\Test_Data_Ledger.md`. Ask the QA lead before deleting.
- Export download flow: Export > CSV creates a "Download available" item in the Activity (bell) panel; clicking it downloads an encrypted zip; delete downloaded files.

## Practical tips from this session
- Chrome: the 360 Plus wizard and tables work well with small JS helpers (open New Broadcast Event, pick mat-option, set inputs via native setters, click Next, read Review counts). The date picker and Time field need real clicks (click the Time field twice, then type 24-hour digits). Outlook web search by event title finds the email; the Respond to Broadcast button opens the response page in a new tab.
- Output filter blocks text with `=`, `?`, `&`; strip them before returning page text. Do not print response-link tokens.
- Stale list states cause false results (a search probe once matched a stale row): wait for the footer count to change before reading.

## Commit cadence
Commit and push after each finished batch (user authorization in memory `commit-per-batch`); stage only the batch files; end commit messages with the attribution line the harness gives.
