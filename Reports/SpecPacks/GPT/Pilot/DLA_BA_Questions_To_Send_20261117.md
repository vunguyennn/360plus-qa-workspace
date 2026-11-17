# Archive Device Log Records (Story 160252, PLUS-5011 R5.0) - questions for BA / Dev

DRAFT, not sent. Build observed: 5.0.0.1156 (QA, 2026-11-17). Please answer as `Q-###: <answer>`.

## Decisions needed
- **Q-001** Permission: for Devices > Archive = None, and Archive = Custom with Device Log Entries = No, must the user see no Archived entries and no Archive/Restore actions or selection checkboxes? Is there any difference between None and Custom/No? (bug 161980 comments report conflicting behavior)
- **Q-002** Is auto-switching Devices > Archive to All when Create or Delete is selected (bug 161639) an approved rule? Does it apply to Edit or other record types?
- **Q-003** Mobile snackbar text "[#] Device Log Entries Archived" differs from desktop toast "[#] device log entries archived." Intentional? Does mobile Restore have its own snackbar and text?
- **Q-004** Record Management audit: what are the approved Event Name, Event Description and Category/Module for Archive vs Restore? (build shows "Archive Device Log Entries" / "Restore Device Log Entries")
- **Q-005** Select All across several pages: current page or all filtered records? Count and header checkbox state after paging or when a new log arrives?
- **Q-006** Is there a maximum number of entries per bulk Archive/Restore? What is the Undo rule after the toast expires or the user navigates away?
- **Q-007** After clearing Date Range, which date scope must Excel export use?
- **Q-021** If Select All is pressed while the list is loading and a stale selection shows, what is the intended state (disable until loaded, or clear stale selection)?

## Build vs requirement (please re-verify; not filed as bugs)
- **Q-012** Task 160257 requires a Status column (Active/Archived) for users with Archive Records. It is missing on 5.0.0.1156. Intentional removal? If yes, please give a written requirement change.
- **Q-010** Requirement asks for a standard Archive icon on the Archive toast and Restore icon on the Restore toast. The build shows only the Undo icon. Is the action icon separate from Undo? Please share the Figma (task 160256).
