# QA Runner checkpoint U (2026-12-15)

Continuation of checkpoint T. Three Codex agents and two Antigravity slots assigned offline work. QA Chrome Profile QA opened Manage Devices; Avatar > About 5.1.0.1312, viewport 1707 × 748. Helper profile 9233 was not revalidated. The previous live Azure DevOps bug query timed out; no live verdict or hint change was recorded.

## Agent completions

- Codex 3, Team Test / Overview: ran `node --test --test-isolation=none --test-timeout=15000 Tools/QAChromeExtension/tests/team_details_bi_fs_hints.test.cjs Tools/QAChromeExtension/tests/site_details_populated_fs_hints.test.cjs` (4 passed, 0 failed, 0 skipped, exit 0). Coverage includes exact Team Test target, missing match, route and case guards, and Overview on Devices, AD Groups and Members. Duplicate exact team rows have no fixture in these tests. Live arrow placement and suppression are pending.
- Codex 2, Encryption Key inventory comparison: both inventories contain the same 48 cases and 469 case/step keys, texts and hint flags (199 Yes). GUIDE-CANDIDATE rows are 228 ENCKEY and 269 General (201 shared, 27 ENCKEY-only, 68 General-only). Missing-hint occurrences are 43 and 84 (16 shared, 27 ENCKEY-only, 68 General-only). Distinct missing-hint texts are 14 and 21 (9 shared, 5 ENCKEY-only, 12 General-only). Reuse one P1 observation only where the verified route, control, state and build match; keep standalone dispositions for unmatched prerequisites and compound steps.
  - Historical correction: the General workbook had a full-screen probe before T, at F:/Claude_codex_work/a2/ws-general-encryption-pass2-fs-S1-P1/findings.md (1536 × 730). Clean Encryption Key and Devices panels had no visible Save/Cancel. Site Custom Admin open/close was observed, but its generic header selector matched 10. Use focused live confirmation for updated evidence and a uniquely scoped target.
- Codex 1, ENCKEY hint audit: 4 targeted tests passed. Historical full-screen findings confirm no Cancel on the clean Devices panel. Site Custom Admin is the only evidence-backed new candidate, pending a fresh check of exact label, unique scoped header, collapsed state and route. The current Encryption Key guidance measures the panel wrapper while click matching resolves the header; a narrow fix needs a measured live confirmation and targeted regression. Checkpoint T's P2 had zero hint changes; nothing to merge.
- Antigravity Neon, selector reuse review: exit 0. Reuse gate reviewed against normalized step, route and modal, target visibility, state, and control semantics. Missing or differing evidence keeps the step separate. Apply alongside the build and unique-match checks above.
- Antigravity Hydrogen, authenticated-profile review: exit 0. Before continuing with a different signed-in QA profile, confirm environment, workspace and role and retain the read-only scope without transferring session data. A successful sign-in or landing page only confirms setup. PROBED records an observed control; any PASS/FAIL verdict requires a separately executed assertion.

## Next

- Recheck open bugs in ADO, then measure both Encryption Key workbooks in one targeted live pass where their worklist overlaps. Confirm the Site Custom Admin header and whether the wrapper causes incorrect arrow placement.
- Keep the actual team highlight and Overview arrow placement checks open. Manage Devices still needs the designated profile confirmed, or an authenticated profile proven equivalent for the requested scope.
- No P2 change, merge, or live QA verdict in this batch.
