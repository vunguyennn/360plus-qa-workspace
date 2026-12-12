# Run log (one line per task; lets us measure whether token optimization works)

Fill at the end of each task. Counts come from the transcript; write `?` if unknown (never estimate silently).

| Date | Task | Skill used | Tool calls | Screenshots | Retries / dead ends | Result | Note |
|---|---|---|---|---|---|---|---|
| 2026-10-26 | Retest 163340, 163341, 163355 | qa-resolved-bug-retest | ? | ? | ADO read: 4 tries (filter, wrong tab) | 3 PASS | build 942 |
| 2026-10-26 | Retest 163229 (real send) | qa-broadcast-e2e | ? | ? | 0 | PASS then format mismatch (CS-010) | Created event 2319 |
| 2026-10-29 | Questionnaire + template + PDF | qa-broadcast-e2e | ? | ? | template recipients 22 (CS-011) | PASS | event 2320 |
| 2026-10-29 | File bugs 163388, 163389 | qa-azure-bug-filing | ? | ? | file_upload path 2 tries, wrong tab 1 | filed and verified | CS-014 |

Target next runs: Broadcast send+respond+verify in under 12 calls using `scripts\browser-snippets.md`; ADO read of N bugs in 1 call; screenshots only at proof points.
| 2026-11-03 | HANDOFF section 6 step 1: BC-RESP-01 and BC-LIFE-01 | qa-broadcast-e2e; qa-chrome-troubleshooting | ? | ? | Fixed Outlook host/readiness, search race, Safe Links click and geolocation prompt | 2 PASS | build 1043; event 2391 Completed without follow-up; BC-LIFE-02 not run; live ADO unavailable; F:\360Plus_Playwright\logs\BC_RESP_LIFE_20261103\result.json |
| 2026-11-03 | Write BC-FOLLOWUP-01, BC-LIFE-03, BC-LIFE-04; no sends authorized | qa-broadcast-e2e | ? | 0 | Fixed SPA ID wait and read-only Response Mode in no-send preview | 5 guard PASS + 1 preview PASS; 3 sending cases SKIPPED | Event 2391 unchanged Completed; .env send gate 0; logs/followup-code-validation.json and followup-preview-validation.json |

| 2026-11-21 | OQ-03 follow-up response baseline | qa-broadcast-e2e | build 1199 | two Emails to approved recipient | Review Total 1; follow-up All original recipients 1; Email only | Observed list reset to 0, Details retained Acknowledged 1 | AI_QA_TEST_CDX_OQ03_20261121_15A retained Active |

| 2026-11-21 | OQ-49, OQ-72 | qa-broadcast-e2e | build 1199 | 0 new notifications | Follow-Up input 500 characters; Complete No Follow-up | History exact 500 characters; Email-only next Follow-Up defaults | event 2786 Completed, retained |

| 2026-11-21 | OQ-10 and OQ-11 Scheduled edit probe | qa-broadcast-e2e | build 1199 | 0 notifications | Review Total 1; Email only; temporary far-future schedule | Edited values persisted; History remained one scheduled entry; Delete menu visible | test event canceled No Follow-up and retained |

| 2026-11-21 | OQ-65 and OQ-70 account time zone probe | browser QA | build 1199 | 0 notifications | QA lead authorized temporary Preferences change and performed sign-ins | fresh wizard matched UTC-4 and UTC+7; Time blank | Atlantic UTC-4 restored |

| 2026-11-22 Asia/Saigon | OQ-R6 comment examples | qa-broadcast-e2e | build 1199 | 0 new notifications | Existing approved Email recipient response | whitespace displayed dash; Unicode/emoji/markup literal; 1000 code units accepted | final QA comment short; event retained Active |

| 2026-11-22 Asia/Saigon | OQ-R8 Questionnaire reload | qa-broadcast-e2e | build 1199 | 0 new notifications | Existing approved Email recipient; synthetic answers | Details confirmed saved response; reload did not prefill | Submitting remained displayed over 15 seconds; bug 163996 not re-probed |
| 2026-11-23 | Retest bug 163992 (scope: Devices and User) | qa-resolved-bug-retest; qa-chrome-troubleshooting | ? | 0 | Chrome bootstrap requires missing browser-service.mjs 26.1117.41037 (only 26.1013.31256 cached); tagged Browser plugin bootstrap returned Trusted RPC service not configured: browser | NOT TESTED (blocked before UI; ADO state Resolved) | Build not re-verified; no test data changed; Manage > Devices and Manage > Users remain untested |
| 2026-11-30 | TC-DEVSET-101, 107, 108 rerun with the clear-the-box step | qa-testcase-run | build 1240 | 0 | Kept fixtures LISTSEARCH_101, SORT_A/B_101, CASESORT_C1-3_101 | 101 PASS (assertions 1-2; Q-031 open), 107 PASS, 108 PASS | UI state restored; report Reports/TC-DEVSET_101_107_108_Run_20261130.md |
| 2026-11-30 | Devices Round 5: re-observe 10 unstable cases and rewrite Expected | qa-testcase-author | build 1240 | 0 | Camera 23152 (PATCH 400, unchanged), DELETE_CAM_99 created and deleted, CSV export deleted | 9 cases Defined (038, 047, 054, 099, 100, 101, 103, 106, 109); 081 not probed (needs non-admin session); 054 DIFFERS (message shown, out-of-list duplicate now rejected); 106 DIFFERS (server-side storage); workbook Round5 39/39 PASS |
| 2026-11-30 | ADO Bug 164112: comment with build 1240 result (comment 12856704) | qa-azure-bug-filing | build 1240 | 0 | Move dialog on Camera 23152 cancelled (nothing saved); accidental re-download of an old Project zip from the Activity panel deleted from Downloads | Client-side duplicate-name check no longer reproduces on 1240 (out-of-list Emitter name rejected with "The Device Name is already in use."); server-side Save not retested; State New unchanged; 2 annotated images verified (HTTP 200, rendered) |

- 2026-12-10 | Note Submitted extension verification | QA 5.1.0.1282 | 001 and 003 functional observations match on the direct UI. Extension run blocked at the toolbar popup, overlay Ctrl+K pending, RTMP fullscreen blocked with no stream. Report: Reports/Note_Submitted_Extension_Run_20261210.

- 2026-12-12 | QA Runner catalog pilot case 006 | QA 5.1.0.1294 | 2/2 pilot checks PASS. Reports/QA_Runner_Catalog_Pilot_20261212.md
