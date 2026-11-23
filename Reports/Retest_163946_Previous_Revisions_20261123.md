# Retest Bug 163946 (PLUS-6425) Log > Toggle for Show Revision, round 2

- Date: 2026-11-23 · Build: 5.0.0.1204 (Found In 5.0.0.1167) · Bug state: Resolved/Fixed · Chrome · account Vu Nguyen Testing' User 23 (alias Cyclone)
- Env: QA https://qaweb360plus.360awareqa.com/ · project AI_QA_TEST_ROUTE_DEFAULTS_20261119 (id 27400) · note AI_QA_TEST_OpLog_163946 · entry "AI_QA_TEST Entry A v1" created 10:53 PM, edited to "... v1 v2 edited" at 10:54 PM, note saved
- Export: user approved CSV export 2026-11-23 (2 files, Downloads copied to Evidence_163946/)

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Checkbox "Previous Revisions" bottom-left of Log tab, default unchecked (new note) | PASS | screenshot |
| 2 | Checked: Entry Type last column, Current / Previous Revision, previous row shows previous Note | PASS | screenshot (163964 fix holds) |
| 3 | Unchecked: no Entry Type column, 1 row | PASS | screenshot |
| 4 | Export checked: columns = table + Entry Type, no Revision* columns, 2 rows | PASS | OperationalLog_2026-11-22T22_57_29.csv |
| 5 | Export unchecked: 5 columns, no Entry Type, 1 row | PASS | OperationalLog_2026-11-22T22_57_48.csv |
| 6 | Row count table = export (both states) | PASS | 2 = 2, 1 = 1 |
| 7 | Date & Time of Current row: table = export | FAIL | table 2026/11/22 10:53 PM, export 10:54 PM (edit time); Previous row 10:53 both |
| 8 | Search "edited" with checkbox checked | NEEDS BA | Previous Revision row (note without the word) still listed with its Current entry |
| 9 | Checkbox state on reopen | OBSERVED | after Cancel + reopen the box was still checked; after Save + reopen it was unchecked (round 1 saw unchecked) |

NOT TESTED: Excel export this round, entries with Collects/media, >2 revisions, multiple pages, date format preference, ordering of export rows vs table.
Verdict: **FAIL on #7** (requirement: export matches table; bug 163968 symptom, now Closed/Verified 2026-11-23 02:28Z, still reproduces on 1204 with one edit). Blank Note (163964) and row-count mismatch fixed. No ticket or comment created, state unchanged.
