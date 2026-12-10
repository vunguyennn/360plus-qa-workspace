# User journeys

## Current and proposed workflows

| Journey | Current, verified in source | Proposed | Expected benefit or trade-off |
|---|---|---|---|
| First run from Excel | Open popup → select file → filter and check cases → Start → return to page. | Open Import → select file → review sheet/columns, issue counts and selection → Start in QA. | Adds one intentional review when mapping or errors need attention. Reuse approved mapping on later imports. |
| Run one step | Read the strip → use the site → Next. Use Result to read case title, Test Data or Expected Result. | Keep a compact current step and expected checkpoint available in Execution. Expand only for supporting context. | Reduces opening and closing result form for reading. Manual step confirmation remains. |
| Capture and save | Open Result → capture → open status → select → enter actual → save and advance. | Capture in place or via shortcut → choose direct status → enter/verify actual and required fields → Save or Save & Next. | A direct choice removes one typical dropdown action. Capture feedback stays adjacent to the step. |
| Inspect failed or unstarted cases | Read current-run popup or export and manually find case IDs. | Open Navigator → filter FAIL or Unstarted → select target. | Target path is three actions, excluding text-entry keystrokes. Works without finishing the current case. |
| Resume or retest | Run restoration is tied to a tab ID. Saved results are tied to the original run. | Open Overview → Resume. Retest from Navigator opens a new attempt for the same case and preserves the previous one. | Explicit context and history, with clean handling of another editing tab. |
| Verify fullscreen or exact layout | Strip hides on fullscreen and shortcuts can attempt capture. Fullscreen image had not been verified. | Activate clean mode → perform visual check → capture with no QA pixels → restore saved UI state. | Protects application measurements and simplifies evidence review. |

## Proposed primary flow

```mermaid
flowchart LR
  I[Import workbook] --> V[Review validation and select cases]
  V --> E[Execute step in 360 Plus]
  E --> D{More steps?}
  D -->|Yes| E
  D -->|No| R[Choose status and record observation]
  R --> S{Save or save and next}
  S -->|Save| O[Review current case]
  S -->|Save and next| N[Open next unexecuted case]
  N --> E
  E --> P[Pause or switch case]
  P --> A[Resume acknowledged draft]
  A --> E
```

## Illustrative Note Submitted pilot

1. Import the source workbook, verify case IDs and source rows, and select 001 and 003. Confirm workspace and build metadata.
2. For 001, open the rule wizard and check the Trigger Type order and NEW status. Keep the expected order visible in Execution while working in the site.
3. Capture the trigger view in clean mode. Select PASS only after observing both assertions. Review an optional copied Actual Result, then choose Save & Next.
4. For 003, use eligible test data and save the test rule inactive. Reopen and verify the two selected templates. Capture the reopened dropdown, save the result, and follow QA cleanup rules.
5. Open Overview and reconcile both outcomes and all evidence. A blocked case shows its reason and remains outside the pass-rate denominator.

## Measurement convention

Count intentional clicks or keystroke commands in the same fixture, starting from the same interface state. Exclude app-under-test clicks when comparing Runner interaction overhead, and report them separately. The proposed controls target two avoidable transitions per result cycle where the baseline user opens Result for instructions and later reopens it to record.
