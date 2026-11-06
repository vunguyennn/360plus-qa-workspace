# Test data ledger (mine only; never touch other testers' records)

Prefix `AI_QA_TEST_`. History must stay (do not delete events). Status = last seen. Update at the end of every task that creates or sends data.

| Date | Event / record | Id | Type | Recipients (channel) | Status | Notes / cleanup |
|---|---|---|---|---|---|---|
| 2026-10-22 | AI_QA_TEST_BCFULL_A_FOLLOWUP1 | 2228 | Broadcast, Standard Response | 1 (email) | Completed | Source of Make a Copy; history keeps |
| 2026-10-22 | AI_QA_TEST_BCFULL_B_QUEST | 2234 | Broadcast, Questionnaire | 1 (email) | Canceled | - |
| 2026-10-22 | AI_QA_TEST_BCFULL_C_SCHED | - | Broadcast, scheduled | - | Canceled | - |
| older | AI_QA_TEST_BCMGR_REG_1 / _CANCEL / _SCHED, AUDIT_RETEST895_* | - | Broadcast | - | see QA | historical |
| 2026-10-26 | Draft copy of AI_QA_TEST_BCFULL_A_FOLLOWUP1 | - | Draft (Make a Copy, 163340/163341 retest) | 1 | Draft | left in place |
| 2026-10-26 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | Broadcast, Standard Response | 1 (email vunguyen@appvity.com) | Active | 1 Acknowledge response, audit rows used in bugs 163388/163389 |
| 2026-10-29 | AI_QA_TEST_QUESTEASY_PDF_942 | 2320 | Broadcast, Questionnaire from template "Vu - Question Easy - PDF" | 1 (email) | Active | 1 response, comment AI_QA_TEST comment |

Mailbox: vunguyen@appvity.com holds the emails of these events. Other testers' events (not mine): "Emergency Alert Standard Response", `AI_QA_TEST_BT_DRAFT_*`, `AI_QA_TEST_BROADCAST_20261022_*`, "Testing > Ignore This", "Test / Drill Alert".
Files created: `F:\Claude\Reports\audit_event2319_rows.png` (evidence of 163388/163389).

## Golden fixtures (read-only tests; never resend notification-bearing events)
| State | Candidate | Use | Caution |
|---|---|---|---|
| Completed, Standard Response | 2228 AI_QA_TEST_BCFULL_A_FOLLOWUP1 | Make a Copy, History, operator view | has history; copies create Drafts (record them) |
| Canceled, Questionnaire | 2234 AI_QA_TEST_BCFULL_B_QUEST | read-only views | - |
| Active, Standard Response + 1 response | 2319 | audit rows, operator view | Active: Complete/Cancel changes it |
| Active, Questionnaire + 1 response | 2320 | answers as columns, audit | same |
| Draft | copy of 2228 | edit, template, delete dialog | delete only own drafts |
Templates: "Vu - Question Easy - PDF" adds 21 recipients (remove before sending); other "Vu - ..." templates unknown: read Review counts the first time and record here.
| 2026-10-30 | AI_QA_TEST_REG1016_QUEST | 2363 | Broadcast, Questionnaire (3 questions, rule Q3 if Q2 = Option A), email | 1 (email vunguyen@appvity.com) | Active | 1 response (Option A, name, Red+Blue); Location empty; keep Active for real-phone location test |
| 2026-10-30 | AI_QA_TEST_REG1016_SMS | 2364 | Broadcast, Standard Response, SMS | 1 (mobile +15202762353 from Account\sms.txt) | Active | 1 Need Help response with comment; Location empty (automation); keep Active |
| 2026-10-30 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | status change | 1 | Completed (no follow-up) | Completed by regression 2026-10-30 to check Activity Date; nothing sent; Make a Copy draft was deleted |
| 2026-10-30 | AI_QA_TEST_REG1016_ACT -> _ACT_FU1 | 2365 | Broadcast, Standard, Activity+Push+Email to user Vu Nguyen Testing' User 23 | 1 user (Push 15, Email 1) | Canceled | standalone follow-up then Cancel without follow-up; Activity item updated, not duplicated |
| 2026-10-30 | AI_QA_TEST_REG1016_SMS -> _SMS_DONE | 2364 | status change | 1 (+15202762353) | Completed | Complete with follow-up (1 SMS) |
| 2026-10-30 | AI_QA_TEST_REG1016_QUEST -> _QUEST_CANCELED | 2363 | status change | 1 (email) | Canceled | Cancel with follow-up (1 email) |
| 2026-10-30 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | follow-up on Completed | 1 (email) | Completed | 1 follow-up email sent on build 1019; status stayed Completed |
| 2026-10-30 | AI_QA_TEST_ROUTE_FS_1030 | map element 29168 | Route (Follow streets, 2 destinations) | n/a | Active | task 162331 acceptance; access 00 API - SV Subsite 1; delete after review |
| 2026-11-03 | AI_QA_TEST_SEND_20261103_211046 | (id: see list) | Broadcast, Standard Response, Email only, no template (Playwright BC-CREATE-02) | 1 (email vunguyen@appvity.com) | Active | Review 1/0/1/0; sent by F:\360Plus_Playwright; complete or cancel without follow-up when no longer needed |
| 2026-11-03 | AI_QA_TEST_SEND_20261103_211046 | 2391 | BC-RESP-01 then BC-LIFE-01, build 5.0.0.1043 | 1 email recipient: vunguyen@appvity.com | Completed without follow-up | Acknowledge + AI_QA_TEST automation acknowledge verified; exactly 1 Event Completed and 0 Follow-Up Sent history rows. No new send initiated; history retained. |
