---
name: qa-report-generator
description: Generate the QA Excel (.xlsx) and Markdown reports (Summary, Detailed Test Cases, Existing Bugs, New Defects, Coverage, Blocked, Test Data) from ONE structured JSON file using the proven PowerShell + Excel COM script, then verify files, sheets, evidence paths and status totals. Use whenever the user asks for QA reports, test report files, xlsx/md results, or evidence folders.
---

# QA Report Generator

Why one JSON: results were re-typed into scripts several times and totals drifted between files (CS-008/CS-009). Collect results once, build both files from the same data, correct by editing the JSON and re-running.

## Steps
1. During testing keep a compact results JSON (schema below) — save to `F:\Claude\Reports\<name>\results.json`.
2. Run (works on this PC; needs desktop Excel; no Python/Node):
   `powershell -NoProfile -ExecutionPolicy Bypass -File "F:\Claude\.claude\skills\qa-report-generator\scripts\build-report.ps1" -InputJson "F:\Claude\Reports\<name>\results.json"`
3. Read the script output: files created, sheet names with row counts, **status counts** from every sheet that has a `Status` column, and any `Evidence` paths that do not exist. Fix and re-run until clean; make the Summary numbers match the status counts and the chat answer.
4. Evidence: screenshots in `<report folder>\Evidence`, referenced relatively. Never include credentials or live response links.
5. Rules and section list: `references/qa-reporting-rule.md`, `references/regression-report-template.md`.

## results.json schema
```json
{
  "outDir": "F:\\Claude\\Reports\\PLUS_XXXX_Test",
  "xlsxName": "PLUS_XXXX_Report.xlsx",
  "mdName": "PLUS_XXXX_Summary.md",
  "sheets": [
    {"name": "Summary", "rows": [["Field","Value"],["Task","161680"]]},
    {"name": "Detailed Test Cases", "rows": [["TC ID","Scenario","Status","Evidence"],["TC-01","...","PASS",""]]}
  ],
  "markdown": "# Title\n...full markdown text..."
}
```
Row 1 of each sheet is the header (bold). Values are written as text. `markdown` is optional.
