# QA Runner catalog pilot

- Date: December 12, 2026 ICT
- Environment: [360 Plus QA, Manage Devices](https://qaweb360plus.360awareqa.com/aware/manage/devices), signed-in QA profile, local Chrome
- QA build: `5.1.0.1294` (Avatar > About)
- QA Runner source: `d26c36a`

| Check | Status | Observation |
|---|---|---|
| Start case 006 from Available workbooks and highlight New Device at step 3 | PASS | The catalog loaded its packaged workbook and offered `MANAGE-DEVICES-AUTO-006`. Starting that selection opened step 1/3 without a file picker. At step 3/3, the arrow and outline marked the purple plus button. Chrome accessibility identified the control as **New Device**. The catalog displayed **Guided Step đã lưu: New Device**. |
| Restore the step-3 mapping after a full Chrome restart | PASS | Chrome disconnected and reopened with the Devices tab restored. The catalog offered **Tiếp tục MANAGE-DEVICES-AUTO-006**. Resuming showed **Guided Step đã lưu: New Device**. The catalog displays this text from the active step's persisted mapping, which is the workbook's step-3 mapping for case 006. |

Windows control was used for the unpacked extension reload and Chrome restart only. The Chrome tab connection handled all catalog and case actions. The restored window was narrower and the Runner strip was not visible. The arrow was observed before restart, and the saved mapping was verified after restart.

The Sensor and Sensor Kit product assertions were not tested. The pilot is left active at step 3 without a workbook verdict. No device records or ADO items were changed.
