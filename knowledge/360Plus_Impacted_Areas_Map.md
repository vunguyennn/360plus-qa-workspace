# 360 Plus impacted-areas map (function -> where it lives -> what it touches)

Purpose: one function is configured in one place but shows up in many. Before scoping any test, Spec Pack, test-case suite or bug triage for a function, look it up here and list every surface it touches. Add a row or surface whenever a task finds a new one (rule `impacted-areas`).
Labels: VERIFIED-UI (seen on the build, date), VERIFIED-ADO (bug or task text), SEED (from our notes, not re-seen). Bug states change; re-read ADO live.

## 1. Application shell (where surfaces are)
VERIFIED-UI 5.0.0.1172, 2026-11-19.
- Left rail: Home, Project Plural (Spaces), Alert Center, Collects, Dashboards, Map, Reports, Manage, Settings.
- Header: Ctrl K search, Fullscreen, Help, Activity bell, Chat, avatar menu (Profile, Preferences, Themes, Hotkeys, Switch Workspaces, About = build, Sign Out).
- Project page left menu: General (Overview, Controller, Devices, Map Elements, Alerts), Evidence (Collects, Files, Notes, Warrants, Target Plural), Analytics (Dashboards, Reports), Settings (Rules, Members Plural, Details, Offline Maps).
- Alert Center menu: Broadcast Events, Insights and KPIs, Info Alerts, Action Alerts.
- Home widgets: Snapshot, Recently Visited, Recent Project Plural, Recent Alerts (filter: Type, Status, Trigger), Recent Tasks, Recent Chats, Recent Devices.
- Spaces levels: Site, Subsite, Project (Team). SRA and RF are separate workspace types.

## 2. Function map

### Rules (Project > Rules; Subsite > Rules)
Configured: Project/Subsite > Rules > "+" > New Rule (Details, Trigger, Alert, Recipients). Triggers: Check-in, Collect, Note Submitted, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS. Not every trigger exists in every workspace (Note Submitted: Project only, see sec 3).
A rule changes these surfaces (every row has at least one bug in story 161200, VERIFIED-ADO):
| Surface | What shows the rule |
|---|---|
| Rules list | row, Status, Alert Forward, Trigger, Action columns, Quick Actions (Activate, Alert Forward, Delete) |
| Alert Center > Info Alerts / Action Alerts | alert rows, header trigger cards with counts, Filters (Device, Rule Name, Rule Title), search |
| Alert Center > Insights and KPIs; Project > Overview > Insights > Alerts | Line and Pie chart counts |
| Project > Alerts tab | project alert list, filter panel (current project only) |
| Alert Detail | fields (Collect, Battery, Attachments, Additional Info), Assign / Unassign, EP data |
| Home > Recent Alerts | icon, Trigger filter chips |
| Project > Overview | recent alerts icon |
| Activity panel and user profile > Overview | alert and Assign Alert activity, icon, navigation target |
| Notifications | Alert Forward, assignment email (Assign, Add Task), Open 360 Plus button, SMS, push, flash and repeat audio |
| Devices | C2 action (only triggers that have an Action section) |
| Security Roles | visibility of a trigger depends on the source permission (Note Submitted needs Notes > View); alert and Activity access by role |
| Settings > Templates | Note Templates feed the Note Submitted trigger |
| Home > Recently Visited | opened Alert Detail pages are listed (VERIFIED-UI 5.0.0.1172, 2026-11-19) |
Cross-checks for any new trigger: radio order and NEW badge, one-rule limit, edit vs create state, saved values after reopen, Ignore Duplicates, alert content tokens (EVENT, ASSET, DATETIME, ADDRESS, LATITUDE, LONGITUDE, ALTITUDE, SPEED, HEADING, ACCURACY), icon on every surface, Custom Role view, workspace scope (Subsite, SRA, RF).

### Notes and Note Templates
Notes: Project > Notes (Evidence); "+" offers Standard and Operational Log, and the New Note dialog opens with the last template used (VERIFIED-UI 5.0.0.1172). Templates: Settings > Templates. Touches: Note Submitted rule (template filter), Alert Detail attachments, Security Roles Notes > View, Export Project Data (Notes section), Operational Log (saved log can raise the alert, ADO 163359, SEED). Bug 162728: a new Note not found after save blocks every trigger test (build 1172: Note found after save).

### Alerts (Info and Action)
Source: rules and device events. Lives in Alert Center, Project > Alerts, Home Recent Alerts, Activity, emails. Statuses Unassigned, Assigned, Resolved plus configured status; Assign to Me, Assign to User. See `Alert_Center_UI_Notes.md`.

### Export Project Data
Entry: Projects list Quick Actions and the icon on every Project page (Overview, Notes, Alerts and the others). Touches: Security Roles > Project Actions, Export Templates (Settings > Templates), Settings > General > Date & Time, Settings > Customize > Exports & Downloads (hash and password: Off still delivered through Activity on 1172, see bug 161747), Settings > Customize (custom names in modal and CSV headers), Activity (delivery item and snackbars), workspace types (Protect, Track hide sections; SRA, RF absent), Smart Search overlap, Dark Mode. Package: manifest.json, manifest.xml, folders Alerts/Notes/Project and one CSV per list (VERIFIED-UI 5.0.0.1172, 2026-11-19). See `Export_Project_Data_UI_Notes.md`.

### Device Log and Archive
Entry: Manage > Devices > device > Log tab. Touches: Security Roles Devices > Archive, Audit Logs (Record Management), Reports (Device Select persists). See `Archive_Device_Log_UI_Notes.md`.

### Broadcast Events
Entry: Alert Center > Broadcast Events; templates, Recipient Lists, response page. Touches: Activity, audit logs, Favorites, email, SMS. See `Broadcast_Event_UI_Notes.md`. SEED.

### Routes and Map Elements
Entry: Project > Map Elements. Touches: Route trigger of Rules, Map, Reports. See `Routes_Map_Elements_UI_Notes.md`. SEED.

## 3. Scope differences to remember
- Note Submitted trigger: Project only. Removed from Subsite, SRA workspace and Workspace RF create-rule (bugs 161834, 161835, 161991, 162041). Reason (QA lead, 2026-11-19): Subsites cannot create Notes. Task 161211 title still says Projects/Subsites (out of date).
- Features can be hidden per workspace type (Plus, Track, Protect, Collect, AFP). Check the story's applicability line.

## 4. How to use
1. Name the function, find its row, list the surfaces.
2. Spec Pack: one UI section per surface (probe read-only first), tag each row with the surface.
3. Test cases: one group per surface; a surface not probed is NOT TESTED with the reason.
4. After the task: add new surfaces or scope notes here, run `kb_find.sh --build`, commit with the batch.
