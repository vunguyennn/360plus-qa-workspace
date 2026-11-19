# Note Submitted rule: real trigger test, 2026-11-19 (build 5.0.0.1172)

Story 161200, suite TC-NSR (`Reports\SpecPacks\NSR_Claude\`). Authorized by the QA lead in chat: "trigger thật luôn, gửi cho user của mình đang login". Environment https://qaweb360plus.360awareqa.com/, signed-in QA account (display name "Vu Nguyen Testing' User 23"), one recipient only (the signed-in user), SMS channel switched off, no other recipient or mailbox touched.

## Setup
- Project "00 Vu Route 2" (id 20086, empty Rules list before and after). The shared project 00 Vu Web Plus already has the rule of another tester, so it was not used.
- Rule `AI_QA_TEST_NSR_Rule01`: Trigger Note Submitted, Note Templates = "Note Template from QA", Alert Type Info Alert (default), Advanced: Activity and Push on, Email on, SMS off, default alert content, Recipients = signed-in user. Saved with "Save and Activate" (Status Active).
- Note A: Standard note, template "Note Template from QA", title `AI_QA_TEST_NSR_NoteA` (saved 22:02:21).
- Note B: Standard note, template "Kieu check template full" (not the rule template), title `AI_QA_TEST_NSR_NoteB` (saved about 22:04:20).

## Results (observed, not BA-approved)
| Case | Result | Evidence |
|---|---|---|
| TC-NSR-001/002/003/004 trigger list, NEW badge, Note Templates first, label and placeholder | PASS | New Rule dialog, 9 radios, Note Submitted enabled when the project has no such rule |
| TC-NSR-009 rule with one template saved and listed | PASS | Rules list: row, Status Active, Trigger Note Submitted |
| TC-NSR-011 saved template shown again on reopen | PASS | Edit dialog shows "Note Template from QA"; edit dialog needed about 15 s to fill |
| TC-NSR-016 radio stays enabled on edit | PASS | Note Submitted selected and enabled |
| TC-NSR-018/020/021 default alert content, Recipients step, Advanced | PASS | defaults "[EVENT] Alert", "[EVENT] alert has been triggered from [ASSET]." |
| TC-NSR-025 precondition: Note found after save (bug 162728) | PASS | Note A listed after save |
| TC-NSR-025 Note with the selected template triggers the rule | PASS | one Info alert 22:02: Trigger "Note Submitted", Rule Title/Subtitle "Note Submitted Alert" |
| TC-NSR-026 Note with another template does not trigger | PASS | after Note B and 70+ s, Alert Center still shows 1 Note Submitted alert (All 71 -> 72 only once) |
| TC-NSR-036/037 Info Alerts card and count | PASS | card Note Submi... = 1, clicking it lists 1 row |
| TC-NSR-038 Rule Name Select offers the rule | PASS (Rule Title Select not read) | list contains AI_QA_TEST_NSR_Rule01 |
| TC-NSR-041 Alert Detail Collect and Battery | PASS | sections "Alert Collects" and "Battery History" present |
| TC-NSR-042 Attachments field | PARTIAL | section present, "There are no attachments yet on this Alert."; link under it not tested (no attachment) |
| TC-NSR-044 drop area and Upload button | NEEDS CLARIFICATION (Q-013) | one blue bar "Drop a file to attach, or browse"; no separate Upload button seen |
| TC-NSR-046 Activity panel Note icon | PASS | Activity item "Note Submitted Alert" 22:02 with note icon; text "Note Submitted alert has been triggered from AI_QA_TEST_NSR_NoteA." |
| TC-NSR-048 Home Recent Alerts icon | PASS | "Note Submitted Alert 10:02 PM" with note icon |
| TC-NSR-049 Recent Alerts Trigger filter | PASS | 9 chips incl. Note Submitted and FEMA IPAWS |
| Activity item opens Alert Detail (owner view, no case) | PASS | Alert Detail page "Note Submitted Alert" opened (about 20 s to load); breadcrumb Alert Center > Info Alerts > Note Submitted; Alert Type button "Info Alert" |

## Findings
- Token values: [EVENT] became "Note Submitted", [ASSET] became the Note title (alert text, Activity). Q-010 values for DATETIME, ADDRESS, SPEED not tested.
- Additional Info of the alert was empty because the rule's Additional Info was empty (Q-008 stays open for a filled value).
- Delivery: Activity item and bell badge arrived within about 40 s. The Email channel was on for the same recipient; the mailbox was NOT opened, so email delivery is not verified.
- Slow screens: project Alerts tab shows "No info alerts" for about 20 s on first load before the row appears; Alert Detail and the edit dialog fill after 15 to 20 s. Not logged as defects (no threshold, Q-009).
- New surface: Home > Recently Visited records Alert Detail ("Note Submitted - Alerts > Alert Details").
- Notes: New Note menu offers Standard and Operational Log; the dialog opens with the last template (here "Kieu check template full").

## Not tested
Action Alert flow (Assign, assignment email, Open 360 Plus), Alert Forward, flash and repeat audio, Insights charts, Custom Role cases, Subsite, SRA, RF, editing a Note (Q-006), a Note without template (Q-005), email inbox.

## Data touched
Rule created and deleted; Notes A and B and the alert remain (ledger row, status OPEN as evidence). Build 5.0.0.1172 unchanged.
