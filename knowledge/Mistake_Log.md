# My own mistakes and near-misses (read before concluding; keep one line each)

| Date | What happened | How to avoid | Link |
|---|---|---|---|
| 2026-12-03 | Devices Archive bulk Off coverage was initially dialog-only; older cases also assumed the archived record kept the original ID | Cross type, entry, toggle and single/bulk; require Save/reload and compare recorded identities against the archive baseline | Manage_Devices_UI_Notes: Devices Spec Pack and test-case lessons; DEVSET Round 54 |
| 2026-10-26 | Gave PASS to 163229 because an audit record existed; no format comparison | Find the sample/spec first; compare each column | CS-010 |
| 2026-10-26 | REST call run from the QA tab returned an empty body | Check the tab URL before any ADO REST call | CS-014 |
| 2026-10-26 | Output with `= ? &` was BLOCKED and truncated; four attempts | Sanitize, slice, one call for all items | ado-rest-snippets |
| 2026-10-26 | Build changed during the session and was noticed late | Read build at the start and before filing | CS-012 |
| 2026-10-29 | Template added 21 recipients; noticed at Review only | Read Review counts after choosing a template | CS-011 |
| 2026-10-29 | `file_upload` refused Temp and scratchpad paths (2 tries) | Stage images in F:\Claude\Reports\ | ado-rest-snippets |
| 2026-10-29 | The user's audit sample was not stored; later missing from Downloads | Copy samples to Requirements\Samples at once | Samples README |
| 2026-10-29 | Review Next sat at a different y; first click did nothing | Screenshot (scaled) before clicking Next after layout change | Broadcast_Event_UI_Notes |
| 2026-10-29 | Filed 163388 bundling several audit columns; the team split the same symptoms into 163466/163467/163468 and 163388 became inaccessible; I only learned from the daily ADO digest | Split by symptom and channel; re-search live ADO right after filing; read Changelog watchlist each session | CS-016 |
| 2026-10-30 | Synthetic JS `.click()` on route line-style buttons left two buttons highlighted; looked like a single-select defect | Confirm with a real click (find ref + left_click) before calling it a defect; classify AUTOMATION_FAILURE otherwise | Routes_Map_Elements_UI_Notes |
| 2026-10-30 | Escape pressed while a question-row menu was open closed the whole Broadcast create wizard; work lost | Close menus with a click outside, never Escape, inside the wizard | Broadcast_Event_UI_Notes |
| 2026-10-30 | Dragging a route destination downward did nothing (tool); upward worked | Reorder by dragging upward; do not report the downward case as a product bug | Routes_Map_Elements_UI_Notes |
| 2026-10-30 | Map Elements search kept the old text; typing again doubled the query and returned nothing | Clear the box (select all + delete) before typing | Routes_Map_Elements_UI_Notes |
| 2026-10-30 | OAuth redirect loop of about 40 s after navigation; JS calls longer than about 45 s time out | Navigate to the page again once; run long JS in the background into window._x and poll | browser-snippets |
| 2026-10-30 | ADO workitemsbatch failed for the whole list because one ID (163339) was inaccessible (TF401232) | Fetch item by item when a batch fails; record the inaccessible ID | ado-rest-snippets |
| 2026-11-02 | Stated "13/17 PASS" for task 162331 from memory; the saved report says 11 PASS, 1 PASS/PARTIAL, 5 NOT TESTED | Recount from the saved report before quoting a figure | qa-core Verification |
