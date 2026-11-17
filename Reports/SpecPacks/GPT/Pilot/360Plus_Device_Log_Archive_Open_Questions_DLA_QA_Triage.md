# DLA Open Questions - QA triage (2026-11-17)

Source: `360Plus_Device_Log_Archive_Open_Questions_DLA.md` (GPT V3.5 output) checked against `../../Archive_Device_Log_SpecPack.md` (UI scan build 5.0.0.1156). Triage only; no product test executed for this file. Answers marked UI-SCAN are observations, not BA approval.

## A. Answerable from the Spec Pack (QA can fill, do not send to BA)

| Q | Answer from pack | Evidence |
|---|---|---|
| Q-011 | Role `Site Custom Viewer` exists with Devices > Archive = All (read-only view). New custom role defaults to None. Whether it is legacy data stays unknown, so use it only read-only; never edit it. Partly answerable. | pack S18, S20, pack Q11 |
| Q-015 (path) | Settings > Security Policies > Security Roles (`/aware/workspace-settings/security-roles`); expand the role panel (`...-btn-toggle`), Devices row Archive select (`...-tbl-select-archive`); Custom opens the Archive Records dialog (`permission-roles-archive-records-table`, Device Log Entries Yes/No). Reopen of a saved role still not scanned. | pack S15-S21 |
| Q-016 (path) | Same Security Roles page; predefined roles show Devices Archive = All, disabled. Exact predefined role names not recorded in the pack; read them from the list at execution. | pack U12, S17 |
| Q-020 (input) | Date Range control: `date-filter-range-start-input` / `-end-input`, placeholder "Start date - End date", toggle `date-filter-range-toggle`. Clear control and boundary inclusivity not scanned. Partly answerable. | pack S12 |

## B. Needs a new UI scan (QA, not BA)

| Q | What to scan |
|---|---|
| Q-017 | Members > Add Users > Security Roles table (Team/Project/Site/Subsite), confirm Archive before Delete (pack L16 cites bug 161728 only). |
| Q-018 | Reports & Analytics > Logs filter controls and device/date selection (pack lists R8/L13 as NOT TESTED). |
| Q-019 | Safe method to generate an incoming Device Log for an owned QA device (device owner/dev). |
| Q-024 | Mobile navigation to Device > Log and snackbar controls (pack U18/B23 are bug-derived, not scanned). |
| Q-013, Q-022, Q-023 | Need Figma 160256 export / design baseline (UX). |

## C. Genuine BA / Dev decisions (send)

Q-001, Q-002, Q-003, Q-004, Q-005, Q-006, Q-007, Q-021 (these match pack Q1-Q7 plus the loading-state observation). Q-010 (toast icon) and Q-012 (Status column) are build-versus-requirement checks: ask Dev/BA to re-verify, flagged NEED VERIFICATION, not bugs.

## D. Scope / environment (ask QA lead, not BA)

Q-008 (other products Track, Protect, Collect, AFP), Q-014 (SRA workspace and historical export format).

## Counts

23 questions: 4 partly answerable from pack (A), 7 need scan or design input (B), 10 for BA/Dev incl. Q-010 and Q-012 (C), 2 scope (D). Q-009 intentionally absent (withdrawn, see pack 2C C1).

## E. UI scan 2026-11-17 (read-only, build not re-read this run; QA account is privileged)

- **Q-018 (partly answered, UI-SCAN):** Reports & Analytics > Logs (`/aware/reports-and-analytics/log-report`). Columns: Device Name, Date, Day, Message, Direction, Source, Target ID, ID (no Status column). Filter drawer (`reports-and-analytics-filter-drawer`): Device Select (autocomplete, `reports-and-analytics-clear-device-select-button`), Date Range (`date-filter-range-start-input` / `-end-input`), Time From/To (hour, minute, AM/PM; `date-time-picker-filter-*`), Advanced chip "All Dates in UTC", Clear All. The page preselected an Archived device ("Vu CP00 Tablet A7 - Archived 11/04/2026"), 6521 rows. This does not show whether Archived Device Log entries are excluded: that needs an unprivileged user (not available), so TC-DLA-096 stays NEED VERIFICATION.
- **Q-017 (partly answered, UI-SCAN):** entry path Manage > Spaces > Teams > open a team > Members tab > "+" opens "Add Users" with only "Search and select user(s)" and "Role" dropdown. No Security Roles table with Archive/Delete columns in that dialog. The Archive-before-Delete order (L16) was not seen here; check the Role dropdown or Settings > Security Policies > Security Roles for Team/Project/Site/Subsite. Dialog cancelled, nothing saved.
