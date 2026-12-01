# Settings > Customize > Recipient Lists: QA notes

Source: Spec Pack `Reports\SpecPacks\Recipient_Lists_SpecPack.md` (story 162082; tasks 162083, 162084, 162085; API task 162821). SOURCE label for every line below: OBSERVED, build 5.0.0.1250, QA, 2026-12-01 unless stated. Observed is not BA-approved (open questions Q1-Q16 in the pack).

## Rules and behaviour (OBSERVED)
- List: search by Name only (case-insensitive, trimmed; "%" returns all), Created date filter (yyyy/MM/dd, not remembered), server-side sort per column (asc/desc only, remembered per user), page sizes 5-250, row click opens Edit, one selected row shows Edit/Copy/Deactivate/Delete, two rows show nothing.
- Dialog New/Edit: Info (Name*, Description) then Recipients (User or AD Group, Security Role, Smartphone, Mobile Number, Email, Include all users/smartphones). Duplicate name helper "The Recipient List Name is already in use." (case-insensitive). Name of spaces passes Next; Save of a 501-char name or a spaces-only name returns HTTP 400 and the dialog closes with no message (Q2).
- Include all workspace users/smartphones add one "All Workspace ..." row (Count 242/315 on QA), disable the pickers, keep individually selected rows.
- Copy keeps status (Inactive stays Inactive) and opens a dialog titled "New Recipient List"; Deactivate/Activate confirm text has no list name.
- Delete is allowed while a Broadcast Template uses the list; the Template then shows "Unknown Recipient List", Count 0 (Q1).
- Template and Event show a list as one "Recipient List" row with Count; the Template follows the list live (Count 1 -> 2 after the list gained an email). Inactive lists are not offered in the picker.
- Audit Logs > Record Management logs View Page for the screen but no Create/Edit/Delete Record for Recipient Lists (Broadcast Template create/delete are logged) (Q4).

## DIFFERS
- SUPERSEDED 2026-12-01 by Spec Pack Recipient Lists B36: `Reports\Broadcast_Templates_Clarification_Probe_20261117.md` Q-017.2 (build 1160) said a Template keeps a snapshot of the list members and does not follow later edits. On build 1250 the Template follows the list live and shows "Unknown Recipient List" after the list is deleted. Needs BA confirmation (Q9).

## Not probed
Export file content (needs download approval), role/permission behaviour (needs a restricted account), REST API (ADO 162821 doc only), Event Draft/Details/History using a list.
