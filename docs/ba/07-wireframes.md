# Proposed wireframes

These low-fidelity views describe structure and focus order. Labels represent actions and available data. All examples are **PROPOSED** and use shortened IDs for legibility.

## A. Primary toolbar and collapsed state

```text
360° Plus | [Suite ▾] [Case 001 · Note Submitted] [1/2 · Step 3/4]
          | [‹ Prev] [Next ›] [Navigator] [Result] [−] [⋯]   [Clock] [Fullscreen]
            <---------------- safe slot ----------------->
Collapsed | [QA · 001 / Step 3 of 4 · Expand]                       [Fullscreen]
```

Native Smart Search is reachable with Ctrl+K or Search in overflow. The runner yields when search opens. The site clock and Fullscreen stay in their own hit areas. Expanded execution can live in the browser side panel where supported, with a clean mode for viewport-sensitive work.

## B. Test execution panel

```text
Execution                                     [Full case ▾] [Close]
RULES-NOTE-SUBMITTED-AUTO-001  ·  Critical  ·  Rule Configuration
Step 3 of 4
  Open New Rule.
Expected for this case
  Trigger order matches the source; Note Submitted shows NEW.
[Preconditions ▾] [Test data ▾] [Requirement & bug refs ▾]
[← Previous]                                      [Next step →]
```

## C. Result panel

```text
Result · Case 001                                 Draft saved  [×]
Status   [ PASS ] [ FAIL ] [ NOT TESTED ]      [More statuses ▾]
Actual Result
┌────────────────────────────────────────────────────────────────┐
│ Observed trigger order matches; NEW badge visible.              │
└────────────────────────────────────────────────────────────────┘
Source: typed observation or Expected Result · editable
Evidence  [Capture] [View 1]         [Reason / bug ID when needed]
[Save Draft]                          [Save] [Save & Next Case →]
```

When required data is missing, put the error on its field and move keyboard focus there after a save attempt. Save & Next stays on the current case until storage acknowledges success.

## D. Test Case Navigator

```text
Navigator                    [Search by ID, title or keyword    ]
[Status ▾] [Priority ▾] [Group by module/sheet ▾] [Reset]
Rule Configuration
  ▸ 001   Note Submitted trigger order              PASS
    003   Note Templates retained                   Unstarted
[Resume] [Next unexecuted] [Next failed]    2 selected in run
```

## E. Execution overview

```text
Overview · Run QA-1210               [Resume] [Export]
Selected 2  |  PASS 1  |  FAIL 0  |  Unstarted 1  |  Draft 0
Executed 50.0%   Pass rate 100.0%   Disposed 50.0%
[Module ▾]  Rule Configuration                       1 of 2 executed
[Show remaining statuses] [View attempt history]
```

## F. Workbook import

```text
Import workbook                                [Choose .xlsx]
Rules Note Submitted                  [Rule Configuration ▾]
8 valid  ·  1 excluded  ·  0 duplicate conflicts
[Map columns ▾]  [Review excluded source rows]
[✓ 001] trigger order        [✓ 003] templates retained
[Cancel]                                      [Start 2 cases →]
```

## G. Evidence manager

```text
Evidence · Case 003                         [Capture clean image]
EV-003-02 | Step 8 | 14:08 ICT    [Preview] [Caption] [⋯]
[Image preview]  [Review / redact]  Export readiness: Needs review
[Remove or replace…]                    [Export reviewed evidence]
```

## H. Settings

```text
Settings                                                     [×]
Layout         [Compact dock ▾]      [Clean mode shortcut]
Shortcuts      Capture Ctrl+Shift+7  [Open Chrome settings]
Evidence       [Confirm image review before export]
Accessibility  [Follow browser theme] [Reset preferences]
```

For behavior, responsive constraints and policy references, use the [UX specification](06-ui-ux-specification.md) and [functional requirements](05-functional-requirements.md).
