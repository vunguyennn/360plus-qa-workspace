# Impact Lookup UI pilot

- Status: DONE for the local pilot and the 10-item retrospective scope benchmark. Second-reviewer validation remains open.
- Scope: Bug/Task lookup from local snapshot, impacted areas with reasons and citations, and copyable existing case candidates.
- App and resume instructions: [Tools/ImpactLookup/README.md](../../Tools/ImpactLookup/README.md)
- Implementation plan: [Tools/ImpactLookup/PLAN.md](../../Tools/ImpactLookup/PLAN.md)
- Verification and findings: [Tools/ImpactLookup/VERIFICATION.md](../../Tools/ImpactLookup/VERIFICATION.md)
- Follow-up benchmark: [fixed historical QA baseline](../../Tools/ImpactLookup/BENCHMARK_BASELINE_2026-12-09.md) and [comparison results](../../Tools/ImpactLookup/BENCHMARK_RESULTS_2026-12-09.md).
- Start: from F:\Claude, run `node Tools/ImpactLookup/server.mjs` and open `http://127.0.0.1:4318/`.
- Verification: `node Tools/ImpactLookup/verify.mjs` and `node Tools/ImpactLookup/verify-browser.mjs`. Chrome child processes may require approval outside the shell sandbox.
- Known-good sample IDs: 161201, 163359, 164148, 164054, 164176, 161534. Controls: 161211, 101658, 160260 and an unknown ID.
- Snapshot metadata: ADO index file modified 2026-12-03, TC cache file modified 2026-12-08. Refresh via workspace preflight when needed, then restart the service.
- Product QA execution, live ADO, and multi-user deployment remain outside the pilot. The app reads local data and produces suggestions.
- Benchmark sample with app revision bcc0df7: 163818, 163685, 163946, 162331, 161048, 163581, 161680, 163258, 163662 and 160257. All returned HTTP 200; 3/10 mapped. Of 51 scope groups, 2 strict, 11 partial and 38 missing. The app suggested 35 unique cases per ticket in total; 19 were clear extras under the recorded benchmark scope.
- Next action: improve aliases or ticket-body evidence for Previous Revisions, Create/Edit Routes and Favorites; then prioritize Broadcast audit and Device Log archive cases using existing cache IDs. Re-run the same 51 units. Have a second QA lead review the labels and measure time to scope before any rollout.
