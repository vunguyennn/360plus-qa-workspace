# QA Runner checkpoint AB (2026-12-15)

Continues AA. Commits da73ea6 (Runner AA) and f0d0cd6 (Workplace) were pushed to origin/main following the user's standing authorization for workspace commits and pushes.

## Agent activity

- [done] Codex 1: QA build 5.1.0.1312, viewport 1707 x 811, DPR 1.125. Actual Runner Team Overview passed from Devices, Projects, AD Groups and Members; Site Overview passed from Devices, AD Groups and Members. All seven clicks advanced one step, reached Overview and hid the guide. Ring (344, 148.89, 104.81, 48) px matched the target. Arrow (381.40, 112.88, 30, 30) px. Team Test had no exact match and two substring matches; the guide stayed hidden and a substring click did not advance. Exact positive click NOT TESTED. Search and initial route restored, created tabs closed. Local Runner drafts remain. No QA verdict or application data changes.
- [done] Codex 2: Added a focused mocked DOM test for the direct Encryption Key header in both states. An expand-only candidate suppresses when already expanded. The built-in click matcher advances on the header and suppresses clicks on panel content. The built-in visual mapping still resolves the wrapper. Encryption Key tests passed 5/5.
- [done] Codex 3: Verified Manage Devices catalog startup and role/fixture prerequisites from the local workbook and code. No UI interaction.
- [done] Antigravity Neon: Returned the Team Test and Team/Site Overview live verification checklist. Exit 0.
- [done] Antigravity Hydrogen: Returned the Manage Devices role, fixture, hint suppression and evidence matrix. Exit 0.

Full extension suite passed 366/366.

## Resume verification

- Encryption Key: Keep the test-only candidate until the actual overlay is measured. Check direct header bounds, arrow next to the ring, hit point, and one-step advance. For expand-only, require literal collapsed state. Preserve the manual Site Custom Admin pin until the corresponding live Runner checks pass.
- Team Test: The positive click remains open. Start Team Details from a detail route and return to Teams with the run active only when an exact existing Team Test is available.
- Manage Devices: From Manage > Devices, open Available workbooks and start the exact case. If a run is active, pause it and preserve its draft, then restore it through Saved runs afterward. For 016, use Viewer, open an eligible Device Overview, and verify the Config hint faces the correct tab, disappears after navigation, and leaves the final step displayed. Inspect the disabled Home template. For 019, use Workspace Admin Test and a device with confirmed history; check that the row step is manual and does not auto-advance. For 029, use Workspace Admin Test with C2 and an eligible disconnected PR500; verify manual row selection and inspect Connect without using it. If no eligible PR500 is available, record the workbook case as BLOCKED.

## Claude Runner handoff

Read NEWCHAT_PROMPT, D/K/M, Codex and Agy playbooks and helper rules. User requests the external launcher workflow for future batches, with three Codex and two AGY slots. Restore one maximized Chrome tab per dedicated helper profile before P1. Default AGY lane is offline. Process completed logs before marking runner_wait. P2 stays in scratch, use runner_merge only when it prints clean, syntax-check and test before scoped commit and push. Dedicated a1 port 9231 was restored and checked at 1536 x 730 with one QA tab. AB live Runner used the extension-enabled profile; the old dedicated profiles are for DOM probes unless the extension is verified there.
