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
