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
More surfaces (SEED, that note): rule Alert section (Flash While Unassigned, Repeat Audio needs Play Sound), auto-assignee and Task List (assignee gets email and Activity even if not a recipient), configurable Review status (amber chip, resolution comment, role decides where the item returns), list columns hidden by default (Message, Day, Recipient Names/Emails/Mobiles, Boundary Shape/Coordinates/Radius, MGRS), Filters panel (Device Select, Rule Select), SOS Cancelled indicator and message, Full Name in Device Info (Security Roles > Devices > Custom Fields), PSAP panel, Share Live Link (Device > Actions > Live Links), Settings > General > Alerts card (switch + Status Label; see Reports/SpecPacks/Alerts_Settings_SpecPack.md, 20 surfaces), Excel export header (Month range ends 22:59), mobile bugs are out of scope for web.

### Export Project Data
Entry: Projects list Quick Actions and the icon on every Project page (Overview, Notes, Alerts and the others). Touches: Security Roles > Project Actions, Export Templates (Settings > Templates), Settings > General > Date & Time, Settings > Customize > Exports & Downloads (hash and password: Off still delivered through Activity on 1172, see bug 161747), Settings > Customize (custom names in modal and CSV headers), Activity (delivery item and snackbars), workspace types (Protect, Track hide sections; SRA, RF absent), Smart Search overlap, Dark Mode. Package: manifest.json, manifest.xml, folders Alerts/Notes/Project and one CSV per list (VERIFIED-UI 5.0.0.1172, 2026-11-19). See `Export_Project_Data_UI_Notes.md`.

### Device Log and Archive
Entry: Manage > Devices > device > Log tab. Touches: Security Roles Devices > Archive and the Archive Records dialog (one permission covers archive, view archived and restore; predefined roles All, custom role default None), Status filter below Direction, Audit Logs (Record Management, one event per action, Undo), Reports and Analytics Logs and exports (OQ-04 exclusion), toast counts for bulk archive. Observed on builds 1156/1160 (2026-11-17): no Status column, archived rows italic grey (requirement 160257 differs). See `Archive_Device_Log_UI_Notes.md`.

### Broadcast Events
Entry: Alert Center > Broadcast Events; templates, Recipient Lists, response page. Touches: Create dialog (Details, Questionnaire, Recipients, Review, Send or Schedule), Quick Actions per status (Draft, Scheduled, Active, Completed, Canceled), details page and History, response page (email link without login), Activity, Audit Logs (Create/Edit/Delete/Response, actor), Favorites, Smart Search, email, SMS, push, Settings > Security Policies > User Management > Broadcast Event Management, active default Template (overrides recipients and channels; can add recipients, see CS-011), delivery channels (all off blocks Next), Reach licence gating, Date & Time and Time Zone (Sent Date, Schedule), Excel export header, role matrix (`Role_Action_Matrix.md`). Make a Copy persists a Draft at once. See `Broadcast_Event_UI_Notes.md`, `Broadcast_Manual_Decisions.md`. SEED.

### Routes and Map Elements
Entry: Project > Map Elements. Touches: Route trigger of Rules, Map, Reports. See `Routes_Map_Elements_UI_Notes.md`. SEED.

### Added 2026-11-19 from the knowledge store (label SEED: taken from the module notes, not re-seen on a build; the note name is the source)

### Operational Log (Project > Notes > New Note > Operational Log)
Source `Operational_Log_UI_Notes.md`. Touches: Notes list (Type, Last Update), Log tab (entries, revisions, Collects), Settings > General > Date & Time and user Time Zone (entry times, Excel Last Update), user Alias (Creator), Collects (Collect Name/Type columns), Excel/CSV export, Note Submitted rule (bug 163359: log save must raise the alert when a rule exists), Security Roles Notes, Warrant and Note Template on the Info tab.

### Projects tabs: Warrants, Files, Targets, Overview, Members, Details, Offline Maps
Source `Projects_Tabs_UI_Notes.md`, `Project_Tabs_Manual_Test_Knowledge.md`. Touches:
- Warrants: Settings > General > Date & Time (DST, time zone), Devices (expiry can deactivate a device), email/SMS recipients (SMS validation setting), Targets (prompt on active warrant).
- Files: Exports & Downloads (hash/password zip), Online Document Viewers, Upload Malware Scanning (Portal), File Templates, Tags, search in content.
- Targets: Settings > Access Control custom names (Target singular/plural).
- Rules tab: Proximity radius follows Distance Units; Replicate Rule must not appear in Project/Subsite Rules; rule actions (auto-assignee, Task List).
- Overview: recent alerts order (BA-17), Insights charts.
- Create Project: Data Retention > Collect override.
- Offline Maps: workspace toggle (Configuration > Offline Maps).
- Project status Inactive blocks creating on Device, Note, Target, Rule and Member tabs.

### Spaces: Sites, Subsites, Teams (Manage > Spaces; detail pages)
Source `Spaces_Site_Subsite_Team_UI_Notes.md`. Touches: custom names (Settings > Access Control), breadcrumbs, Devices tab (create Camera, Smartphone, Smartwatch, Tracker), Members and Security Roles per space level (Workspace Administrator vs Site Administrator), Created filter, Rules tab of a Subsite (trigger set differs, see sec 3), delete with typed confirmation (Team), Manage > Subsites.

### Manage Devices (Manage > Devices; device detail)
Source `Manage_Devices_UI_Notes.md`. Touches: Command tab and queue, Config > Features (Notes, Activity, SOS countdown, Automatic Collects), Device Log and Archive (see above), Archive and Move dialogs, Collects destination (project/subsite), Forward/Share filter, Device Forward report, SRA smartphone sections hidden, Security Roles Devices (Config Template Only, Archive Records), Rules C2 action (Devices), Map markers (default device icon), Dashboards widgets, hardware-only cases BLOCKED (PR500/510, Landguard, RTMP).

### Workspace Settings > General > Devices (Move without archiving, Require Fixed Asset ID)
Source `Reports\SpecPacks\Devices_Settings_SpecPack.md`, build 5.0.0.1220. Touches: Manage > Devices New Device dialogs (Fixed Asset ID required, Next gated), Device Details (helper text, Save), device list columns Fixed Asset ID and Target Singular and exports, Move Device dialog (radio without archiving only when On), Naming Convention (Rename Device When Moved, Default Name Part), Audit Logs Record Management (Edit Record Settings/Device), Security Roles Devices Move, REST create/edit (143331 New), Portal Targets dependency, workspace types (SRA vs Plus; Q1 of the pack).
Round 7 (build 1223, 2026-11-26) adds: Security Roles > Devices > Actions > Custom has Forward, Live Links, **Move**, Share (Move independent of Edit); export CSV/Excel/JSON (34 columns, CSV UTF-16); Smart Search does not index Fixed Asset ID; archived device menu (Merge, Delete); bulk Move has no Device Name (Rename Device When Moved only in single Move); Receiver archive-Move hangs (bug 164073 needs a correction).
Round 8 (build 1224, 2026-11-27, Emitter and Receiver excluded by user) adds: Save of the panel shows no toast (spinner on Save, panel loading bar, then clean form); Archive Name default follows the workspace Date Format (direct test YYYY/MM/DD vs MM/DD/YYYY, SUPERSEDES the "date format changed by another session" guess); Naming Convention Part 3 = Fixed Asset ID puts the value in the Move default name; Fixed Asset ID is not unique on create; Smartwatch and Smartphone single archive-Move complete (new copy shows "Archiving in progress" for about 15-30 s); Merge on an Archived device has no confirmation; workspace types: QASRA, Track and AFP show Require Off, Collect and Protect Require On, all Move On, and **SRA has the Require switch** (DIFFERS from the "not for SRA" text of story 142707; SRA has only Smartphone and Smartwatch and no Alerts, Encryption Key, Naming Convention panels); fr and ar i18n strings exist for the panel (rendered check needs re-sign-in).

### Map (Cesium 2D/3D)
Source `Map_UI_Notes.md`, `Routes_Map_Elements_UI_Notes.md`. Touches: Collects (pin, thumbnail), tree filter, Annotations and Sticky Notes, bookmarks, units (imperial/metric), RF layers (RF workspace), Go Invisible (role), playback, Routes and Map Elements, breadcrumbs. Record 2D or 3D for every result.

### Collects
Source `Map_UI_Notes.md`, `Manage_Devices_UI_Notes.md`, `Settings_Dependency_Map.md`. Touches: Map (pin and thumbnail), Project > Collects and Files, Dashboards (Collects widget), Device destination (Collects destination), Data Retention > Collect (60-day auto-delete), Exports & Downloads (hash zip), Operational Log entries (Collect Name/Type), device Config > Automatic Collects.

### Reports and Analytics (Reports; Project > Reports)
Source `Reports_Analytics_UI_Notes.md`, `Excel_Export_Header.md`, `Time_Handling_Notes.md`. Touches: workspace Time Format, user Time Zone and DST (timezone bug family 163772, 163757, 163697), Device Forward report (Project sees its own devices), Common Stops, Stops, Chat report, Export Project Data (11 sections), Include Header setting, Favorites, Device Log (Device Select persists), Security Roles (report access, trimming), Portal Reports (Feature Usage, User Engagement, User Details), Split View, breadcrumbs.

### Interactive Dashboards (Dashboards)
Source `Interactive_Dashboards_UI_Notes.md`. Touches: widgets (Device Tracker, History, Collects, Camera Stream, Command & Control, Controller, Alerts), shared controls (View, Scope, Time, Locations, Collect Type), Devices and Collects data, Alerts data, Security Roles (global dashboard Edit/Delete, device visibility, C&C), breakpoints and edit mode, Favorites, Home Recent Dashboards.

### Workspace Settings (Settings)
Source `Workspace_Settings_UI_Notes.md`, `Settings_Dependency_Map.md`. Each setting reaches many modules; look up the row in the dependency map. Touches: Date & Time (every date, report, export, email/SMS and rule token), Security Roles (Main Menu & Toolbars, Chat values, Full Name, Archive Records), Data Retention (Files, Device Metadata), Templates (Device Forward, Home Screen, Emitter/Receiver in RF only, Note, Export, Broadcast), Access Control custom names, Customize (Exports & Downloads, Document viewers), Security Policies (Broadcast Event Management, retention), 3rd Party Integrations (Push-to-Talk, Identity Management).

### Navigation, Favorites and Smart Search (shell)
Source `Improved_Navigation_UI_Notes.md`, `Favorites_SmartSearch_Manual_Notes.md`, `Shell_UI_REST_API_Notes.md`. Touches: left rail and contextual submenus, Main Menu & Toolbars per role, Favorites (Home widgets, sidebar, toolbar of every detail page), Smart Search (Ctrl K: Recently Visited, Filters, Quick Actions, Site Navigation, Recent Chat, Preferences, Help), Help > Resources and Release Notes, What's New, Create Account and Reset Password pages, responsive breakpoints (600 px toolbar), Dark Mode.

### Audit Logs (Audit View Page, Record Management)
Source `Audit_View_Page_UI_Notes.md`, `Audit_Log_Format.md`. Touches: Portal "Audit Page Views for" setting (None, Workspace Admins Only, All Users), All Events and Record Management, Broadcast (Create/Edit/Delete/Response), Push-to-Talk (channel create/delete), Device Log archive, Security Roles save (proposal 163123), Live Link opens, annotations, French labels.

### Push-to-Talk (Zello) and Chat
Source `Push_To_Talk_UI_Notes.md`. Touches: Settings > 3rd Party Integrations > Push-to-Talk (Channels, Users), Portal, Security Roles Chat values, Audit Logs, Chat report (future transcripts), subscription limits, Invite User > New User. Needs a Zello network (BLOCKED otherwise).

### Portal and Reach licence (separate login)
Source `Portal_Reach_UI_Notes.md`. Touches: Mapping (providers, basemaps, WMS), Authorized Workspaces, API Keys, Okta (Identity Management menu), Email methods, Licensing, Add-ons, Audit Page Views setting, Reach gating (valid environment licence AND workspace Reach add-on, else Broadcast Events menu hidden and scheduled events stop), Portal Reports.

### Security Roles and Members (Settings > Security Roles; Project/Subsite/Team Members)
Source `Role_Action_Matrix.md`, `Workspace_Settings_UI_Notes.md`, `Spaces_Site_Subsite_Team_UI_Notes.md`, `Settings_Dependency_Map.md`. SEED. A role change reaches every module, so list it as a surface of each function. Touches: Rules (Note Submitted needs Notes > View), Alerts and Activity access, Devices (Create, Share, Archive, Delete, Custom Fields > Full Name, Select Config Template Only), Dashboards (Edit/Delete on global dashboards, C&C device scope), Reports (Chat and Device Forward defaults), Map (Go Invisible), Export Project Data (Project Actions), Notes, Broadcast and Audit visibility, Main Menu & Toolbars (View per item, Custom groups), Chat values (No, Chats & Channels, Chats & Manage Channels), Archive Records dialog, Spaces (Sites, Subsites, Teams View, Create, Delete), Members tab of a space. Hidden menu items must be enforced, not only hidden. Use your own custom role and restore it; never edit predefined roles.

### Home and Chat
Source `Shell_UI_REST_API_Notes.md`, `Favorites_SmartSearch_Manual_Notes.md`, `Push_To_Talk_UI_Notes.md`. SEED. Home widgets (Snapshot, Recently Visited, Recent Projects, Recent Alerts, Recent Tasks, Recent Chats, Recent Devices, Recent Dashboards) show data of Projects, Alerts, Devices, Dashboards and Chat and carry Favorite stars. Chat: header icon, Chat permission in Security Roles, Chat report (Reports), Push-to-Talk channels, Recent Chat in Smart Search, French Chat Panel translation (162236), Activity.

### Activity panel and Notifications (header bell; Preferences)
VERIFIED-UI 5.0.0.1172, 2026-11-19 (read-only). Activity: bell in the header with an unread badge; panel header has Mark All as Read, Pin/Unpin and Close. Item types seen: "Download available" (Export Project Data package, file name yyyy_MM_ddTHH_mm_ss_user_Project.zip), "Note Submitted Alert" (text "Note Submitted alert has been triggered from <Note title>"), "Respond to Broadcast", "Broadcast Event". Each item has an icon, title, summary line and relative date. Feeds from: Rules and Alerts (incl. Assign Alert), Broadcast Events (create, response, details, history), Export Project Data and report downloads (hash/password setting), Warrants, Tasks. Touches: Dark Mode (Broadcast items, bugs 162581, 162912), Time Zone and Date Format, Security Roles (who receives), Settings > Customize > Exports & Downloads, Home Recent items, user profile > Overview.
Notifications: user Preferences > Notifications holds one switch, "Play sound for new chat" (On at test time). Other notification channels are configured elsewhere: rule Alert section (push, email, SMS, flash, repeat audio), Settings > Customize > Email (email content), Settings > General > SMS and Phone Numbers (validation, default country code), Broadcast delivery channels. Related sources: `Alert_Center_UI_Notes.md`, `Broadcast_Event_UI_Notes.md`.

### Settings tree and user Preferences (VERIFIED-UI 5.0.0.1172, 2026-11-19)
Settings menu: General, Customize, Security Policies, Templates, Tags, 3rd Party Integrations.
- General cards: Alerts, Date & Time, Devices, Encryption Key, Media Player, Naming Convention, Phone Numbers, SMS, Units of Measure (and more below).
- Customize cards: App Invitation, Documents, Email, Exports & Downloads, Forms, Map Markers, Recipient Lists, Reports, User Defaults.
- Security Policies cards: Access Control, Data Retention, Live Links, Security Roles, User Management. (Security Roles and Access Control live here, not at the top level of Settings; older notes write "Settings > Security Roles" and "Settings > Access Control".)
- Templates cards: Broadcasts, Device Configs, Device Forward, Export Templates, File Templates, Home Screen, Notes, Task Lists.
- User Preferences (avatar > Preferences, 3 tabs Profile, Preferences, Security): Appearance (accent colour, Auto/Light/Dark), Date & Time, Filters, Language & Region, Notifications, Startup Page.
Each card is a surface of the functions in sec 2: Recipient Lists (Broadcast), Task Lists templates (Action Alert Task List), Naming Convention, Map Markers (Map), Forms (Person and Target Details), Units of Measure (Map, Reports, Proximity radius), Tags (Files), Startup Page (Home).

### UI check of the SEED rows (VERIFIED-UI 5.0.0.1172, 2026-11-19, read-only; screens opened, nothing changed)
- **Collects** (rail): views Grid, List, Map, Split; search icon; More menu = Favorite only; Filters panel = Date Range, Device Select, Collect Type chips Audio, Image, Video (3 chips = multi select, rule ui-filter-chips); items grouped by day.
- **Dashboards** (rail, route dashboards-list): stat cards All, Personal, Assigned, Global; columns Name, Description, Layout (Interactive Dashboard), Access (project/subsite scope, e.g. "+4 more"), Tags, Created; search by name, Project, Subsite or tag; "+" create; Filter. Tags come from Settings > Tags.
- **Map** (rail): left toolbar (fullscreen, sticky note, draw shapes, upload, playback, link), search by address or lat/lon, zoom, User Location, Layers, Street View, 3D tilt, side panel with Bookmarks (Default Bookmark, New Bookmark, Save Route Bookmark), Dynamic Filters, Quick Filters and a tree of Sites, Teams, Subsites and Projects. Routes and annotations from Map Elements draw on it.
- **Reports and Analytics** (rail): menu = Report Subscriptions; Movement & History (Common Stops, History, Location Based Services, Stops); Alerts & Events (Alerts, Events); Evidence (Chat, Collects Detail, Collects Summary, Logs, RF Survey); Sharing (Device Forward, Live Links); **Audit Logs (All Events, Access Control, Login, Record Management, Sharing & Downloads) live inside Reports**. Sharing & Downloads lists Download events with Collect ID, entity type, IP, session (3,190 rows at test time): a download of a Collect or report is an audit surface.
- **Manage > Devices**: stat cards All, Cameras, Emitters, Receivers, Smartphones, Smartwatches, Trackers; columns Device Name, Type, Status (Active/Archived), Fixed Asset ID, Target, Device Template, Home Screen; search persists between visits. Device detail tabs: Overview, Command, Config, Log, Collects, Files; header actions (photo, mic, video, location, vibrate, more); Overview cards: telemetry, battery, app and OS version, permissions (Activity, Camera, Display over other apps, Location, Mic, Notifications), assigned Project, Device Map with Go Invisible, Latest Collects, Device Details.
- **Alert Center**: menu = Broadcast Events, Insights & KPIs, Info Alerts, Action Alerts; Info Alerts trigger cards (All, Check-ins, Collects, Note Submitted, Device Specific, FEMA IPAWS, Geofence, Route and more), range chips Month, Quarter, Year, All with prev/next, export, columns Trigger, Trigger Condition, Rule Title, Rule Subtitle, Heading, Accuracy, Date and Time (with UTC offset and zone name).
- **Broadcast Events**: status cards All Broadcast, Draft, Scheduled, Active, Completed, Canceled; range chips Today, Week, Month, All; More menu = Unfavorite/Favorite and Date Range; search by title; "+" create; Filter; export.
- **Manage > Map Elements**: cards Total, Geofences, Routes, Points of Interest, Overlays, Annotations (1,642 at test time); columns Map Element Name, Tags, Map Element Type, Access (project/subsite), Created; "+" create. Geofences, POIs and Overlays are also surfaces of Rules (Geofence, Proximity triggers) and of the Map.
- **Settings > 3rd Party Integrations** cards: Landguard Radio Groups, HiddenTec, VMS Providers, Push-to-Talk.
- Opened in the second check below: Device Log tab, Broadcast create dialog, Insights & KPIs, Security Roles list, Members tab, Chat panel.

### Second UI check (VERIFIED-UI 5.0.0.1172, 2026-11-19, read-only; dialog cancelled, nothing saved)
- **Device Log tab** (Manage > Devices > device > Log): search, Pause (live), export; columns Direction, Type, Created, Description (42,030 entries on the test device); row menu = Archive; Filters panel = Type chips Alerts, IP, Email, SMS, Activity (5 = multi select), Direction Incoming/Outgoing, Status Active/Archived (Active applied by default, "1 filter applied"), Date Range. Confirms the notes (Archived hidden by default).
- **Insights & KPIs** (Alert Center): range chips Month, Quarter, Year, All; cards Info Alerts and Action Alerts with count and percent change; Line and Pie toggles and export per chart; legend by trigger (FEMA IPAWS, Geofence, Proximity, Route, Note Submitted). It reads the same alert data as the lists, so every new trigger needs a legend entry.
- **Security Roles** (Settings > Security Policies > Security Roles): roles are grouped by space level (Site, Subsite, Team, Project custom roles), each with Enabled/Disabled and an expand arrow; the permission table has columns View, Edit, Create, Command Actions, Archive, Delete and rows Sites, Subsites, Devices, Map Elements, Collects, Files, Rules, Dashboards (Assigned), Members, Main Menu & Toolbars, one row per report (Alerts, Collects Detail, Collects Summary, Common Stops, Events, History, Live Links, Location Based Services, Log, RF Survey, Stops, Chat, Device Forwards) and an Action Alert row listing statuses (Unassigned, Assigned, Review, Resolved). A viewer role inherits access to child spaces.
- **Members tab** (Project > Members): sub-tabs Users and AD Groups; columns Name, AD Group, Team, Project, Level (Project or Team: team members are inherited), Role; "+" add. A role set at Team level shows on every Project of the Team.
- **Chat panel** (header): search users, devices or groups; threads per user and per Subsite/Project space (so Spaces are chat surfaces); expand, close and "+" new chat.
- **Broadcast create dialog**: steps Details, Recipients, Review, Send or Schedule (Questionnaire joins conditionally); Details = Broadcast Template (No Template Selected), Title, Subtitle, Message with tokens in brackets ([category], [priority], [Workspace Name]), Delivery switches Activity & Push Notification, Email, SMS (all On by default), Response Mode (Standard Response); buttons Save as Draft, Cancel, Next (disabled until required fields are set). Cancelled: 0 drafts created.
- **Other functions named in the menus and the ADO digest** (surfaces to include when scoping): Live Links (Manage > Live Links, Reports > Live Links, Device > Actions, Security Roles report row, Share Live Link from an alert), KML Network Links (Manage), FEMA IPAWS (Manage > FEMA IPAWS integration, trigger in Rules, Info Alerts, Insights), Report Subscriptions (Reports), Home Screen templates (Settings > Templates, mobile app), Task Lists templates (Settings > Templates, Action Alert Task List), Users (Manage > Users, user profile with Profile, Preferences, Security tabs), Tags (Settings > Tags: Dashboards and Map Elements and Files tags).
- Digest cross-check: keyword counts in `ADO_DigestRules_0*.md` show Live Links (Rules 02, 03, 06, 08), FEMA IPAWS (05, 06), Insights (03, 05, 06), Task List (05), Home Screen (01, 06), Report Subscriptions (06): all now have a surface line above. Rules are text from ADO and are not proof of current behaviour.

### Third UI check (VERIFIED-UI 5.0.0.1172, 2026-11-19, read-only) and digest comparison
- **Project role permission table** (Settings > Security Policies > Security Roles > Project Owner, predefined): rows Project, Devices, Warrants, Targets, Map Elements, Collects, Files, Rules, Dashboards (Assigned), Members, Notes, Main Menu & Toolbars and one row per report. Text on the page: Owner has full access in its Project and is the only role that can add and remove users of the Project. The **Notes** row is the one that gates the Note Submitted trigger (rule note-submitted); Warrants and Targets rows exist only at Project level, Sites and Subsites rows only at higher levels.
- **User Preferences details:** Date & Time = Set time zone automatically, Time Zone, Display UTC Offset, Display the time with seconds; Filters = Remember Filters switch; Language & Region = Language (English) and "Display coordinates using the Military Grid Reference System (MGRS)" (On); Startup Page = Continue where you left off, or Open a specific page URL; Notifications = Play sound for new chat. MGRS and Time Zone settings change coordinates and times on Alert lists, Alert Detail, Reports, exports and rule tokens.
- **Digest comparison** (`ADO_DigestRules_02`, `Rules_05`, `Rules_01`): CONFIRMS Files and Collects permission rows with View, Actions (All, Custom, None; Custom offers Download and Live Links) and Delete (B013-SEC-04, B013-SEC-05; UI table shows Files Actions Custom and Collects Actions All for the viewer role); CONFIRMS MGRS, Latitude and Longitude as list columns (B015-ALERT-09, 154150); NEW detail: "Remember Filters" works only on some pages (ADO 162075 says Manage Devices, Reports and others, not every list), so a project list filter not persisting is not automatically a bug: ask BA before filing.
- Opened in the fourth check: custom role editor, user Profile and Security tabs, Warrants, Targets, Files, Offline Maps. Still not opened: AD Groups tab, Home widgets, role with Notes View turned off (Note Submitted visibility).

### Fourth UI check (VERIFIED-UI 5.0.0.1172, 2026-11-19; QA lead allowed creating and editing a test role)
- **Custom Security Role lifecycle** (Settings > Security Policies > Security Roles): "+" offers four types: Site Custom, Subsite Singular, Team Singular, Project Singular Feg. New Project role form = Title*, **Assigned to** (multi select of Projects, searchable, "All" option; Create/Save stays disabled until at least one Project is assigned), Description, permission table. Defaults of a new Project role: View checked for Project, Warrants, Targets, Map Elements, Collects, Files, Rules, Dashboards, Members, Notes; Devices View All, Edit None; Actions Collects All, Files All; Edit and Create and Delete unchecked; all reports All except RF Survey None and Device Forwards None. Saved role appears in its level group (Enabled), expands inline into the same form (Save/Cancel after a change, Disable and Delete otherwise); Delete asks "Confirm Delete [name]?". List of roles is virtualised (about 6 rows rendered at a time): use the search box. Esc closes the whole dialog without saving. Run: created AI_QA_TEST_MAP_Role01 for Project "00 Vu Route 2", edited its Description, deleted it; the list shows "No roles" for AI_QA afterwards.
- **Project tabs** (00 Vu Route 2, all empty): Warrants (search by warrant name, Target, device, warrant number, issuing judge or case officer; "+ New Warrant"; Filter; export), Targets (search by target, size, colour, registration, distinguishing features, make or model; "+ New Target"; Filter; export), Files (search by name or tag; template and upload icons; Filter), Offline Maps (search by name; "+ New Offline Map"; Filter; export). Project left menu also shows Controller and Overview above Devices.
- **User profile** (Manage > Users > user): tabs Profile (Update Avatar, Change Password, Full Name, Title, Username and Email read-only, Mobile, Phone, Alias), Preferences, Security. Security tab = role assignments per Team, Project and Subsite with columns AD Group, Role, Role Type (Standard or Custom), Team/Site, Project/Subsite, Level, Date Added, and Bulk Select. A role is therefore also a surface of the user's Security tab and of the Members tab of each space it is assigned to. Alias set here shows as Creator in Operational Log and Notes list.

### Cross-cutting settings that change many surfaces (from `Settings_Dependency_Map.md`)
- Date Format, Time Format, user Time Zone, Respect DST: Broadcast, Projects, Warrants, Operational Log, Alerts, Reports, exports, emails, rule tokens.
- OBSERVED UI 5.0.0.1219, 2026-11-26: Date Format đổi Broadcast Templates > Created và input Created date range sau Save/reload; Record Management ghi thay đổi Date Format và DST. Một tổ hợp trên blank; chi tiết và giới hạn: Reports/SpecPacks/Date_Time_SpecPack.md.
- User Preferences > Filter (remember filter): every filter panel.
- Access Control custom names: labels in Projects, Spaces, Warrants, Targets, Offline Maps, Export modal.
- Exports & Downloads hash/password: Files, Collects, report exports, Export Project Data.
- Archive Records permission: Device Log, Reports Logs, audit.
- Broadcast: Event Management policy, default Template, delivery channels, Reach licence.
- Project status Inactive; Offline Maps toggle; SMS recipient validation (Warrant and Broadcast recipients).

## 3. Scope differences to remember
- Note Submitted trigger: Project only. Removed from Subsite, SRA workspace and Workspace RF create-rule (bugs 161834, 161835, 161991, 162041). Reason (QA lead, 2026-11-19): Subsites cannot create Notes. Task 161211 title still says Projects/Subsites (out of date).
- Features can be hidden per workspace type (Plus, Track, Protect, Collect, AFP). Check the story's applicability line.

## 4. How to use
1. Name the function, find its row, list the surfaces.
2. Spec Pack: one UI section per surface (probe read-only first), tag each row with the surface.
3. Test cases: one group per surface; a surface not probed is NOT TESTED with the reason.
4. After the task: add new surfaces or scope notes here, run `kb_find.sh --build`, commit with the batch.

### Broadcast Events surfaces (added 2026-11-20, build 1199, OBSERVED)
List (header cards, range, search, Filter panel Category and Priority, sort, paging, export), create/edit wizard, Quick Actions per status, Follow-Up/Complete/Cancel dialogs, Details (recipients, cards, answers by question), History (13 columns), response webpage (email link), email (Respond to Broadcast button), Delivery Channels, Activity panel (not probed), Audit logs (separate suite), Security Roles (Broadcast Event Management). Cases: `Test Cases\Broadcast_Events_Automation_Test_Cases.xlsx` (single workbook); probe: `Reports\Broadcast_Response_Page_Probe_20261120.md`.

### Broadcast Event dialog shared with Broadcast Templates (added 2026-11-22, SOURCE QA lead chat CLAR-BT-002, status STATEMENT)
Settings > Templates > Broadcasts (New/Edit Broadcast Template) and Alert Center > Broadcast Events (New/Edit Broadcast Event) are one dialog component. A change or bug in Details (Category, Priority, Response Mode, tokens, channels, PDF), Questionnaire, Recipients or Review reaches both screens; list both as surfaces. Template-only: Info step (Template Name, Description, Default template), final Save, no Save as Draft, no Send or Schedule. Round 7 cases TC-BTPL-258..316 (`Reports\SpecPacks\GPT\V3.5\BTPL\`). Open: Q-040 (Review tokens literal in Events vs resolved in Template cases), Q-045 (confirm with BA/Dev).
Update 2026-11-22 (probe, build 1199): the Settings > Templates > Broadcasts list remembers sort, page size and column choice per user (search and Created filter reset on reload). Round 8 adds the list suite TC-BTPL-322..388 and the token cases TC-BTPL-317..321; templates keep tokens as text, an Event applies them when created (CLAR-BT-003).

### Encryption Key (Settings > General) (OBSERVED 5.0.0.1238, 2026-11-30, pack Reports\SpecPacks\Encryption_Key_SpecPack.md)
Story 139062 (Device Forward > Remote Server), tasks 139193/139195. Surfaces: the panel (Save enables only when value is >= 64 chars and all hex, no upper limit; helper text only for non-hex characters; key shown in plain text; emptying removes Cancel and Save; no unsaved-changes warning), Settings > Templates > Device Forward (columns Encryption and Encryption Key; dialog Encryption None / AES256 Custom with required key / AES256 Workspace Default), Manage > Devices > Device Forward dialog (same 3 options), Reports > Device Forward (Encryption column, no key column), template Export, device Setup tab (PLUS-3185), Audit, Security Roles, SRA/QASRA have no panel (Devices pack B63). Save/CRUD, blank workspace default, audit, roles NOT PROBED. Open: Q1 helper for short hex, Q2 keys longer than 64 accepted (QA saved key has 67 hex chars).
Round 2 (OBSERVED 5.0.0.1238, blank v40, real Save): an empty workspace starts with an empty field and no buttons. Create and Update save 64, 65 and 1000 hex chars, with a spinner and no toast. The key cannot be cleared. Audit Record Management logs **old and new key in clear** for each Save (Q10). Saving a Workspace Default template while the workspace has no key shows the Error dialog "Key must be 64 hexadecimal characters." (Q11). The template dialog Custom enables Save for >= 64 chars even with non-hex characters (Q12). The template list shows a Custom key in clear and stays blank for Workspace Default. RESIDUE: blank v40 now has a key.
Round 3 (OBSERVED 5.0.0.1240, QA read-only): the QA workspace has 14 Device Forward templates (4 Remote Server, all Encryption None) and no AES256 template or forward. On the Device Forward report the Encryption column is not sortable (confirms bug 158396). The device Setup tab (task 153940) belongs to the **device's own** encryptionKey (Landguard RF), not to this workspace key (Q13). Layout: the panel field and the Cancel/Save buttons match the other General panels (x 360-1658, buttons 64x36, 16 px gap). fr/ar rendering was dropped by the user.
Round 4 (OBSERVED 5.0.0.1240, blank v40, real Activate on synthetic Tracker AI_QA_TEST_ENCKEY_FWD_TRK, test server 192.0.2.1): Activate works with Workspace Default and with Custom. Custom enables Activate at >= 64 chars **even with non-hex characters (G, space, 0x), and the server stores that key** (Q14). The Device Forward audit (Create Record) does not log the key. Deactivate keeps the configuration and asks no confirmation. The report shows one row per active forward, with the right Encryption value. Still NOT PROBED: Forward when the workspace has no key, and a key change while a forward runs (Q5).

### Media Player (Settings > General, switch "Ultra Low Latency") (OBSERVED 5.0.0.1240, 2026-11-30, pack Reports\SpecPacks\Media_Player_SpecPack.md)
Workspace-wide: On = WebRTC player, Off = HLS (Firefox always HLS). Surfaces: the panel; Audit Record Management (Edit Record, Entity Name "Media Player", "Ultra Low Latency: Off => On"); every live player: Camera Overview, smartphone Device Overview stream, Collect detail/playback, Live Link shared stream, Dashboard Camera Stream widget, Controller multi-stream; browser (Firefox/Safari/iOS); Security Roles; workspace types (QASRA has the panel). Default Off on blank; QA team-set On. Player surfaces NOT PROBED (no live stream). Bugs: 102572, 104824, 158885, 161084, 161115; still New 107165, 103451, 102175, 103415, 103548.
