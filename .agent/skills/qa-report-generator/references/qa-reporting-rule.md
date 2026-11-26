# Rule — QA Reporting

**Purpose:** reports are real files with accurate totals.
**Trigger:** user asks for a report/summary file.

## Mandatory
- Create the files requested (usually `.xlsx` via Excel COM in PowerShell and `.md`), under `F:\Claude\Reports\<name>\`, evidence in an `Evidence` subfolder with relative references.
- Typical sheets: Summary, Detailed Test Cases (ID, requirement, steps, expected, actual, status, bug ID, evidence), Existing Bugs, New Defects, Requirement Coverage, Blocked/Not Tested, Test Data.
- Totals must add up and match the chat summary; update both files together when a result changes (see CS-004, CS-005 — a retracted finding must be removed from totals).
- Verify each deliverable exists after writing (Get-ChildItem) and re-read key lines; never say "report saved" before that.
- Record bug IDs, build number and environment in the report; no credentials; no live response-link tokens.
- Label sources: documented requirement vs QA judgement; list unverified items as Needs Clarification.

## Prohibited
Marking unexecuted cases PASS; reporting a file that does not exist; leaving stale counts after corrections.

Templates: `knowledge/templates/`. Related: CS-008.
