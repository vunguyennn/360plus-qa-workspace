# Test plan: Task 163581 (PLUS-6334) RCMP > Timezone offset bug

| Field | Value |
|---|---|
| Ticket | Task 163581, Resolved, Phong Dang. Parent story 161510 (PLUS-5744 Production Support R4.7.1) |
| Reported by | RCMP, on-premises 4.7.0.7004, Chrome. Wants the fix in release 5.0 |
| Customer problem | With the new time zones "Pacific Time (British Columbia)" and "Mountain Time (Alberta)", times are shown one hour behind: BC shown as UTC-8 instead of UTC-7, Alberta as UTC-7 instead of UTC-6. Multiple users and devices are affected |
| Acceptance criteria | Empty. Requirements below come from the description and the dev comments; oracle = IANA tzdata |
| Related | 163697 Active (Reports Date Time column, wrong offset); 163741 Active (Operational Log +1 h); 163699 Closed (Broadcast "Schedule for Later" default time zone); 163607 Resolved (PLUS-6336 Winnipeg/Manitoba). Older Closed bugs in the same area: 163004, 163109, 163161, 163243 |
| Environment | https://qaweb360plus.360awareqa.com/ ; build read from Avatar > About before every session |
| Prepared | 2026-11-10 (plan only, nothing executed) |

## 1. What changed (from the dev comments, used to pick the risk areas)

| # | Layer | Change | Risk to test |
|---|---|---|---|
| C1 | FE | `TimezoneUtility.NON_STANDARD_TIME_ZONES` and `isStandardTime()`. Final version (commit 2d80d332e4) treats BC and Alberta as **standard** time zones: the "Adjust for Daylight Savings automatically" toggle is turned off and locked | Toggle state and lock for BC, AB and other zones; values saved before the fix |
| C2 | FE | `UTC_ZONE_MAP` (browser IANA zone → app time zone), auto-sync. Vancouver → BC, Edmonton → AB. Also added Yukon, NWT, Nunavut, Maritimes, Saskatchewan, Creston / Fort Nelson; Montreal changed to Eastern | Auto-sync must not reset the user to Pacific Standard Time. The extra Canadian mappings are a regression area |
| C3 | FE | `formatTimezoneLabel` and `DateUtility.getDaylightOffsetMinutes`: detects "permanent" offsets, so it no longer uses min(Jan, Jul) or subtracts 60 minutes | Labels and times on every screen; dates **before** 2026-03-08 |
| C4 | FE | `KNOWN_DST_LABEL_MAP` / `timezone-iana.ts`: names "Pacific Time (British Columbia)" and "Mountain Time (Alberta)" | Labels in Preferences, toolbar and lists |
| C5 | BE (Danh Pham) | Fixed offsets for the Windows IDs "British Columbia Standard Time" → -7 and "Alberta Standard Time" → -6, applied to date conversion, offset labels, device configuration, indoor queries, service export and hash timestamps, report labels, and alert formatting using saved offsets | **Historical data before 2026-03-08 will likely show -7 / -6 when it should show -8 / -7** (see oracle). Also exports, alerts, device configuration |

## 2. Oracle: expected UTC offsets (IANA tzdata 2026e, computed with Intl on 2026-11-10)

| Instant (UTC) | Vancouver (BC) | Edmonton (AB) | Winnipeg (MB) | Los_Angeles | Denver | Regina | Whitehorse |
|---|---|---|---|---|---|---|---|
| 2025-02-15 12:00 | -8 | -7 | -6 | -8 | -7 | -6 | -7 |
| 2025-07-15 12:00 | -7 | -6 | -5 | -7 | -6 | -6 | -7 |
| 2026-02-15 12:00 | **-8** | **-7** | **-6** | -8 | -7 | -6 | -7 |
| 2026-03-08 10:30 (after spring forward) | -7 | -6 | -5 | -7 | -6 | -6 | -7 |
| 2026-07-15 12:00 | -7 | -6 | -5 | -7 | -6 | -6 | -7 |
| 2026-11-01 09:30 (after the old fall back) | **-7** | **-6** | **-5** | -8 | -7 | -6 | -7 |
| 2026-11-15 12:00 | -7 | -6 | -5 | -8 | -7 | -6 | -7 |
| 2027-03-14 / 2027-07-15 | -7 | -6 | -5 | -7 | -6 | -6 | -7 |

Key rule: BC, AB and MB moved forward on 2026-03-08 and **did not move back** on 2026-11-01. Any date **before 2026-03-08** must keep the old seasonal offset (winter -8 / -7 / -6). A display that uses a fixed -7 / -6 for every date (C5) is wrong for winter 2025 and early 2026.

The dev comment says "starting Nov 1, 2026". The BA must confirm the rule for historical timestamps (Q1).

## 3. Preconditions and data

| # | Need | Note |
|---|---|---|
| P1 | User time zone set to BC, then AB, then the regression zones (Account > Preferences > Date & Time) | Changing preferences on the shared QA account is an **account-setting change**. Ask before changing it, or use a dedicated test user. Write down the original value (currently "(UTC-06:00) Mountain Time (Alberta)", toggle off) and restore it at the end |
| P2 | Data with timestamps in each oracle window: alerts, report rows (Stops, History, Events, Logs), Operational Log entries, broadcast events | Prefer existing QA data (dates seen: Feb 2025, Jun/Oct 2026, Nov 2026). New records only with the `AI_QA_TEST_TZ_` prefix |
| P3 | Browser time zone override for auto-sync (Chrome DevTools > Sensors > Location / time zone) | Needed for C2. Also try with the machine/browser zone different from the user zone (current browser zone is Asia/Saigon) |
| P4 | A user with DST toggle ON and saved offsets from before the fix | For C1 / C5 legacy behaviour; ask the BA or dev which user has this |
| P5 | Exports (CSV / Excel) and, only if you authorise one send, an email alert to the approved QA mailbox | Downloads need approval; sends need explicit authorisation (test-data-safety rule) |

## 4. Test cases

Status keys: run → PASS / FAIL / NOT TESTED. Skip the exact scenarios of the Active bugs 163697 and 163741 (SKIPPED_ACTIVE_BUG), but check that their symptom is not wider than reported.

### A. Preferences and labels (C1, C4)

| ID | Case | Steps | Expected |
|---|---|---|---|
| TZ-A01 | BC can be selected and is labelled correctly | Preferences > Time Zone list; search "British Columbia" | Item "(UTC-07:00) Pacific Time (British Columbia)". Exactly one BC entry |
| TZ-A02 | AB label | Same, "Alberta" | "(UTC-06:00) Mountain Time (Alberta)" |
| TZ-A03 | DST toggle for BC / AB | Select BC, then AB | Toggle off and locked (C1 final). If the BA says otherwise, NEEDS CLARIFICATION |
| TZ-A04 | DST toggle for regression zones | Select Pacific Time (US & Canada), Mountain (US & Canada), Central (Manitoba), Saskatchewan, Arizona, Newfoundland | Toggle enabled for zones with DST (US Pacific, US Mountain); locked for zones without DST (Saskatchewan, Arizona); Manitoba follows 163607 |
| TZ-A05 | Preview text | Preferences preview after Save | Example: "2026-11-xx, hh:mm (UTC-7.00) Pacific Time (British Columbia)", where the time equals Vancouver local time now |
| TZ-A06 | Persistence (L1 note) | Save → Sign out → Sign in → Preferences | Same zone and toggle. No auto-reset to "Pacific Standard Time" |
| TZ-A07 | Toolbar clock | Look at the clock in the header for BC and for AB | Local time of Vancouver / Edmonton now, offset -7 / -6, sensible abbreviation (today the toolbar showed "PST" for an Alberta user: check which zone it follows) |
| TZ-A08 | Workspace default vs user | Workspace Settings > General > Date & Time (read only) | Note which source each screen uses (Q3). The user preference should win where the user is signed in |

### B. Auto-sync from the browser time zone (C2)

| ID | Browser zone (DevTools) | Expected app zone |
|---|---|---|
| TZ-B01 | America/Vancouver | -7.00 British Columbia (not -8 Pacific Standard Time) |
| TZ-B02 | America/Edmonton | -6.00 Alberta |
| TZ-B03 | America/Whitehorse, America/Dawson | -7.00 Yukon |
| TZ-B04 | America/Yellowknife, America/Inuvik, America/Cambridge_Bay | -7.00 Mountain Standard Time |
| TZ-B05 | America/Iqaluit; America/Rankin_Inlet | -5 Eastern; -6 Central |
| TZ-B06 | America/Moncton, America/Goose_Bay, America/Glace_Bay | -4 Atlantic |
| TZ-B07 | America/Swift_Current, America/Regina | -6 Canada Central (no DST) |
| TZ-B08 | America/Creston, America/Fort_Nelson | -7 Mountain Standard Time (no DST) |
| TZ-B09 | America/Montreal, America/Toronto | -5 Eastern |
| TZ-B10 | America/Los_Angeles, America/Denver | Still US Pacific / US Mountain (not mapped to BC / AB) |
| TZ-B11 | Browser = Asia/Saigon, user = BC | The app shows BC times; no automatic switch unless auto-sync is enabled |

First find where auto-sync runs (sign-in, a Preferences option, or the first visit) and whether it overrides a manual choice (Q4). If no UI path triggers it, mark the group NOT TESTED and ask the dev.

### C. Time conversion on screens (C3, C5)

For each screen, read one timestamp from each oracle window. Convert it to an instant with its own label and compare with the oracle, for a BC user and then an AB user.

| ID | Screen | Notes |
|---|---|---|
| TZ-C01 | Alert Center > Action Alerts, Info Alerts (Date and Time column) | Nov 2026 rows must show -7 / -6 |
| TZ-C02 | Alert detail dialog, Recent Alerts, Project Overview alerts, Dashboard alert widget | Regression of 163161 / 163243 |
| TZ-C03 | Reports: Stops, History, Events, Logs, RF Survey, Live Links, Common Stops, Location Based Services, Alerts | 163697 is Active: confirm and attach. Check especially **Feb 2025 / Feb 2026 rows: expected -8 / -7** (C5 risk). Known: on build 1090 Stops Feb 2025 showed -8 (correct), History Oct 2026 showed -8 (wrong, oracle -7) |
| TZ-C04 | Broadcast Events > Send or Schedule > Schedule for Later | Default zone = user zone (retest of 163699, Closed). Schedule an event at BC 10:00 and check the stored or listed time (Draft / Cancel only; **no send**) |
| TZ-C05 | Broadcast Events list "Today" filter | An event created just now appears in Today (regression of 163004) |
| TZ-C06 | Project > Notes > Operational Logs | 163741 is Active (+1 h): skip the exact steps. Check that the Revision Date Time and the export columns use the same offset (163437 / 163454) |
| TZ-C07 | Device Overview, Last Report, Device Log, Map popup, Playback time picker | Same instant as Reports History for the same position |
| TZ-C08 | Collects, Collects Detail, Notifications panel, Activity panel, Sticky Notes | List which screens show an offset and check the value |
| TZ-C09 | Exports (CSV / Excel / JSON) of Reports and Alerts | Timestamp and offset match the screen (C5 "service export / hash timestamps"); needs a download, so ask first |
| TZ-C10 | Device configuration (C5 mentions it) | Read only: any time window, quiet hours or schedule shown in device config uses the user zone |
| TZ-C11 | Email / SMS alert time text (C5 "alert formatting using saved offsets") | Only with one authorised send to the approved QA recipient; otherwise NOT TESTED |

### D. Boundaries and date math

| ID | Case | Expected |
|---|---|---|
| TZ-D01 | Data on 2026-03-08 between 09:00 and 11:00 UTC (spring forward) | BC: -8 before 10:00 UTC, -7 after |
| TZ-D02 | Data on 2026-11-01 08:00 to 10:00 UTC | BC / AB / MB: no change (-7 / -6 / -5); US Pacific moves to -8 at 09:00 UTC |
| TZ-D03 | Date-range filters in Reports and Alerts: a range that crosses 2026-11-01 and a range in Feb 2026 | Row count and first/last rows equal what the oracle predicts; no missing or duplicated hour |
| TZ-D04 | "Today" / "Last 24 hours" quick filters around local midnight for BC / AB | Same set of records as a manual range for that local day |
| TZ-D05 | Times entered by the user (Schedule for Later, Operational Log, report custom range) and shown again after Save | The value shown after reload equals the value typed (no ±1 h) |

### E. Regression on other time zones

Use one quick pass of TZ-A05, TZ-A07, TZ-C01 and TZ-C03 (Nov 2026 rows) for:
- Pacific Time (US & Canada)
- Mountain Time (US & Canada)
- Central Time (Manitoba), per 163607
- Saskatchewan
- Eastern
- Atlantic
- Newfoundland (-3.5)
- Arizona
- UTC
- UTC+7 (Asia/Saigon)
- India (+5.5)

Each must follow its own oracle. US zones are -8 / -7 after 2026-11-01.

### F. Session and environment

| ID | Case | Expected |
|---|---|---|
| TZ-F01 | Change the zone BC → AB → BC without reloading | Every open screen updates after reload; no mix of old and new offsets |
| TZ-F02 | Two tabs, then change the zone in one of them | The other tab after reload uses the new zone |
| TZ-F03 | Browser zone different from the user zone (Asia/Saigon vs BC) | All displayed times follow the user zone, not the browser zone |
| TZ-F04 | Other browser (Edge), if allowed | Same results as Chrome (the customer uses Chrome) |

## 5. Open questions for the BA / dev

| ID | Question |
|---|---|
| Q1 | For BC / AB, how must timestamps **before 2026-03-08** be shown: historical offset (-8 / -7 in winter, per IANA) or the new fixed offset (-7 / -6)? The backend uses fixed offsets (Danh Pham, 11/04) |
| Q2 | Is "Adjust for Daylight Savings automatically" meant to be off and locked for BC / AB (final dev change), and what happens to users who saved it ON before the fix? |
| Q3 | Which time zone source should each screen use: user preference, workspace default, or browser? (The toolbar showed PST while the user preference was Alberta, build 1090) |
| Q4 | Where does auto-sync from the browser time zone run, and can it override a manual choice? |
| Q5 | Is the on-premises 4.7.x line also patched, or only 5.0? Which build must QA sign off? |
| Q6 | Are the extra Canadian mappings (Yukon, NWT, Nunavut, Maritimes, Montreal) in scope for this task, or a separate change? |

## 6. Execution order and effort

1. Build check, then confirm P1 (permission to change the user time zone, or a test user) and the original preference values.
2. A, then C01–C04, then D02 and D03 for **BC** (about 1.5 h).
3. The same for **AB** (about 1 h).
4. C03 historical windows and D01 (C5 risk, about 45 min).
5. B auto-sync (about 1 h, needs DevTools zone override).
6. E regression pass (about 1 h).
7. F and the remaining C cases (about 45 min).

Total: about 6 hours.

Restore the user preference at the end and record it in the report. Results go into one JSON file, then into a report with qa-report-generator. Bugs are filed only when you ask: a failure that matches 163697 or 163741 goes as a comment on that bug, and a failure of the 163581 fix goes as a comment on 163581 or on the related bug, as you decide.
