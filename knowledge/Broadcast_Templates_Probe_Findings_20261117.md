# Broadcast Templates — probe findings vs knowledge (2026-11-17)

SOURCE: Reports\Broadcast_Templates_Clarification_Probe_20261117.md (rounds 1-5), builds 5.0.0.1152 / 1156 / 1158. Status: OBSERVED (not BA-approved). Rule: specpack-findings-vs-knowledge.

## Knowledge delta
CONFIRMS 4 · NEW 6 · DIFFERS 2

## DIFFERS
- **Total Selected / Estimated Reach.** Knowledge (Broadcast_Events_161037_Knowledge.md ~l.844): Estimated Reach = recipients with a valid channel / Total selected recipients. Observed 1152/1156: Total Selected counts destinations per channel (1 User = Push 16 + Email 1 = 17; All Workspace Users 28+234+19 = 281), including a channel switched OFF; on 1158 Total Selected follows enabled channels (Email-only template: Total 2, Email 2) but the sentence still says "All 18 recipients will receive this broadcast". SUPERSEDED-CANDIDATE: do not use the old recipient-based formula for Templates until BA confirms (Q-037).
- **Expected Recipient List behaviour.** Selecting a Recipient List in a Template copies the members (snapshot); later changes of the source list or Inactive do not change the saved Template (Q-017). Inactive lists are not offered in the dropdown.

## NEW
- Backend rejects Name/Title/Subtitle of 600 chars (POST/PATCH 400, wizard closes silently, nothing saved); 255 accepted; Description and Message ~6000 accepted (Q-020, builds 1152/1156).
- Email Address recipient: local part 64 chars accepted, 65 shows "Invalid email address." and is not added (Q-039).
- Questionnaire: Next disabled with no question; 0 valid answer options -> dialog "Invalid Answers"; 1 option accepted; Edit Question button `Save Question` (Q-014, Q-028).
- Display Rule dependency dialogs `Unable to remove question` / `Unable to move question`; remove persists only after Save Template, Cancel rolls back (Q-015).
- Cancel Scheduled dialog defaults to `Send Follow-up` (Q-029).
- Long recipient name pushes Count/Contact outside the viewport; long values overflow Review > Event Details (Q-032, Q-038).

## CONFIRMS
- Active Event has `Send Follow-Up` with a Broadcast Template field; Draft row opens Edit; Template wizard steps Info/Details/(Questionnaire)/Recipients/Review.

## Knowledge delta 2026-11-22 (Round 7: shared dialog with Broadcast Events; no UI run, writing round)
SOURCE: QA lead chat 2026-11-22 (CLAR-BT-002) + Events Spec Pack updates (e)-(w), build 1199. Spec Pack section 11 of `Reports\SpecPacks\Broadcast_Templates_SpecPack.md`.
- NEW (QA LEAD STATEMENT, not re-observed): the Settings > Templates > Broadcasts dialog and the Alert Center Broadcast Event dialog are one component. Template-only parts: Info step, final Save, no Save as Draft, no Send/Schedule. Events behaviour of the shared steps (Details, Questionnaire, Recipients, Review) is used as the template Expected Result with Basis "Documented + QA derived" (59 cases TC-BTPL-258..316).
- CONFIRMS: Events Spec Pack 2.2 uses the id prefix `settings-broadcast-event-dialog-`, and ADO bugs 162844 / 162846 are filed for both "Broadcast Template / Broadcast Event List > Questionnaire Mode", which agrees with a shared component.
- DIFFERS (open, Q-040): Events Review shows inserted tokens literally (AA[Category]ZZ), while Template R18/B15 and TC-BTPL-050..052 expect Review to resolve them. SUPERSEDED: none yet; the three cases are kept as is until the QA lead decides.
- Still unproven for templates: duplicate Single select options after Save (Q-042), questionnaire limits (Q-043), Esc with a row menu open (Q-044), Review instruction text (Q-041), and the shared-component assumption itself (Q-045).

## Knowledge delta 2026-11-22 (Round 8: UI probe of the list and the shared dialog, build 5.0.0.1199)
SOURCE: `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md` (D1..D11, L1..L12), CLAR-BT-003 (QA lead 2026-11-22). Counts: CONFIRMS 6, NEW 14, DIFFERS 4.
- DIFFERS (SUPERSEDED 2026-11-22): the Round 7 note "Review resolves tokens (R18/B15) vs Events literal" is closed: the template keeps tokens unresolved on Details, Review, after Save and reopen and in a new Event editor (D2). TC-BTPL-050..052 were revised. Other DIFFERS: first Make a Copy is named "Copy of <Name> (1)" (L11, was "Copy of <Name>"); same-day templates are not tie-broken by Name (L3, TC-BTPL-202); Details labels differ from the Events baseline (D4).
- CONFIRMS: data-testid prefix `settings-broadcast-event-dialog-` in the template dialog (D1); Review wording and layout equal Events (D3); Category/Priority/Response Mode options (D6); empty Questionnaire state and Search by Question (D7); duplicate Single Selection options accepted (D9); Esc with a row menu closes the dialog (D10).
- NEW (list): sort rules (first click ascending, no unsorted state, case-insensitive, blank Description first); sort, page size and columns are remembered per user, search and Created filter are not; sort does not reset the page, but clears the selection; search rules and empty state "No results found / Clear Filters"; Created filter via calendar only, inclusive, Filters (1) / Created (1) / Clear All; paging 5-250 and button states; page size change returns to page 1; selection toolbar (1 item: Edit, Make a Copy, Delete; 2+ items: no actions); Delete confirmation text.

## Knowledge delta 2026-11-22 (Round 9: blank workspace probe, build 5.0.0.1199)
SOURCE: section C of `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md` (B1..B11), blank workspace vublankv40 (rule blank-workspace). Counts: CONFIRMS 3, NEW 7, DIFFERS 4.
- DIFFERS (SUPERSEDED 2026-11-22): empty list text is "No broadcast templates / Get started by creating a new broadcast template." (was "No Broadcast Templates"); same-day templates are ordered by creation time, not Name; Make a Copy suffix grows by 2 ((1), (3), (5)); changing the page size keeps the page holding the first visible row (not always page 1).
- NEW: factory list view (10 per page, no sort indicator, newest first); Created filter Clear link and Start-after-End behaviour; Cancel in Show/Hide Columns; search and sort work through a hidden column; Favorite adds a "Broadcasts" shortcut and persists; deleting the default template leaves new Events on "No Template Selected"; an Event applies template tokens when the Draft is saved (Review is still unresolved).
- CONFIRMS: Default template is preselected in a new Event; Single Selection duplicates persist; Created dates follow the workspace date format.

## Knowledge delta 2026-11-22 (Round 10: probe of open cases, build 5.0.0.1199)
SOURCE: section D of `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md` (P1..P4). Counts: CONFIRMS 2, NEW 8, DIFFERS 3.
- DIFFERS (SUPERSEDED 2026-11-22): the Security Role field lists only the first 20 roles and does not load more on scroll (Events baseline: every role by scrolling); Save with a 600-character Name, Title or Subtitle closes the dialog silently (Round 6 cases expected an approved validation message); a long question shows no tooltip and widens the table (baseline: full text on hover or focus).
- NEW: Total Selected counts destinations of the enabled channels, Estimated Reach did not fall below 100%; mobile numbers pass a carrier lookup (landline and VoIP rejected, +84 accepted after about 3 s); Display Rule cell "Status? = Yes"; Questionnaire search is case-insensitive.
- CONFIRMS: Review sentence "All N recipients will receive this broadcast"; Remove selected and header checkbox behaviour.
