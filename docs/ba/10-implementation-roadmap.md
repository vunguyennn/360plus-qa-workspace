# Implementation roadmap

**Status:** Proposed for Product Owner approval.

| Phase | Scope | Release conditions |
|---|---|---|
| 1 · Critical usability and safety | Collision-safe dock, explicit scoped typography, accessible status buttons and validation, draft acknowledgement, clean-mode foundation. BL-01/03/05/08/11. | Rules header clock and app controls remain clickable. Ctrl+K, host dialogs, narrow width, zoom and fullscreen transitions restore QA context. Last step cannot assign PASS. Review or block unsafe capture exports. |
| 2 · Execution workflow | Step/full-case views, workbook preview and column mapping, Navigator, basic overview. BL-02/04/06/07. | Validate real Note Submitted workbook and representative variants; verify multi-sheet order, duplicate handling, Unicode, multiline fields and 5,000-case fixture. Run Note Submitted 001 and 003 end-to-end on QA with approved fixtures and record observations separately from Runner checks. |
| 3 · Evidence and session management | Run recovery by ID, tab ownership and attempt history, reviewed exports, richer evidence and settings. BL-05/08/09/10/11. | Restart, tab replacement, stale writes, failed/quota storage, overlay-free captures, timezone and export reconciliation. Check a live Camera RTMP stream in real fullscreen and note any unsupported platform states. |
| 4 · Reporting and integrations | Broader reporting, workbook output copy, ADO and automation discovery. BL-12/13. | Workbook structure parity and original hash preserved. Any external write flow has an explicit privacy and authorization review. APIs and adapters remain separate from manual execution. |

## Increment and verification rules

- Capture current baseline with one approved workbook, viewport and browser profile. Pair UX measurements with source file references and user observations.
- Use storage migration fixtures containing legacy BLOCKED, copied PASS Actual and standalone captures. Verify current history remains recoverable before enabling migration for pilot users.
- Regression tiers: unit fixtures for workbook import, outcome rules and counts; integration for worker state, concurrency and case transitions; real Chrome QA for overlay, Smart Search, evidence, resize and fullscreen. Existing ad hoc checks can seed the first maintained suite once implementation is approved.
- Check save/restore and evidence using synthetic QA records. Avoid writes to ADO during a UX regression test.
- Evaluate focus order, Contrast, keyboard shortcuts and 200% zoom with both host and Runner active. Verify capture images by content, not only by successful API return.
- Record candidate metrics before and after a pilot run: Runner interactions, app switches, time to save a result, rejected/successful evidence captures and recoverability.

## PO approval and developer handoff

Obtain explicit approval of requirement IDs and exceptions before changing production files. Once approved, produce work items specifying accepted G/W/T criteria, affected files, dependencies, migration and rollback, regression risks, data fixtures and test ownership. Today’s source references establish likely change surfaces only. Final architecture and estimates depend on the decisions in [09-open-questions](09-open-questions.md).
