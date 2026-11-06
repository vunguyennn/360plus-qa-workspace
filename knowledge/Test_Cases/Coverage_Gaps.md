# Coverage gaps: ADO R5.0 user stories vs F:\Claude\Test Cases (checked 2026-10-29)

Method: WIQL in ADO (read-only REST from the signed-in tab; Claude has no ADO MCP) for User Stories with Id > 158000 and "R5.0" in the title: 29 stories. Compared with the suites in this folder. Re-run when new stories appear.

| Story | Function | Suite |
|---|---|---|
| 161037, 161103 | Broadcast Events (Alert Center) | BROADCAST-EVENTS-AUTO |
| 161008, 161207, 162082 | Broadcast Settings (Templates, Event Management, Recipient Lists) | BROADCAST-SETTINGS-AUTO |
| 161698 | Broadcast Event Response webpage | BROADCAST-RESPONSE-AUTO (new) |
| 160260 | Interactive Dashboards | INTERACTIVE-DASHBOARDS-AUTO |
| 161878 | Map > Annotate > ANZCTC Icon Set | ANZCTC-ICONS-AUTO (new) |
| 161868 | Map > Annotate > Pen Enhanced Features | PEN-ANNOTATE-AUTO (new) |
| 162320 | Projects > Notes > Operational Log | OPERATIONAL-LOG-AUTO (new) |
| 160252 | Archive Device Log Records | ARCHIVE-DEVICE-LOG-AUTO (new) |
| 161200 | Rules > Trigger > Note Submitted | RULES-NOTE-SUBMITTED-AUTO (new) |
| 160224 | Audit Logs View Page | AUDIT-VIEW-PAGE-AUTO (new) |
| 161047 | Audit Broadcast Events | AUDIT-BROADCAST-AUTO (new) |
| 160235 | Export Project Data | EXPORT-PROJECT-DATA-AUTO (new) |
| 159347 | Improved Navigation | IMPROVED-NAV-AUTO (new) |
| 161004, 161006, 161045 | 360 Reach Portal | REACH-PORTAL-AUTO (new) |

Still without a suite (candidates for the next round):
| Story | Function | State | Note |
|---|---|---|---|
| 162329 | Manage > Map Elements > Route Enhancements | Active | COVERED 2026-10-30: ROUTE-ENH-AUTO (10) |
| 161195, 161310, 161329, 161367, 161397, 161417, 161444, 162365 | Push-to-Talk (Zello) | mixed | COVERED 2026-10-30: PTT-AUTO (22); needs Zello test network |
| 162049 | REST API tasks | Active | COVERED 2026-10-30: REST-API-R50-AUTO (13, API level) |

## Broad scan (2026-10-29): all User Stories created since 2025-01-01
WIQL (read-only): 508 stories (Closed 465, Active 38, New 5). Prefixes: PLUS 251, KVD 168 (other product, skipped), KMI-P 47 (Portal), Logistics 18, other 24. After removing Misc/Bugs/Hotfix/Upgrade/POC/infra: 277 Plus + Portal stories. Without a suite (UI-testable on web), by area; A = Active, N = New:

| Area | Stories | Note |
|---|---|---|
| Manage > Devices (config, overview, log, commands, cameras, sharing) | 154800, 154731, 154742, 154767, 157619, 157624, 158054, 153026, 153031, 153991, 154041, 154410, 158604, 159160, 153577, 158329, 158331, 158176, 160898, 155962, 160222, 158061, 155952, 152513, 152531, 151665, 157780, 162603, 162672 N, 156551 | COVERED 2026-10-29: MANAGE-DEVICES-AUTO (51) |
| Alert Center > Info / Action Alerts | 154180, 153084, 153081, 157634, 153703, 154043, 156506, 154633 A, 159717, 158170 | COVERED 2026-10-29: ALERT-CENTER-AUTO (30) |
| Workspace Settings (Date & Time, Security Roles, Access Control, Data Retention, Templates, 3rd Party) | 160856, 162852, 161479, 156435, 160715, 154445, 158047, 153071, 155910, 155915, 158591, 151657, 158338, 156523, 152947, 156669, 156876, 151662, 162371, 162826, 155008 | COVERED 2026-10-29: WORKSPACE-SETTINGS-AUTO (36) |
| Map (Cesium, bookmarks, filter, sticky notes, RF simulation, playback) | 152105, 152586 A, 151660, 151947 A, 152854, 159434, 152660, 152111, 153602, 153385, 153363, 152107, 153212, 152113, 153365, 153477, 157661, 157982, 155954, 159324 | COVERED 2026-10-30: MAP-AUTO (44); RF items need RF |
| Reports & Analytics | 155930, 157777, 158156, 158386, 156750, 158439, 152547 | COVERED 2026-10-30: REPORTS-ANALYTICS-AUTO (36) |
| Projects (Warrants, Files, Notes, Rules, Targets) | 155717, 152037, 158428, 158325, 161424 A, 156529, 158112, 159008, 153099, 158110 | COVERED 2026-10-30: PROJECTS-TABS-AUTO (70) |
| Portal (Mapping, Trackers, API Keys, Integrations, Okta, Licensing, Reports, AD Sync, Workspaces) | 150969, 150973, 157991, 160354, 160668, 159430, 158052 A, 160353 A, 160250 N, 156503, 151926 A, 151196, 155995, 158463, 155991, 151787, 155912, 154110, 154291, 154387, 151671, 151180, 161105 | COVERED 2026-10-30: PORTAL-AUTO (43); needs Portal access |
| Shell / misc UI | 158333 Help Resources, 151891/155490/157115/157631 What's New, 155923 Pin Favorites, 155787 Smart Search, 152956 Request Account, 152556 Password Reset, 160429 A Pagination, 157857 + 158593 Dashboards, 154045 Chat, 151409 Main Menu Projects, 163391 A Google Directions/Places | COVERED 2026-10-30: SHELL-UI-AUTO (48) |

Out of scope for web UI suites: Mobile App / SRA iOS-Android / watchOS, AI chatbot and ATLAS MCP, REST API, infra (SignalR, API keys split, ESRI, virus scan, pen test, certifications), hardware integrations (Landguard, Milestone, Kineis, UTP TI/LBS), Logistics and KVD products.
