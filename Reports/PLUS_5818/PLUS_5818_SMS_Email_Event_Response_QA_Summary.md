# PLUS-5818 SMS & Email Link > Event Response webpage - QA Summary

Date 2026-10-20 | QA https://qaweb360plus.360awareqa.com/ | Evidence: `PLUS_5818_Evidence/` | Response-link tokens are not stored here.

## 1. Requirement summary
[Task 161699](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161699) (Resolved), parent Story [161698](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161698). The acceptance criteria field is empty; requirements come from the Description (page titles by state, category icon/color, title/subtitle/message/category/priority, Response Required label, Additional Info/PDF, Acknowledge / Need Help radio, optional comment, Submit enabled only after a selection).

## 2. Files reviewed
`F:\Claude\requirement` and the Markdown response-page spec do not exist locally. Used the ADO description and `F:\Claude\Requirements\Broadcast Event knowledge.docx`.

## 3. Known-bug matrix
| Bug | State | Decision |
|---|---|---|
| 163033 Incorrect title on Event Response page and Activity | Resolved | Retested: still fails for Canceled and Completed (TC-17, TC-19) |
| 162401 Response allowed after Cancel/Complete | Closed | Controls hidden on both links - consistent with fix |
| 163001 Updated events not at top of list | New | Not exercised |
| 163023 / 163022 / 163028 mobile app | Active/Resolved | Out of scope (Android/iOS) |

## 4. Events created (synthetic, email only to vunguyen@appvity.com)
| Event ID | Title | Category | Flow | Final |
|---|---|---|---|---|
| 852 | AI_QA_TEST_PLUS5818_RESPONSE (retitled _UPDATED by follow-up) | Operational | Send, Ack/Need Help, Follow-up, Ack, Cancel (no follow-up) | Canceled |
| 865 | AI_QA_TEST_PLUS5818_COMPLETE (copy of 852) | Operational | Send, Complete (no follow-up) | Completed |

## 5. SMS results
BLOCKED. No safe way to reach only the approved number +15202762353: direct entry is rejected as VoIP; the QA user and security role "Vu Project - Broadcast Event" resolve to 14 push devices and no SMS; AD Group 10 adds 3 unknown email recipients. None were used. RingCentral itself is verified (account texts from the approved number, readable). RingCentral also receives SMS from other testers' events, so none can be attributed to this run.

## 6. Email results
Initial, follow-up and COMPLETE emails all arrived in the Vu Nguyen mailbox with correct title, subtitle, message, Operational category and priority.

## 7. Send / Follow-up / Cancel / Complete
Send PASS. Follow-up PASS (new link shows "Updated Broadcast" with new title and message, response allowed). Cancel and Complete change the status correctly and hide the response controls on all links, but the page titles do not change (see failures).

## 8. Response validation
No preselection, Submit disabled until a selection: PASS. Acknowledge without comment: "Response submitted successfully", recorded. Need Help with comment `<b>&"'`: recorded for the right recipient with the comment intact. A second submission replaces the first (latest wins); the page keeps the controls and a stale success banner. After the follow-up the previous comment was cleared by a new Acknowledge.

## 9. Failed
- TC-14 The original link (scheduleId of the first send) keeps showing the original content and "Respond to Broadcast" after a follow-up; the spec says the page shows the latest update.
- TC-17 After Cancel, both links keep "Respond to Broadcast" / "Updated Broadcast" instead of "Canceled Broadcast" (163033 still reproduces).
- TC-19 After Complete, the link keeps "Respond to Broadcast" instead of "Completed Broadcast" (163033).

## 10. New defects
None filed: the Azure DevOps "Found In" build number is unknown. Candidates are TC-14, TC-17 and TC-19 (TC-17/19 are likely a reopen of 163033).

## 11. Blocked / not tested / needs clarification
- BLOCKED: all SMS scenarios (TC-22); Activity panel (TC-23): the sender is not a user recipient, and user recipients would push to 14 unapproved devices.
- NOT TESTED: no-response-required event, PDF, categories other than Operational, mobile viewport, invalid/expired token and other negative cases.
- NEEDS CLARIFICATION: email shows an "Additional Info" label with no PDF; comment box shows "Additional Comments (Optional)" vs spec placeholder "Enter comments…"; the "Response Required" label is never displayed on the page; two emails received for one recipient on the COMPLETE event.

## 12. Final assessment: NOT READY TO CLOSE
Status titles for Canceled and Completed fail, the original link is not updated after a follow-up, and SMS and Activity coverage is blocked. Task state in ADO was not changed.
