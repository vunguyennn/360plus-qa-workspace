# Retest Bug 163946 (PLUS-6425) Log > Toggle for Show Revision

- Date: 2026-11-19 · Build: 5.0.0.1182 (Found In 5.0.0.1167) · Bug state when retested: Resolved/Fixed (rev 5, 2026-11-19 08:49Z)
- Env: QA https://qaweb360plus.360awareqa.com/ · Chrome · account Vu Nguyen Testing' User 23 (shows alias "Cyclone" after save)
- Project: 00 Vu Route 2 (id 20086) · test note title ends `AI_QA_TEST_REV_163946` (left in QA; entry "AI_QA_TEST_REV A v2")
- Source of expected: bug Repro Steps (no AC) + Figma mockup PLUS-6000 (Log Tab, Previous Revisions checked/unchecked). Expected not approved by BA where marked.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Checkbox "Previous Revisions" on Log tab, bottom-left, default unchecked | PASS | new and saved note |
| 2 | Reopen note: checkbox back to unchecked | PASS | observed |
| 3 | Unchecked: no Entry Type column; checked: Entry Type is last column, values Current / Previous Revision | PASS | screenshot |
| 4 | Previous Revision rows shown as additional rows under their Current entry (grey text, no "..." menu) | PASS (matches mockup; spec silent) | screenshot |
| 5 | Export unchecked (CSV): 5 columns, no Entry Type, no Revision columns | PASS | OperationalLog_2026-11-19T03_21_32.csv |
| 6 | Export checked (CSV and Excel): adds Entry Type, includes revision row, none of the 5 removed Revision columns | PASS | ...T03_22_26.csv, ...T03_22_58.xlsx |
| 7 | Table Note of Previous Revision rows = note of previous version | FAIL | table: both Previous Revision rows have empty Note; export row shows "AI_QA_TEST_REV A v1" |
| 8 | Table equals export (requirement: export matches table) | FAIL | table 3 rows (Current dated 03:19, 2 revisions dated 03:19, notes blank); CSV/Excel 2 rows (Current 03:22 "v2", Previous 03:19 "v1") |
| 9 | Row menu > Revisions dialog consistent with table | FAIL (related) | dialog shows "Versions (0)" and empty form while table lists 2 Previous Revisions |
| 10 | Empty state with checkbox checked | OBSERVED differs from mockup | real UI: "No operational logs", no column headers; mockup shows headers incl. Entry Type |
| 11 | Sort order, date format, Collect None label vs mockup | NOT TESTED / needs BA | only entries without Collect created; no media/Collect entries tested |

Other observations: edit of an entry before the note is saved creates no revision (Revisions menu item disabled until the note is saved); Creator shows real name before save and alias after save.

NOT TESTED: entries with Collects/media, multiple pages, search/filter with checkbox checked, Edit dialog of existing note with many revisions (>2), alias on revision rows, date format preference.

Verdict: **FAIL (keep bug 163946; Resolved fix not accepted)** because #7, #8, #9. No ticket or comment created, state unchanged.

## Update 2026-11-19 (build 5.0.0.1182): new bugs and full-case round
New bugs (State New, assigned vunguyen@appvity.com at creation, parent 162320, Related 163946, evidence uploaded and verified): 
- 163964 Previous Revision rows display a blank Note
- 163965 Log table does not match the export (row count and Date & Time); comment added: one extra blank Previous Revision row per entry in the table (entry C never edited still has 1; table 9 rows vs export 6)
- 163966 Export lists Previous Revision rows apart from their Current entry (export ordered by date; table groups under Current)
Not filed: Revisions dialog "Versions (0)" is covered by existing active bug 163321.
ADO history shows 163964 and 163965 were reassigned to ducho@appvity.com and set Active at 09:26 UTC by the signed-in user identity (not by this session's scripts); left unchanged.

Full-case round (3 entries A/B/C, 3 revisions on A):
| Check | Result |
|---|---|
| Table order (checked and unchecked) | newest first; differs from Figma (oldest first); matches 163946 example order |
| Previous Revision grouped under its Current row in table | PASS |
| Pagination counts include revision rows ("1 - 9 of 9") | PASS (counts table rows) |
| Search "REV B" with Previous Revisions checked | PASS: Current row + its revision rows kept |
| First tick of the checkbox right after opening the dialog | INTERMITTENT: once showed no Previous Revision rows; untick/tick showed them (observed, not filed) |
| Export CSV/Excel checked: 6 columns incl. Entry Type, no Revision columns | PASS |
| Export content = actual versions (A v3/v2/v1, B v2/v1, C v1) | PASS (6 rows) |
| Previous Revision notes in table | FAIL (163964) |
| Table vs export row count | FAIL (163965) |
| Export order | FAIL (163966) |
NOT TESTED: entries with Collects/media (project has none), filter dialog, alias vs real name on revision rows, date format preference, Edit of Previous Revision row (no menu shown).

## Update 2 (build 5.0.0.1183, drift from 1182 at about 03:34 CST): remaining cases
Rechecked on 1183: 163964 (blank Note), 163965 (extra blank Previous Revision for never-edited entry D; table 11 rows vs export 7), 163966 (export order) all still reproduce.
New bug 163968: table Date & Time of Current and Previous Revision rows shows the entry creation time for every row (entry A all 03:19) while the 163946 example and the export give each version its own time (A v3 03:27, v2 03:22, v1 03:19). Found after the QA lead compared the UI with the requirement example. State New, assigned vunguyen@appvity.com, Related 163946/163965, parent 162320, evidence verified. Comment added to 163965 (unchecked table also shows creation time).
| Remaining case | Result |
|---|---|
| Filter panel (Creator, Date Range, Media Type) with Previous Revisions checked | PASS: Non Media keeps rows; Audio gives "No results found" |
| Click / right-click on Previous Revision row | PASS (no menu, no action; matches mockup) |
| Pagination with revision rows | PASS: "1 - 10 of 11", page 2 "11 - 11 of 11" (revisions of one entry can split across pages) |
| Alias on revision rows | PASS: Previous Revision rows show alias "Cyclone" (real name only before the note is first saved) |
| Date/time preference (24-hour off, seconds on) | Table and export ignore it (still YYYY/MM/DD HH:mm, no seconds); example shows MM/DD/YYYY hh:mm:ss AM/PM. NEEDS BA (closed bug 163454 removed seconds from export). Preference restored to 24-hour on. |
| Collects / media on entries | NOT TESTED: project has no Collects; "Add from Collects" shows nothing, "Upload New Collect" needs the native file dialog |
| First tick of checkbox after opening dialog | Intermittent on 1182 (no revision rows until untick/tick); not seen on 1183 |
| Sort order vs mockup | newest first (matches example, differs from Figma) |
Cleanup: test note AI_QA_TEST_REV_163946 left in project 00 Vu Route 2; Date & Time preference restored; nothing else changed.

## Update 3: bug 163971 (extra Previous Revision row)
Per the 163946 example, creating an entry is not a revision; one edit gives one Previous Revision. Build 5.0.0.1183 table: never-edited entries C and D show 1 Previous Revision, B (1 edit) shows 2, A (2 edits) shows 3; export shows A 2, B 1, C 0, D 0 (correct). Filed as 163971 (New, assigned vunguyen@appvity.com, parent 162320, Related 163946/163965, evidence verified); comment on 163965 points to it.
