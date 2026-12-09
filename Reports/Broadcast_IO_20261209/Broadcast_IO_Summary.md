# Broadcast Event IO regression — 2026-12-09

Environment: https://qaplus.360aware.io/; build 5.0.0.1251; Chrome; event 46 AI_QA_TEST_IO_REG_20261209. One email sent to vunguyen@appvity.com. Event completed with No Follow-up.

Results: 7 PASS, 3 FAIL, 2 NOT TESTED. Counts refer to the grouped checks in Detailed Test Cases, not full feature coverage.

Three History discrepancies against ADO task 161602 persisted after reload: completion activity time matches send time instead of completion time; Event Sent reflects later response counts; non-sending Draft Saved and Event Completed display email and Standard Response rather than dashes. Duplicate search is limited; no ADO bug was filed. Related closed tickets 162444 and 163055 concern distinct scenarios; full duplicate review remains required before filing.

Email was received and both Acknowledge and Need Help submissions propagated to the operator. History shows Draft Saved, Event Sent and Event Completed. Audit Create Record for event 46 and an Edit Record were observed; full audit comparison was not completed.

Not tested: SMS, push, questionnaire, scheduling, cancellation, follow-up sending, export, role permissions, responsive layout, full module regression. No claim of complete coverage.
