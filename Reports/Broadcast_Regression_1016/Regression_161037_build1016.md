# Regression story 161037 Broadcast Events - build 5.0.0.1016 (2026-10-30)
Scope: re-run of the 80-case baseline on build 920 (Reports\Broadcast_Full_Regression\cases.txt) focused on its 6 FAILs, the not-executed cases and the Recipients/Questionnaire/SMS flows. Not a claim that the story is bug-free.
Sends: 1 email (vunguyen@appvity.com) and 1 SMS (+15202762353, from Account\sms.txt, authorised in chat). Review Total was 1 both times. Complete without follow-up sent nothing.

## Results (executed this run)
| Area | Result | Detail |
|---|---|---|
| L-01 header cards vs rows, no filter | PASS | Week 29/29, Month 328/328, All 470/470 |
| L-05 / F-1 header counts under filters | PASS (was FAIL) | Month: Emergency 181/181, +Operational 223/223, +Critical 90/90; per-status counts equal rows |
| L-04 chips, group Clear, Clear All | PASS | Category and Priority multi-select |
| L-13 Clear All and range | NEEDS CLARIFICATION | Clear All also resets the range from Month to Today (same as O-14) |
| C-01 create defaults / Next disabled | PASS | Category and Priority required |
| C-07 delete draft | PASS | list and cards updated at once |
| C-08 F-6 Make a Copy keeps channels and Response Mode | PASS (was FAIL) | Email on, Push/SMS off, Standard Response kept; copy keeps 1 recipient (BA-09) |
| C-09 / X-07 F-7 list refresh after Make a Copy | PASS (was FAIL) | Draft appears immediately |
| Q-01..Q-07 questionnaire builder | PASS | Short Text / Single Selection / Multi-Select, Display Rule, drag reorder, move/remove blocked by dependency, Edit |
| Q-05 Single Selection without options | PASS (was NEEDS CLARIFICATION) | "Invalid Answers - provide at least one valid answer option" |
| Q-08 answers visible to operator | PASS (was NEEDS CLARIFICATION) | question columns Q2/Q1/Q3 show Option A / text / Red, Blue |
| S-01 Send Now default, S-06 delivery | PASS | 1 email and 1 SMS with correct title, subtitle, message, category, priority |
| RP SMS response (Need Help + comment) | PASS | list Responded 1 / Need Help 1; details row Need Help 4:10 AM |
| Details status cards | PASS | cards filter; selecting all three resets to All |
| CC-01 Complete without follow-up | PASS | no email, status Completed |
| H-02 / F-5 Activity Date and Sent Date after Complete | FAIL | History "Event Completed" Activity Date stays 2026-10-26 4:14 AM (completed 2026-10-30 3:55 AM EST); list Sent Date unchanged. Rules B002-REACH-04, B003-HIST-03. Bug 163339 is not readable |
| H-03 / F-3 Response Rate at activity time | FAIL | "Event Sent" 4:09 AM shows Response Rate 100 and Need Help 1 although the response came at 4:10 AM (event 2364); same on 2319. Rule B003-HIST-03 |
| Location of responses | PARTIAL | Email (2363) and SMS (2364) responses from automation show "-" because no browser location was shared; real phone gave coordinates earlier |

## Excluded (existing Active/New bugs): 163539, 163542 (decimals, matches the user's screenshot), 162999, 163509.
## NOT TESTED this run: scheduled send/cancel, template with PDF/upload PDF, follow-up send, Complete/Cancel with follow-up, audit logs, permissions by role, Share Live Link, exports, recipient search/remove/lists, responsive layout.
## Observations (not defects yet): Escape closes the whole create wizard when a question-row menu is open; VoIP mobile number needs two Enters ("Warning - Invalid mobile number, type is VoIP"); one transient /oauth <-> /initial-landing loop (~40 s) not reproduced; email body shows an "Additional Info" label with no value.
Evidence: observed live, screenshots not saved to disk; capture again when filing.

## Addendum - follow-up / complete / cancel flows (2026-10-30 ~4:17-4:26 EST)
Build drift: first part on 5.0.0.1016, from ~4:25 on 5.0.0.1019 (user stopped me because of the build). Follow-up on the Completed event 2319 ran on 1019; all others on 1016. F-5 and F-3 must be re-verified on 1019 with fresh events before filing.
Recipients: user Vu Nguyen Testing' User 23 (fixture), vunguyen@appvity.com, +15202762353. Review for the user: Total 16 = Push 15 + Email 1 + SMS 0 (normal per the user's rule).
| Case | Result | Detail |
|---|---|---|
| Send to a USER (Activity & Push + Email), event 2365 | PASS | Activity panel gets 1 item "Respond to Broadcast - ..._ACT" |
| Standalone Send Follow-Up on Active (2365) | PASS | History "Follow-Up Sent" (4:18, reason kept); list/breadcrumb title = follow-up title; Activity item UPDATED to "Updated Broadcast - ..._ACT_FU1", no new item (B002-REACH-11) |
| Cancel with NO follow-up on Active (2365) | PARTIAL | nothing sent; status Canceled; History "Event Canceled" shows Activity Date 4:18 (last send) instead of the cancel time ~4:20 = F-5 |
| Complete with follow-up (SMS event 2364) | PASS | 1 SMS follow-up received (RingCentral 4:21 PM); History has ONE "Event Completed" row (4:20, correct), no separate "Follow-Up Sent" (B003-HIST-02); details keep Need Help 1 (100%) but the Completed row shows 0/0 (F-4 family, BA-03) |
| Cancel with follow-up (email questionnaire 2363) | PASS | 1 email received (Outlook 5:22 AM); ONE "Event Canceled" row (4:21 correct), no "Follow-Up Sent" |
| Send Follow-Up on a Completed event (2319, build 1019) | PASS | status stays Completed (163326 holds), History "Follow-Up Sent" 4:25, 1 email received; dialog opens with all channels OFF and Response Mode None (Active events prefill the original channels): ask BA |
| Complete with NO follow-up | PASS (no send) | earlier on 2319: no email; Activity Date stale = F-5 |
| Cancel / Complete with follow-up: dialog defaults | PASS | Send Follow-up selected by default, "No Follow-up" shows "No follow-up message will be broadcasted to recipients" |
F-5 refined: Activity Date and list Sent Date follow the last message actually SENT. Complete/Cancel WITHOUT follow-up leaves them at the previous send time; with a follow-up they are correct.
Observation: Recipients user search "Testing' User 23" (apostrophe) spins forever; "User 23" returns the user.
Emails/SMS received: QUEST original 1, QUEST canceled 1, 2319 follow-up 1, SMS original 1, SMS follow-up 1 (plus the user's own mailbox/push for event 2365, not inspected).
Still NOT TESTED: Cancel of a Scheduled event, Activity item after Cancel/Complete, Activity item for the Complete-with-follow-up on a USER, permissions, exports, audit logs.

## Build per case (added 2026-11-03)
| Build | Cases / flows |
|---|---|
| 5.0.0.1016 | All rows of "Results (executed this run)" (L-01, L-05/F-1, L-04, L-13, C-01, C-07, C-08/F-6, C-09/F-7, Q-01..Q-08, S-01/S-06, SMS response, details cards, CC-01, H-02/F-5, H-03/F-3, location) and addendum rows up to ~4:25: send to a USER (2365), standalone follow-up, Cancel with no follow-up, Complete with follow-up (2364), Cancel with follow-up (2363), dialog defaults |
| 5.0.0.1019 | Send Follow-Up on the Completed event 2319 (~4:25); re-check before filing 163543 |
F-5 and F-3 were never run on 1019: re-verify before filing (knowledge\Pending_QA_Items.md PQ-01, PQ-02).