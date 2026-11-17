# DLA open questions - UI conclusions (2026-11-17)

Basis: user instruction "build on QA is final". Status labels: OBSERVED-FINAL = behavior seen on the QA build and accepted as final by the user (not a BA written approval). Privileged QA account only; no password entered; nothing saved; one read-only selection test. Build number not re-read this run (last logged 5.0.0.1156).

| Q | Conclusion | Status | How tested |
|---|---|---|---|
| Q-002 | Ticking Devices > Create in a new Site Custom role sets Edit = All, Actions = All, Archive = All and ticks Delete (disabled). So auto-switch to All is real and part of a Create cascade, not Archive-only. Create/Delete only; Edit alone not tested. | OBSERVED-FINAL | New role dialog, Cancel, nothing saved |
| Q-005 | Select All selects only the current page (25 of 6274, counter "25 item(s) selected"). Going to page 2 shows no selection; returning to page 1 shows no selection (selection not kept across pages). | OBSERVED-FINAL | Device 108856 Log, selection only, no Archive |
| Q-012 | Device Log grid headers: Direction, Type, Created, Description. No Status column on 2 devices with the privileged account. Task 160257 still requires it: documented deviation C1 stays, no bug filed. | OBSERVED-FINAL (deviation vs requirement) | UI |
| Q-010 | Toast icon: Undo only (earlier scan F1/F4). Kept as deviation C5, no bug filed. | OBSERVED-FINAL (deviation) | earlier flow |
| Q-004 | Record Management shows Event Name "Archive Device Log Entries" / "Restore Device Log Entries" and the Additional Information pattern (earlier full flow, F-items). | OBSERVED-FINAL | earlier flow |
| Q-021 | Select All while loading shows a stale selection (earlier F19). Not re-tested. | OBSERVED | earlier flow |
| Q-011 | Site Custom Admin: Devices Archive = All, disabled (this run). Site Custom Viewer = All (earlier S18). Read-only use only. | OBSERVED-FINAL | Security Roles, view mode |
| Q-017 | Add Users dialog (Team > Members > +) has only user search and Role; no permission table. Archive-before-Delete order is not shown there. | OBSERVED | UI |
| Q-018 | Reports > Logs has no Status column; filters Device, Date Range, Time, All Dates in UTC. Exclusion for unprivileged users NOT verified. | PARTIAL | UI |

## Not testable now (stay open)
- **Q-001, Q-093/094, TC-088/089/096/097-100 permission and unprivileged export:** need a second user without Archive permission. I cannot sign in as another user (no password handling). Ask the user to sign in as that user, or give me a signed-in tab.
- **Q-003, Q-024 mobile:** no mobile fixture.
- **Q-006:** max bulk size, unsafe on shared data.
- **Q-007, Export cases:** need a file download (explicit permission) and Excel/CSV comparison.
- **Q-019 realtime:** no safe way to create an incoming log.
- **Q-008, Q-014, Q-013, Q-022, Q-023:** scope, SRA, Figma baselines.

## Test case impact
- TC-DLA-082/083: expected result may now state the Create cascade (Edit/Actions/Archive All, Delete ticked); Create/Delete only verified.
- TC-DLA-114: expected result may state current-page-only selection and cleared on page change.
- TC-DLA-001/109 and 039/040: keep the requirement, tag as known deviation (user: build final).
- Ask before editing the workbook.

## Addendum: restricted user (signed in by the user, 2026-11-17)

Account: Vu Nguyen (user signed in; role/permission configuration not visible to me, so I cannot say whether it is Archive = None or Custom/No). Read-only.

| Case / Q | Result | Detail |
|---|---|---|
| TC-DLA-088 (no Archive-specific controls) | OBSERVED, matches expected | Device "Vu CP02 S25" (id 125373) Log: columns Direction, Type, Created, Description; no row checkboxes (0 checkboxes), no Bulk Select, no Quick Actions menu; toolbar only pause and export icons; Filter panel has Type, Direction, Date Range only (no Status). |
| TC-DLA-089 (Archived entries not visible) | NOT VERIFIED | The control absence is shown, but I could not prove an Archived entry exists on this device and is hidden; needs the privileged account to compare counts on the same device. |
| Q-001 (None vs Custom/No) | STILL OPEN | Role of this account unknown; None and Custom/No cannot be told apart from the UI. |
| TC-DLA-093/094 | NOT VERIFIED | Need the account's role settings. |
| TC-DLA-096, 097-100 | NOT TESTED | Reports > Logs exclusion needs a known Archived entry; Export needs a file download (needs explicit permission). |
| Device 99813 | Not accessible to this user | URL redirected to the profile page (Devices list shows only 2 devices), so the earlier test device is not usable with this account. |

Side effect: the browser session is now this user, so the earlier privileged session is gone; sign back in before any privileged retest.
