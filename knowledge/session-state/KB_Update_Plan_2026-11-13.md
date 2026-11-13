# Checkpoint: KB update plan (P1-P5), 2026-11-13

Status: IN PROGRESS. Resume = read this file only; do not re-read INDEX or the notes below unless the task needs one.

## Plan (agreed with user)
P1 housekeeping DONE · P2 module notes (1-2 per round, commit each) IN PROGRESS · P3 cross-module (Defect_Patterns, Role_Action_Matrix, risk regression, time notes) TODO · P4 sources (Figma, user guide, page-walk) TODO, needs user input · P5 automation (stale notes, new-story hook in preflight) TODO.

## Done
- P1: preflight run; digest at batch 382 (bugs 16326, rules 1515); UNREVIEWED entries cleared (commit c5f3a83); 11 watchlist IDs read live, watchlist updated (be5cc6c).
- P2 notes written (each cites live bug state 2026-11-13): `knowledge\Interactive_Dashboards_UI_Notes.md` (only 163180 of 13 still Active), `knowledge\Manage_Devices_UI_Notes.md` (Active 163423, 163812). Both in INDEX.md.

## Volatile (re-read before use)
Bug states (read 2026-11-13), build (last logged 5.0.0.1115 on 2026-11-10, not re-read this session), ADO tab signed in.

## Open items for user
BA-05 cites bug 163388 which ADO cannot read; BA-10 (re-open 162344?); BA-11 (passwords in 162654/163355); 163678 now Closed, retest export; map element TC xlsx has 88 duplicate-ID rows.

- P2 round 2 DONE: Alert_Center_UI_Notes.md (no Active alert bug; New 157001, 157445), Workspace_Settings_UI_Notes.md (New 162186, 157430, 157552; Resolved 163762, 163784). In INDEX.md.

- P2 rounds 3-4 DONE: Map_UI_Notes.md (42 mostly New 3D/RF bugs; Active 163831; Resolved 163815), Projects_Tabs_UI_Notes.md (New 150893, 155868, 157609), Reports_Analytics_UI_Notes.md (Active 163772; New 163757; 163697 now Resolved). In INDEX.md.

## Next action
P2 optional extras (Portal, PTT, Reach Portal, Audit Logs 160224/161047, Export Project Data 160235, Improved Navigation) or go to P3: Defect_Patterns (timezone family 163697/163757/163772/163784), Role_Action_Matrix across modules, risk/coverage beyond Broadcast, soften Time_Handling_Notes vs task 163581.

## Update (later 2026-11-13)
- P2 extras DONE: Push_To_Talk, Portal_Reach, Audit_View_Page, Export_Project_Data, Improved_Navigation notes (all `knowledge\*_UI_Notes.md`, INDEX rows added).
- P3 DONE: Defect_Patterns + Time_Handling_Notes (Update 2026-11-13), Role_Action_Matrix (cross-module), Coverage_Matrix_Modules.md, Risk_Based_Regression_Modules.md.
- New live facts: Active 163803, 163829 (Main Menu & Toolbars export), 163772, 163812, 163423, 163831, 163180, 162345; 163509 is New (suite said Active).
- Remaining: P4 needs user input (Figma, user guide, page walk). P5 (stale-note check in preflight) next. Open user items as in the first section.

## Plan: export all remaining web Figma files (proposed 2026-11-13, not started)
Done: Routes (iet15u3...), Improved Navigation (BaRg7Gq...), Broadcast Events (vyFe7xP...). Remaining web file keys (design/<key>): hKyfnFYFJC96fjvwSY4Mvu (Templates>Broadcast 161009), oK78Uw3uMeKxMJNGrAMP83 (Event Response 161700), 8McnRvuHVcarxnUuVPq1em (Dashboards 160261), 1SYJsUWm7A1nQqnBiWcgeg (Export Project Data 160237), jvku7HQ63UiBLi01vICA89 (Device Log 160256), tBNqklruL6BjJXxk512NU3 (Archive warning 157781), JtdoVYUK6LH4qiF06ri50R + x10oJMCnOiICl8Ad1KzIVZ (UTP popup/overview 154798, 154969), 7uT70A9ZsE9ypPxYGV9hwt (Targets 158111), xuqkHnvsR9Xl5iqVaOXrTh (Insert Collect 158113/158203), E40SJcXVy7Hhf7o85lEnTX (Map Elements attach 158154), jsN07OOpViveM6MoIcUHZK (Geospatial filter 158157), vKJerPQ9R52GxL8E3mc54R (Pen 161875), dDsxLcHGqk6bScwJgo3a9A (ANZCTC 161880), BKii9YfKMK5LEtjbPzfNCB + mnRAfkoMRAjkrRTqU3tSJK (PTT 161373, 161926), PBfb168P6ieTMbJ9tpHeEf (Settings Customize 162085), 3yVDOjHsI1bIEQ3TRnZeNI (Smart Search 155799), pzdIQ4A5zeNReabxfHx5HA, 2WdGyVDqUsk7XJOrb45CDC (Workflow Automation, AI Chatbot), make/SoJ9Ml48fbFkNnsg9W7zi4 (Figma Make, different export).
Method that worked: open file, per page: click page, Escape x2, ctrl+A, Return (selects direct children), add export PNG 1x, Export N layers, zip lands in Downloads, extract in scratchpad, keep PNG over 20-40 KB into Figma\<Feature>_<key prefix>\ with README.md, commit per file. Pitfalls: Export button position shifts (use find refs), wait for the panel before clicking, one download at a time (automatic downloads now allowed), page rows in the left panel shift with window height.

## Update: Figma export group A DONE (5 files). Next: group B. Helper scripts in the session scratchpad (figma_file.sh, figma_readme.sh) may be gone after restart: method is in the plan above. Large folders (>10 MB) commit README only until the user decides on git size.
- Decision 2026-11-13 (user): Figma image folders under 10 MB are committed with images; larger folders keep README only and PNGs stay out of git (local exclude in .git/info/exclude for Figma/Interactive_Dashboards_PLUS-4884/*.png; add the same line for any new large folder).

## Update: Figma export COMPLETE (groups A-F). Skipped: ANZCTC (export disabled), Workflow Automation (password), Figma Make file. Git: small folders committed with images; Dashboards and Pen images untracked (local exclude). Downloads still holds old Figma zips from the first three files (Routes, Navigation, Broadcast): ask the user before deleting.
