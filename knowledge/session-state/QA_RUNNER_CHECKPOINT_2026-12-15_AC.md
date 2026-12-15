# QA Runner checkpoint AC (2026-12-15)

Continues AB. The standing workflow is saved in QA_RUNNER_RESUME.md and linked from the session-state README. This batch used the original Claude CLI launchers and separate scratch directories. Each Codex helper port had one QA tab after dispatch.

## Agent activity

- [running] Codex a1: Encryption Key and Site Custom Admin read-only P1, port 9231, F:/Claude_codex_work/a1/enckey-ab-resume-P1/run.log.
- [running] Codex a2: Manage Devices 016/019/029 permissions, fixtures and safe DOM P1, port 9233, F:/Claude_codex_work/a2/manage-devices-ab-resume-P1/run.log.
- [running] Codex a3: Improved Navigation safe sidebar P1, port 9234, F:/Claude_codex_work/a3/navigation-ab-resume-P1/run.log.
- [done] Antigravity Neon: Encryption Key merge preflight. Exit 0. Keep fixture and live evidence distinct; validate ring, arrow, hit point, one-step click and eligibility before integrating a candidate.
- [done] Antigravity Hydrogen: Manage Devices evidence matrix. Exit 0. Missing role or required fixture is a blocker; an observed mismatch after prerequisites are met can be a failure. For 029, inspect Connect without invoking it.

At this checkpoint the three Codex logs recorded launcher startup and a slow local database quick check. No new QA build, findings file or P1 verdict was verified. AGY results are offline plans.

## Next

Read the three named run.log files and accompanying findings.md/report.md. Process completed runs before marking them handled. Dispatch P2 only for at least five usable newly eligible observations. Keep deliberate manual steps and missing fixtures manual. No production code changed in this launch batch.
