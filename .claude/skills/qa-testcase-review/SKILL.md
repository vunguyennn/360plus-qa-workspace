---
name: qa-testcase-review
description: Review a 360 Plus test-case workbook (team/GPT/Claude, V3.5 format) for completeness and quality - every impacted area covered, full CRUD with real Save/Create/Delete (not Cancel-only) plus reload, reopen, downstream surfaces, audit and restore, failure paths, option combinations, defaults from a fresh item, and clear measurable Expected Results - then write a review report with BLOCKER/MAJOR/MINOR findings and the list of missing cases. Use for "review test case", "review file test case", "test case đủ chưa", "check coverage của TC-<PREFIX>", "thiếu case nào", "expected result rõ chưa", "rà soát workbook GPT".
---

# QA Test-case Review (coverage + real CRUD + clear Expected Results)

Review = read files and write a report. Do **not** edit the workbook, open the browser, create QA data or file bugs. Fixing the workbook is a separate request (skill `qa-testcase-author`, revision mode); offer it at the end.
Rules that define "complete": impacted-areas, specpack-crud-save-coverage (memory), settings-probe-restore, default-values-fresh-item, blank-workspace, tc-option-combinations, test-data-safety, GPT V3.5 R2.3 / R3 / R4.1 (`Reports\SpecPacks\GPT\V3.5\GPT_Rules_V3_5.md`, read only the needed section with `sed -n`), checklist Part 2 (`Reports\SpecPacks\_REVIEW_CHECKLIST.md`).

## Phase 0 - Intake (read once, cheap)
1. Workbook path (often in `Downloads` or `Reports\SpecPacks\GPT\V3.5\<PREFIX>\`). Never edit it; work on the dump.
2. Find its sources: Spec Pack `Reports\SpecPacks\<Feature>_SpecPack.md`, open-question files in the same folder, the impacted-areas map row (`bash knowledge/tools/kb_find.sh --body "<function>"`, then `sed -n` the section of `knowledge\360Plus_Impacted_Areas_Map.md`), the story's bug list (pack section 7, or `ado_item_index.sh --grep "<kw>"`). No Spec Pack: say so; the review falls back to the map + bug titles and marks the result "partial (no pack)".
3. Run the tools (scratchpad output):
   - `powershell -NoProfile -File knowledge\tools\check_tc_xlsx.ps1 -Path <wb.xlsx>` (structure, 39 checks).
   - `powershell -NoProfile -File knowledge\tools\dump_tc_xlsx.ps1 -Xlsx <wb.xlsx> -Out <scratch>\wb.txt`
   - `powershell -NoProfile -File knowledge\tools\tc_review_scan.ps1 -Dump <scratch>\wb.txt -SpecPack <pack.md> -Out <scratch>\scan.md`
   The scan gives: CRUD x mode counts, 2B surfaces -> candidate cases (LIKELY MISSING), 3B CRUD rows -> candidates, flags per case (CRUD-CANCEL-ONLY, COMMIT-NO-PERSIST-CHECK, COMMIT-CLEANUP-NONE, DEFAULT-NOT-FRESH, VAGUE/WEAK-EXPECTED, NO-EXPECTED). **Every hint must be confirmed by reading the case in the dump** (`grep -n -A40 "### TC-X-NNN" wb.txt`); a keyword match is not coverage.

## Phase 1 - Impacted areas (every surface has cases)
Build the surface list as the union of: Spec Pack 2B rows, the impacted-areas map row, bug titles of the story/feature (each bug area = a surface; CS-017: 46 bugs in 11 areas), and the standard list: config screen, other panels / dirty guard, lists (columns, filters, search, sort, paging), detail pages, dialogs, Home widgets, Activity / notification bell, Smart Search / Recently Visited, export (Excel/CSV/PDF), emails / SMS / push, Audit Logs, Security Roles (allowed and denied user), workspace types (Plus, Track, Protect, Collect, SRA, Subsite), localization (French, Arabic RTL), time zone / date format, REST/API if the pack names it.
For each surface give one verdict:
- **COVERED**: at least one case that acts on or reads the surface after the function changed, with a definite Expected Result.
- **PARTIAL**: only read-only / inventory, or only one of several states (On but not Off, one role, one workspace type).
- **MISSING**: no case. MAJOR (BLOCKER when the surface has bugs in the story history).
- **OUT (justified)**: the workbook or pack states why (no device for automation, needs another account) and marks it NOT TESTED / Manual. A silent gap is never OUT.
Also report surfaces found in the map or bugs but absent from the pack 2B: that is a Spec Pack gap (fix the pack first, skill `qa-specpack-author`).

## Phase 2 - CRUD is real (Save, not Cancel)
Identify every object the function creates or changes (records, settings, list views, templates, rules). Singleton setting: Create = first enable + Save, Update = change + Save, Delete = disable + Save, Read = view + every downstream surface. For each object fill this matrix with case IDs:

| Op | Needed cases (each with a real commit click) |
|---|---|
| Create | create with required fields only; with all fields; each option/type value; synthetic name `AI_QA_TEST_<PREFIX>_...`; result in list + detail + downstream surface |
| Read | reload from root URL, reopen detail, list/search/filter shows it, other users or roles see it as the rule says, export shows it |
| Update | each editable field and each option value (default and override), switch On->Off and Off->On, save without change, save twice, edit after reload |
| Delete / archive / disable | confirm dialog text, item gone from list, archived/deleted view, references elsewhere (widgets, search, reports), undo/restore if offered |
| Failure | required empty, max length (at/over), invalid format, duplicate name, server/permission error, double click Save; nothing saved after a failure |
| Cancel (control only) | Cancel / Esc / navigate away while dirty: nothing saved, unsaved-changes guard |

A real CRUD case must have all of:
1. A step that clicks the real commit control (`Save`, `Create`, `Delete`, `Confirm`, `Submit`, `Send`, `Archive`, `Move`). Cancel-only for an operation the function allows = **MAJOR** ("CRUD-CANCEL-ONLY").
2. An Expected Result for the saved state, then a persistence check: reload or reopen from the root URL and the exact value re-read. Missing = MAJOR (COMMIT-NO-PERSIST-CHECK).
3. At least one case per operation that checks a downstream surface (list, Home widget, email, export) and one that checks Audit Logs when the pack says the action is audited.
4. Test Data with literal values, the account/role, the environment (QA URL or blank workspace https://vublankv40.360awareqa.com/ for destructive or empty-state cases), and Cleanup: delete the `AI_QA_TEST_` item, or for a shared setting "restore by Save + reload + re-read the recorded value" (rule settings-probe-restore). "Cleanup: None" on a commit case = MAJOR.
5. Sends: one approved recipient, Review count checked, every surface asserted (list, Details, History, email); count of sends stated (test-data-safety, tc-option-combinations 3-4, 8).

## Phase 3 - Expected Results are clear
Read every Critical/High case and at least 15 others (all of them for suites under 60 cases). Each numbered Expected line must name an observable thing **and** its exact value: label text in quotes, count, field value, order, state (enabled/disabled, On/Off), navigation target, message text, file column. Findings:
- Vague words: works, correctly, properly, as expected, successfully, appropriate, consistent, normal, displayed (without what), updated (without to what), "đúng", "bình thường", "thành công". MAJOR on Critical/High, MINOR otherwise.
- Several independent outcomes in one case (split), or the verification hidden in a step ("verify it works").
- Value not traceable to a pack anchor or requirement (R2.3): invented label, limit, message, default. MAJOR.
- An unknown made definite: [GUESS], open question or defect candidate (silent data loss, contradiction, requirement vs build) written as Expected. It must be `NEEDS CLARIFICATION: Q-###` + `NEED VERIFICATION`. MAJOR.
- A default read from a used view: Test Data must name a newly created item or the blank workspace (rule default-values-fresh-item). MAJOR.
- Observed-only values labelled as approved (Basis "Documented" without a REQ/CLAR). MINOR.

## Phase 4 - Other completeness checks
- Option combinations (rule tc-option-combinations): list the dimensions (Category, Priority, Response Mode, channel, role, state, type) x actions (Draft, Save, Send, Schedule, Copy, filter, sort); each value has a case with default and with override; no value fixed in a shared precondition.
- List pages: date range x search x filters x status cards x sort x paging, page size kept, reset to page 1 (rule tc-option-combinations 7).
- Boundaries: below/at/above for every documented limit; whitespace, Unicode, special characters.
- Roles: allowed role, denied role (menu hidden, deep link, read-only), per Security Role row the pack lists.
- Defects history: every Active/Resolved bug of the story has a regression case or a stated exclusion.
- Automation labels: device, live stream, player or mobile app cases are Manual (memory automation-ui-only-no-device).
- Duplicates (same steps and outcome) and orphan cases (no pack anchor).
- Structure: validator FAIL items, IDs, smoke tags vs priority.

## Phase 5 - Report
Write `<workbook folder or Reports\SpecPacks\GPT\V3.5\<PREFIX>\>\<PREFIX>_TC_Review_<yyyymmdd>.md`:
1. Header: workbook name, case count, Spec Pack and build, reviewer date, verdict **READY / READY WITH FIXES / NOT READY** (NOT READY if any BLOCKER, or a MISSING surface with bug history, or Cancel-only CRUD for a main operation).
2. Counts: validator result, CRUD x mode table, surfaces COVERED / PARTIAL / MISSING / OUT, vague Expected count, NEEDS CLARIFICATION count.
3. Impacted areas table: surface, source (2B / map / bug id), cases, verdict, what is missing.
4. CRUD matrix per object: operation, cases, real commit Y/N, persistence Y/N, downstream Y/N, cleanup Y/N, verdict.
5. Findings table: ID (RV-###), severity, case ID or surface, problem, fix proposal (rewrite of the Expected line with the exact value from the pack anchor, or "NEEDS CLARIFICATION: Q-###").
6. Missing cases: proposed titles ready for `qa-testcase-author` (`## Priority | Type | Verify ...`, group, surface, pack anchor, CRUD op).
7. Open questions created by the review (a missing value that the pack does not give).
Figures in the reply must equal the report. Commit + push the report (and nothing else unrelated), stage only its files.

## Reply (Vietnamese, result first)
Verdict, counts (cases, BLOCKER/MAJOR/MINOR, surfaces missing, CRUD gaps, vague Expected), the report link, the 3-5 most important gaps, and one line offering to fix them with `qa-testcase-author` (revision keeps IDs and appends new ones after the highest).

## Pitfalls
- Trusting the scan: a surface name in the text is not a case for that surface; a "Save" step on another screen is not a CRUD case for this object.
- Counting Cancel, read-only inventory or "Save button is enabled" as Save coverage.
- Accepting a list/setting value as a default when the Test Data does not name a fresh item.
- Reviewing only the config screen group (the main miss of earlier suites, CS-017).
- Editing the workbook during review, or opening the browser to "check" an expected value: that is a probe, ask first.
