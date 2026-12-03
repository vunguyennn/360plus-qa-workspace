# Settings > Customize > Recipient Lists: QA notes

Source: Spec Pack `Reports\SpecPacks\Recipient_Lists_SpecPack.md` (story 162082; tasks 162083, 162084, 162085; API task 162821). SOURCE label for every line below: OBSERVED, build 5.0.0.1250, QA, 2026-12-01 unless stated. Observed is not BA-approved (open questions Q1-Q16 in the pack).

## Rules and behaviour (OBSERVED)
- List: search by Name only (case-insensitive, trimmed; "%" returns all), Created date filter (yyyy/MM/dd, not remembered), server-side sort per column (asc/desc only, remembered per user), page sizes 5-250, row click opens Edit, one selected row shows Edit/Copy/Deactivate/Delete, two rows show nothing.
- Dialog New/Edit: Info (Name*, Description) then Recipients (User or AD Group, Security Role, Smartphone, Mobile Number, Email, Include all users/smartphones). Duplicate name helper "The Recipient List Name is already in use." (case-insensitive). Name of spaces passes Next; Save of a 501-char name or a spaces-only name returns HTTP 400 and the dialog closes with no message (Q2).
- Include all workspace users/smartphones add one "All Workspace ..." row (Count 242/315 on QA), disable the pickers, keep individually selected rows.
- Copy keeps status (Inactive stays Inactive) and opens a dialog titled "New Recipient List"; Deactivate/Activate confirm text has no list name.
- Delete is allowed while a Broadcast Template uses the list; the Template then shows "Unknown Recipient List", Count 0 (Q1). SUPERSEDED 2026-12-02 as the expected result by CLAR-004 (QA owner): a deleted list must be removed from the Template and from the Draft; the dangling row is a defect, bug ADO 164165 (Draft re-checked on 5.0.0.1250 on 2026-12-02, Template observed 2026-12-01). Scheduled event: still open (Q-034 of TC-RECIP).
- Template and Event show a list as one "Recipient List" row with Count; the Template follows the list live (Count 1 -> 2 after the list gained an email). Inactive lists are not offered in the picker.
- Audit Logs > Record Management logs View Page for the screen but no Create/Edit/Delete Record for Recipient Lists (Broadcast Template create/delete are logged) (Q4).

## DIFFERS
- SUPERSEDED 2026-12-01 by Spec Pack Recipient Lists B36: `Reports\Broadcast_Templates_Clarification_Probe_20261117.md` Q-017.2 (build 1160) said a Template keeps a snapshot of the list members and does not follow later edits. On build 1250 the Template follows the list live and shows "Unknown Recipient List" after the list is deleted. Needs BA confirmation (Q9).

## Not probed
Export file content (needs download approval), role/permission behaviour (needs a restricted account), REST API (ADO 162821 doc only), Event Draft/Details/History using a list.

## Round 2 additions (OBSERVED 5.0.0.1250, QA + blank workspace, 2026-12-01)
- Event Draft follows the list live (Count 4 -> 3 after a smartphone was removed from the list); after the list is deleted the Draft shows "Unknown Recipient List" 0, Review says "All 0 recipients will receive", and the Send or Schedule step still offers "Send Broadcast Now" (not clicked) (Q18). The Draft row in the Event list shows Recipients 0.
- Edit: Name and Description save; renaming to another list's name is blocked, keeping the own name is allowed. Copy suffix: "Copy of X (1)", copy of copy "Copy of Copy of X (1) (1)", copy of X again "(2)".
- Two smartphones plus user plus email save without error (bug 162356 path). Smartphone "A50 Protect (FB)" shows an empty Count.
- Blank workspace (factory): empty state "No recipient lists / New Recipient List", Search and Export disabled, page size 10, no sort, Include all off, Role picker 5 options, Smartphone 0, All Workspace Users Count 1; Created and the date filter use the workspace format (MM/dd/yyyy there, yyyy/MM/dd on QA). After saving, the "All Workspace Smartphones" row is labelled "All Devices" on reopen or copy (Q17).
- Favorites bar, Smart Search > Show Favorites and Home > Recently Visited all show "Recipient Lists" (bug 162275 path fixed); sub-path text omits "Customize".

## Round 3 additions (OBSERVED 5.0.0.1250, QA, 2026-12-01)
- Name limit: 500 characters saves, 501 returns HTTP 400 with no message. Renaming a list used by a Template updates the name in the Template; Deactivating it changes nothing in the Template or its Review (Q23).
- Template row for an "All Devices 315" list shows Count 1725 while Review says Total Selected 315 (Q22).
- Security Role picker lists 20 roles and does not load more on scroll; typing searches the rest (fuzzy). User or AD Group picker: 32 users with empty query, typing "group" finds AD Groups; AD Group "AD Group 10" Count 3, Contact becomes a GUID after save and reopen (Q24).

## Round 4 additions (OBSERVED 5.0.0.1250, QA, 2026-12-01; user allowed sends and downloads)
- Export (Excel, CSV, JSON): row counts equal the UI for default, search and Created filter; not limited to the page size; order follows the grid sort; Date Range prints the Created filter ("2026/10/19 12:00 AM - 2026/10/19 11:59 PM") or stays empty. Excel with Include Header On has the merged header block (Custom Text, Workspace Name, Report/List Name "Recipient List Template", Date Range, Export Date/Time); Off = headings in row 1. CSV is UTF-16 LE with no header block; JSON is a clean array. Excel and CSV turn double quotes in Name/Description into single quotes (JSON keeps them) and Created carries a trailing space (Q25).
- Send Now through a list to one recipient: Review Total 1; the Event stores the expanded recipient (no list row, unaffected when the list is deleted afterwards); Follow-up offers only "All original recipients".
- A Scheduled Event whose list was deleted still fires on time, shows "Event Sent ... 0 of 0" and reaches nobody, no error (Q27). Cancel Broadcast defaults to "Send Follow-up" (choose "No Follow-up"); Canceled events cannot be deleted.
- Audit Logs > Record Management logs Create Record for Broadcast Events and Edit Record for Settings Reports, not for Recipient Lists.

## Round 5: QA-owner decisions, bugs and test-case suite (2026-12-02 to 2026-12-03; build 5.0.0.1250)
SOURCE: workbook `Reports\SpecPacks\RECIP_Claude\Recipient_Lists_Test_Cases_RECIP_updated.xlsx` (159 cases, TC-RECIP-001..159), questions `RECIP_Open_Questions_and_Coverage.md`, review `RECIP_TC_Review_20261203.md`. Status per line: APPROVED-BY-QA-OWNER (chat decision or bug text) or OBSERVED. Bug states as of 2026-12-03, re-read ADO before acting.
- APPROVED, access (CLAR-001, QA lead 2026-12-02): only a workspace administrator can enter Workspace Settings. The screen a non-administrator sees is NOT stated (Q-014, TC-RECIP-134).
- APPROVED, delete (CLAR-004, 2026-12-02): a list used by a Draft or Template can be deleted, with no in-use warning, and is removed from that Draft or Template (no "Unknown Recipient List", no Count 0 row). Build 1250 keeps the dangling row: bug 164165 (New). Scheduled event not answered (Q-034).
- APPROVED, deactivate (bug 164176, filed 2026-12-03, Found In 5.0.0.1250, New): a deactivated list must be removed automatically from Step 2 Recipients of the associated Broadcast Events and Broadcast Event Templates. Build 1250 keeps the row (Count 2, Review Total Selected 2). Scheduled, Active, sent events and Activate-again are not covered by the bug text (Q-035). Cases TC-RECIP-106 (Template) and 159 (Draft), both expect FAIL.
- APPROVED, Count (bug 164166, 2026-12-03): the Template row Count must equal the list's smartphone count and the Review total (1725 vs 315 observed for an "All Devices" list); the bug also names the Event wizard (not probed; TC-RECIP-158).
- APPROVED, selection text (CLAR-003, 2026-12-02): "N selected" must equal the number of ticked rows; "12 selected" with 10 ticked rows is a bug; Remove selected removes only the ticked rows (QA owner filed the bug, ADO id not recorded).
- APPROVED, Draft Recipients cell (CLAR-005, 2026-12-03): a Draft that was not sent shows the recipient total alone, not 0 and not "0 of 2"; "x of y" is for sent events. Build 1250 reads 0.
- APPROVED, list grid (CLAR-006, 2026-12-03): search, Created filter or sort change returns the grid to page 1; the same email or user added twice is merged into one row.
- OBSERVED, copy (Q-006): copy dialog title "New Recipient List", Cancel creates nothing, copy of an Inactive list is Inactive. Search "%" keeps all rows, Description-only text finds none. A range picked in the calendar includes the end day.
- OWNER-EDITED, not yet closed in the question file (workbook edits 2026-12-03, RV-002 of the review): Expected made definite for TC-RECIP-092 (Draft follows the list live), 093, 101 (Scheduled event with a deleted list: "Event Sent" 0 of 0 without error), 116 and 117 (export quotes and Created cell), 123 (Audit Logs record create, edit, delete of a list), 130 (export while a column is hidden), 133, 135, 141 (selection cleared by page, page size, sort or filter change), 134, 154. Treat as the owner's intent but confirm 101, 116, 123, 130, 134 before use; their Note fields still say Need Verification.

## DIFFERS (Round 5)
- SUPERSEDED 2026-12-03 by bug 164176: Round 3 line "Deactivating it changes nothing in the Template or its Review (Q23)" is the observed build behaviour, not the expected one; the expected result is that the list is removed.
- SUPERSEDED 2026-12-03 by bug 164166: Round 3 line "Count 1725 while Review says 315 (Q22)" is a defect, not a design.
