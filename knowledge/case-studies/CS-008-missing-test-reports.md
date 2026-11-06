# Case Study — Missing / Stale Deliverable Files (CS-008)

## Context
Report-producing QA tasks. Source: user-provided seed (the specific historical incident of unavailable reports is NOT reproducible from accessible evidence).

## Original Goal
Every requested report (xlsx/md/evidence) exists and is correct.

## Observed Problem
User-provided: some completed testing lacked accessible report files. Verified in this project: reports needed corrections after findings changed (R1 withdrawn in PLUS-6000; TC-26 added to PLUS-5791 after the first save; counts edited in both xlsx and md).

## Root Cause
User-provided / inferred: report generation treated as optional, no existence check, and stale totals after corrections.

## Incorrect Approach
Announcing a report without checking the file; updating only chat or only one of the two files; leaving obsolete findings in totals.

## Improved Approach
Write the files under `Reports\<name>\`, then `Get-ChildItem` them, re-read key lines and the Summary sheet; when results change, update md and xlsx together and re-verify; mention missing evidence explicitly.

## Permanent Rule
`.claude/skills/qa-report-generator/references/qa-reporting-rule.md`

## Verification Checklist
- [ ] Files exist and open  - [ ] Totals add up  - [ ] md/xlsx/chat agree  - [ ] Evidence paths resolve

## Sources
Reports under `F:\Claude\Reports\`.

## Confidence
User-provided (original incident) + Verified (correction pattern).

