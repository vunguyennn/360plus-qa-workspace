# Rule — One tab per helper Chrome profile (always on; Vu 2026-12-14)

**Trigger:** any helper (Codex a1..a5, agy, Sonnet subagent) or Claude working in a dedicated helper Chrome (ports 9231-9236) for the QA Runner or a probe.
- Each helper profile uses exactly ONE tab at a time. When a helper takes a job and finds more than one tab, it closes the extras and keeps one. Never open a second tab.
- The launcher does it: `runner_probe.sh` / `runner_probe_agy.sh` run `node knowledge/tools/chrome_one_tab.mjs <port>` before the brief (opens a fresh tab, closes all other tabs, maximizes, prints the kept tab id and viewport; refuses any port outside 9231-9236). A helper that still sees 2+ tabs runs the script from its scratch dir once.
- A click that opens a popup or new tab (target=_blank, export, help): close it at once and continue in the original tab.
- Never close the LAST tab: closing it quits the Chrome window (Chrome 9235 and 9236 died that way on 2026-12-14). End the job with the one tab left on the QA home page; the report says "left open: one tab".
- The user's main Chrome is never touched (rule `codex-helpers`); never run `chrome_one_tab.mjs` on a port a helper is using right now (it closes that helper's tab).
Related: [[probe-fullscreen]], [[codex-helpers]], [[agy-helpers]].
