# Broadcast coverage matrix (channel x action) - update after every run

Legend: P = PASS, F = FAIL (bug id), NT = NOT TESTED, B = BLOCKED, ? = needs BA. Last build used is in the cell note. Re-verify before reuse.

## Response and audit log
| Channel / actor | Send | Response page | Operator view | Audit: Response row | Audit: Event Create |
|---|---|---|---|---|---|
| Email link, Standard Response | P (942) | P (942) | P | F on 942 (Username, Session ID, text; ADO 163466/7/8 Closed, re-test 972) | F on 942 (163389 Closed, re-test) |
| Email link, Questionnaire | P (942) | P (942) | P (answers as columns) | F on 942 (comment: ADO 163468 Closed, re-test) | F on 942 (163389 Closed) |
| SMS link | B (VoIP rejection, CS-007) | NT | NT | NT | NT |
| Push / Activity panel | B (needs user recipient) | NT | NT | NT | NT |
| UI user (operator responds) | NT | NT | NT | NT | NT |

## Event lifecycle audit (needs example format)
| Action | Audit row checked vs example |
|---|---|
| Create event | F on 942, 163389 Closed: re-test |
| Edit event (`Field(s) Changed: x => y`) | NT (163230 closed: records actual field; compare format) |
| Delete event permanent | NT |
| Make a Copy | 163231 closed (two Create entries); not re-checked on 942 |

## Questionnaire
| Item | Status |
|---|---|
| Add question types, Display Rule, response page, locked mode | P (920 and 942) |
| Template with PDF, conditional Q1 Yes/No path | P (942), Yes path not submitted |
| Edit/Remove/reorder question, Multi-select authoring | NT (920) |
| Single selection without options | ? BA-04 |
| PDF download from email/response page | NT |

## Lifecycle (from build 920 regression, see report)
Follow-up, Complete, Cancel, scheduled, Make a Copy (163340/163341 PASS on 942), History: see `Reports\Broadcast_Full_Regression\`.

Note 2026-10-29: the ADO digest shows the audit defects above Closed (Verified) after build 942 (fixes reported on 972). Matrix cells say F on 942 until re-tested; Edit Record text ids (163501, Closed 2026-10-30) not yet tested.
