# Impact Lookup UI pilot

- Status: DONE for the local pilot, team validation remains open.
- Scope: Bug/Task lookup from local snapshot, impacted areas with reasons and citations, and copyable existing case candidates.
- App and resume instructions: [Tools/ImpactLookup/README.md](../../Tools/ImpactLookup/README.md)
- Implementation plan: [Tools/ImpactLookup/PLAN.md](../../Tools/ImpactLookup/PLAN.md)
- Verification and findings: [Tools/ImpactLookup/VERIFICATION.md](../../Tools/ImpactLookup/VERIFICATION.md)
- Start: from F:\Claude, run `node Tools/ImpactLookup/server.mjs` and open `http://127.0.0.1:4318/`.
- Verification: `node Tools/ImpactLookup/verify.mjs` and `node Tools/ImpactLookup/verify-browser.mjs`. Chrome child processes may require approval outside the shell sandbox.
- Known-good sample IDs: 161201, 163359, 164148, 164054, 164176, 161534. Controls: 161211, 101658, 160260 and an unknown ID.
- Snapshot metadata: ADO index file modified 2026-12-03, TC cache file modified 2026-12-08. Refresh via workspace preflight when needed, then restart the service.
- Product QA execution, live ADO, and multi-user deployment remain outside the pilot. The app reads local data and produces suggestions.
- Next action: blind-review 10 previously scoped items with another QA lead, measure time and scope precision, and add catalog entries only for gaps supported by the review.
