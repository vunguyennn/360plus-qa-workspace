# TC-RECIP: Open Questions, Not covered and counts

Spec Pack: Recipient_Lists_SpecPack.md (build 5.0.0.1250, 2026-12-01) | ID prefix: TC-RECIP- | Workbook: Recipient_Lists_Test_Cases_RECIP.xlsx (one sheet "Test Cases", 158 cases, 23 group rows, validator 39/39 PASS) | Execution: Not Run.
Q numbers equal the Spec Pack Q table. Every Q is OPEN: the pack has observed values (build 1250) but no BA answer, so each affected case keeps `NEEDS CLARIFICATION` and ends its Note with `NEED VERIFICATION: do not treat as confirmed bug.`

## Open Questions

| Q | Question | Affected cases | Status |
|---|---|---|---|
| Q-001 | May a list used by a Template or Event be deleted, and what then happens to the Template/Draft ("Unknown Recipient List", 0)? | 084, 093, 101 | ANSWERED-CLAR-004 (QA owner 2026-12-02): the delete is allowed; the deleted list is removed from the Draft or Template that selected it, with no "Unknown Recipient List" row. TC-RECIP-084 now definite and 093 assertion 1 definite; both FAIL on build 5.0.0.1250 (bug ADO 164165 filed 2026-12-02: Draft re-checked that day, Template observed 2026-12-01). The Scheduled event of 101 is not covered by the answer (Q-034) |
| Q-002 | A Save the server rejects (HTTP 400) closes the dialog with no message: expected error handling? | 035 | OPEN (bug ADO 164154 filed 2026-12-01) |
| Q-003 | Name made of spaces; Description maximum length: intended rules? | 032, 036 | OPEN |
| Q-004 | Must Create, Edit and Delete of a Recipient List be written to Audit Logs? | 123 | OPEN (observed: not recorded; bug ADO 164155 filed 2026-12-01) |
| Q-005 | Should the Deactivate/Activate confirmation name the list? | 081 | OPEN |
| Q-006 | Copy: dialog title, status of the copy (Inactive kept), "draft", suffix (1)/(2)/(1) (1), persisted only on Save? | 073, 075, 076, 077 | ANSWERED-OBS (2026-12-02, build 5.0.0.1250, probe list AI_QA_TEST_RL_CPY-004: dialog title "New Recipient List"; Cancel creates nothing; the copy of an Inactive list is Inactive; names "(1)", "(2)", "Copy of Copy of ... (1) (1)"; TC-RECIP-076 and 077 now definite) |
| Q-007 | Meaning of Count for a Security Role row (0 for a role without users; Contact empty after reopen)? | 044 | PARTLY ANSWERED-OBS (2026-12-02, build 1250, probe list AI_QA_TEST_RL_CRT-004: before Save the role row reads Contact "Vu Chat Role", Count 0; TC-RECIP-044 assertion 1 definite). OPEN: empty Contact after reopen, and Count of a role that has users was not compared with a user count |
| Q-008 | Order of the rows in the recipients table after reopen? | 060 | OPEN |
| Q-009 | Do Template and Draft follow the list live or keep a snapshot (build 1160 snapshot, build 1250 live)? | 092, 104 | OPEN (re-observed 2026-12-02, build 5.0.0.1250, Template AI_QA_TEST_RL_TPL with list AI_QA_TEST_RL_TPL-003: after one more Email was added to the list the Template row reads Count 2 and Review reads Total Selected 2, i.e. it follows the list live; the Draft AI_QA_TEST_RL_EVT behaved the same: list with 2 Emails gave Review Total Selected 2, after a third Email the reopened Draft read Count 3 and Total Selected 3; kept NEEDS CLARIFICATION because a live follow can change the audience nobody reviewed) |
| Q-011 | Search text "%": ignored or wildcard? Should Description be searchable? | 014 | ANSWERED-OBS (2026-12-02, build 5.0.0.1250: "%" leaves all 30 lists; a Description-only word such as "Loyalty" returns 0 rows, so search is by Name, already covered by the Description-search case; TC-RECIP-014 now definite) |
| Q-012 | Default sort and a way to return to "no sort" (the sort is remembered per user)? | 017 | OPEN |
| Q-013 | Security Role picker lists 20 roles without lazy loading: intended? | 051 | OPEN |
| Q-015 | Recently Visited sub-path omits "Customize": intended? | 087 | OPEN |
| Q-016 | Does the mobile "Warning - Invalid mobile number." block adding; valid formats per country? | 050 | OPEN |
| Q-017 | Row label "All Workspace Smartphones" becomes "All Devices" after Save and reopen/copy: which is right? | 064 | OPEN |
| Q-018 | A Draft whose list was deleted still reaches "Send Broadcast Now" with "All 0 recipients": should sending be blocked? | 093 | OPEN (2026-12-02: the reopened Draft reads "All 0 recipients will receive this broadcast" with Next enabled; the Send step was not opened, nothing sent) |
| Q-019 | Recipients cell of a Draft row shows 0 while Review shows the real total: intended? | 094 | ANSWERED-CLAR-005 (QA owner 2026-12-03, workbook edit): a Draft that was not sent shows the recipient total alone (2 here), not 0 and not "0 of 2"; the "x of y" format (for example "1 of 8": responses of recipients sent) is for sent events. TC-RECIP-094 now definite; build 5.0.0.1250 reads 0 (re-observed 2026-12-02), so it is expected to FAIL when run |
| Q-020 | Created column and Created filter follow the workspace date format; typed 12/01/2026 was read as 2012/01/20: intended input format? | 021, 062 | PARTLY ANSWERED-OBS (2026-12-02, build 5.0.0.1250: a range picked in the calendar shows yyyy/MM/dd and 1 Dec 2026 to 1 Dec 2026 returns 1 of 1, end day included; TC-RECIP-021 assertions 1-2 definite). The typed-date input is still OPEN: typing could not be repeated reliably and 12/01/2026 was earlier read as 2012/01/20 |
| Q-021 | Count cell empty for the smartphone "A50 Protect (FB)": data or display issue? | 046 | OPEN |
| Q-022 | Template list row Count 1725 vs Review 315 for an "All Devices" list: what does the row Count mean? | 109, 158 | ANSWERED-bug 164166 (QA owner 2026-12-03): the Template row Count must equal the list's smartphone count and the Review total (1725 vs 315 observed on 5.0.0.1250; the bug also names the Event wizard). TC-RECIP-109 and the new Event case TC-RECIP-158 now definite |
| Q-023 | An Inactive list already inside a Template or Draft: still counted and sent? | 106, 159 | ANSWERED-bug 164176 (QA owner 2026-12-03): a deactivated list must be removed automatically from Step 2 Recipients of the associated Broadcast Events and Templates (observed 2026-12-02 on 5.0.0.1250: the Template keeps the row, Count 2, Review Total Selected 2). TC-RECIP-106 definite; new Draft case TC-RECIP-159. Expect FAIL until the bug is fixed |
| Q-024 | Contact of an AD Group row becomes a GUID after reopen: intended? | 065 | PARTLY ANSWERED-OBS (2026-12-02, build 1250: before Save Contact "AD Group 10", Count 3; after reopen Count still 3 and Contact is a GUID; TC-RECIP-065 assertions 1-2 definite). OPEN: which Contact form is intended |
| Q-025 | Excel/CSV change " to ' in Name/Description; Created is text with a trailing space; CSV is UTF-16 without header block: intended? | 113, 116, 117 | OPEN |
| Q-026 | A sent event stores its recipients expanded (no list reference); meaning of "0 of 1" in the list vs "1 of 1" in History? | 097, 098 | OPEN (asserted only as observed) |
| Q-027 | A Scheduled event whose list was deleted still fires and reports "Event Sent 0 of 0": should it fail or warn? | 101 | OPEN |
| Q-028 | Column choice is remembered per user after reload but Export still has all 4 columns: intended? | 129, 130 | OPEN |
| Q-029 | Selection is cleared on a page change, a page size change, a sort and a filter change (grid and recipients table): intended, and is multi-page selection needed? | 133, 135, 141 | OPEN |
| Q-030 | Recipients table in the dialog: header checkbox ticks the 10 rows of the page but counts 12, and Remove selected removes all 12 including page 2: intended scope? | 139, 140 | ANSWERED-CLAR-003 (QA owner 2026-12-02): the text must show exactly the number of selected items, so "12 selected recipients" with 10 ticked rows is a bug (filed by the QA owner; ADO id to be added). TC-RECIP-139 and 140 now definite: the header ticks the rows of the page (as the list grid), the text equals the ticked rows, Remove selected removes only the ticked rows (10 removed, 2 stay, "1 - 2 of 2"). To confirm: does the filed bug also cover the removal of all 12? |
| Q-031 | After a search, a Created filter or a sort change while page 2 is open, does the grid return to page 1? (new, TC-RECIP-147, not probed) | 147 | ANSWERED-CLAR-006 (QA owner 2026-12-03, workbook edit): the grid returns to page 1 after each of the three changes. TC-RECIP-147 now definite |
| Q-032 | The same Email (also in capitals) or the same User added twice: refused, merged or two rows? (new, TC-RECIP-152, not probed) | 152 | ANSWERED-CLAR-006 (QA owner 2026-12-03, workbook edit): the same recipient added twice is merged into one row. TC-RECIP-152 now definite |
| Q-033 | Two lists that share a recipient in one Event: does Review Total Selected count the person once or twice? (new, TC-RECIP-154, not probed) | 154 | OPEN |
| Q-034 | CLAR-004 says a list deleted while selected in a Draft or Template is removed from it. Does a Scheduled event (its list deleted before the fire time) also drop the list, and what must the Draft show when no recipient is left (Q-018)? (new, TC-RECIP-101 assertion 1) | 101 | OPEN (observed 2026-12-01, build 5.0.0.1250: the Scheduled event's Recipients step shows "Unknown Recipient List", Count 0) |
| Q-035 | Bug 164176 says a deactivated list is removed from "all associated" Events and Templates. Does that include a Scheduled event (before its fire time), an Active event being sent and an already sent event whose History shows the recipients? And does Activate bring the list back? (new, not covered by TC-RECIP-106/159, not probed) | none | OPEN |
| Q-010 | UI Filter has only Created while the API GetList also filters Status: add Status filter? | none | OPEN, no case written |
| Q-014 | Who may view and edit the screen? | 134 | ANSWERED-CLAR-001 (QA lead 2026-12-02): only a workspace administrator can enter Workspace Settings; the visible result for a non-admin is still open |

## Not covered

| Source / atom | Scenario | Reason | What unblocks it |
|---|---|---|---|
| Spec Pack S11 | Restricted Security Role | CLOSED by CLAR-001 (QA lead 2026-12-02): only workspace admins can enter Workspace Settings; no per-role probe needed (one access case written, TC-RECIP-134) | None |
| Spec Pack S12, R12 | REST API SERecipientListTemplates (Create, PATCH, Delete cascade, CopyTemplate, Add/RemoveRecipients, bug 163164 "active" not Boolean) | The pack was not probed over REST (rule: no REST as a UI substitute) | An API test round with a token supplied by the QA lead |
| Spec Pack 5 | Layout and alignment, Figma comparison, bug 162276 | OUT OF SCOPE (QA lead 2026-12-02: not needed) | None |
| Spec Pack B68 | Sending a Follow-Up (real send) | Allowed by the QA lead on 2026-12-02; blocked twice: Chrome extension disconnected, then the QA backend hung (SE.GetList and SE.PingUser pending over 30 s) | A healthy QA backend; list AI_QA_TEST_RL_SEND is ready for the probe |
| Event wizard | Creating an Event from a saved Template that has a list, and editing a Draft to swap its list then "Save as Draft" | The Spec Pack has no probe of the Template picker in the Event wizard or of the Save button of an edited Draft; steps would be invented | One read-only probe of both controls (the QA owner allows it) |
| Spec Pack S9 | Export in French, bugs 162280 and 162286; fr/ar UI | OUT OF SCOPE (user rule 2026-12-01) | None |
| Spec Pack S14 | Track, Collect, Protect and AFP workspaces named in story 162082; Emitter, Receiver, Sensor Kit | OUT OF SCOPE (user rule 2026-12-01) | None |
| Spec Pack S6 | Email arrival at the recipient mailbox for the Send Now and Schedule cases | Delivery was not verified (mailbox not reachable in the probe) | Access to the approved recipient mailbox |

## Counts

| Metric | Count |
|---|---:|
| Total cards = active cards | 159 |
| Critical / High / Medium / Low | 8 / 62 / 81 / 8 |
| Smoke cards (Critical + High, tagged @smoke) | 70 |
| Defined / Needs clarification (NEED VERIFICATION) | 136 / 23 (TC-RECIP-106 definite 2026-12-03 by bug 164176; new 159 definite; TC-RECIP-084 definite 2026-12-02 by CLAR-004; 094, 109, 147, 152 definite 2026-12-03 by CLAR-005, bug 164166, CLAR-006; new 158 definite) |
| Ready for preparation / Setup pending | 87 / 72 |
| Planned smoke / execution-ready smoke | 70 / 26 (the others need synthetic data, a setting change, a second account or a send) |
| Real sends planned | 2 (Send Now, Schedule; both to the single approved recipient with a Review count check) plus 1 Schedule case that sends nothing (list deleted) |
| Downloads planned | Export cases (13) each download 1 to 3 files; the QA owner approves every download |

Cases by group: Screen frame 6, Empty state and defaults 3, Search 5, Sort/filter/paging 12, Create dialog 12, Recipients step 19, Create and Save 7, Edit and Save 7, Copy 5, Activate/Deactivate/Delete 7, Favorites and Smart Search 3, Event Recipient List 8, Event Send and Schedule 6, Template recipients 8, Export 13, Audit 3 (rows of the group counts above include the case added for Q-024). Added 2026-12-03 for bug 164176: TC-RECIP-159 (Deactivate a list used by a saved Draft; group "Broadcast Event and Template - Deactivated list removal"). Added 2026-12-02 (TC-RECIP-142 to 157, QA owner request after the coverage review; TC-RECIP-158 added 2026-12-03 for bug 164166, Event wizard Count of an Include-all-smartphones list): Header actions and list combinations 7 (142-148), Edit additions and duplicates 4 (149-152), Several lists, manual recipients and list swap 6 (153-158). Case 154 is NEEDS CLARIFICATION (Q-033); 147 and 152 became Defined on 2026-12-03 (CLAR-006); the other 13 are Defined from observed controls and texts (basis DQ or O).

Authoring note: cases quote values observed on QA build 5.0.0.1250 with the Spec Pack anchor; observed is not BA-approved. Test-case writing did not run the product.
