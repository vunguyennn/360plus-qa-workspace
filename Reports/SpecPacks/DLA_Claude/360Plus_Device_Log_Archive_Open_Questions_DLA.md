ID prefix: TC-DLA-

# Open Questions and answers — Archive Device Log Records (Story 160252)

| Field | Value |
|---|---|
| Spec Pack | `Reports\SpecPacks\Archive_Device_Log_SpecPack.md` (updated 2026-11-17, sections 1-10 incl. 2D) |
| Build in pack | 5.0.0.1156 (declared final by QA lead) |
| Suite | `Reports\SpecPacks\DLA_Claude\360Plus_Device_Log_Archive_Test_Cases_DLA.xlsx` (103 cases, 16 groups) |
| Author | Claude, rules GPT_Rules_V3_5 + Skill V3.5 (same rules as the GPT project), 2026-11-17 |
| Status | Draft - open questions. Not BA-approved. Execution: Not Run. |

Answer sources: the Spec Pack (section reference) and two clarifications the QA lead gave in chat:
- **CLAR-001** (2026-11-17, Vu Nguyen): "Custom + Device Log Entries = No gives the same result as Archive = None" (tester-reported, not self-observed by Claude).
- **CLAR-002** (2026-11-17, Vu Nguyen): "The QA build is final": requirement deviations seen on 5.0.0.1156 (no Status column, toast icon) are kept as deviations, no ADO bug filed.

Status legend: **ANSWERED-OBS** = answered by an observation in the pack (not BA-approved); **ANSWERED-CLAR** = answered by a chat clarification; **KEPT-REQ** = requirement kept as the target, build deviates; **OPEN** = no answer in the pack, case keeps NEEDS CLARIFICATION.

| Q | Question | Affected cases | Pack Q | Answer from Spec Pack / CLAR | Status |
|---|---|---|---|---|---|
| Q-001 | Requirement 160257 (U4, B1) asks for a Status column (Active/Archived) for privileged users; build 5.0.0.1156 has none (C1). Is the column intentionally removed? | TC-DLA-002 | Q9 | Sec 2C C1, 2D D9: still missing on 2 devices. CLAR-002: keep requirement as target, no bug. | KEPT-REQ (NEED VERIFICATION) |
| Q-002 | R13 asks for the standard Archive/Restore icon on the toast; build shows only the Undo button icon. Does the Undo icon satisfy R13? | TC-DLA-017 | Q10 | Sec 2C C5, 2D D9. Figma 160256 not exported. CLAR-002: deviation kept. | KEPT-REQ (NEED VERIFICATION) |
| Q-003 | Mobile: which client/viewport is "Mobile"? The snackbar text "[#] Device Log Entries Archived" (162128) differs from desktop "[#] device log entries archived."; which is the target, and does Restore have its own snackbar? | TC-DLA-096, 097, 098 | Q3 | None (mobile not tested). | OPEN |
| Q-004 | Audit Record Management: expected Category/Module value for Archive/Restore rows? | TC-DLA-078 (TC-069 Event Name answered) | Q4 | Event Name "Archive/Restore Device Log Entries", Event Description and Entity Type observed (sec 2B F20, 2D D8). Category not documented. | Partly ANSWERED-OBS; Category OPEN |
| Q-005 | Select All across pages: does it select the current page only, and is the selection kept after paging? | TC-DLA-011, 012 | Q5 | Sec 2D D5: current page only (25 rows), selection lost after next/previous page. | ANSWERED-OBS |
| Q-006 | Is any Undo available after the toast closes or after leaving the page? Maximum number of entries in one bulk action? | TC-DLA-038 | Q6 | None. | OPEN |
| Q-007 | After clearing the Date Range filter, which date range should the Excel export state and include? | TC-DLA-089 (TC-088 field blank is defined by 161934) | Q7 | None (not tested). | OPEN |
| Q-008 | Product scope: story covers Plus, Track, Protect, Collect, AFP; is 360 Plus on QA enough? | Suite scope (no case) | Q8 | Sec 10 K7: QA team tests 360 Plus only; others out of scope. BA not asked. | ANSWERED (QA scope decision) |
| Q-009 | Custom role with Device Log Entries = No: same as Archive = None (no actions, no archived entries)? | TC-DLA-054 (also 051) | Q1 | Sec 2D D1 (None observed), D2 + CLAR-001 (Custom/No = None, tester-reported); B22. | ANSWERED-CLAR |
| Q-010 | Permission cascade: Create/Delete set Archive = All; does changing Edit alone change Archive? | TC-DLA-066 (TC-064, 065 answered) | Q2 | Sec 2A S22 (Delete cascade) and 2D D6 (Create cascade) observed. Edit alone not tried. | Partly ANSWERED-OBS; Edit OPEN |
| Q-011 | Which Security Roles are predefined (Archive = All, disabled)? Can the Archive Records dialog be opened on a disabled cell? | TC-DLA-055, 056 | Q11 | Sec 2A S18, 2D D7: Site Custom Viewer and Site Custom Admin show Archive = All (disabled in view mode); whether they are "predefined" is not stated. | OPEN (role names) |
| Q-012 | Select All clicked while the list is still loading shows the previous view's count, then resets (F19, C6). What is the expected behaviour? | TC-DLA-014 | (new, from C6) | None; observation only. | OPEN |
| Q-013 | Empty state button "Clear Filters": which filters does it clear and what is listed afterwards? | TC-DLA-046 | (new) | None; button observed only (S14). | OPEN |
| Q-014 | Members > Add Users: bug 161728 expects a permission table with Archive before Delete, but the build shows only user and Role selectors (D7). Where is the table, or is 161728 obsolete? | TC-DLA-068 | (new, from D7) | Sec 2D D7 contradicts L16/161728. | OPEN |
| Q-015 | Reports > Logs for a privileged user: are Archived entries included? (R8 covers only users without Archive Records.) | TC-DLA-091 | (new) | None. | OPEN |
| Q-016 | Layout/theme baselines: contrast for Dark Mode dialogs (161779), Light Theme search bar colour (161608, title vs expected mismatch), Archive Records dialog border reference (161627), Status count spacing (161631), empty state full height/centring (161643, 161717). | TC-DLA-099 to 103 | (new, X1-X8) | None; Figma not exported (X8). | OPEN |

## What was folded into the suite

- Answered items (Q-005, Q-008, Q-009, Q-010 Create/Delete, Q-004 Event Name, Q-011 observation) are definite Expected Results with Basis "Observed in source" or "Documented + QA derived" and a note that they are observed, not BA-approved.
- KEPT-REQ items (Q-001, Q-002) keep the requirement as the Expected Result with a Discrepancy line and `NEED VERIFICATION: do not treat as confirmed bug.`
- OPEN items keep `NEEDS CLARIFICATION: Q-###` in the Expected Result (17 cases in total, including the 2 KEPT-REQ cases).

## Counts

| Metric | Count |
|---|---:|
| Active cases | 103 (Critical 3, High 40, Medium 44, Low 16) |
| Group header rows | 16 |
| Planned smoke (Critical + High) | 43 |
| Execution-ready smoke | 0 verified (36 Ready for preparation, 7 Setup pending; no run made) |
| Defined atoms | 86 |
| Needs clarification atoms | 17 |
| Setup pending cases | 21 (restricted user/roles, Inactive device, real-time log source, mobile, team for Add Users) |
| Not covered | SRA workspace export format (L15, 161607: other environment, not switched); Track/Protect/Collect/AFP (K7); live Figma comparison (X8) |
| Validator | `knowledge\tools\check_tc_xlsx.ps1`: 39/39 PASS |

## Next step for the QA lead

Send Q-003, Q-004 (Category), Q-006, Q-007, Q-010 (Edit), Q-011, Q-012 to Q-016 to BA/Dev (Logan Herrera per pack). When answers come back, give them as "Q-###: ..." and only the affected cases are revised, IDs kept.
