# Broadcast Events test-case delta: preflight review

SOURCE: Test_Cases/Changelog.md delta 2026-11-26 17:10; cache/cases.tsv; knowledge/Open_BA_Questions.md BA-02 and BA-48; knowledge/Broadcast_Event_UI_Notes.md. Review date: 2026-11-30.

Status: PARTIAL. This is a triage of the delta, not a completed review of all changed expected results. No UI tests or ADO changes were performed.

The delta records 437 added and 189 changed case rows. Changes by case ID may include renumbering; match by case name and old-ID annotations before treating an ID comparison as a behavioral change.

## Expected results without BA approval

The following rows explicitly say observed but not BA-approved. Their expected text should not be treated as an approved requirement without checking the referenced requirement or BA decision:

| Case | Name | Note |
|---|---|---|
| BROADCAST-EVENTS-AUTO-234 | Verify Clear All removes the chips, the search, the card selection and the range | Observed, not BA-approved; old ID 250 |
| BROADCAST-EVENTS-AUTO-238 | Verify the range, chips, search and card are reset but the sort is kept after opening Details and going back | Observed, not BA-approved; old ID 254 |
| BROADCAST-EVENTS-AUTO-247 | Verify the date field in Choose Date Range accepts the calendar picker only | Observed, not BA-approved; old ID 263 |
| BROADCAST-EVENTS-AUTO-252 | Verify the range returns to Today after a reload | Observed, not BA-approved; old ID 268 |
| BROADCAST-EVENTS-AUTO-391 | Verify the list counts and History after a response | Observed, not BA-approved |
| BROADCAST-EVENTS-AUTO-399 | Verify original and latest link after a Follow-Up for each state | Observed, not BA-approved; stop without sending if Review Total 1 cannot be verified |
| BROADCAST-EVENTS-AUTO-432 | Verify the email of a Standard Response event | Observed, not BA-approved (OQ-32) |
| BROADCAST-EVENTS-AUTO-433 | Verify the email of a Questionnaire event | Observed, not BA-approved (OQ-32) |
| BROADCAST-EVENTS-AUTO-469 | Verify the Response Rate number format | Observed, not BA-approved |

## History discrepancy

- BROADCAST-EVENTS-AUTO-391 records current values on the Event Sent history row as observed on build 1199. BA-02 and BA-48 in Open_BA_Questions.md record Manual Q-021 as requiring values at activity time and classify current values as a candidate defect. Reconcile this expected result against the cited requirement/decision before using it as a pass criterion; do not file a bug without a separate request.

## Remaining review

- Compare remaining changed Expected and tester notes with their prior cases using stable names and old-ID annotations; do not assume matching IDs represent matching cases.
- Review newly added cases and their requirement sources; preserve NEED VERIFICATION, NEEDS CLARIFICATION, BLOCKED and NOT TESTED where the evidence does not support a verdict.
- The original changelog remains UNREVIEWED. It is a pre-existing modified file and was not changed by this review.
