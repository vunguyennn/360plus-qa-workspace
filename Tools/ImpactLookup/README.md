# Impact Lookup for 360 Plus QA

Look up an Azure DevOps Bug or Task before assigning regression work. The app shows the ticket scenario, affected 360 Plus surfaces, reasons with references, and existing test cases to consider.

## Run locally

From the workspace root, using Node.js 22 or later:

```powershell
node Tools/ImpactLookup/server.mjs
```

Open [Impact Lookup on loopback](http://127.0.0.1:4318/). Stop with Ctrl+C. Restart after preflight refreshes local indexes. The app reads the default workspace and `F:\360Plus_QA_Knowledge`. Overrides are `IMPACT_WORKSPACE`, `IMPACT_ADO_SNAPSHOT` and `IMPACT_PORT`.

## Use the results

1. Enter a numeric Bug/Task ID or paste an Appvity Azure DevOps work item link. Examples from the snapshot include `161201`, `164148` and `164054`.
2. Start with Repro Steps for a Bug or Acceptance Criteria for a Task. Select a downstream surface to see the reason and its map citation.
3. Review candidate test cases and copy the selected IDs to the current regression workflow. **Kiểm tay từ scope QA** presents a source-backed check separately when specific conditions need manual scoping. Confirm the original test steps and expected result before execution.

Coverage includes the topics in [catalog.mjs](catalog.mjs). If a topic is missing, the app returns the ticket and asks for a scope review. If there is no direct test-case match, the app keeps the original ticket available for manual retest planning.

The app executes no QA actions. It reads the local data and makes no model calls. Status dates reflect the available snapshot. Restarting reads any refreshed snapshot.

## Verify

```powershell
node Tools/ImpactLookup/verify.mjs
node Tools/ImpactLookup/verify-browser.mjs
```

Browser verification uses local Chrome via its DevTools Protocol against this pilot only. Set `IMPACT_CHROME` if Chrome is installed in another location. Set `IMPACT_SCREENSHOT_DIR` to an existing output directory to retain screenshots. The copy interaction uses a browser test stub to preserve the system clipboard.

With the updated server running, use `node Tools/ImpactLookup/verify-benchmark.mjs` to check the fixed 10-ticket sample and the six follow-up tickets through HTTP. The [follow-up report](BENCHMARK_FOLLOWUP_2026-12-09.md) records both comparisons and the remaining scope questions. Set `IMPACT_BASE` for verification when the server uses a different loopback port.

[Plan](PLAN.md) · [Verification report](VERIFICATION.md) · [Resume checkpoint](../../knowledge/session-state/IMPACT_APP_2026-12-09.md)
