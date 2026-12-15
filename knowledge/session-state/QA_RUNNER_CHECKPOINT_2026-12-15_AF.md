# QA Runner checkpoint AF (2026-12-15)

Continues AE. Vu requested one Codex and two AGY. Codex used the in-session fallback after the external CLI package-identity fault documented in AD. Both AGY used the original launcher on copies of AD and AE.

## Agent results

- [done] Codex 1: Supported Chrome discovery timed out and reset the JS kernel. No tabs were created, no fresh About build, and the five Improved Navigation checks remain NOT TESTED. Offline, checked current resolver against reconstructed workbook steps and found five distinct unhinted All Dashboard Non-Interactive steps, TC-ALL-DASHBOARD-041/5 through 045/5, for Name, Description, Layout, Access and Tags. Each resolved to undefined. This is a P1 shortlist, not observed QA evidence. Inventory: F:/Claude_codex_work/_inv/inventory_All_Dashboard_Non_Interactive_Test_Cases_V3_5.md.
- [done] AGY Neon: Improved Navigation startup, draft preservation and evidence checklist. Exit 0. F:/Claude_agy_work/runner-af-neon/run.log. Use the checkpoint's per-case expectations: the final step can stay displayed by Runner design, and Manage Devices first-row expectations do not apply to Improved Navigation.
- [done] AGY Hydrogen: P1 intake template for route, source hints, manual pins, eligibility and deduplication. Exit 0. F:/Claude_agy_work/runner-af-hydrogen/run.log. Reuse the template only; example rows incorrectly attributed Manage Devices evidence to Improved Navigation.

## Next

- If Chrome discovery works and the extension-enabled QA profile is signed in, pick up the five Improved Navigation checks from AD/AE using the existing workbook import. They validate existing hints.
- Next new P1 candidate: All Dashboard Non-Interactive. Go to Dashboards > All, verify build, full-screen viewport, selectors, exact matches, sort state and permitted fixture prerequisites (QA-AD-R038 through R042). Observe the five distinct headers above. Restore search/filter/sort if touched and re-read the restored state. If a fixture is absent, keep dependent behavior NOT TESTED and do not create a fixture. The workbook is not bundled; actual Runner validation requires its import. Count only eligible verified observations before promoting P2.

No P2 or production changes.
