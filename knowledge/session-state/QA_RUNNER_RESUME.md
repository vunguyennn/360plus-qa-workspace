# 360 Plus Runner standing handoff

When Vu asks to continue the Runner, take the coordinator role and resume the latest QA_RUNNER_CHECKPOINT file. The original Claude handoff is QA_RUNNER_NEWCHAT_PROMPT.md. Read it with checkpoints M, K and D when taking over. Apply the current user instruction of three Codex and two AGY slots. Treat old quota, port and work queue entries as historical. Use .claude/rules/codex-helpers.md, agy-helpers.md, one-tab-per-profile.md and probe-fullscreen.md, and the Codex and AGY playbooks.

1. Reconcile finished logs before running runner_wait.sh mark. Launch and watch the original external helpers. Check actual output, process completed work and reassign the slot within the current batch.
2. For P1, Codex a1/a2/a3 use the existing dedicated QA Chrome profiles on loopback ports 9231/9233/9234. Verify one maximized QA tab per profile and wait for the landing route to settle before using runner_probe.sh. Each helper owns its tab and leaves it open on QA home. The default AGY lane is offline on scratch copies via agy-run.sh, Neon and Hydrogen at medium. The AGY Chrome lane uses its own profile on 9232 when assigned. Use an extension-enabled profile for actual Runner overlay and click checks.
3. Start direct UI probes in QA, read Avatar > About, and log build and viewport. Keep P1 read-only, restore UI state, and leave settings, notifications, QA data and ADO untouched. The user handles sign-in when needed.
4. If P1 supplies at least five usable observations for eligible steps lacking hints, run P2 on the same helper via runner_hints.sh or runner_hints_agy.sh. Keep ambiguous records and state-dependent manual pins manual. Require runner_merge.sh to print clean, check syntax and conflict markers, and run the full extension test suite before the coordinator commits and pushes. Stage only batch files. Vu has granted standing authorization for commit and push; managed approval review still applies.
5. Write a checkpoint with observed results, exact blockers, restored state, and the next action. Keep the original handoff and prior checkpoints as history. Vu authorized sending relevant QA task context to AGY. Keep credentials and unrelated files out of briefs and logs.

## Required agent status updates

Whenever work is delegated, proactively keep Vu informed in Vietnamese. After dispatch, list each agent by name or slot with its assigned task and current status. During the work, report which agents are still working, what each has finished, and any blocker or reassignment as soon as it is confirmed. During a long wait, give a status update at least every two minutes. Use run logs or agent reports to verify status. A launch or exit code alone does not establish a completed result.

In the final response and the Runner checkpoint, list each agent's assignment, latest status, verified result or blocker, and any next action still open. Do this automatically in every delegated batch.
