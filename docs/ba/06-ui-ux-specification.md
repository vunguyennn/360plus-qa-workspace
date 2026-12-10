# UI and UX specification

**PROPOSED** · Scope decisions in [09-open-questions](09-open-questions.md).

## Information architecture

| Entry | Default content | Secondary content |
|---|---|---|
| QA toolbar | Current suite, case ID/title, step and case counts, current action, Prev/Next | Navigator, Result, collapse/expand, Settings overflow |
| Execution | Current step, expected checkpoint, step counter, forward/back navigation | Full case, preconditions and test data, refs and notes |
| Result | Status, Actual Result, evidence count, save actions | More statuses, required reasons, bug reference, saved result/attempt details |
| Navigator | Search, status/priority filters, queue and current item | Grouping, next unexecuted/failed and retest |
| Overview | Outcome counts, execution progress, pass rate and disposition progress | Module/suite totals, attempts, export and resume |
| Chrome popup | Import, resume, open Navigator/Overview, display registered shortcuts | Connection or permission errors |
| Settings | Layout, shortcuts, evidence defaults | Reset layout/settings and show version. No deletion shortcut. |

## Layout alternatives

| Mode | Value | Cost and proposed use |
|---|---|---|
| Compact dock, preferred default | One row in the safe header slot; no focus transfer while operating the page. | Clip only secondary labels; preserve readable step access. Measure logo, clock, search and all interactive header controls before placement. |
| Expanded browser side panel | Full step/result, list and evidence with independent scrolling. | Browser allocation can change viewport width. Close or hide it for exact-size UI checks and screenshot capture. |
| Expanded inline panel | Fast to open and useful when browser panel is unavailable. | Obstruction risk. Restrict to a measured safe region or offer collapse before host interaction. |
| Floating panel | Movable during debugging. | Can cover important controls or break exact-layout measurements. Defer persistent drag in MVP. |
| Clean mode | Site rendered with its original header and viewport available. | QA controls move to keyboard or browser popup. Show a clear confirmation outside captured content. |

## Components and responsive rules

- **Toolbar:** Use a one-row layout. Keep case ID, step count and Next/Previous visible on wide screens. Give title/workbook elastic space and a full accessible label. Result and Navigator stay visible until collision forces the compact chip; collapse/expand and Settings sit in overflow on compact layouts.
- **Safe placement:** Require a collision-free rectangle. Maintain 8–12 px clearance next to detected host controls and honor the original row height. Use Smart Search's proven slot when full-width placement is unsafe. When the slot is unavailable, keep the Runner in the Chrome entry point. Native Search, host modal and browser/element fullscreen take precedence over the strip. Restore state after the host action ends.
- **Execution panel:** For each source step show action and any explicitly mapped checks. Label source-wide Expected Result as case-level. Full-case view expands in place, retains position, and shows metadata only when present. Requirement and bug refs are selectable text or allowlisted links, never executed as workbook-authored HTML.
- **Result:** Normal priority group: PASS, FAIL, NOT TESTED. Secondary statuses remain discoverable under More statuses if approved. Each choice uses a text label and an icon/selected state. The form changes labels and required fields based on verdict. Actual text wraps and can expand. Show "Copied from Expected Result" with an edit affordance. Save retains the case; Save & Next follows the agreed queue behavior. Show unsaved, saving, saved and save failed states. Keep capture errors and validation next to their controls.
- **Navigator:** Use stable order, a retained current-case marker and case ID/full title. Show text status and optional priority on each row. Use windowed rendering and keyboard traversal where performance testing warrants it.
- **Responsive proposal:** At ≥1200 CSS px, full safe dock. At 768–1199 px, compact header and condensed suite title. At <768 px or 200% zoom, collapse to a labeled chip or browser panel/toolbar action when needed. Collision rules override breakpoints. Avoid horizontal scrolling. Check RTL/localization before broadening supported environments.
- **Accessibility:** Use native inputs where practical, meaningful ARIA for custom choices, visible focus, and keyboard order from context to actions. Target at least 4.5:1 text and 3:1 focus/non-text contrast. Use live regions for save/capture feedback, visible error messages and disabled reasons. Escape closes the topmost Runner surface without swallowing site shortcuts. Return focus to invoking control. Aim for 40 px default hit areas and 44 px on coarse pointers.

## Proposed tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| Surface | `#FFFFFF` | `#142820` | Panel and controls |
| Text | `#172A25` | `#EAF5EF` | Body and labels |
| Muted text | `#405A50` | `#B6CEC2` | Metadata and secondary text |
| Action | `#07594C` | `#A5E7D0` | Primary action and focus outline |
| Error | `#912038` | `#FFB6C3` | Error label and icon, always with text |
| Font and spacing | system UI sans; 14 px base, 12 px metadata; 4/8/12/16 px spacing | Same | Typography and density |

Validate actual color pair contrast before sign-off. Keep Shadow DOM. Set font, line-height and colors on the **internal wrapper**, normalize native controls, and keep host resets from overriding inherited styles. Separate status semantics from theme tokens. Use one predictable render/focus path and verify mutation/resize behavior without modifying 360 Plus DOM or business behavior.
