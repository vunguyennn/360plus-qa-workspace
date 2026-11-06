# Checkpoint - regression story 161037 (started 2026-10-30)
Build 5.0.0.1016 (Avatar > About, logged in Workspace\QA_Build_Version.md). Tabs: QA 1291901387, ADO 1291901388 (ids change per session).
Story 161037 Active; 34 tasks Closed; 184 linked bugs: 182 Closed, 2 Active (163539 Share Live Link multiple user locations; 163542 Recipients Location >6 decimals).
Unlinked keyword bugs: 162999 New (template recipients show inactive users), 163509 New (license expired response page loading), 163164 Resolved (REST API, out of UI scope).
163339 (Activity Date on Complete/Cancel): REST returns 404 from the ADO tab, state unverified: check in the UI.
Exclusions: 163539, 163542 (decimals), 162999, 163509. Passwords appear in the repro of 163539/163542/163326: never repeat (BA-11).
Baseline: Reports\Broadcast_Full_Regression\cases.txt (80 cases on 920). Plan: retest F-1/F-5/F-6/F-7 + not-executed cases + Recipients Location (161204) + Share Live Link + audit.
Send policy: ONE send to vunguyen@appvity.com (email), Review Total must be 1; no follow-up send without a yes.
Next action: coverage matrix, then execute by groups (list > create/draft > schedule > send/response > details > audit).

## Progress (build 1016)
L-01 PASS (Week 29/29, Month 328/328, All 470/470). L-05/F-1 PASS now (Month: Emergency 181/181, +Operational 223/223, +Critical 90/90, counts equal rows by status). L-04 PASS (multi-select, group Clear, Clear All). L-13 Clear All resets range to Today (same as O-14, NEEDS CLARIFICATION).
Details 2319 cards filter ok (cards are multi-select; picking all 3 resets to All).
F-5 FAIL still: completed 2319 at 2026-10-30 3:55 PM EST (no follow-up, nothing sent): History "Event Completed" Activity Date 2026-10-26 4:14 AM, list Sent Date unchanged. Rules: B002-REACH-04 (Sent Date = most recent activity), B003-HIST-03. Bug 163339 inaccessible (TF401232) - not found by WIQL; related Closed 163166/163145 differ.
F-3 FAIL candidate: History "Event Sent" row (4:14 AM) shows Response Rate 100 though response came 4:15 AM; B003-HIST-03 says rate at activity time.
F-6 PASS, F-7 PASS (Make a Copy keeps Email channel + Standard Response; list/cards show the Draft at once). Draft copy deleted (C-07 PASS). Copy keeps 1 recipient (BA-09).
Observed: one transient /oauth <-> /initial-landing loop (~40 s) after clicking a chip; recovered by navigating to the list. Not reproduced.
Event 2319 is now Completed (own data).
Next: Create dialog checks, future-scheduled event -> Cancel (Activity Date), ONE questionnaire send to vunguyen@appvity.com, response + Location column, audit logs, report.

## Progress 2 (build 1016, 2026-10-30 ~4:10 EST)
Created AI_QA_TEST_REG1016_QUEST (Questionnaire, email, Review Total 1) and AI_QA_TEST_REG1016_SMS (Standard, SMS, +15202762353 from Account\sms.txt, Review Total 1/SMS 1). Both sent (user authorised SMS in chat). Both responded: QUEST via Outlook link (Q1 text, Q2 Option A, Q3 Red+Blue, comment), SMS via RingCentral link (Need Help + comment). No geolocation prompt on either response page.
Questionnaire builder PASS: Q-05 Add Question blocked with "Invalid Answers" when no option; reorder by drag; cannot move Q3 above Q2 (display rule dependency message); cannot remove Q2 used by Q3 (message); Edit loads values, Save disabled until change; response page hides/shows Q3 live; required Q1 keeps Submit disabled.
Observations: Escape with a question row menu open closes the whole create wizard (nothing saved); mobile +15202762353 shows "Warning - Invalid mobile number, type is VoIP" on first Enter and is added on second Enter.
USER RULE TO ADD AFTER REGRESSION (from user chat): Review step counts per selected USER: Email always +1 (username is the email); SMS +1 only if the user profile has a phone number; Push counts when the user logged in to the 360 Plus mobile app, so one user showing 15 push is NORMAL (BE cannot tell where the user logged in) and is NOT a bug.
Next: operator details of both events (Recipients Location column for email vs SMS responder), history, Share Live Link buttons, audit logs, report, update knowledge (rule above, F-5/F-3, BA questions).

## Progress 3 (flows with follow-up/cancel/complete)
BUILD DRIFT: 1016 -> 1019 at ~4:25 EST (user interrupted because of the build). Before: 1016. After: 1019.
Events (own): 2365 AI_QA_TEST_REG1016_ACT (user Vu Nguyen Testing' User 23, Activity+Push+Email; Review Total 16 = Push 15 + Email 1 + SMS 0, normal per user rule) -> sent 4:17, standalone Follow-Up 4:18 (History "Follow-Up Sent"; Activity panel item updated to "Updated Broadcast ..._ACT_FU1", no new item), Cancel no follow-up ~4:20 (nothing sent; History "Event Canceled" Activity Date 4:18 = stale, F-5 on cancel).
2364 SMS: Complete WITH follow-up 4:20 -> ONE "Event Completed" row (Activity Date 4:20 ok), no Follow-Up Sent row; details still Need Help 1 (100%), History Completed row shows 0/0.
2363 QUEST: Cancel WITH follow-up 4:21 -> ONE "Event Canceled" row (4:21 ok), no Follow-Up Sent.
F-5 now precise: Activity Date/Sent Date stay at the last SENT time when Complete/Cancel has NO follow-up (nothing sent); correct when a follow-up is sent.
Observation: user search "Testing' User 23" (apostrophe) spins forever in Recipients; "User 23" works.
Next: Send Follow-Up on Completed 2319 (1 email), recheck Cancel no-follow-up on build 1019 with a Scheduled event, verify emails/SMS received, update report + knowledge.
