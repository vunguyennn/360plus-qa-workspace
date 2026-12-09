# Impact Lookup UI pilot

- Status: local pilot, 10-ticket regression and six-ticket historical follow-up complete. Independent validation with a second QA reviewer remains open.
- Scope: Bug/Task lookup from local snapshot, impacted areas with reasons and citations, and copyable existing case candidates.
- App and resume instructions: [Tools/ImpactLookup/README.md](../../Tools/ImpactLookup/README.md)
- Implementation plan: [Tools/ImpactLookup/PLAN.md](../../Tools/ImpactLookup/PLAN.md)
- Verification and findings: [Tools/ImpactLookup/VERIFICATION.md](../../Tools/ImpactLookup/VERIFICATION.md)
- Follow-up benchmark: [fixed historical QA baseline](../../Tools/ImpactLookup/BENCHMARK_BASELINE_2026-12-09.md) and [comparison results](../../Tools/ImpactLookup/BENCHMARK_RESULTS_2026-12-09.md).
- Engine `scope-profiles-v3`. [Follow-up report](../../Tools/ImpactLookup/BENCHMARK_FOLLOWUP_2026-12-09.md) and [frozen baseline](../../Tools/ImpactLookup/BENCHMARK_FOLLOWUP_BASELINE_2026-12-09.md). Follow-up IDs: 163897, 164020, 164021, 163992, 162251, 163129. Relevant modules 3/6 → 6/6; specific scenarios 0/6 → 6/6. TC plus manual coverage 2/3/12 → 17/0/0 (full/partial/missing). TC-only 1/3/13 → 1/4/12. Clear extra IDs 7/10 → 0/6.
- Fixed 10/51 rerun: 10/10 recognized; TC plus manual 48/3/0; TC-only 12/10/29 (v2 12/9/30); 36 suggestions, 0 clear extras. New cached Broadcast IDs 294 and 304 support Draft and Scheduled reopen. [Previous v2 report](../../Tools/ImpactLookup/BENCHMARK_RETEST_2026-12-09.md).
- Start: from F:\Claude, run `node Tools/ImpactLookup/server.mjs` and open `http://127.0.0.1:4318/`.
- Verification passed: `node Tools/ImpactLookup/verify.mjs` (6 pilot IDs / 13 controls), `node Tools/ImpactLookup/verify-browser.mjs` (8 API / 7 Chrome checks), and `node Tools/ImpactLookup/verify-benchmark.mjs` (both samples via local HTTP). Chrome child processes required the approved run outside the shell sandbox.
- Known-good sample IDs: 161201, 163359, 164148, 164054, 164176, 161534. Controls: 161211, 101658, 160260 and an unknown ID.
- Snapshot metadata: ADO index file modified 2026-12-03, TC cache file modified 2026-12-08. Refresh via workspace preflight when needed, then restart the service.
- Product QA execution, live ADO, and multi-user deployment remain outside the pilot. The app reads local data and produces suggestions.
- Benchmark sample with app revision bcc0df7: 163818, 163685, 163946, 162331, 161048, 163581, 161680, 163258, 163662 and 160257. All returned HTTP 200; 3/10 mapped. Of 51 scope groups, 2 strict, 11 partial and 38 missing. The app suggested 35 unique cases per ticket in total; 19 were clear extras under the recorded benchmark scope.
- Open: R5 post-send surface, expected row type and approved differentiating fixture; L4 BA rule for a nonmatching Previous row; W4 supported Edge version/outcome and update trigger/window for an installed app. Edge install starts on a frontend page after sign-in per ADO 163662. See the follow-up report for ticket-level sources and remaining coded gaps.
- Next action: reserve a fresh sample for a second QA reviewer to score independently before using it to tune profiles.
