# QA Runner checkpoint R (2026-12-14 ~14:55; last code commit a36a772 + rule commit cbd6243; extension tests unchanged 325/325)
Supersedes Q for state. Rules unchanged, plus NEW (Vu 2026-12-14): delete only items whose name contains "Vu" (rule test-data-safety, .claude + .agent; items made for deletion get "Vu" in the name). No runs active.

## This chat (no code merged)
- Vu allowed CRUD to get probe data; none needed: team 00 Bi Team (id 6269) = 13 devices (cameras, smartphones, trackers, archived), 8 projects, 0 members; 00sv (12592) = 1 member; site 00 API - SV Site 1 = 3 devices, 3 subsites, 1 AD group, 9 members.
- Team Details P1 a2 /f/Claude_codex_work/a2/team-details-bi-fs-P1-P1 (31 PROBED, 108 NOT REACHABLE, viewport 1536x730) -> P2 a2 team-details-bi-fs-P2: 1 hint (Teams list name cell "Team Test"), NOT merged: six pin tests deliberately keep "Open the Team named Team Test." manual (record "Team Test" not in the workspace).
- Site Details P1 a1 /f/Claude_codex_work/a1/site-details-populated-fs-P1-P1 (37 PROBED, 107 NR) -> P2 a1 site-details-populated-fs-P2: 1 hint (Overview tab), NOT merged: site_details_hints + pass6_fs pins keep "Select the Overview tab." manual (ambiguous source).
- Fifth full-screen P2 in a row with 0 merges. Residue in ledger (Team 6269 Devices remembered search cleared, Teams search cleared / KV Team 1 restored on 9233).

## Environment
Chrome 9231-9234 up (one tab each); 9235, 9236 DOWN (relaunch recipe in P). agy quota resets about 15:20.

## Next action (Vu to decide)
Stop the hint loop, or create a team literally named "Team Test" (name must carry "Vu" if it is to be deleted later, so it cannot match the workbook text: not recommended) / review the pin tests that hold steps manual on purpose.

## Addendum: pin review (Vu: "Rà test ghim")
Lifted 8 pins that had fresh full-screen probe evidence and merged the two P2 hints (extension tests 332/332, was 325):
- Team Details "Open the Team named Team Test." (exactName + requireUnique on teams-list-name-cell, route /aware/manage/teams; resolves nothing when the team is absent; precedent: exactName+requireUnique at guided-steps.js "Vu CP02 S25"). Pins removed in 6 files (deep, base, pass2, pass3, pass4_fs, pass5_populated). Step appears in 578 Team Details occurrences.
- Site Details "Select the Overview tab." (devices route via aware-device-list-tab-link exactName Overview; ad_groups/security routes via site-detail-link-tab .../overview; probed on site 16709). Pins removed in site_details_hints and site_details_pass6_fs_hints.
- Other manual pins (117 test files) not reviewed: the other categories (compound, state-dependent, typing, mutating, judging, unreachable) are manual by design; revisit only with new probe evidence.
