---
trigger: always_on
description: Rule — Filter chips (summary; always on)
---

# Rule — Filter chips (summary; always on)

Before testing or judging any filter panel, read `knowledge\UI_Filter_Chips.md` (verified rules, UI states, exceptions, page defaults).
- Group with exactly 2 chips = single select; more than 2 = multi select; exception: date-range preset groups are single select. A page violating this is a defect (report group, chip count, observed mode).
- Every selection updates list, stat cards and row count immediately; chip/button colour follows the user's theme colour, not a fixed pink.
