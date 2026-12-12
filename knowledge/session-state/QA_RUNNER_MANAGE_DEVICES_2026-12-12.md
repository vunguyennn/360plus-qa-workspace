# Checkpoint — QA Runner Manage Devices pilot — 2026-12-12 ICT

Status: IN PROGRESS — one check passed and one remains blocked.

- Scope: verify the New Device guide on `MANAGE-DEVICES-AUTO-006` step 3/3 and persistence after a full local Chrome restart. The workbook's Sensor and Sensor Kit functional assertions are outside this pilot.
- Environment: signed-in QA tab at https://qaweb360plus.360awareqa.com/aware/manage/devices. Avatar > About showed build `5.1.0.1294`. The Runner displayed its remembered build `5.1.0.1284`; no verdict was saved.
- Inputs: `Test Cases/Manage_Devices_Automation_Test_Cases.xlsx`, `Tools/QAChromeExtension/README.md`, and the existing Manage Devices pilot mapping. Imported the workbook into the existing QA Runner installation. The popup showed 51 cases and two Guided Steps sheet matches. Selected only case 006 and used Runner's pause-and-start action to preserve the existing Note Submitted run.
- Before restart: PASS. At step 3/3, “Open filters and New Device,” the live page showed the arrow and outline on the purple plus control. Chrome accessibility identified that control as New Device. The Runner became visible after maximizing the Chrome window.
- Data: no QA records created, modified, or deleted. Pilot run remains open with no verdict.
- After restart: Chrome was restarted using its restart command and restored the signed-in Devices tab in the same profile. The Runner popup showed “Phiên đã lưu” with `MANAGE-DEVICES-AUTO-006` and the expected workbook, without reimporting. Mapping persistence: BLOCKED. The desktop bridge could read the popup once, but clicking “Tiếp tục ca hiện tại” returned a missing cached element. Fresh window capture attempts, including after a tool reset, failed. The live Devices tab was reachable.
- ADO: the read-only work-item search timed out. No work items were changed.
- Next action: use the restored Devices tab and click QA Runner > **Tiếp tục ca hiện tại** for `MANAGE-DEVICES-AUTO-006`. Do not start a new run or reimport. Verify step 3/3 and the New Device arrow. Check the run JSON for the saved step-3 mapping if export is available, because the built-in pilot can show the same arrow. Leave the workbook verdict unset.
