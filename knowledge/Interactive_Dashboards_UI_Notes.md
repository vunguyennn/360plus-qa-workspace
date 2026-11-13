# Interactive Dashboards — QA notes (story 160260 / PLUS-4884, R5.0)

Condensed from `GPT_Work\PLUS-4884_Interactive_Dashboards_Knowledge.md` (full reference, read-only for us), `ADO_Digest\Rules_03_Interactive_Dashboards.md` and suite `Test_Cases\TC_INTERACTIVE-DASHBOARDS-AUTO.md` (147 cases, 42 Critical). Labels: VERIFIED-ADO (read from ADO 2026-11-13), SOURCE (requirement text), NOT RUN (no UI test done for this note). Build not re-read for this note. Source priority: latest task and Sep 2 story comment > older prototype.

## Scope (current V5.0 — SOURCE)
- New dashboard type; legacy dashboards never become interactive. Widgets: Device Tracker, History, Collects, Camera Stream, Command & Control, Controller, Alerts.
- Shared controls, header order **View, Scope, Time, Locations, Collect Type**; a control shows only while at least one compatible widget is present. No manual widget wiring, no Fixed/Follow/Local Override, no Camera Scope, no Filters panel/count/Reset.
- Removed or deferred, do not test as scope: Device Status, Alert State, Device Type, KPI Summary (tasks 161596/97/98).
- Edit modes: Auto Fit (no resize handles), Resize Manually, New Row Layout (affects new rows only). 12-column canvas. Preview and saved view hide edit controls.

## Control rules (SOURCE)
| Control | Compatible widgets | Rule |
|---|---|---|
| Scope | Tracker, History, Collects, Camera, C&C, Controller | Searchable hierarchy Site > Subsite or Team > Project > Devices; honors permissions |
| Time | History, Collects, Alerts | Default Last 30 Minutes; options 30m, 1h, 4h, 12h, 24h, Today, Yesterday, 7 Days, Custom; no Live. Custom start < end, none in the future. Tracker and Controller ignore Time |
| Collect Type | Collects | All collects (default), Video, Audio, Image (not "Photo"); single select |
| Locations | History | Task 162431 |
- Removing the last compatible widget hides the control; in Edit the value is retained and restored if a compatible widget returns (bug 163216 was about this, now Closed).
- Latest selection wins; each widget has its own loading, empty and error state; one failing widget must not block others.
- Not specified, do not assert: event name or payload, History refresh cadence (30/60 s is not an AC).

## Bug state, VERIFIED-ADO 2026-11-13
Story snapshot (2026-10-21) listed 13 Active bugs. Live now: **only 163180 is Active** (Edit Mode layout does not recover after switching breakpoints, PLUS-6207). The other 12 are **Closed**: 163036, 163207, 163216, 163249, 163251, 163252, 163259, 163261, 163262, 163265, 163266, 163267. "Closed" is not proof of a fix: retest those scenarios on the current build before relying on them, and re-read state before filing (new bugs appear daily).

## Pitfalls / checks
- Check isolation: open a legacy dashboard and confirm no shared controls appear.
- Compare Saved View restore for Relative vs Custom time (relative stays relative).
- Permission variants matter (viewer, custom role without Delete, Login Role): Edit/Delete and C&C actions must follow permissions.
- Layout, dark mode and breakpoint claims need a measured or full-scale check (CS-004) or stay NOT TESTED.
- Ticket descriptions may contain credential-like strings: never copy them.

## Where to look
Suite digest `Test_Cases\TC_INTERACTIVE-DASHBOARDS-AUTO.md` (one case: `tools\tc_lookup.ps1 <ID>`) · rules `ADO_Digest\Rules_03_Interactive_Dashboards.md` (grep by ID) · task catalogue (33 tasks) in the GPT_Work file · filter chips rule `UI_Filter_Chips.md` for any chip groups.

## Design reference (Figma exports, saved 2026-11-13)
- `Figma\Interactive_Dashboards_PLUS-4884\README.md`: edit/view/preview mode, widget settings, scope, saved views (prefix 5263) and Auto Fit boards (prefix 6210; some proposals are labelled "Not approved"). PNGs are local only (not in git). Task attachments: `Figma\ADO_Attachments\`.
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
