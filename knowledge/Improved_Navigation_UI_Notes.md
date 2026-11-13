# Improved Navigation (story 159347 / PLUS-5847) — QA notes

Sources: suite `Test_Cases\TC_IMPROVED-NAV-AUTO.md` (45 cases, 13 Critical, 11 tester notes), rules B014-NAV-01, B004-NAV-01..03, 162080 (`ADO_Digest\Rules_01`), live ADO 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Figma comparison: `Visual_Design_Policy.md`; layout widths: `Responsive_Breakpoints.md`.

## Rules (SOURCE)
- Flat primary rail in approved order, no section headings or inline nested expansion (160232); labeled by default, can collapse to icons only (tooltips only in icons-only mode, hover and keyboard focus); Favorites only in the top quick-access bar; one active item at a time; More appears above Settings when height is limited and the rail does not scroll.
- Contextual submenus for Alert Center, Reports and Analytics, Manage, Settings; direct-navigation items close the submenu. Opened from the rail Projects activates Projects only; from Manage > Spaces > Projects it activates Manage. First visit opens the summary or the first permitted destination; a return visit restores the last one, with a fallback when no longer permitted.
- Settings categories reorganized; Templates is a card landing page without legacy tabs; Settings pages must keep working.
- Main Menu & Toolbars per role (158048, 158049): View options All, Alert Center, Custom, Dashboards & Reports; Custom has Main Menu, Main Toolbar, List Toolbar, Report Toolbar groups with View Yes/No (default Yes), at least one Main Menu item enabled; Home and Smart Search non-configurable; setting a List Toolbar action to No hides only that action (Search, Filter, selected-item actions, Create stay).
- With the contextual submenu open, toolbar actions stay reachable at 600 px for Common Stops, History, LBS, Stops, Alerts (162080).

## Tester notes (unverified)
- 004 states need a measured check; 010 exact wording per Figma; 006, 007, 013, 032 are open questions (OQ-01..OQ-04); 016 restore permission; 038 needs an SRA workspace; 043 and 044 restore theme and language.

## Bug state, VERIFIED-ADO 2026-11-13
- Active: 163803 (Role Permissions > Main Menu & Toolbars > Report Toolbar Export), 163829 (same area, List Toolbar Export). Resolved: 163788 (Spaces still appears for a role). New: 162186. Closed: 162729 (responsive navigation below 1280 px).
- Re-read states before testing role toolbar cases.

## Pitfalls
- Role/toolbar cases change shared Security Roles: dedicated custom role, restore afterwards.
- Check six width classes and the 600 px case with measurement (CS-004).

## Design reference (Figma exports, saved 2026-11-13)
- Rail, Home and Nav Side Bar (5049), submenu panel boards (5272), Settings frames (5465): `Figma\Improved_Navigation_PLUS-4806\` (159348, 160217, 160931). Smart Search in the main toolbar (R4.6, older): `Figma\Smart_Search_Main_Toolbar_PLUS-3869\` (155799).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
