# Rule — Probe at full screen (always on; Vu 2026-12-14)

**Trigger:** any helper or Claude probe of the QA UI in a browser (Runner P1 probes, Spec Pack probes, layout checks): Codex a1..a5, agy, Sonnet helpers, and Claude itself.
- The Chrome window must be MAXIMIZED (full screen, viewport about 1536x728 or larger) before the first probe step. Never shrink the browser. Reason: at 1038 px the app switches to its compact layout and hides or disables controls (Customize on dashboards, rail items), so probes at a small size produced false NOT REACHABLE and rect values that differ from a normal user's screen.
- Before launching a helper, run `node knowledge/tools/chrome_maximize.mjs <port>` (it prints the viewport size). `runner_probe.sh` and `runner_probe_agy.sh` do this and put the line in the brief. A helper that finds a smaller viewport maximizes it again via `Browser.setWindowBounds`, never resizes down.
- Record the viewport in `findings.md` ("viewport 1536x728"). Findings taken at a smaller size are re-probed at full screen before they support a hint or a NOT REACHABLE verdict. Responsive/phone-width checks are the only exception and are done on purpose (skill `qa-ui-layout-probe`), then the window goes back to maximized.
Related: [[browser-execution]], [[codex-helpers]], [[agy-helpers]].
