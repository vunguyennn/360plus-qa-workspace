# Checkpoint — QA Runner workbook catalog — 2026-12-12 ICT

Status: DONE — live Chrome pilot passed the two requested checks.

- QA target: https://qaweb360plus.360awareqa.com/aware/manage/devices. Live pilot build was `5.1.0.1294` from Avatar > About. The earlier manual-file pilot is separate.
- Implementation: Manage > Devices now has an in-page Available workbooks panel. The extension loads its packaged copy of the Manage Devices workbook, matches its Guided Steps sheet, starts a single selected case or resumes the latest saved run for that workbook using the existing run store, and shows the explicit saved mapping for the current step.
- Local verification: 21/21 Node regression checks passed, including a new test of packaged workbook retrieval and saved mapping across a simulated browser session reset. The packaged workbook matched the source hash and its Guided Steps sheet had exactly one case-006 step-3 row targeting the New Device button on the Devices path.
- Live verification: the user authorized Windows control for only the extension reload and full Chrome restart. All catalog and case actions used the Chrome tab connection. A new run started from Available workbooks without a file picker. At step 3/3, the visible guide highlighted the accessible **New Device** button.
- After full restart: Chrome restored the signed-in Devices tab. **Resume MANAGE-DEVICES-AUTO-006** reopened the latest catalog run, and the panel displayed **Saved Guided Step: New Device**. This label reads the mapping of the active step in the saved case. The Chrome window restored at a narrower width and the Runner strip was not visible, so the visual arrow was verified before restart only.
- Data and result: no product records or workbook verdict changed. The catalog pilot remains active with no verdict at step 3.
- Report: `Reports/QA_Runner_Catalog_Pilot_20261212.md`.
- Next action: use this pilot as the live baseline for another workbook catalog entry if requested.
