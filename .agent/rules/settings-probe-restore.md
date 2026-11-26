---
trigger: always_on
description: Rule — Settings probe: record, Save, verify, restore, re-read (always on)
---

# Rule — Settings probe: record, Save, verify, restore, re-read (always on)

**Trigger:** any probe, test or retest that Saves a shared setting or a remembered view state: Settings (General, Customize, Security Roles, Devices, Alerts, Date & Time, Exports/Include Header, Retention), switches and labels, workspace-level defaults, list page size / sort / filters / column choice, Reports device selection.
1. **Before the first change** read and write down every value the probe can touch (screen, field, value, build, date, account, environment URL). Prefer the blank workspace for destructive CRUD (rule `blank-workspace`); on the QA URL ask for the go-ahead if it was not given. Never edit predefined roles or other testers' settings; keep each probe to the fields the case needs.
2. **Change and Save for real** (CRUD matrix, CS-021), then verify on every consumer surface: reload, reopen, the list/dialog that consumes it, Audit (a Save can write one Edit Record per field, so a restore adds lines you cannot remove: list them), email/export when the setting feeds them.
3. **Restore by Save, not by looking:** setting the control back leaves the form dirty and Cancel/navigating away discards silently (Devices B3, B6). Click Save, reload from the root URL, **re-read every recorded value** and compare it with the list from step 1. A restore not re-read is not a restore.
4. **Know what cannot be restored:** values the server keeps (Alerts: the last label survives Off), audit lines, counters, created/archived copies, sent commands (an accidental ToggleCameraView). Record them in the ledger as RESIDUE with the reason; never claim "unchanged". Original values can be non-English or team-set (the QA label was "Statut de l'examen", not the factory text): restore the exact recorded string.
5. **Remembered UI state** (page size, sort, filters, panel open, Reports Device Select, Time Format): note it before the probe; put it back at the end and say which value the user's view had, never call a remembered value the factory default (rules `default-values-fresh-item`, `blank-workspace`).
6. **Always restore, even on failure:** if a step breaks or the probe is stopped, restore first, report second. Preserve failure evidence before the restore (rule `test-data-safety`).
7. **Ledger line per probe** in `Workspace\Test_Data_Ledger.md`: build, environment, setting, original, probe values, RESTORED + how it was re-read, or KEPT / RESIDUE with the owner and the pending decision. The final answer says "restored and re-read" or lists what was not.
8. Shared effects: a changed Date/Time Format, retention, Include Header or role affects every tester at once; do it in the shortest window, restore immediately after the case, and do not run sends or exports of others in between.

Related: [[test-data-safety]], [[blank-workspace]], [[default-values-fresh-item]], CS-021. Origin: Alerts and Devices Settings Spec Packs 2026-11-26 (Status Label restore on build 1215, residue label on blank 1219, Devices switches Off/Off then On/On with 2 audit lines each Save), Excel_Export_Header (Include Header originally Off, Custom Text "Testing").
