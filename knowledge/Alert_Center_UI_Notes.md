# Alert Center > Action / Info Alerts — QA notes

Sources: suite `Test_Cases\TC_ALERT-CENTER-AUTO.md` (30 cases, 15 Critical), `ADO_Digest\Rules_05_Alerts_and_Rules.md` and `Rules_02` (grep by ID), live ADO read 2026-11-13. Labels: SOURCE (requirement/rule), VERIFIED-ADO (state read live), NOT RUN (no UI test for this note). Broadcast Events live under Alert Center but have their own note: `Broadcast_Event_UI_Notes.md`.

## Rules (SOURCE, rule id / ADO)
- **Rule setup** (B015-RULE-06/07; 153082, 153085): Alert section has Flash While Unassigned and Repeat Audio Notification; Repeat Audio cannot be set unless Play Sound is chosen (error sends the user back to the Trigger tab, Advanced options). Auto-assignee (144790) and Task List (144791) exist for Action Alerts: the assignee gets email and Activity even if not a rule recipient.
- **Assign** (154182): Assign to Me (sets current user, Assigned) and Assign to User (existing user dialog) replace the old Assign Alert button.
- **Statuses by role** (155021, 154636, 154637, 153704): header status filters show only statuses the role can see; configurable additional status (Review) has an amber chip, a quick filter between Assigned and Resolved, and needs a resolution comment; viewers without the destination status return to the Action Alerts list after the move; comments are allowed on Resolved alerts. Share Live Link stays governed by Device > Actions > Live Links (153790).
- **List columns** (159718, 154150, 158171): Message, Day, Recipient Names/Emails/Mobiles, Boundary Shape/Coordinates/Radius are available but hidden by default; Recipients and coordinates show the first two then +X with hover. Latitude, Longitude, MGRS checked by default after Address, 6 decimals. Address = Place Name - Physical Address when a place name exists. Boundary shape: Bounding Box, Circle (center and radius), Polygon, or blank; may come from Geofence, Route, POI, FEMA IPAWS.
- **Filters** (159719, 159722): right-side Filters panel collapsed by default, toolbar Filter after More Actions; Device Select first, Rule Select below, searchable multiselect from the current list. Info Alerts have the same structure plus list search by device or rule title. See `UI_Filter_Chips.md` for chip groups.
- **SOS cancelled** (156507): blue/white Cancelled indicator after status, Cancellation Message plus user message above Resolution Message.
- **Full Name** (157636, 157638): Alert Detail Device Info shows Full Name only when Security Roles > Devices > Custom Fields > Full Name is Yes; predefined roles are always Yes and disabled, custom roles enabled.
- **Alert Center main-menu role** (153072): dedicated role; a later comment removes Insights & KPIs and Info Alerts, leaving Action Alerts.
- **PSAP panel** (149331): up to 2 Primary/Secondary entries, up to 4 lines each, only rows with data.

## Tester notes from the suite (unverified)
- 005 flashing banner: OQ-02; 006 repeated audio: manual audio check; 011 SOS cancellation: needs a test device; 014 and 016: restore role / restore Off; 019 role status visibility: OQ-01; 025 hardware boundary coordinates: BLOCKED without devices; 029 export audit record: OQ-03.
- Mark device/hardware dependent cases BLOCKED, never PASS. Restore any security role or Alerts setting you change.

## Bug state, VERIFIED-ADO 2026-11-13 (title-keyword match, not exhaustive)
- No Active bug found for Action/Info Alerts with Id above 155000.
- New: 157001 (recipient has permission but no notification reaches Activity), 157445 (Task List Action Alert, Activity status colour not updated), 152991 (Alert content title change not reflected), 157473 (FEMA IPAWS details Incident ID), 152993 (shared device rule PDF).
- Mobile (ignore for web): 150181, 157604, 157610, 157659, 157735, 157823.
Re-read state and run a live duplicate search before filing.

## Pitfalls
- Notifications from a rule or alert test reach real mailboxes: approved recipient only (`test-data-safety`).
- A role test changes shared Security Roles: use a custom role of your own and restore.
- Layout and banner flash claims need measurement or a recording; otherwise NOT TESTED.

## Settings > General > Alerts (probe 2026-11-26, build 5.0.0.1215, read-only, no Save)
Spec Pack: `Reports\SpecPacks\Alerts_Settings_SpecPack.md`. OBSERVED-UI, not BA-approved. Panel Alerts (first, alphabetical, closed by default, accordion): switch "Add an additional status for action alerts" (testid `workspace-settings-general-alerts-review-enable-toggle`) and required "Status Label*" (`...-status-label-input`, removed from DOM when Off, no maxlength). Cancel/Save appear only when dirty; Save disabled when the label is empty ("Status Label is required."); whitespace-only and 256+ characters leave Save enabled (Q-2 in the pack); no unsaved-changes prompt when opening another panel or leaving the page. With the setting On the custom label shows on the Action Alerts header card (between Assigned and Resolved), Home > Recent Alerts Status chips, Alert Detail tooltip and dialog "Ready for <label>" (Resolution Message, Submit disabled when empty) and the Security Roles Action Alert summary. Not probed: Save/CRUD, export, Project tab, Activity, Smart Search, email/SMS, Dashboards, audit, localization. Direct URL loads of `/aware/home` and `/aware/alerts-center/action-alerts` returned 403 in that session; in-app navigation works.

Addendum 2026-11-26 (CRUD, blank workspace build 5.0.0.1219 and QA 1215): factory default Off; turning On the first time leaves Status Label empty (Save disabled); Save posts SE.PatchOrgSetting twice (keys EnableAlertsReview, AlertReviewStatusLabel, 204), no snackbar; the label accepts whitespace-only and 300 characters (server keeps them); turning Off keeps the stored label and Off with a blank label saves (bug 154813 not reproduced); Off then On back to the saved values still leaves the form dirty; card, tooltip and Security Roles show the new label immediately; the toolbar button aria-label stays "Review". Off: Action Alerts shows 4 cards and Security Roles lists Unassigned, Assigned, Resolved only.
