# TC-PROJECT-NOTES-042 — Export multiple Notes with the same Title (run 2026-11-26)

- Build 5.0.0.1219 (Avatar > About, QA URL https://qaweb360plus.360awareqa.com/), account "Vu Nguyen Testing User 23", Chrome local.
- Project: AI_QA_TEST_ROUTE_DEFAULTS_20261119 (id 27400). Notes created: 2 Standard notes titled `AI_QA_TEST_NOTES_042_DupTitle`, body `MARKER_A_QA Notes 123` (id 8630) and `MARKER_B_QA Notes 123` (id 8631).
- Steps: select both rows > header Export > PDF; again > Word.

| Format | Result | Observed |
|---|---|---|
| PDF | FAIL | ZIP `<timestamp>_<user>_Notes.zip` holds ONE file `AI_QA_TEST_NOTES_042_DupTitle.pdf`; content = MARKER_A only; MARKER_B lost |
| Word | FAIL | ZIP holds ONE file `AI_QA_TEST_NOTES_042_DupTitle.docx`; content = MARKER_A only; MARKER_B lost |

Expected (TC): both Note contents retained, not overwritten. Network: export built client-side (GetNoteCompression for both ids 8630/8631 returned 200), the loss happens when files are named by Title.
Same symptom as Closed bug 138276 (2023-09-19, "Select 2 note duplicate title > Export word or PDF > Open file only show 1 file") -> regression of a Closed bug. User asked (2026-11-26): COMMENT posted on 138276 (annotated evidence x2, build 1219, state unchanged: Closed, Fixed and verified). No new bug.
Evidence: Reports/Evidence_NOTES042_20261126/export_pdf.zip, export_word.zip (not annotated yet).
Not tested: different titles (control), 3+ same-title notes, Operational Log notes, subsite/role scope.

ADO comment on 138276 verified after save: 1 comment, 2 inline images (HTTP 200, image type), State/Reason/Priority/Severity/Tags unchanged. Annotated files: list_2_selected_annotated.png, pdf_page1_annotated_crop.png (crop of pdf_page1_annotated.png; original render pdf_page1_original.png).
