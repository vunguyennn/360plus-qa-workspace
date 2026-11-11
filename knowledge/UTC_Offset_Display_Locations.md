# Where 360 Plus shows "(UTC±n.nn) <time zone name>" (UI sweep, read-only)

Run: 2026-11-09, build 5.0.0.1090 (Avatar > About), account Vu Nguyen Testing' User 23 (QA workspace). Method: DOM text scan for `(UTC±n.nn)` on the pages below; no setting was changed (Account > Preferences "Display Coordinated Universal Time (UTC) Offset" was already ON). Reference for expected offsets: Chrome IANA data (Vancouver GMT-07:00, Edmonton GMT-06:00 on 2026-11-08). Browser time zone Asia/Saigon.

## Time zone sources seen at the same moment (2026-11-09 02:45 UTC)
| Source | Shows |
|---|---|
| Toolbar clock | `19:45:49 (UTC-7.00) PST` |
| Account > Preferences > Date & Time (user) | Time Zone `(UTC-06:00) Mountain Time (Alberta)`, preview `2026-11-08, 20:45 (UTC-6.00) Mountain Time (Alberta)`, DST switch greyed out and off |
| Workspace Settings > General > Date & Time | Default Time Zone `(UTC-11.00) Coordinated Universal Time-11`, preview `2026-11-08 3:52:47 PM (UTC-11.00) GMT-11:00` |
| Report/alert cells | `... (UTC-7.00) Pacific Time (British Columbia)` or `(UTC-8.00) ...` (see below) |
The user preference (Alberta) does not match the toolbar (PST) or the list cells (British Columbia): confirm which source each place is meant to use (needs BA).

## Places that show the offset + name (found)
| Place | data-testid | Example |
|---|---|---|
| Toolbar clock | primary-toolbar | `19:45:21 (UTC-7.00) PST` (abbreviation, seconds) |
| Account > Preferences > Date & Time preview | user-detail-preferences-display-date-time-text | `2026-11-08, 20:45 (UTC-6.00) Mountain Time (Alberta)` |
| Workspace Settings > General > Date & Time preview | workspace-settings-general-date-time-preview-value | `2026-11-08 3:52:43 PM (UTC-11.00) GMT-11:00` |
| Alert Center > Action Alerts (Date and Time column) | action-alerts-created-cell | `2026-11-05 11:35 PM (UTC-7.00) Pacific Time (British Columbia)` |
| Alert Center > Info Alerts | info-alerts-created-cell | `2026-11-05 8:36 PM (UTC-7.00) Pacific Time (British Columbia)` |
| Reports > Stops (arrival, departure) | stop-report-arrival-cell, stop-report-departure-cell | `2025-02-18, 10:59:43 PM (UTC-8.00) Pacific Time (British Columbia)` |
| Reports > History | history-report-hdate-utc-cell | `2026-10-12, 7:23:50 PM (UTC-8.00) ...` |
| Reports > Events | events-report-date-utc-cell | `2026-06-29, 7:04:50 PM (UTC-8.00) ...` |
| Reports > Logs | log-report-date-utc-cell | `2026-10-21, 12:13:21 AM (UTC-8.00) ...` |
| Reports > RF Survey | rf-survey-report-hdate-utc-cell | `2024-12-30, 6:55:51 PM (UTC-8.00) ...` |
| Reports > Live Links | live-links-report-created-cell | `2025-05-09, 2:09:57 AM (UTC-8.00) ...` |

## Seen without offset (plain date/time)
Broadcast Events list (`2026-11-08 2:23 AM`), Collects (global grid), Reports > Chat, Collects Detail, All Events, Access Control, Login, Record Management, Sharing & Downloads, Device Forward; Dashboards, Map, Manage lists (Devices, KML Network Links, Live Links, Map Elements, FEMA IPAWS) and Project Overview/Devices pages showed no offset text.

## Not determined (no data or not opened)
Reports > Common Stops, Location Based Services, Alerts, Collects Summary (0 rows), Report Subscriptions (0 rows); Alert Detail dialog, Device Overview/Last Report/Device Log, Notifications panel, Activity panel, Playback, Sticky Notes, Broadcast > Send or Schedule Time Zone field, Project > Alerts tab, Exports (CSV/Excel/JSON/XML), email/SMS alerts.

## Offset vs Chrome IANA data (candidate defect, not filed)
Each displayed timestamp was converted to an instant using its own label offset, then compared with Vancouver's offset at that instant:
| Report | Cells | Label offset differs from Chrome |
|---|---|---|
| Stops (Feb 2025 dates) | 22 | 0 |
| History (2026-10-12) | 4 | 4: label -8, Chrome -7 |
| Events (2026-06-29) | 12 | 12: label -8, Chrome -7 |
| Logs (2026-10-21) | 27 | 27: label -8, Chrome -7 |
Alerts lists (Nov 2026) show -7 and match Chrome. Whether the stored instant or only the label is wrong needs the raw value (export/API) and BA confirmation of the expected rule for BC and Alberta in 2026.
