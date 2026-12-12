# Checkpoint — Manage Devices Guided Steps rollout — 2026-12-12 ICT

Status: DONE for the mapping review. The workbook has 49 explicit mappings across 41 of 51 cases. The remaining 10 cases have documented manual guidance dependencies.

## Batch 1

- Environment: [360 Plus QA → Manage Devices](https://qaweb360plus.360awareqa.com/aware/manage/devices), existing signed-in local Chrome, build `5.1.0.1294` from Avatar > About. See `QA_RUNNER_CATALOG_2026-12-12.md` for the completed catalog pilot.
- Sources: the 51-case workbook, `tc_lookup.ps1`, the existing Guided Steps sheet, and the Chrome UI. The two existing mappings for 006 and 021 were retained.
- Added 25 rows for 22 cases. The workbook now has 27 explicit mappings across 24 of 51 cases. New rows cover Devices 001, 007–013, 015, 024–027, 030–031, 034–036, 047–049, and 051. Compound steps point to one verified entry control. The tester still chooses the specific device and completes subsequent actions.
- Live controls observed: Device Name, New Device, Camera/Emitter/Receiver menu and dialogs, Stream Source Type, Serial Number, Name, Frequency, Marker Icon, and Config/Command tabs. Inspected tracker Command Queue controls, but the available queue had disabled paging/export. Device detail routes use a numeric ID. The fixture configuration did not expose the requested SOS or Schedule targets. No Save, device command, or destructive action was performed. The temporary search was cleared and the device list returned to its prior 608 results at 100 per page.
- Workbook verification: the source and packaged catalog workbook have identical SHA-256 hashes. Compared every XLSX part to the source before the edit, and only the Guided Steps worksheet changed. QA Runner regression was 21/21 PASS. The new mapping arrows were not exercised in the Runner on Chrome in this batch. No workbook verdict was saved.
- Remaining cases with no explicit mapping: 002–005, 014, 016–020, 022–023, 028–029, 032–033, 037–046, 050. Remaining individual steps include role changes, target/device selection, device-specific Config sections, queue actions that need records, and actions with external effects. Keep these manual until the correct fixture, role, route, and unique reachable control are verified.
- Handoff: verify New Device, Camera form, smartphone Config, and Tracker Command in the catalog, then review the remaining cases.

## Batch 2

- Environment: 360 Plus QA on local Chrome, About `5.1.0.1294` at 13:31 ICT. The previous tab was owned by the source chat. Windows app discovery timed out during the reload attempt. A fresh tab in the same Chrome profile loaded the updated packaged workbook directly from Available workbooks. The Runner metadata badge still showed its saved build preset during the first check. Use About for the product build.
- Added 22 rows across 17 previously unmapped cases. All 51 cases were reviewed for guidance. Both workbook copies have SHA-256 `E1501EC5DD86C72230194033B505FE216D117CBF84FBBFB1053FBFC1BC501F2B`. Only the Guided Steps worksheet changed. The Runner accepted all 49 mappings with zero match errors. The regression suite passed 21/21.
- Batch 1 arrow checks: 034 step 3 highlighted **New Device**, 007 step 4 highlighted smartphone **Config**, and 024 step 4 highlighted tracker **Command**. For 035 step 4 the Runner positioned its ring on **Stream Source Type**. The open Angular CDK popover containing New Camera took precedence in Chrome's top layer, and the arrow was hidden behind the dialog. The Camera form arrow is a remaining Runner display issue.
- Batch 2 arrow checks: 019 steps 2 and 4 targeted **Manage** and **Display Attributes**. 020 step 2 placed its ring over **3D** with Display Attributes open. 037 step 3 placed its ring over **Device Details** on an IP camera at `/aware/devices/camera/:id/overview`. Remaining new rows passed the workbook matching check and use controls observed on QA. The complete test workflows and functional verdicts are outside this rollout.

| Cases | Guided work and manual steps |
|---|---|
| 002, 004, 005 | Step 2 guides Home → Manage. Header hovering, column checks, exports, and location details are manual. |
| 014 | Step 2 guides Manage. Step 3 guides the smartwatch Config tab. SOS and the 15s Audio Recording switch were observed. The step stays manual after opening Config. |
| 018, 022, 029 | Step 2 guides Manage. Device selection and checks that require thermal-capable apps, connected IP state, or PR500/PR510 connection actions are manual. |
| 019, 020 | 019 maps Manage and the Display Attributes icon. 020 maps opening Display Attributes and the 3D control. The tester selects a device with history, changes map options, checks fullscreen and measures layout, and verifies any persistence. |
| 023 | Step 2 guides Manage and step 4 points to the Log tab where available. Selecting an owned device, deactivation, and the Reports & Analytics log are manual. |
| 033 | Step 1 guides the Map sidebar navigation. Landguard selection, ranging, reset and stop require the named hardware pair. |
| 037 | Step 2 guides Manage and step 3 opens Device Details on the camera Overview route. Stream changes, saves, Setup, and archive checks are manual. |
| 039, 041, 044–046 | Step 2 guides Manage. Device and target selection, deactivation, sharing, unsharing, archive, move and confirmation remain manual. |
| 003 | Manual. Requires the supported workspace types and a verified route in each type. |
| 016, 028, 040 | Manual. Requires viewer or Project Owner access and the corresponding Config, tracker, or VMS camera fixture. |
| 017, 042, 043 | Manual. Requires a shared device in workspace B with the configured command or move permissions, or a restricted project share and user. The generic Access card was observed on camera Overview. |
| 032, 038 | Manual. A PR450 Schedule fixture and an active RTMP source were not verified. |
| 050 | Manual. The Emitter filter uses a test ID shared by all type cards. The case gives no unique device row or safe selector for choosing the intended emitter. |

- The two temporary Chrome tabs were closed. The device list was restored to 608 results, 100 per page, and an empty search. No product records were saved, sent, deactivated or archived. The catalog inspection runs saved no case verdict.
