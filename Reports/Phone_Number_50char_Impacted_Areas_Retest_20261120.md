# Phone number 50-char FE limit: impacted-areas retest (bug 163685 context)
Build 5.0.0.1199 (Avatar > About), 2026-11-20, QA URL https://qaweb360plus.360awareqa.com/, account ntranhoang.vu. Method: typed 60 digits, read input length via DOM; nothing saved or sent.

| # | Surface | Result | Note |
|---|---------|--------|------|
| 1 | Profile > Mobile | PASS | 60 typed -> 50 kept, maxlength 50 |
| 2 | Profile > Phone | PASS | existing 14 + 60 appended -> 50 |
| 3 | Manage > Users > New User > Mobile | PASS | 50 |
| 4 | Map > Share Live Link > Mobile Number | PASS (limit) | 50. Observation: Enter adds chip "+1" + 50 digits, no format/length validation (E.164 max 15). Not shared. NEEDS CLARIFICATION |
| 5 | Manage > Devices > New Smartphone > Device Mobile Number | PASS | 50 |
| 6 | Settings > General > Phone Numbers | N/A | only default country code, no number input |
| 7 | Users list columns Mobile/Phone, Live Links Recipients, Broadcast SMS channel, Rules SMS action, History Reports (bug title) | NOT TESTED | needs a saved 50-char value (data change) / send; not authorized |

Not covered: Save round-trip of a 50-char value (persist, display in lists/reports/SMS), Rules alert SMS recipients, Edit Smartphone, backend (API) limit.

## Round 2: save round-trip (build 1199)
| Surface | Result | Evidence |
|---|---|---|
| New Smartphone, Device Mobile Number = 50 digits, Save | FAIL (silent) | UI shows "Warning - Invalid mobile number" (non-blocking, Next enabled). POST SE.AddNewSmartPhone returns 400; dialog stays open, no error message; no device created (list shows exactly 1 device) |
| Control: same form, 10 digits | PASS | POST returns 200; device AI_QA_TEST_PHONE50_DEV created (id 136562, project 00 Vu Project 06/25/2024) |
| Device > Overview > Device Details > Mobile = 50 digits, Save | FAIL (not persisted) | after reload the value is still the old 10 digits; no visible error seen |
| Profile > Mobile = 50 digits | NOT SAVED | warning "Invalid mobile number" shown, Save enabled; saving on the real QA account was blocked by the permission classifier, not retried; form discarded |
| Reports > History | PASS (no repro) | loads 2,707 rows with default filters, no "Report Execution failed"; the AFP/Operations scenario of bug 163685 is not reproducible with this data |
| Rules > SMS recipients, Broadcast SMS, display of a saved 50-digit value in Users list / Live Links | NOT TESTED | a 50-digit value cannot be persisted (backend rejects it); no Rules probe done |

Conclusion: FE maxlength 50 is in place, but 50 digits is not a valid mobile number: FE shows only a soft warning, BE returns 400, and the user gets no error on Save (create and edit). Needs BA/Dev: expected limit (E.164 = 15 digits?) and an error message. No bug filed (not requested).
Test data left: device AI_QA_TEST_PHONE50_DEV (id 136562); delete when the user says so.
