# 360° Plus Interactive Dashboards — QA Knowledge

**Story:** 160260 — PLUS-4884 R5.0 > Dashboards > [Dashboard] > Interactive Dashboards  
**Reviewed:** 2026-10-21  
**Azure DevOps project:** 360 Aware Web Project  
**Source:** [Story 160260](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/160260)

## Purpose and confidence
This is a reusable feature reference, not a test report. It consolidates the story's updated direction, task decomposition, and linked issue inventory. The story has no Acceptance Criteria field populated; its description and dated comments plus the updated child tasks are the current sources. The story comment from Sep 2 explicitly says updated child tasks supersede older V5.0 prototype concepts.

The complete relation list showed **33 child tasks and 235 child bugs**: 13 Active, 7 Resolved, and 215 Closed bugs. I read the story, its 8 comments, the full titles/statuses for all linked cards, and detailed requirement sections for tasks 160261, 161469, 161470, 161472, and 161473. I examined repro/actual/expected text for selected current bugs 163207, 163036, and 163266. I have not read the full description/history of every one of the 33 tasks or 235 bugs; use the item index and links below to load relevant work items when a future task needs their full record. Do not interpret this index as a full audit of all ticket comments or evidence.

Some bug descriptions contain credential-like strings. Those strings are intentionally omitted from this file and must not be copied into QA notes, reports, or tickets. No credentials were used.

## Current product direction (V5.0)

- An Interactive Dashboard is a new dashboard type. Existing dashboards keep their current behavior and do not become interactive automatically.
- The shared dashboard controls are available only when a widget on the dashboard supports them. There is one shared selection per control; compatible widgets consume it automatically. Creators do not manually connect controls to widgets.
- Current supported widget types: **Device Tracker, History, Collects, Camera Stream, Command & Control, Controller, Alerts**.
- Current confirmed panel-style dashboard filter: **Collect Type**. A separate Filters panel, filter count, and Reset/Clear filters action are not part of V5.0.
- **Removed/deferred from V5.0:** Device Status, Alert State, Device Type, KPI Summary. Do not test these as current acceptance scope absent a newer requirement.
- No per-widget Fixed / Follow Filters / Local Override controls. No Camera Scope control. Command Device is not a shared filter.
- Older requirements or mockups may conflict with later tasks. Prefer the latest task and the Sep 2 story direction; report unresolved conflicts instead of inferring behavior.

## Functional requirements and test anchors

### Dashboard creation, edit, preview and layout
- Interactive Dashboard creation/editing is distinct from legacy dashboards.
- Editing offers **Auto Fit**, **Resize Manually**, and **New Row Layout**. Auto Fit places/sizes supported widgets and has no manual resize handles. Manual mode supports move/resize within supported bounds. New Row Layout applies to new rows and must not silently re-layout existing rows.
- Layout is a 12-column canvas that expands vertically. Widgets can be added, moved, resized, duplicated, configured, or removed. Supported min/default/max dimensions are defined by widget/layout tasks; do not invent exact values.
- Widget picker offers the seven supported types with icon, name, and Add action. Optional widget settings must not block continued dashboard editing.
- While editing, widget overflow includes Customize Toolbar, Widget Settings, Duplicate Widget, Remove Widget. Preview and saved view hide editing controls, picker, resize handles, and settings while preserving applicable shared controls and runtime actions.
- Header order is **View, Scope, Time, Locations, Collect Type**, omitting unsupported controls. Favorite toggle reuses existing Favorites behavior. Saved Views restore supported dashboard state without creating another dashboard.

### Shared control availability and Scope
- Scope is one searchable hierarchical control for accessible entities. Depending on workspace/dashboard context, the path is **Site → Subsite** or **Team → Project → Devices**. Use workspace terminology and permissions; do not assume every path or label is available to every user.
- Scope selection applies to compatible widgets. Summary should represent the current selection. Preserve user permissions and Project context.
- Scope appears only if at least one widget supports it; it is shared across compatible widgets. When a widget is removed, keep control state if another compatible widget remains; update availability as the widget set changes.
- A newly added compatible widget uses the current shared selection. Existing dashboards do not acquire new controls solely because their widgets are compatible.

### Time
- Time appears only if a compatible widget is present; default is **Last 30 Minutes**, unless a Saved View/defined state restores another selection.
- V5 options/order: **Last 30 Minutes, Last 1 Hour, Last 4 Hours, Last 12 Hours, Last 24 Hours, Today, Yesterday, Last 7 Days, Custom**. **Live is excluded.**
- Relative ranges roll forward to current time. Today and Yesterday use workspace calendar/timezone semantics. Custom requires start and end; start must be earlier than end and neither may be in the future. Apply only after validation; use established workspace date/time formatting and range limits.
- Changing Time updates compatible widgets. Saved Views preserve relative choices as relative and Custom as fixed start/end values. Device Tracker is intentionally not Time-filtered and remains current/latest-known positions.
- Rolling ranges must remain current automatically. Existing platform behavior should be reused. A Sep 4 comment discusses throttled/batched History refresh rather than flicker; exact cadence was not finalized in the records reviewed. Do not assert a 30s/60s polling requirement without confirmation.

### Collect Type
- Display one shared single-select Collect Type when at least one compatible Collects widget exists; hide it when none remain.
- Options/order: **All collects** (default), **Video**, **Audio**, **Image**. “Image” is the approved term, not “Photo.”
- Selection updates every compatible Collects widget and leaves incompatible widgets unchanged. New compatible widgets use the current selection. Saved Views preserve the selection.
- If all compatible widgets are removed, remove the control and clear its current session choice; if it becomes available again, use its defined default unless saved state restores another value.

### Widget-specific scope
- **Device Tracker:** current/latest-known positions; reacts to Scope, not Time.
- **History:** existing History experience; applies compatible Scope, Time and Locations. Shared selection updates must not let stale responses overwrite newer selections. A story comment notes avoiding reload on every incoming location event to prevent flicker with many devices; use existing platform behavior.
- **Collects:** reacts to Scope, Time/Locations as applicable and shared Collect Type. Existing automatic update behavior is to be preserved.
- **Camera Stream:** applicable camera devices from Scope; multi-device presentation stays within one widget (horizontal scrolling), not a separate widget per selected device.
- **Command & Control:** applicable command-capable devices from Scope; respect command availability and permissions. Multiple applicable devices remain in one widget with horizontal scrolling.
- **Controller:** reuses existing map/device-card experience; applicable Display Attributes and Map Controls use toolbar/Customize Toolbar where practical. Retain map-layer and presentation settings after save/reopen.
- **Alerts:** follows its widget task and shared controls it supports; preserve existing automatic update behavior.
- Widgets update independently with their own loading, empty/no-results, and error states. A failure in one widget should not block other widgets. Most recent selections own displayed results.

### Access and assignment
- A dashboard may be reused across applicable Projects through Access & Project Assignment while respecting project context and user permissions.
- Assigned/global dashboards and restricted roles must not reveal edit/delete or command actions the user lacks permission for. Validate assignment hierarchy (teams/projects/sites/subsites) against the current access model.

## Shared-filter change propagation (“broadcast event”) — documented behavior

**Source tasks reviewed for this flow:** [161469 PLUS-5698 Dashboard Filter Framework](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161469), [161470 PLUS-5699 Filter Availability by Widget](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161470), [161474 PLUS-5704 Widget & Filter Compatibility](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161474), [161472 PLUS-5701 Time Context Filter](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161472), [161473 PLUS-5702 Collect Type Filter](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161473), [161476 PLUS-5706 History Shared Filter Behavior](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161476), and [161477 PLUS-5707 Collects Shared Filter Behavior](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161477).

### Flow contract

The requirements describe the functional propagation contract, but **do not specify a technical event name, event-bus/library, payload schema, or exact dispatch function**. “Broadcast” below is shorthand for the documented shared-control fan-out, not a confirmed implementation detail.

1. **Initialize dashboard state.** On a normal open, use the dashboard's defined defaults; a supported Saved View may restore Scope, Time, and Collect Type. Locations has its own task-defined state. In Edit, retain a selected value if the last compatible widget is temporarily removed; restore that value if a compatible widget is added again in the same edit session.
2. **Recompute control availability from the widget set.** Each shared control is visible only while at least one present widget supports it. Add/duplicate/remove can change availability. Move/resize/rename does not. Existing non-interactive dashboards do not gain these controls automatically.
3. **On a user selection change, update that one shared value.** Keep other active control values intact; the framework says compatible active controls apply together, rather than one selection replacing another. Use the latest selection state as the source of truth.
4. **Resolve recipients by the compatibility matrix.** Fan the current applicable selection context to every compatible widget instance, including multiple copies; do not require manual wiring or per-widget Follow/Fixed/Local Override. Incompatible widgets ignore that control.
5. **Each recipient applies only its supported constraints and refreshes independently.** Keep each widget visible and show its own loading, no-results, or error state. A failure in one widget must not stop the others. A response started for an older selection must not replace results for a newer selection.
6. **Render results using the widget's existing presentation.** A view switch should not change the filtered dataset. Standalone and legacy dashboard behavior remains unchanged.

### Compatibility / recipient map

| Shared control | Compatible widgets | Notes |
|---|---|---|
| Scope | Device Tracker, History, Collects, Camera Stream, Command & Control, Controller | Filters to supported/accessible devices. Controller and Device Tracker remain current/latest-known and are not Time-filtered. C&C must also honor command capability and permissions. |
| Time | History, Collects, Alerts | Time-compatible widgets may show the selected range in the approved header. Device Tracker and Controller ignore Time. Relative ranges roll; Collects adds newly received records still within range. |
| Collect Type | Collects | All collects / Video / Audio / Image; no per-widget duplicate control. |
| Locations | History | History is the only compatible widget in the reviewed matrix. |

For **History**, shared Scope replaces in-widget Device Select and shared Time replaces in-widget Date Range/Time; retained History-specific filters may further narrow the shared result if supported. List, Map, and Split must use the same filtered dataset. For **Collects**, results require the selected devices plus current Time and Collect Type; if Scope selects no devices, show no collects and prompt the user to select devices. Time alone must not broaden results to all devices.

### What QA can assert vs. what remains unknown

- Assert observable fan-out, recipient compatibility, independent widget states, selection retention, combined filters, and latest-selection wins.
- Do **not** assert an internal event name, exact event payload, synchronous/asynchronous transport, batching/debounce interval, or implementation architecture from these requirements alone.
- History's time-refresh cadence was not finalized in the story discussion. Avoid treating proposed 30/60-second intervals as acceptance criteria.
- Related regression signal: task 161476 links bug 163099 (History Split says “No Results Found” while List has data); shared fan-out must preserve one dataset across views. Task 161470 links bug 163201 (Collect Type placement/order when History is added before Collects); verify controls are ordered/available by current widgets, independently of insertion order.

**Review note:** Detailed task bodies reviewed in this follow-up: 161469, 161470, 161474, 161476, and 161477. Tasks 161472 and 161473 were previously reviewed in detail. This is requirement tracing, not source-code tracing or a runtime test.
## Linked task catalogue (33)
Status is a snapshot from the story's Related Work cards as of review time. `Not shown` means the card did not expose a readable status in the loaded list. IDs are the authoritative lookup keys.

| ID | Task | Card state |
|---:|---|---|
| 160261 | PLUS-5263 Mockup Refinement | Active |
| 161469 | PLUS-5698 Dashboard Filter Framework | Closed |
| 161470 | PLUS-5699 Filter Availability by Widget | Closed |
| 161471 | PLUS-5700 Dashboard Scope – Teams, Projects & Devices | Resolved |
| 161472 | PLUS-5701 Time Context Filter | Closed |
| 161473 | PLUS-5702 Collect Type Filter | Closed |
| 161474 | PLUS-5704 Widget & Filter Compatibility | Closed |
| 161475 | PLUS-5705 Device Tracker Shared Filter Behavior | Resolved |
| 161476 | PLUS-5706 History Shared Filter Behavior | Closed |
| 161477 | PLUS-5707 Collects Shared Filter Behavior | Closed |
| 161599 | PLUS-5733 Camera Stream Shared Filter Behavior | Closed |
| 161467 | PLUS-5736 Dashboard Layout & Widget Actions | Closed |
| 161468 | PLUS-5740 Widget Selection & Configuration | Closed |
| 161466 | PLUS-5741 New Dashboard | Closed |
| 161862 | PLUS-5741 New Dashboard - BE | Closed |
| 161478 | PLUS-5743 Saved Views | Resolved |
| 161863 | PLUS-5743 Saved Views - BE | Resolved |
| 161596 | PLUS-5774 Alert State Filter (removed/deferred by updated story direction) | Not shown |
| 161597 | PLUS-5775 Device Status Filter (removed/deferred by updated story direction) | Not shown |
| 161598 | PLUS-5776 Device Type Filter (removed/deferred by updated story direction) | Not shown |
| 161600 | PLUS-5777 Command & Control Dashboard Behavior | Resolved |
| 161672 | PLUS-5778 Alerts Widget & Filter Behavior | Closed |
| 161682 | PLUS-5795 Controller Widget Behavior | Resolved |
| 161683 | PLUS-5803 Access & Assignment | Resolved |
| 162431 | PLUS-6044 Locations Filter | Closed |
| 162432 | PLUS-6044 Locations Filter - BE | Closed |
| 163040 | PLUS-6187 Camera Stream — Center “Access Denied” in restricted camera panels | Resolved |
| 163041 | PLUS-6188 Camera Stream — Update empty-state icon and messaging | Closed |
| 163182 | PLUS-6209 Mobile Responsive Behavior & Feasibility Review | Resolved |
| 163178 | PLUS-6210 Edit Canvas & New Row Layout Refinement | Resolved |
| 163175 | PLUS-6211 Widget Availability by Supported Layout Width | Resolved |
| 163179 | PLUS-6212 Auto Fit Behavior After Widget Removal | Resolved |
| 163177 | PLUS-6213 Widget Picker Typography & Spacing Refinement | Resolved |

## Linked bug inventory
The relation list contained 235 bugs: **13 Active, 7 Resolved, 215 Closed**. These are historical/current ticket-state snapshots, not proof of current production behavior. Recheck ADO before testing; the 215 Closed titles were indexed from story links but their full repro/history was not read in this pass.

### Active (13) — check current status before any related test
| ID | Title / known symptom |
|---:|---|
| 163207 | Controller widgets do not retain their individual display modes after reload; comment confirms still occurring in build 5.0.0.880. |
| 163036 | History map displays devices outside search results after changing Location filter. |
| 163266 | Background color differs between Interactive and Non-Interactive sections in Create Dashboard Step 2. |
| 163262 | Dashboard Edit > Assigned Access does not display available Teams and Projects. |
| 163261 | Interactive Dashboard layout/widget picker styling broken in Dark Mode. |
| 163267 | Editing assigned Dashboard redirects to User Details and errors for custom role without Delete permission. |
| 163265 | Selecting All Projects in Edit Dashboard > Assigned Access then saving returns 400. |
| 163259 | Assigned Interactive Dashboard appears multiple times under Home > Recent Dashboards and does not open. |
| 163252 | Command & Control displays devices without Command permission. |
| 163251 | Command & Control does not persist selected view after save. |
| 163249 | Command & Control displays devices without available commands. |
| 163180 | Edit Mode layout/editing do not recover correctly after switching breakpoints. |
| 163216 | Collect Type selection resets when the last Collects widget is removed and re-added in the same edit session. |

### Resolved (7) — historical; retest only when requested and after verifying current state
| ID | Title |
|---:|---|
| 163005 | Interactive Dashboard assignment: add/remove users based on Subsite/Project access. |
| 163208 | Hide Delete for Login Role users without Dashboard Edit permission. |
| 163245 | Alert widget loading indicator missing in Light Mode when changing filters. |
| 163226 | Dashboard List Delete visible for custom role without Delete permission on global dashboards. |
| 163209 | Dashboard List Edit/Delete visible for viewer role on global Interactive Dashboards. |
| 163227 | Collect and Device Tracker widgets show blank content for custom role. |
| 162985 | Alerts widget Info/Action tabs overlap displayed date range. |

### Closed issue families (215)
Closed tickets cluster around early V5/prototype and refinement work: dashboard create/edit and assignment; permission visibility; Scope/search/tree/count and Saved View restoration; shared filters/time ranges; widget picker, sizing, layout, fullscreen/split presentation and dark mode; Device Tracker/History map, filters, pagination, search, export and empty states; Collects/Camera Stream loading, names and multi-camera display; Controller map/toolbar/collect behavior; Alerts filtering, display and export. These tickets are not active bugs; consult individual records only when the same scenario is in scope or when a regression is suspected.

## QA use and guardrails
- Before testing, re-open the relevant task(s), latest discussion/closure notes and current bug states. The story’s state is Active; task/build/status snapshots can change.
- Test only applicable current V5 requirements. Avoid treating removed filter concepts or old prototype behaviors as defects.
- For each planned scenario, map control availability, compatibility, saved-state behavior, permissions, widget response, empty/loading/error state, and legacy-dashboard isolation to a task/AC.
- Check the 13 Active bug IDs above first. Skip only exact active-bug scenarios when the QA workflow requires it; keep unrelated regression coverage.
- Do not copy credentials or secret-like values found in ticket descriptions. Omit them from knowledge, evidence captions, reports and bug links. Prefer ticket ID as the reference.
- No testing was performed as part of this knowledge initialization.
