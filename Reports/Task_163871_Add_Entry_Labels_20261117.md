# Task 163871 (PLUS-6418) Save -> Add Entry : acceptance test
Build 5.0.0.1158 | QA https://qaweb360plus.360awareqa.com/ | account Vu Nguyen Testing' User 23 | Chrome | 2026-11-17
Source: task Description (AC empty). Task state Resolved. No Active bugs found for the label change.

| # | Check | Result |
|---|-------|--------|
| 1 | New Log Entry: primary button reads "Add Entry" (no "Save" in dialog) | PASS |
| 2 | New Log Entry: second button reads "Add Entry and Create Another" | PASS |
| 3 | Edit Log Entry: button reads "Update Entry"; no "Add Entry and Create Another" | PASS |
| 4 | Add Entry and Create Another: adds entry, form stays open and resets | PASS |
| 5 | Add Entry: adds entry and closes form (2 rows in Log tab) | PASS |
| 6 | Update Entry: closes form, entries intact | PASS |
| 7 | Operational Log level Save unchanged ("Save"), log persisted; entries persist on re-open | PASS |
| 8 | Labels same in New (inside Edit Operational Log) and Edit of saved log | PASS |
| 9 | Layout: 3 footer buttons on one row, same height, right-aligned (DOM rects, no wrapping) | PASS |
Not tested: Arabic/RTL and other locales, mobile (outside web task), Dark mode, entry text content (rich-text editor ignored automation typing, unrelated to task), Revisions.
Test data: AI_QA_TEST_163871_LOG (2 entries) in project "00 Vu Web Plus Project 02/03/23 &" - not deleted.
