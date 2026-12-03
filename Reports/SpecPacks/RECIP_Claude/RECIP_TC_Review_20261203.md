# TC-RECIP review of the workbook edits + bug 164176 (2026-12-03)

Workbook: `Recipient_Lists_Test_Cases_RECIP_updated.xlsx` (159 cases after this batch; 158 before). Spec Pack: `Reports\SpecPacks\Recipient_Lists_SpecPack.md` (build 5.0.0.1250). Reviewer: Claude, 2026-12-03.
Scope: a delta review, not a full re-review: the 13 cases the QA owner edited in the workbook since the last commit (diff of the dumps, HEAD vs working copy) plus the cases touched by bug ADO 164176. The earlier full coverage review is not repeated here. The surface scan (`tc_review_scan.ps1`) was not re-run.
**Verdict: READY WITH FIXES** (no BLOCKER; 4 MAJOR and 5 MINOR findings, all on the edited cases).

## Bug 164176 (read live from ADO, 2026-12-03)
"Broadcast Events & Broadcast Event Templates > New/Edit > Step 2: Recipients > Deactivated Recipient List Is Not Automatically Removed", state New, Found In 5.0.0.1250, parent 159975, related 164166, assigned Vu Nguyen.
Expected in the bug: when a Recipient List is deactivated it is removed automatically from Step 2 Recipients of all associated Broadcast Events and Broadcast Event Templates. Actual: it stays.
Note: the Repro Steps carry the QA login in plain text (azure-devops-bugs rule: no credentials in a ticket). Remove that line from the bug.

| Surface named by the bug | Case | Action taken |
|---|---|---|
| Broadcast Event Template, Step 2 Recipients | TC-RECIP-106 | Expected rewritten (was the QA owner's rough line "List row disspear ..."): the Template's Recipients step no longer lists AI_QA_TEST_RL_TPL-005, expect FAIL on 1250; step 23 now ends on the Recipients step (it ended on Review); Basis Documented + QA derived, Design status Defined, Q-023 answered by 164176, NEED VERIFICATION line removed |
| Broadcast Event, Step 2 Recipients | TC-RECIP-159 (new, High, @smoke) | Draft with list AI_QA_TEST_RL_DRF-004, Deactivate, reopen the Draft, Recipients step no longer lists it; not probed on 1250, expect FAIL until fixed |
| Scheduled, Active, sent events; Activate again | none | Not covered by the bug text: new Q-035 (OPEN) |

Counts after the batch: 159 cases, Critical/High/Medium/Low 8/62/81/8, smoke 70, validator NeedVerification 23.

## Findings on the QA owner's edits
| ID | Sev | Case | Problem | Fix proposal |
|---|---|---|---|---|
| RV-001 | MAJOR | 123 | Validator C15 FAIL: the Expected line lost its number ("Audit Logs record ..."). Five older cases (032, 035, 036, 046, 081) still fail C15 too. | Number every Expected line from "1." |
| RV-002 | MAJOR | 092, 093, 101, 116, 117, 123, 130, 133, 134, 135, 141, 154 | The Expected was made definite but the Note still says Basis "Need Verification", Design status "Needs clarification", the NEED VERIFICATION line and the Open Question id. The metrics (Defined / Needs clarification) are wrong, and a reader sees a definite Expected on a case marked unclear. | Apply `revise_tc_xlsx.ps1` mode `resolved` with an N: line naming who decided and when (as done for 084, 094, 109, 147, 152). |
| RV-003 | MAJOR | 093, 154 | Assertion 2 was deleted and a blank line remains. 093 lost the Q-018 point (Next and Send stay enabled with no recipient); 154 lost the Review Total Selected check of Q-033. Coverage was dropped silently, and Q-018 and Q-033 are still OPEN in the question file. | Either restore the assertion with NEEDS CLARIFICATION or write the decided value ("Next is disabled", "Total Selected 3"); remove the blank line. |
| RV-004 | MAJOR | 101 (Critical) | Expected now says at the scheduled time the event is "Active" with Recipients "0 of 0" and History "Event Sent" "0 of 0" without any error. That is the observed behaviour that Q-027 asked about (a send to nobody reported as sent) and it is not in line with CLAR-004 (the deleted list is removed from the event, so a Scheduled event with no recipient is the Q-034 case). A defect would be written into the suite as the correct result. | Confirm with the QA owner that "sent to 0 of 0 without error" is intended; if not, keep NEEDS CLARIFICATION Q-027/Q-034. |
| RV-005 | MAJOR | 134 | Expected "Only a workspace administrator can enter Workspace Settings." names no observable result for the non-administrator, although the title says the user cannot open Workspace Settings and the Recipient Lists screen. Q-014 says the visible result is still open. | State what the user sees (Settings menu hidden, deep link result, message text) or keep NEEDS CLARIFICATION for that part. |
| RV-006 | MAJOR | 123 | "Audit Logs record the create, edit and delete of a Recipient List" has no entity type, action names or row count. Observed on 1250: no row exists at all (Q-004), so the case will FAIL. | Write the rows: for example Reports > Audit Logs > Record Management shows "Create Record", "Edit Record" and "Delete Record Permanent" for entity Recipient List with the list name; add the number of rows per Save. |
| RV-007 | MINOR | 116, 117 | 116 asserts that the quotation marks are printed as apostrophes (altered user data) and ends with a stray ")". 117 says the Created cell "has to be the same as the list value" without the format (list shows MM/dd/yyyy?) and without the trailing space point. Q-025 is still OPEN. | 116: confirm the apostrophe is intended; otherwise Expected = quotes kept. 117: give the exact Created value and cell type for Excel, CSV and JSON. |
| RV-008 | MINOR | 130 | "When the list hidden a column, the Excel export the same as the list" is ungrammatical and does not say which columns. Observed: the file keeps Name, Description, Status and Created while the grid hides Name, so the case will FAIL. | "The Excel file has the same columns as the visible grid (no Name column when Name is hidden)." |
| RV-009 | MINOR | 133, 135, 141 | Expected equals the observed behaviour (selection cleared); Q-029 still OPEN in the question file. 135 holds three independent outcomes (page size, sort, filter). | Mark Q-029 answered with the decision date; split 135 into three assertions. |
| RV-010 | MINOR | 092 | Expected starts in lower case ("the Draft shows ... i.e. it follows the list live"); Q-009 (Draft follows the list or keeps a snapshot) is still OPEN. | Reword as a sentence and close Q-009. |

Fixed in this batch (not left open): 106 (wording, Recipients step, metadata).

## Open questions
- Q-035 (new): does the removal of a deactivated list also apply to a Scheduled event, an Active event, an already sent event, and does Activate bring the list back? Not probed, no case.
- The question file still lists Q-009, Q-018, Q-025, Q-027, Q-028, Q-029, Q-033 as OPEN while RV-002 cases are already definite: update them with the owner's decision date once RV-002 to RV-005 are settled.

## Proposed next step
Apply RV-001 to RV-010 with `qa-testcase-author` revision mode (IDs kept); needs the QA owner's answer for RV-003, RV-004, RV-005, RV-007.
