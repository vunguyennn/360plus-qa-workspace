# Impact Lookup UI pilot

- Status: DONE for the local pilot, 10-item retrospective benchmark, and recognition/ranking improvement. Validation on unseen tickets with a second reviewer remains open.
- Scope: Bug/Task lookup from local snapshot, impacted areas with reasons and citations, and copyable existing case candidates.
- App and resume instructions: [Tools/ImpactLookup/README.md](../../Tools/ImpactLookup/README.md)
- Implementation plan: [Tools/ImpactLookup/PLAN.md](../../Tools/ImpactLookup/PLAN.md)
- Verification and findings: [Tools/ImpactLookup/VERIFICATION.md](../../Tools/ImpactLookup/VERIFICATION.md)
- Follow-up benchmark: [fixed historical QA baseline](../../Tools/ImpactLookup/BENCHMARK_BASELINE_2026-12-09.md) and [comparison results](../../Tools/ImpactLookup/BENCHMARK_RESULTS_2026-12-09.md).
- Recognition/ranking rerun: [51-group before/after and remaining gaps](../../Tools/ImpactLookup/BENCHMARK_RETEST_2026-12-09.md). Engine identifier `scope-profiles-v2`. Recognized all 10; 48 full, 3 partial, 0 absent using TC or manual scope guidance; TC IDs alone cover 12 full, 9 partial, 30 absent. 34 unique case suggestions across tickets, with 0 clear extras on this set.
- Start: from F:\Claude, run `node Tools/ImpactLookup/server.mjs` and open `http://127.0.0.1:4318/`.
- Verification: `node Tools/ImpactLookup/verify.mjs`, `node Tools/ImpactLookup/verify-browser.mjs`, and `node Tools/ImpactLookup/verify-benchmark.mjs` while the updated server is running. Chrome child processes may require approval outside the shell sandbox.
- Known-good sample IDs: 161201, 163359, 164148, 164054, 164176, 161534. Controls: 161211, 101658, 160260 and an unknown ID.
- Snapshot metadata: ADO index file modified 2026-12-03, TC cache file modified 2026-12-08. Refresh via workspace preflight when needed, then restart the service.
- Product QA execution, live ADO, and multi-user deployment remain outside the pilot. The app reads local data and produces suggestions.
- Benchmark sample with app revision bcc0df7: 163818, 163685, 163946, 162331, 161048, 163581, 161680, 163258, 163662 and 160257. All returned HTTP 200; 3/10 mapped. Of 51 scope groups, 2 strict, 11 partial and 38 missing. The app suggested 35 unique cases per ticket in total; 19 were clear extras under the recorded benchmark scope.
- Next action: confirm R5 (post-Send Now list row), L4 (search with Previous Revisions), and W4 (Edge install and installed-PWA refresh). Review which case-only gaps need suite links, then test unseen items with a second QA lead before rollout.
