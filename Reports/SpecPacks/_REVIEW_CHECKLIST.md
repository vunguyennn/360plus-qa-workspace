# Review checklist (v2, 2026-11-10, khớp GPT Rules V3.5)

Part 1 dùng trước khi đưa Spec Pack cho ChatGPT. Part 2 dùng khi review workbook ChatGPT trả về. Ghi finding theo mức: BLOCKER (không dùng được), MAJOR, MINOR.

# Part 1 — Spec Pack (before generation)

## A. Header and traceability
- [ ] Build, date, account/role, environment filled (build read from Avatar > About, not copied from an old file).
- [ ] Template packs: every row in sections 1-5 has a tag: [UI <build>], [UI old], [REQ ADO nnn] or [GUESS]. Raw documents (docx/pdf/xlsx without tags) are allowed; mark which parts are confirmed requirements.
- [ ] Every cited ADO ID exists and the statement matches it (check with `knowledge\tools\kb_lookup.ps1 <id>`).
- [ ] Requirement, sample or Figma given by the user is stored in `Requirements\` (not only in Downloads).
- [ ] Links (Figma, ADO, SharePoint) have an attached export or screenshot; ChatGPT does not open links.
- [ ] No passwords, tokens, cookies, response links or `Account\` references in any file.

## B. Requirements
- [ ] Each R is one testable statement with a source.
- [ ] No conflict between R rows, or between R and ADO comments (newest comment wins only if it is a decision; otherwise list in Open questions).
- [ ] Source priority respected: written requirement/AC > ADO comments > build behavior.

## C. UI inventory
- [ ] All controls listed: buttons, fields, tabs, filters/chips, columns, dialogs, tooltips, menus.
- [ ] Labels copied exactly as shown; data-testid recorded where present.
- [ ] Default, disabled and hidden conditions stated, each default read on an item created in this run (not a used list or record; rule default-values-fresh-item).
- [ ] Filter chip groups follow `knowledge\UI_Filter_Chips.md` (2 chips = single select, more = multi select, date presets single select).
- [ ] Screenshots are readable at native size and named by row ID.

## D. Behavior
- [ ] Every control in C has at least one behavior row (or "no action" noted).
- [ ] Result is observable and measurable (message text, count, navigation target, field value), not "works correctly".
- [ ] Error, empty and loading states described.
- [ ] Save then reopen, cancel, and effect on other screens covered.
- [ ] CRUD matrix (section 3B) present when the function allows CRUD: Create, Read, Update, Delete each have real Save cases (not Cancel only), plus Save-failure and reload/reopen.
- [ ] Impacted-areas table (section 2B) lists every surface with a probe status or NOT PROBED reason.
- [ ] Shared component (phone number, date picker, tags, recipients picker, file upload, map picker): surfaces were found by the bundle scan (skill step 5b), not only from the story/task list; coverage line "Surfaces found by bundle scan vs probed" is filled.
- [ ] Every NOT PROBED names what was tried (at least 3 different ways: another option/type, blank workspace, fixture); no NOT PROBED after one failed attempt, and no question to the user for steps that need no person.
- [ ] Persisted values (default country code, unit, format, naming rule): "save under A, change the setting to B, reopen the saved record, new item shows B" probed per surface, with the originals restored and re-read; coverage line "Saved-then-setting-changed" is filled.
- [ ] Every grid and table in a dialog has the selection and column probe (step 5a): header checkbox states, 1/2/3/all selected, selection kept after page/size/sort/search/filter/reload, select-all then bulk action, Show/Hide Columns (Cancel vs OK, none ticked, key column hidden, reload, export, restored).
- [ ] Standing scope exclusions applied (user rule 2026-12-01): no probe of workspaces outside 360 Plus, Emitter/Receiver/Sensor Kit, or the fr/ar UI; they appear in 2B as `OUT OF SCOPE (user rule 2026-12-01)` and have no test-case candidates.
- [ ] Appendix P exists and the Knowledge delta block (CONFIRMS / NEW / DIFFERS) is present at the end of the pack.

## E. Business logic
- [ ] Roles/permissions stated per rule.
- [ ] Limits, formats, formulas and ordering rules stated with values.
- [ ] Time handling: time zone, DST, format and source of the zone (user / workspace / project) stated if dates appear.
- [ ] Rules from digest `Rules_*.md` are marked as machine-extracted until a person confirms them.

## F. UX / layout
- [ ] Only measured values (px, viewport) or Figma baseline. Figma without approved baseline = design clarification, not a rule.

## G. Open questions and bugs
- [ ] Every [GUESS] row has a matching Open question.
- [ ] Active/Resolved bugs for this area listed with state and check date; excluded scenarios are exact and approved.

## H. QA knowledge
- [ ] Risk areas and past defects for this feature listed (K rows).
- [ ] Test data naming convention and prepared records stated; synthetic names use `AI_QA_TEST_`.
- [ ] Approved recipient (label only, at most one) stated if any case sends a notification; otherwise sends stay Pre-send only.
- [ ] Setup owner and cleanup method stated.

# Part 2 — Generated workbook (after ChatGPT)

Run the validator first: `powershell -File F:\Claude\knowledge\tools\check_tc_xlsx.ps1 -Path <file.xlsx>`; then review by hand.

## I. Structure (validator)
- [ ] Exactly 1 worksheet `Test Cases`; 9 headers in order; 1 row per case; unique IDs `TC-<AREA>-NNN`.
- [ ] Test Steps start `1.` with a user action; no `Preconditions`; Expected Results numbered.
- [ ] Priority Critical/High ↔ `Tag: @smoke` with Smoke rationale; Medium/Low no tag.
- [ ] Note has Source, Coverage, Assertion evidence, Phase, Basis, Scope, Design status, Readiness, Automation rationale, Cleanup, `Execution: Not Run`.
- [ ] Every Note with `NEEDS CLARIFICATION` / Basis Need Verification ends with `NEED VERIFICATION: do not treat as confirmed bug.`
- [ ] No `Fixture ID:` / generic `Role/access:` lines; `Auto` blank; no URLs, tokens or passwords.

## J. Semantics (sample at least 10-15 cases, all Critical)
- [ ] Each Expected Result matches its cited row/anchor; nothing invented (labels, messages, limits, defaults, roles, testids).
- [ ] QA knowledge (K rows) was not turned into a product Expected Result.
- [ ] [GUESS], [UI old], conflicts and open questions are NEEDS CLARIFICATION or re-verify candidates, not definite results.
- [ ] Steps are executable by hand: exact navigation, controls, literal values; no "fill valid data".
- [ ] Test Data has a literal visible record name, context, inputs, cleanup.
- [ ] No Send/Share step without an approved single recipient and a count check; delivery listed as Not covered otherwise.
- [ ] One principal outcome per case; static inventories are one composite case; no duplicates.
- [ ] Automation Suitability is case-specific, not the same rationale everywhere.

## K. Reply and counts
- [ ] First line: Spec Pack | Build | ID prefix.
- [ ] Every Open Question listed with affected case IDs; unreadable files and missing components named.
- [ ] Counts in the reply match the workbook (validator output).

## L. Revision run
- [ ] Existing IDs preserved; new IDs appended after the highest; retired IDs not reused.
- [ ] Only cases linked to the answered Qs changed; change list matches.
