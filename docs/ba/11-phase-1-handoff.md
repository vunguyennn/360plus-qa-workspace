# Phase 1 implementation handoff

**Approved:** Phase 1, clock reservation, primary PASS/FAIL/NOT TESTED, secondary dispositions under More statuses, and evidence review before export. Release candidate: Chrome extension 0.2.0.

| Requirement | Delivered slice | Verification |
|---|---|---|
| FR-001 / FR-010 | Collision-aware strip reserves the header clock and visible controls. Typography is set on the internal root. Narrow strip removes secondary toolbar controls. Clean view hides the Runner until Escape. The Runner yields to the host's higher overlay stack and native search. | Local geometry regression uses the measured 360 Plus header. Live Chrome reload, keyboard and zoom checks are pending. |
| FR-003 | Three primary verdict buttons, three secondary choices, inline required fields and focus, and labeled PASS copy provenance. An active-bug ID is recorded without contacting Azure DevOps. | Worker tests cover explicit verdicts, complete steps, required fields and saving. |
| FR-005 | Save Draft reports durable acknowledgement or retry. The existing tab-scoped run restores its acknowledged draft. Stale case requests still fail. | Worker reread and storage failure tests. Discoverable cross-tab/restart run recovery and attempt history remain in later phases. |
| FR-008 / FR-009 | Clean-frame handshake hides the Runner before capture, checks target context and restores it on failure. Per-image approval/exclusion is persisted for current and standalone capture. JPEG requires approval; pending evidence blocks JSON export and exclusions remove exported references. Legacy evidence starts unreviewed. | Worker tests cover rejection, restore, scope change, review, and sanitized export. Actual Chrome screenshot and player video pixels require inspection. |

## Browser acceptance checklist

1. Reload the unpacked extension, refresh a 360 Plus QA tab, and reopen the current run. Compare the clock, QA strip and Fullscreen hit areas to the live header. Repeat on a narrow viewport and at 200% zoom. Open host menus and dialogs, then verify the Runner and Smart Search restore correctly.
2. Open Result. Confirm that no button is selected for a new draft, keyboard focus is visible, and PASS/FAIL/NOT TESTED are primary. Open More statuses and verify required fields and copied Actual provenance. Confirm that reaching the final step alone does not save a result.
3. Type Actual or a reason, wait for **Draft saved**, then refresh the same tab and verify the values. Trigger a controlled storage failure only in an isolated QA profile and verify unsaved content stays editable with retry feedback.
4. Capture from an open Result panel. Check the actual image for absence of the Runner and confirm correct step association. Verify that the popup blocks exports before review, allows the JPEG after approval, and excludes a rejected image from JSON. Repeat with standalone capture. Use a live QA Camera RTMP stream for native fullscreen coverage.

The execution panel, navigator, workbook mapping, reporting redesign, post-save edits, and cross-tab run recovery remain outside this increment.
