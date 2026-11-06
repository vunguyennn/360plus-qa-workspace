# Rule — Filter chips (360 Plus UI)

Verified 2026-10-22 on QA (Manage > Devices, Users, Map Elements; Broadcast Events, Collects, Dashboards, Audit Logs filter panels). DOM: `mat-chip-listbox[aria-multiselectable]`.

## Selection mode (per filter group)
- Group has exactly 2 chips -> SINGLE select (Shared & Forwarded, Assignment, Last Reported).
- Group has more than 2 chips -> MULTI select (Status, Collect Type, Category, Priority, Layout, Type).
- Exception: date-range preset groups (Today / Yesterday / Previous 30 Days / Date Range) are single select although they have 4 chips.
- A page that violates this = defect (report with group name, chip count, observed mode).

## Behavior to check
- Single: click chip selects it; click the other chip replaces it (never both); click the selected chip again clears it (back to no filter for the group).
- Multi: each click toggles only that chip; any subset is allowed, including none; none selected = no restriction for the group (not "show nothing").
- Every selection updates the list, the stat cards and the row count immediately, without reload.

## UI state
- Accent color: selected chips, header button and links use the user's accent color from Avatar > Theme Preferences (blue, purple, pink = default, orange, teal, black), not always pink. Check the color against the user's current theme, not a fixed value.
- Filter applied: header button "N filters applied" (singular "1 filter applied"), panel title "Filters (N)", "Clear All" link, group label shows "(n)" plus a "Clear" link, selected chips in the accent color with a check. N = total selected chips across groups.
- No filter: header button "Filter", panel title "Filters", no "Clear All", no group counts or "Clear", all chips grey.
- "Clear All" returns to the no-filter state, which is not the page default (Manage > Devices opens with 3 filters: Status Active, Inactive, Deleted; Clear All shows all 1532 rows).

Related: qa-core (UI claims need measured/observed proof).
