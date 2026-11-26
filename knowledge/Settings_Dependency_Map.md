# Settings dependency map (setting -> effect -> modules)

K6, 2026-11-13. Each row cites where the fact is written; none was re-run on a build (NOT RUN). When a setting is changed for a test, restore it afterwards (`test-data-safety`). Missing a row here is not proof of no dependency: ask or check the module note.

| Setting (path) | Effect | Modules affected | Source |
|---|---|---|---|
| Settings > General > Date & Time > Date Format | Display format of dates in lists, History, exports, warrants, project dates | Broadcast (List/History), Projects (Details, Warrant), Operational Log (Last Update, export), Alerts | Broadcast_Manual_Decisions (Q-023), Project_Tabs_Manual_Test_Knowledge, Operational_Log_UI_Notes |
| Settings > General > Date & Time > Respect Daylight Saving Time | Default of the "Adjust for daylight saving time" checkbox on a warrant | Projects > Warrant | Project_Tabs_Manual_Test_Knowledge |
| User Profile > Preferences > Time Zone | Time zone of Sent Date, History, Schedule for Later; default of warrant Time Zone; no abbreviation or UTC offset text | Broadcast, Warrant, Operational Log timestamps | Broadcast_Manual_Decisions (Q-008/009/023), BA-14, Time_Handling_Notes |
| User Profile > Preferences > Filter ("remember filter") | Filters (date range, device, rule) are restored after refresh/return; off = defaults | Project Alert lists and other filter panels | Project_Tabs_Manual_Test_Knowledge, UI_Filter_Chips |
| Settings > Access Control > custom names (Project, Team, Site, Subsite, Target singular/plural) | Labels, breadcrumbs, menu texts, field labels use the configured names | Projects, Spaces, Warrants, Targets, Offline Map | Spaces_Site_Subsite_Team_UI_Notes, Project_Tabs_Manual_Test_Knowledge |
| Settings > General > Alerts (switch + Status Label) | Name of the Review step: Action Alerts header card, Home Recent Alerts chip, Alert Detail Ready for button and dialog, Security Roles Action Alert summary (VERIFIED-UI 5.0.0.1215); also export, Project Alerts, Activity, Smart Search (Off hides Review alerts) | Alert Center, Project Alert, Overview, Home, Security Roles, Activity | Project_Tabs_Manual_Test_Knowledge |
| Settings > custom report / Reports: Export header toggles ("Include Header") | Excel export gets a header block with enabled items (not in CSV) | Alert exports, Offline Map, all grid exports | Project_Tabs_Manual_Test_Knowledge, Excel_Export_Header |
| Settings > Customize > Exports & Downloads (Hash & Password) | Downloads become one password-protected zip with manifest.xml (SHA-256), announced in Activity (blue then green snackbar); off = normal browser download | Project File, Collects, report exports | Project_Tabs_Manual_Test_Knowledge |
| Settings > Customize > Document > Online Document Viewers | Off: Office files cannot be previewed ("This file does not have a preview we can show you."); "Open in App" stays for Office files | Project File/Overview preview | Project_Tabs_Manual_Test_Knowledge, BA-18 |
| Settings > Security > Upload Malware Scanning (Portal) | Infected upload blocked with an error dialog | Project File upload | Project_Tabs_Manual_Test_Knowledge |
| Settings > Security Policies > Data Retention > Collect (+ project override) | Never save + override shows up to three toggles at Create Project; photo/stream-only/stream+record auto-delete after 60 days | Create Project, Collects | Project_Tabs_Manual_Test_Knowledge |
| Settings > Security Policies > User Management > Broadcast Event Management | Users listed may use Broadcast Events; others get no menu | Broadcast | Broadcast_Manual_Decisions (Q-012) |
| Settings > Security Roles > Archive Records (Device Log Entries) | Controls Status column, archive/restore, archived visibility and exports | Device Log, Reports & Analytics Logs, audit | Archive_Device_Log_UI_Notes |
| Security role Notes > View | Hides the Note Submitted trigger | Rules | Note_Submitted_Rule_UI_Notes |
| Settings > SMS recipient validation (Warning / Strict / Disabled) | Invalid numbers: warning but accepted / blocked / no message | Warrant recipients, Broadcast recipients (BA-47 VoIP) | Project_Tabs_Manual_Test_Knowledge, Open_BA_Questions |
| Workspace > Configuration > Offline Maps (toggle) | Offline Map appears or hides in Project settings | Projects > Offline Map | Project_Tabs_Manual_Test_Knowledge |
| Portal: Create Account configuration; "Hide Help and Release Notes" | Self-registration page; hides Resources/Release Notes | Shell UI | Shell_UI_REST_API_Notes |
| Broadcast: active default Template | Auto-selected and applied on new events; overrides recipients, channels, Response Mode | Broadcast | Broadcast_Manual_Decisions (Q-005/013) |
| Broadcast: delivery channels | All off = "Enable at least one delivery channel." and Next blocked (final text, Task 161040) | Broadcast create/edit, templates | Broadcast_Manual_Decisions |
| Project status Inactive | Blocks creating on Device, Note, Target, Rule, Member tabs | Projects | Project_Tabs_Manual_Test_Knowledge |
| User Alias (profile) | Creator shows the Alias instead of the real name | Operational Log, Notes list | Operational_Log_UI_Notes |

Usage: before judging a mismatch, check the row for the page under test, read the setting state in the build, and note it in Environment. Add a row when a new dependency is found (cite the source).

- UI 2026-11-19 (build 5.0.0.1172, read-only): Security Roles and Access Control are cards under Settings > Security Policies; Exports & Downloads, Email, Recipient Lists, Forms, Map Markers, Documents and Reports are cards under Settings > Customize; user Preferences > Notifications has one switch (Play sound for new chat). See 360Plus_Impacted_Areas_Map.md.
