ID prefix: TC-DLA-

# Open Questions and answers — Archive Device Log Records (Story 160252)

| Field | Value |
|---|---|
| Spec Pack | `Reports\SpecPacks\Archive_Device_Log_SpecPack.md` (sections 1-10, incl. 2D build 1156 and 2E build 1160) |
| Builds observed | 5.0.0.1156 (2A-2D), 5.0.0.1160 (2E, 2026-11-17) |
| Suite | `Reports\SpecPacks\DLA_Claude\360Plus_Device_Log_Archive_Test_Cases_DLA.xlsx` (103 cases, 16 groups) |
| Author | Claude, rules GPT_Rules_V3_5 + Skill V3.5, 2026-11-17 |
| Status | Revised with UI answers (round 3). Not BA-approved. Execution: Not Run. |

Answer sources: the Spec Pack (section reference) and three clarifications from the QA lead in chat:
- **CLAR-001** (2026-11-17, Vu Nguyen): "Custom + Device Log Entries = No gives the same result as Archive = None" (tester-reported).
- **CLAR-002** (2026-11-17, Vu Nguyen): "The QA build is final": deviations from the requirement (no Status column, toast icon) are kept, no ADO bug.
- **CLAR-003** (2026-11-17, Vu Nguyen): "No need to wait for BA review; test on the UI and take the expected result": behaviour observed on 5.0.0.1160 is used as the Expected Result (Basis "Observed in source").

Status legend: **ANSWERED-OBS** = answered by observation (pack section 2D/2E), used as expected under CLAR-003; **ANSWERED-CLAR** = answered by a chat clarification; **KEPT-REQ** = requirement kept as target, build deviates; **OPEN** = still unanswered.

| Q | Question | Affected cases | Answer | Status |
|---|---|---|---|---|
| Q-001 | Status column (Active/Archived) for privileged users is required (U4, B1) but absent on the build. | TC-DLA-002 | C1, D9, CLAR-002; still absent on 1160 views used in 2E. | ANSWERED-ADO (bug 161681, pack A13: the Status column and the status chips are removed on all screen sizes by BA direction; TC-DLA-002 expects no Status column; observed on 1211, P2) |
| Q-002 | Toast should show standard Archive/Restore icons (R13); build shows only the Undo icon. | TC-DLA-017 | C5, D9, P2, P3, CLAR-002. | KEPT-REQ (NEED VERIFICATION) |
| Q-003 | Mobile: which client/viewport; snackbar text "[#] Device Log Entries Archived" vs desktop; separate Restore snackbar? | TC-DLA-096, 097, 098 | P15: window could not be resized to mobile width; may be the native app. | ANSWERED-OBS + CLAR-004 (phone-width layout probed on 1211, pack 2N P27-P34; native app not covered) |
| Q-004 | Category/Module value of Archive/Restore audit rows. | TC-DLA-078 | P4: Record Management has no Category/Module column (column picker included). Event Name answered (D8). | ANSWERED-OBS |
| Q-005 | Select All scope across pages. | TC-DLA-011, 012 | D5: current page only; cleared on paging. | ANSWERED-OBS |
| Q-006 | Undo after the toast closes / after leaving; maximum entries per bulk action. | TC-DLA-038 | P6: no Undo after the toast closes; recovery is row menu > Restore. Bulk maximum not tested (unsafe on shared data). | Undo ANSWERED-OBS; bulk max OPEN |
| Q-007 | Excel export after clearing the Date Range. | TC-DLA-089 | P7: "Date Range:" blank; rows = all logs of the remaining filters. | ANSWERED-OBS |
| Q-008 | Product scope beyond 360 Plus. | Suite scope | K7: 360 Plus only. | ANSWERED (QA scope) |
| Q-009 | Custom role with Device Log Entries = No. | TC-DLA-054, 051 | D1, D2, CLAR-001, B22. | ANSWERED-CLAR |
| Q-010 | Permission cascade for Edit alone. | TC-DLA-066 (064, 065) | S22 (Delete), D6 (Create), P11 (Edit alone keeps Archive = None). | ANSWERED-OBS |
| Q-011 | Which roles are predefined; can the disabled Archive cell open its dialog? | TC-DLA-055, 056 | P8, P10: Site Custom Admin/Viewer (system description); disabled cell opens a read-only dialog, Device Log Entries = Yes, Close only. | ANSWERED-OBS |
| Q-012 | Select All clicked while the list reloads. | TC-DLA-014 | P12: transient previous count + Archive button during reload; after load 0 selected. Expected set to the after-load state; transient state kept as a risk note. | ANSWERED-OBS (risk noted) |
| Q-013 | Empty state "Clear Filters" behaviour. | TC-DLA-046 | P13: clears all filters incl. Status; Active + Archived listed. | ANSWERED-OBS |
| Q-014 | Members > Add Users permission table location. | TC-DLA-068 | P14: table appears after a Role is chosen; Archive before Delete (Delete last). | ANSWERED-OBS |
| Q-015 | Reports > Logs for a privileged user: archived entries included? | TC-DLA-091 | P5: yes, shown in regular style, no Status column. | ANSWERED-OBS |
| Q-016 | Layout/theme baselines (Dark Mode contrast, Light Theme search bar, dialog border, count spacing, empty-state centring). | TC-DLA-099 to 103 | No baseline in the pack; Figma not exported. | OPEN |
| Q-017 | The page size 20 (default) is offered in "Items per page" only while it is the selected size; after choosing another size it cannot be selected again (options 5, 10, 25, 50, 100, 250). Intended? | TC-DLA-116 | P36 (5.0.0.1211): reproduced after choosing 10, 25 and 5; the size is remembered per device and account. | OPEN (defect candidate, observed text kept in the case) |
| Q-018 | Bug 161681 asks for accessible secondary gray italics for archived rows; the observed colour rgb(122, 124, 133) on white measures 4.16:1 (WCAG AA for normal text is 4.5:1). Which contrast is accepted? | TC-DLA-003 | P53 (5.0.0.1211): measured on device 99813; no numeric target in the ticket. | OPEN (defect candidate, observed colour kept in the case) |
| Q-019 | An Archive on a row already archived in another tab of the same account gives no toast and no message and leaves the stale row listed until a refresh. Is that the expected feedback? | TC-DLA-164 | P65 (5.0.0.1211). | OPEN (defect candidate, observed text kept in the case) |
| Q-020 | Requirement R13 says the toast count equals the entries really changed. A bulk Archive of two selected rows where one was already archived in another tab shows "2 device log entries archived.". Which count is expected? | TC-DLA-165 | P66 (5.0.0.1211). | OPEN (defect candidate, observed text kept in the case) |

## Counts after round 3

| Metric | Count |
|---|---:|
| Active cases | 103 (Critical 3, High 40, Medium 44, Low 16) |
| Group header rows | 16 |
| Planned smoke | 43 |
| Execution-ready smoke | 0 verified (36 Ready for preparation, 7 Setup pending; no formal run) |
| Defined atoms | 95 |
| Needs clarification / NEED VERIFICATION | 8 (TC-002, 017 KEPT-REQ; TC-097 mobile; TC-099 to 103 layout) |
| Setup pending cases | 18 (restricted user/roles, Inactive device, real-time log source, mobile) |
| Validator | `knowledge\tools\check_tc_xlsx.ps1`: 39/39 PASS |

## Still open

Q-002 (toast icons, kept requirement), Q-006 bulk maximum, Q-016 (layout baselines), Q-017 (page size 20 not selectable again), Q-018 (archived text contrast), Q-019 and Q-020 (two tabs). Q-003 (mobile) is answered by the phone-width probe (pack 2N). TC-DLA-052, 084 and 090 were run as a restricted user on 2026-11-25 (pack 2I).

## Counts after round 5 (2026-11-25, build 5.0.0.1211)

| Metric | Count |
|---|---:|
| Active cases | 165 (Critical 3, High 66, Medium 76, Low 20) |
| Group header rows | 21 |
| Planned smoke | 69 |
| Needs clarification / NEED VERIFICATION | 10 (TC-003 contrast, 017, 099 to 103 layout, 116 page size, 164 and 165 two tabs) |
| Ready for preparation / Setup pending | 132 / 7 (053, 063, 047, 092 to 095 need roles or a log source; the mobile case 096 to 098 are ready) |
| Validator | `knowledge\tools\check_tc_xlsx.ps1`: 39/39 PASS |
