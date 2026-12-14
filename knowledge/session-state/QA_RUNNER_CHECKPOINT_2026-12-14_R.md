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
