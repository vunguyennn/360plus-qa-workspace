# Follow-up/lifecycle automation authoring — DONE

- User scope: write additional follow-up/lifecycle tests without sending. No permission for live sends. BC-LIFE-02 still requires asking and was NOT RUN.
- Project: F:\360Plus_Playwright. Read project AGENTS/HANDOFF/README, existing page objects and requirements/UI notes from prior session; qa-broadcast-e2e applies.
- Added tests/broadcast/follow-up.spec.ts: BC-FOLLOWUP-01 (Active standalone follow-up), BC-LIFE-03 (Complete with follow-up), BC-LIFE-04 (Cancel with follow-up). Real product execution of all three NOT TESTED.
- Added src/data/followup.ts: exact-case send gate, logged synthetic fixture validation, one approved email + Review 1/0/1/0 only, atomic dispatch reservation preventing same-case/event reruns after uncertain sends.
- Added tests/safety/follow-up-guards.spec.ts. Verified 5 PASS, 3 sending tests SKIPPED with gate off. Evidence: logs/followup-code-validation.json. Discovery of final test source checked separately.
- Extended BroadcastActions.ts with BroadcastFollowUpDialog, live ID waits, single-recipient and history-count helpers; BroadcastListPage.ts with About build and exact-title helpers; OutlookMail.ts with message-content assertion. All UI selectors remain in src/pages.
- UI-only probe on own Completed event 2391 inspected dialog testids. Full page-object preview filled synthetic content, set Email-only, then Cancelled; verified original title and Completed state unchanged. Final preview PASS, logs/followup-preview-validation.json. No submit call, no new records/notifications. Temporary probe removed.
- Dry-run exposed/fixed two automation issues: SPA URL not yet updated after View Details; Response Mode disabled (Completed follow-up None), so preserve the app's mode instead of trying to set it. No product bugs inferred/filed.
- Build re-read from Avatar > About: 5.0.0.1043. Logged Workspace/QA_Build_Version.md and Run_Log.md. Current ADO issue from prior task remains unresolved (timeout/null); no ADO writes.
- README and HANDOFF section 8 explain gates, separate prepared Active fixtures, reservations and limits. Each live case sends one email but does not create its initial event; initial fixture sending requires separate authorization. Event 2391 is Completed and unsuitable for these Active test cases.
- Verified .env remains BROADCAST_SEND=0; workers 1/retries 0 remain. Sending cases also require matching BROADCAST_SEND_CASE, FOLLOWUP_EVENT_ID and exact FOLLOWUP_EVENT_TITLE. Active fixture/current bug states must be checked before any future authorized live test.
- Previous shared playwright-report/index.html was overwritten by the dialog-inspection probe; the original BC-RESP-01/BC-LIFE-01 result remains authoritative in logs/BC_RESP_LIFE_20261103/result.json and last-run.json. Do not describe the probe HTML as the original 2-PASS run.
- Open: live sends for the three new tests NOT TESTED; BC-LIFE-02 NOT RUN. User has not approved either. No required authoring work remains.

## Continuation 2026-11-03 (validation / read-only) - DONE
- Build 5.0.0.1043 (Avatar > About, re-read). `.env` BROADCAST_SEND=0; shell variable empty during runs. No send, no schedule, no ADO write.
- Added tests/broadcast/validation-readonly.spec.ts (8 tests) and the 047 check in BC-DRAFT-01. No-send run: 17 passed, 1 skipped.
- Candidate defect (not filed): all channels off → no helper, Next enabled (B002-REACH-06 / ADO 161040). Evidence F:\360Plus_Playwright\logs\BC-VAL-02_all_channels_off.png. Logged as PQ-07.
- Automation fixes: deleteDraft count-based, deleteAllDrafts, menuItems scoped to the open menu. Own leftover draft AI_QA_TEST_COPYSRC_20261103_223751 deleted; leftover 0.
- Next (needs the user's yes): Active/Scheduled fixtures for 048/049/051, BC-LIFE-02, follow-up sends; live ADO duplicate search before any filing.