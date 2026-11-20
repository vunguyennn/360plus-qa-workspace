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
