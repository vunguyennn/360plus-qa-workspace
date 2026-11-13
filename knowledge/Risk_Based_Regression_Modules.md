# Risk-based regression pack - modules beyond Broadcast (draft 2026-11-13)

Ranking is QA judgement from open-bug counts, Critical cases, recent change and dependencies (not a measurement). Sources: the module notes, `Coverage_Matrix_Modules.md`, `Defect_Patterns.md`. Broadcast: `Risk_Based_Regression_Broadcast.md`. Re-read bug states and the build before use; check duplicates live.

## A. Smoke after a build change (extends skill qa-build-smoke; read-only, no sends)
1. Build logged (Avatar > About). 2. Dashboards: open an interactive dashboard, shared controls visible, change Time. 3. Devices list loads, open one device, Command tab loads. 4. Action Alerts list, open one alert, filter panel opens. 5. Reports > History for the user time zone shows offset and rows. 6. Map loads in 2D and 3D. 7. Projects > Warrants and Files tabs load. 8. Workspace Settings > General > Date & Time shows preview. No data created.

## B. Deep list by risk
| Rank | Area | Why | Check | IDs |
|---|---|---|---|---|
| 1 | Time zone and DST in reports and exports | one family, 5 bugs in 2 weeks, 1 Active | summer and winter dates, screen vs export, Pacific/Central/Alberta users | 163772, 163757, 163697, 163784, 163762 |
| 2 | Permission visibility | repeated across Dashboards, Devices, Settings, Projects | role x action on each module (see `Role_Action_Matrix.md`) | 163812, 162186, 150893, 163252 |
| 3 | Dashboard edit/layout state | story still Active; 1 Active, 12 recently Closed | breakpoint change in Edit Mode, Saved View restore, C&C view persistence | 163180, 163251, 163207, 163216 |
| 4 | Collect media thumbnails | Active 163831; several Resolved/Closed | List, Split, Map pop-up, cluster; video/audio/image | 163831, 163588, 163778, 163513 |
| 5 | Camera setup and RTMP/PTZ | Active ONVIF, many New | ONVIF edit/save, RTMP URL, preview, take photo, recording | 163423, 163571, 161090, 161114 |
| 6 | Alert rules to Activity | New notification/colour bugs | Action Alert with Task List, recipient with permission, assignment emails (approved recipient only) | 157001, 157445 |
| 7 | Map 3D | 40 New, few triaged | repeat 2D flows in 3D, record mode | see `Map_UI_Notes.md` |
| 8 | Warrants and device activation | Critical cases 001-003, DST switch | overlap, expiry deactivation, DST | PROJECTS-TABS-AUTO-001..012 |

## C. Rules
- Skip only the exact Active-bug scenario; keep neighbours. "New" is not "fixed".
- Hardware/RF/Zello/PR500 cases: BLOCKED, never PASS.
- Restore shared settings (time format, retention, roles) and delete `AI_QA_TEST_` data.
