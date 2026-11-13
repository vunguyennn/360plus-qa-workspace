# Defect patterns (sweep list) - from 758 ADO records + 2026-10 sessions

Counts are keyword matches over `ADO_Digest\Bugs_Index.md` (overlapping, approximate). When you find one defect of a pattern, check 4-5 sibling screens/flows before closing the run. Always search duplicates first.

| Pattern | Hits | What to sweep | Seen in |
|---|---|---|---|
| Count / badge / header vs rows (esp. under filters) | ~53 | header cards, "N filters", row counts after each chip/filter, Category/Priority filters | 162344 (Closed, still reproduced on 920) |
| List/cards not refreshed after an action | ~19 | Make a Copy, Cancel, Complete, delete, save as draft: list and cards update without reload | 163341 (fixed 942) |
| Data lost on copy/clone | - | channels, response mode, recipients, PDF, questions on Make a Copy / template copy | 163340 (fixed 942) |
| Audit log missing, wrong actor, wrong text, wrong field names | ~22 | Create/Edit/Delete rows, Username, Additional Information, Session ID, ID instead of text, duplicate rows | 163229, 163389, 163466, 163467, 163468, 163501, 163230, 163231 |
| Date/time/timezone/DST | ~55 | filters' UTC start/end, export header Date Range, scheduled times, expiry dates, display of generated dates | 160972, 163095, 163174; 2026-11: 163697 (Active, report page offset in DST), 163757 (New, export fixed UTC-6 Alberta), 163721 (EPS support) |
| Export header / file | ~63 | Include Header off/on, columns, row counts vs UI, UTF-16 for CSV Broadcast | 163174 |
| Permissions / roles | ~32 | each role x action; Reach license gating hides entry points | 162963 |
| Responsive / layout | ~23 | six classes <600, 600-959, 960-1279, 1280-1439, 1440-1599, >=1600 | 162729 |
| Wording / icon / tooltip / placeholder | ~51 | typos in templates ("Questionaire"), tooltips, delete-dialog terms | CS-013 |
| Template overrides and copies | ~58 | template sets mode/channels/recipients/PDF; template copy keeps PDF? | CS-011 |
| Notification channel mismatch | ~36 | Push/SMS/Email counts vs Review, Activity text, SMS layout | CS-007 |
| Route edit on map (R5.0 Route Enhancements, story 162329) | ~25 (2026-11) | edit route: drag destinations, redraw after Pen drag, color on lines + destinations, reopen pop-up after save, add destination after Cancel | 163706, 163732, 163733, 163734 (Closed), 163739 (Active); Maps state changes 163599-163659 |
| Checkbox/selection state not reflected | - | tick states in pickers and dropdowns | 163355 (fixed 942) |

Sweep recipe: (1) find the matching rows in `ADO_Digest\Bugs_Index.md` by keyword, (2) list the screens named, (3) run each once with the same data, (4) record per-screen P/F in the Coverage matrix, (5) file or comment according to rule 8.

## From the team test case notes (2026-10-29, unverified; see Test_Cases\Observations_From_Tester_Notes.md)
| Pattern | What to sweep | Seen in (case ids) |
|---|---|---|
| Input validation gaps | phone numbers, URLs, file types, blank required fields show a message | SITE-DETAILS-AUTO-327, 649, 618; SITE-AUTO-082 |
| Unicode handling | names, descriptions, configured labels with accents and CJK | SITE-AUTO-068; SUBSITE-AUTO-011, 104, 112 |
| Overlay/menu focus | one menu at a time, outside click and Escape close without applying, paging blocked while open | SITE-AUTO-105, 109, 136, 137 |
| Paging state | page size change resets to page 1, total stays correct | SITE-AUTO-173; SUBSITE-AUTO-270 |
| Map element editing | geofence resize, route add points from details | SUBSITE-DETAILS-AUTO-700..704, 723 |
| Credential masking | passwords in forms are masked | SITE-DETAILS-AUTO-650 |

## Update 2026-11-13 (live ADO read + P2 module notes; states change, re-read before use)
| Pattern | What to sweep | Seen in |
|---|---|---|
| Timezone family: label/offset ignores DST, screen vs export mismatch, filter returns no data | for each report check screen vs export, summer vs winter date, and the user, workspace and rule time zones; Pacific, Central, Mountain (Alberta) first | 163697 (was Active 11-10, now Resolved: retest), 163757 (New, export fixed UTC-6), 163772 (Active, Time Filter no data for Pacific/Central), 163784 (Resolved, no warning after clearing Default Time Zone), 163762 (Resolved, rule email ignores Date Format), 163152 (12-hour setting ignored in warrant email). Oracle for Edmonton in `Time_Handling_Notes.md` |
| Workspace Date/Time Format not applied in a secondary output | emails, SMS, rule tokens, report exports, subscriptions, time inputs | 163762, 163152, Workspace Settings suite 004-012 |
| Permission-gated actions still visible or usable | Edit/Delete/Command actions for viewer, custom and login roles; config-template-only roles; assigned vs global items | Dashboards 163208, 163226, 163209, 163252 (Closed/Resolved), 163812 (Active, Select Config Template Only edits Device Details), 163267, 150893 (New, warrant), 162186 (New, Chat permission values) |
| Media thumbnail / preview wrong or black | Collects in List, Split, Map pop-up, cluster; video, audio, image | 163831 (Active, black thumbnail), 163588 and 163778 (Resolved), 163393 and 163513 (Closed) |
| 3D map behaviour differs from 2D | every Map case in both modes: context menu, bookmarks, overlays, breadcrumbs | 42 mostly New 3D/RF bugs, see `Map_UI_Notes.md` |
| View/layout state not saved or not restored | Saved Views, Command & Control selected view, edit-mode layout after breakpoint change, display modes after reload | 163180 (Active), 163251, 163207, 163216 (Closed) |
| Camera/RTMP/PTZ control gaps | PTZ overlay, RTMP preview, Take Photo, recording start/stop per vendor (Genetec, EdgeVis, ONVIF, RTMP) | 163571, 158151, 161090, 161114 (New), 163423 (Active) |
| Long-lived New bugs | "New" for months means untriaged; still skip the exact scenario, ask before treating as fixed | Map 3D set, Devices RTMP set |

Sweep tip: when a Closed or Resolved bug is cited as the oracle, retest on the current build first; Closed is not proof of a fix.
