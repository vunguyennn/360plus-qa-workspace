# Time handling in QA tests (360 Plus)

Verified in sessions 2026-10-26/29 and from ADO digest (bugs 160972, 163095, 163174).

- The QA header clock shows Eastern Time ("(UTC-5.00) EST") while the user works in Vietnam (UTC+7): a difference of 12 hours. Always state the timezone with a time in evidence and bug text ("04:15 EST").
- Audit log Date/Time and operator Response Time use the same display clock as the header (response at 04:15 matched the QA clock 4:15). Format `yyyy-mm-dd hh:mm`.
- Excel export header Date Range: Month range ends at 22:59 (same as the Action Alerts reference); All and no-date lists print an empty `Date Range:` (see `Excel_Export_Header.md`).
- Known time defects in ADO: Date filters of Audit Logs sent wrong UTC start/end when DST was enabled (160972, Closed); generated license expiry displayed one day earlier under a timezone/DST test (163095). The US DST change falls early November, so re-test date filters and schedules around that date.
- Scheduling: past times are accepted and send at once (BA-01, do not use); the date picker greys out past days; time field accepts typing.
- Evidence rule: for any time-based finding record header clock, selected range, browser timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`) and the user/workspace time format setting (restore it if changed).
- Open questions: which timezone is the reference when the browser is UTC+7 and the workspace is UTC-5? (BA-14)
