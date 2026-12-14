# Rule — agy (Antigravity CLI) helper, 2 slots, medium only (always on; Vu 2026-12-04)

**Trigger:** any idea to hand work to the `agy` CLI. Procedure and brief template: `knowledge\Agy_Playbook.md`. Not the Antigravity QA agent (GEMINI.md, `.agent\`), which is a separate setup.
- agy only does MECHANICAL work the main session hands out as an exact brief, on COPIES, via `bash knowledge/tools/agy-run.sh <neon|hydrogen> <workdir> <brief> <log>`. Thinking stays here: Spec Pack findings, test-case wording, Open Questions, review verdicts, coverage judgments, PASS/FAIL, ADO decisions, final answers.
- Max 2 runs at once across all machines on Vu's Google account (slot lock is per machine: ask Vu before a long run if another PC may be running). Effort medium only. neon = `gemini-4-neon-medium` (small script work with exact files and a test command); hydrogen = `gemini-4-hydrogen-medium` (mechanical runs and checks on copies). Never another model or effort (no high/xhigh, Carbon, Orchestrator, Claude or GPT).
- Never give agy (except the Chrome lane below): browser/Chrome, 360 Plus UI, ADO reads or writes, bug filing, sends, test-case/Spec Pack content, Open Question answers, `Account\`, `Backup\`, `F:\360Plus_QA_Knowledge`, `F:\Test Case Knowledge`, publishing (`publish_tc_r50.ps1`), anything that opens Excel COM (`dump_tc_xlsx.ps1`, make/merge/revise_tc_xlsx.ps1).
- Scratch only: `F:\Claude_agy_work\<task>\` (outside the repo, so agy does not load GEMINI.md/.agent). The guard script refuses any other workdir (exit 66). agy runs in TURBO and can bypass its own sandbox (observed 2026-12-04), so the guard and the brief are the only limits: never put secrets in the scratch folder.
- agy output is a DRAFT: re-run `check_tc_xlsx.ps1` yourself, recount every figure from the saved file, read the whole log/diff, then copy back. agy never pushes, runs git, posts, changes ADO or sends.
- Google policy: plain CLI only; never read or use its OAuth tokens or credential files; no loop or schedule that polls usage or quota; own account only. Quota out or refusal: do the work here, no retry loop.

## Chrome lane (Vu 2026-12-12)
- agy may use Chrome under the same Chrome-lane limits as rule `codex-helpers` (each helper only its own dedicated Chrome window and debug port, agy = 9232 via `knowledge/tools/cdp.mjs`, never the user's main Chrome or another helper's port; QA URL or blank workspace only; read, open, Cancel; Runner arrow checks without verdicts; no writes, sends, sign-in, ADO, chrome:// pages or settings). Default split: Codex holds Chrome, agy works offline on copies; swap only when Codex is out of quota.
- One tab per Chrome profile (rule `one-tab-per-profile`).
- agy may read COPIES of test-case workbooks and source files to draft step-to-target mapping tables and proposed code/tests; Claude decides, integrates, commits and pushes. Helper browser findings are OBSERVED-BY-HELPER until Claude re-checks them.

Related: [[token-optimization]], [[test-data-safety]], [[browser-execution]], [[codex-helpers]]. Origin: Vu 2026-12-04; Chrome lane 2026-12-12.
