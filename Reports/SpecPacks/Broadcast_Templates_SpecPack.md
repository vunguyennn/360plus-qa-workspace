# Spec Pack: Settings > Templates > Broadcasts (Broadcast Template list + New/Edit wizard + Copy/Delete)

| Field | Value |
|---|---|
| Owner | Claude (draft for QA review) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-12; updated through 2026-11-22 (UI probes on builds 5.0.0.1152 to 1160 and 1199; sections 1-10 are the 2026-11-12 baseline marked where superseded, sections 11-14 are probe addenda) |
| Build (Avatar > About) | 5.0.0.1199 for the 2026-11-22 probes (read in both workspaces); 1152-1160 for the Round 6 probes of 2026-11-17. Logged in Workspace\QA_Build_Version.md |
| Environment | https://qaweb360plus.360awareqa.com/ (page path /aware/workspace-settings/templates/broadcasts; 94 templates, shared). Blank workspace https://vublankv40.360awareqa.com/ for empty states and factory defaults (rule blank-workspace, CS-020) |
| Account / role used | Vu Nguyen Testing' User 23 (QA workspace admin) in both workspaces; other roles not probed |
| Approved recipient | Vu Nguyen (QA owner); label only, address stays in the workspace Account fixtures. Template tests need no send; any event created from a template is Pre-send only unless the Review Total Selected equals 1 |
| Related ADO items | Story 161008 (PLUS-5047). Tasks 161009 (mockup), 161010 + 161244 BE (Create/Edit), 161011 + 161245 BE (List), 161750 + 161762 BE (smartphone recipients), 162086 (row click opens edit), 162822 (REST API). About 76 child/related bugs, section 7 |
| Status | CURRENT v2 (2026-11-22): section 0 is the consolidated state (observed on 1199, not BA approved); sections 1-10 keep the requirement baseline with SUPERSEDED marks; sections 11-14 are the probe addenda |
| Suggested ID prefix | TC-BTPL- |
| Attached files | None. Figma links in ADO comments are not exported (ChatGPT cannot open links); see section 5 |

**Tags:** `[REQ ADO nnn]` from the work item description or a comment of that item (newest comment treated as a decision only where it is written as one) · `[REQ digest nnn]` from knowledge\ADO_Digest (machine-extracted, source attachment not re-read) · `[BUG nnn]` expected result of a closed bug, used as a rule only where no task text exists · `[GUESS]` assumption, matching Open question in section 6. No `[UI ...]` tag exists in this pack.
Sources read this session: ADO work items 161008, 161009, 161010, 161011, 161244, 161245, 161750, 161762, 162086, 162822 and their comments; expected results of 76 Broadcast Template bugs; knowledge\Broadcast_Events_161037; ADO_Digest Rules_08 and Gaps_Index; the 2026-10-23 User Guide extract; CS-011. Task 162822 text is "Attached file" (the TXT attachment was not read). Task 161011 text is cut off in ADO at the Quick Actions Menu ("Edit Broadcast Te...").

---

## 0. Current state (consolidated 2026-11-22, build 5.0.0.1199)
**Basis.** QA lead statements: CLAR-BT-001 (the observed build behaviour is the Expected Result, no BA wait; Round 6, 2026-11-17), CLAR-BT-002 (the dialog is the same component as Alert Center > Broadcast Events; the template dialog adds the Info step and the final Save and has no Save as Draft or Send/Schedule), CLAR-BT-003 (a template keeps its tokens as text; they are applied when an Event is created from it). Observed is not BA approved. Evidence: `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md` (D1-D11, L1-L12, B1-B11, P1-P4), `Reports\Broadcast_Templates_Clarification_Probe_20261117.md`, sections 11-14 below. Shared-dialog behaviour of Events is in `Broadcast_Events_SpecPack.md` section 0.

### 0.1 Current behaviour by area (build 1199)
| Area | Current behaviour | Evidence |
|---|---|---|
| List layout | Search "Search by name or description", Filter, "+" New Broadcast Template, overflow menu "Favorite" / "Unfavorite" (adds a "Broadcasts" shortcut to the top bar, persists), Show/Hide Columns, columns Name, Description, Created (workspace date format) | L1, B8 |
| Empty list | Icon, "No broadcast templates", "Get started by creating a new broadcast template.", button "New Broadcast Template"; search, Filter and paginator ("0 of 0") stay visible | B1 |
| View state | First visit: 10 per page, no sort indicator, newest first. Sort, page size and column choice are remembered per user; search and the Created filter reset on reload | B2, L2 |
| Sort | First click ascending, then descending, then ascending (no unsorted state); one column active; case-insensitive; blank Description first when ascending; same-day rows follow creation time; sort keeps the page and clears the selection; a hidden sorted column keeps the order | L3, L4, B3, B7 |
| Search | Name or Description, substring, case-insensitive, spaces trimmed, also matches a hidden Description; returns to page 1; keeps sort and size; the Clear icon clears only the search; no match shows "No results found / Try adjusting your search or filter options to find what you're looking for. / Clear Filters" ("0 of 0") | L5, B7 |
| Created filter | Calendar only (typing is not accepted); Start only = on or after; same day twice = that day; both ends inclusive; picking a Start after the End clears the End; "Filters (1)", "Created (1) Clear", "Clear All", "1 filter applied" (search not counted); Clear keeps the search; Clear All clears both; applying returns to page 1 | L6, B6 |
| Paging | 5, 10, 25, 50, 100, 250; "1 - 10 of 94"; First/Previous disabled on page 1, Next/Last on the last; changing the size keeps the page that holds the first visible row; selection cleared on page change | L7, B5 |
| Selection and row actions | Header checkbox selects the rows of the page; one row: "1 item selected" with Edit Broadcast Template, Make a Copy, Delete; two or more: no action; Quick Actions: Edit Broadcast Template, Make a Copy, Delete | L9, L10 |
| Copy and Delete | Make a Copy creates "Copy of <Name> (1)" at once (next copies (3), (5): the suffix grows by 2; a copy of a copy is "Copy of Copy of <Name> (1) (1)"); Delete confirmation "Delete selected broadcast template <Name>?" with Cancel / Delete; deleting the default template leaves new Events on "No Template Selected" | L11, L12, B4, B9 |
| Info step | Template Name* (unique, trimmed, case-insensitive), Description, Default template; Next disabled until a name; Name 255 saved, 600 closes the dialog silently on Save | Round 6 knowledge note; P3 |
| Details | Provide the details of your broadcast event template; Title and Subtitle default "[category] Alert", Message five lines with tokens; Category / Priority / Response Mode options as in Events; tokens stay unresolved on Details, Review, after Save and reopen and in a new Event editor; Title or Subtitle of 600 characters is accepted in the field but Save closes the dialog silently | D2, D4, D6, P3 |
| Questionnaire | Empty state "No questions / Get started by adding the first question."; New Question dialog (Question*, Helper Text, Answer Type Short Text / Single Selection / Multi-Select, Required, Display Rule, Add Question); Display Rule column "Always Visible" or "Status? = Yes"; search "Search by Question" (case-insensitive); row menu Edit / Remove; duplicate options accepted and persisted; no limit reached at 101 questions and 60 options; Esc with a row menu open closes the dialog | D7-D10, P2, B10 |
| Recipients | Fields User or AD Group, Security Role (20 roles listed, no further load), Smartphone, Mobile Number (243 country codes, carrier lookup), Email Address, Include all workspace users / smartphones (unchecked), Recipient List; table Name, Type, Contact / Identifier, Count; header checkbox and Remove selected | D5, P1 |
| Review | Instruction "Please review the details below before sending or scheduling this broadcast."; Event Details (Template Name, Title, Subtitle, Message, Category, Priority, Response Mode), Total Selected counts the destinations of the enabled channels, Estimated Reach did not fall below 100% (green rgb 42,191,85); Save, Back, Cancel | D3, P1 |
| Events integration | The template fills a new Event (tokens still literal until the Draft is saved, then applied); the default template is preselected | D2, B9, B11 |

### 0.2 Baseline rows superseded by observation (old statement kept below)
| Baseline row | Old statement | Current (build 1199) |
|---|---|---|
| R18, B15 | The token resolves on Review / use | Stays unresolved (CLAR-BT-003); an Event applies it when the Draft is saved |
| U11, B1 | Empty state "No Broadcast Templates" | "No broadcast templates / Get started by creating a new broadcast template." with a button |
| B8, Q8 | Copy named "Copy N" or "Copy of <Name>" | "Copy of <Name> (1)", later (3), (5) |
| U6, Q5, L12 | Default order created descending | Factory view: newest first without a sort indicator; remembered per user afterwards |
| U8, U9, U10, B6 | Edit and Delete for one row; several rows undecided; Quick Actions Edit and Make a Copy | One row also has Make a Copy; several rows offer nothing; Quick Actions also has Delete |
| B33, R40 | A recipient without an enabled channel lowers Estimated Reach | Such a recipient is dropped from Total Selected; no value below 100% was produced (Q-054) |
| U35, Q23 | Review may list Response Due | Not shown |
| Tag line | "No [UI ...] tag exists in this pack" | Observed rows carry the probe anchors D#, L#, B#, P# |

### 0.3 Open questions (Round 10)
Q-043 questionnaire limits (none reached at 101 / 60); Q-045 BA/Dev confirmation of the template-only differences; Q-047 End earlier than Start; Q-048 sort keeps the page; Q-052 copy suffix grows by 2; Q-054 how a recipient reaches Estimated Reach below 100%. Product questions raised by the observations (defect candidates): silent close on Save with a 600-character Name, Title or Subtitle; Security Role list capped at 20; Make a Copy suffix. Still not tested: French and Dark Mode (needs an account language change), AD Group and Security Role overlap, Recipient List add/remove count. Section 6 below keeps the original Q1-Q27 with answers filled where observed.

### 0.4 Test suite
`Reports\SpecPacks\GPT\V3.5\BTPL\TC-BTPL_Broadcast_Templates_V3_5_Round10_20261122.xlsx`: 392 cases (TC-BTPL-001..257 baseline with 51 revised cases in Round 6-10, 258..316 shared dialog, 317..321 tokens, 322..392 Broadcasts list), 6 still Need Verification (135, 197, 236, 286, 304, 306). Questions file `BTPL_Round10_Open_Questions.md`.

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Workspace Admin in a workspace where 360 Reach is licensed can create and manage reusable Broadcast Templates so authorized users can send consistent, approved communications. Applies to Plus, Track, Collect, Protect, AFP | 161008 | REQ |
| R2 | Access point: Workspace Settings > Templates > Broadcasts tab, placed alphabetically with the other Templates tabs | 161011 | REQ |
| R3 | List: view all broadcast templates; keyword search by Name or Description; favorite the list; filter by Created date (Start date - End date); edit an existing template; create a copy of an existing template | 161011, 161245 | REQ |
| R4 | List columns: Name (text), Description (text, blank if not defined), Created (date). The "Availability" column was removed by the product owner (comment 2026-08-19) although the description table still lists it | 161011 comment 12374517 | REQ |
| R5 | Toolbar with no row selected: New Broadcast Template (opens the "New Broadcast Template" dialog). Single row selected: Edit (opens "Edit Broadcast Template") and Delete (opens the confirm-delete dialog). Quick Actions menu has Edit Broadcast Template (rest of the text is cut off in ADO) | 161011 | REQ |
| R6 | Bulk select is enabled so several templates can be selected | BUG 161666 | BUG |
| R7 | Copy action label is "Make a Copy" | BUG 162027 | BUG |
| R8 | Selecting (clicking) a row opens the template for editing | 162086 | REQ |
| R9 | Created column uses the configured Workspace Date Format | BUG 161849 | BUG |
| R10 | Created Date filter returns only items matching the selected date or range, including a single specific date | BUG 161839, 161918 | BUG |
| R11 | Empty list shows the "No Broadcast Templates" empty state with an icon | BUG 161651 | BUG |
| R12 | Dialog title is "New Broadcast Template" when creating and "Edit Broadcast Template" when editing. Steps: Info, Details, Questionnaire (only when Response Mode = Questionnaire), Recipients, Review. Buttons: Cancel (closes without saving), Back (not on first step), Next (not on last step), Save (last step only) | 161010 | REQ |
| R13 | Esc closes the New/Edit dialog | BUG 162092 | BUG |
| R14 | After all steps were completed once, the user can jump to Step 3 or Step 4 by clicking the steppers | BUG 162069 | BUG |
| R15 | Info: Template Name* is unique within the workspace. A duplicate shows the helper text "The Template Name is already in use." and Next stays disabled | 161010, BUG 161667 | REQ |
| R16 | Template Name is trimmed (leading and trailing spaces) before the duplicate check, for both the new name and the stored names | BUG 162417, 162525 | BUG |
| R17 | Info: Description is optional. Default Template checkbox: when selected this template becomes the default and the previous default is removed automatically (only one default). When a Broadcast Event is created, the default template is preselected. The Default value must persist after Save | 161010, BUG 162381 | REQ |
| R18 | Details > Content: Title*, Subtitle*, Message* each with token insert ([Workspace Name], [Category], [Priority]). Defaults: Title and Subtitle `[category] Alert`; Message `Attention:` / `This is a [priority] [category] notification from [Workspace Name].` / `Please review this information and follow any provided instructions.` / `Additional updates will be provided as information becomes available.` / `[Workspace Name]`. Each default line starts on a new line, left-aligned | 161010, BUG 161661 | REQ |
| R19 | Optional PDF attachment: label "PDF Attachment (optional)" below the Message; Upload PDF button allows 1 PDF and is enabled only while none is uploaded; uploaded PDF shows as a chip with remove. PDF is sent with the broadcast as a hyperlink | 161010, BUG 161944 | REQ |
| R20 | The PDF is saved with the template and stays available after reopening, including when the file name contains the ° character; a copy of the template keeps the original PDF | BUG 163190, 162863 | BUG |
| R21 | Category* options: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill; default None. Priority* options: Critical, High, Normal, Low; default follows Category (Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low) and the user can override | 161010 | REQ |
| R22 | Details > Delivery: label "Send alerts via" with switches Activity & Push Notification, Email, SMS, all On by default | 161010, BUG 162009 | REQ |
| R23 | When all delivery switches are off: show "Enable at least one delivery channel." below Send alerts via; disable Next and Back; block stepper navigation; Cancel stays available | 161010, 161244 (comments 2026-10-13) | REQ |
| R24 | Response Mode (replaces the old Response Required): None, Standard Response, Questionnaire; default Standard Response. The Response Due time was removed | 161010 comments 2026-08-11, 2026-09-28 | REQ |
| R25 | Questionnaire step is visible only when Response Mode = Questionnaire (no skipped Questionnaire stepper for None or Standard Response). Questions can be added, edited, removed and reordered (drag) | 161010, BUG 162462 | REQ |
| R26 | Question table columns: Order (drag handle), Question, Answer Type (Short text, Single select, Multi-select, each a chip), Required (Yes or No), Display Rule (Always displayed or conditional on a previous answer), Quick Actions (Edit, Remove, no extra "Quick Action" text) | 161010, BUG 162458, 162945 | REQ |
| R27 | Add Question stays disabled until a question text is entered; in a Display Rule, Save Question stays disabled until an answer is selected; the question editor shows the previous question's answers; Questionnaire step has no Save as Draft button; any question can be dragged to any valid position including the end | BUG 162457, 162471, 162844, 162547, 162846 | BUG |
| R28 | Questions are copied into Broadcast Events created from the template; editing them in the event does not change the template | 161010 | REQ |
| R29 | Recipients: Recipient List multi-select populates default recipients; the user can still add recipients without modifying the lists. The dropdown stays selectable when All Smartphones and All Users are selected | 161010 comment 12507091, BUG 162287, 162484 | REQ |
| R30 | Recipient search fields: User or AD Group, Security Role, Smartphone, Mobile Number (+1 555-555-5555 format hint), Email Address. A selected match is added to the table | 161010, 161750 | REQ |
| R31 | Include all workspace users (checkbox, default unchecked): adds an "All Workspace Users" row, removing it removes the row. While checked, User or AD Group, Security Role and Smartphone search are disabled; Mobile Number and Email Address stay available. Include all workspace smartphones (checkbox, default unchecked) adds an "All Workspace Smartphones" row. "Add all active workspace users / active smartphones" | 161010, 161750, comment 12344265 | REQ |
| R32 | Unchecking Include all workspace users clears the selected-recipient count and its row; removing the All Workspace Users row unchecks the checkbox | BUG 162007, 161668 | BUG |
| R33 | Next is disabled on the Recipients step until at least one recipient is selected | BUG 161662, 162006 | BUG |
| R34 | Recipients table columns: checkbox, Name, Type (User, AD Group, Security Role, Mobile Number, Email Address; smartphone type per UI), Contact/Identifier, Count, Quick Actions (Remove). Header "Selected recipients (X)", helper "These recipients will receive the broadcast.", button Remove Selected | 161010 | REQ |
| R35 | Contact/Identifier of a smartphone is the Device Name. For a Security Role it equals the role name. Smartphone list is sorted A-Z; smartphone marker icon and color match the original device. Recipients stay in the order they were added (also after save and reopen); Security Role names are unique, without Project/Subsite name, and unchanged after reopen. User avatar or initials avatar is shown (AD Group has an initial avatar) | 161750 comment 12494034, BUG 162039, 162588, 162029, 162031, 162097, 162655, 162497, 162542, 162599, 161978, 162152, 162589 | REQ |
| R36 | Count column shows the current numeric membership for AD Groups, Security Roles and All Workspace Users; counts load automatically (no refresh action); the Count header has an info icon "Group counts reflect current membership and are recalculated when the template is used."; membership is resolved again when the template is used to create an event | 161009 comment 12374669 (Gregory Herboek), 12374511 (Chuck Corcoran) | REQ |
| R37 | Counting rules: each smartphone adds 1 to Mobile App (Push) whether signed in or not; a Mobile Number adds 1 SMS; an Email Address adds 1 Email; a User with both email and mobile adds 1 Email and 1 SMS; members of AD Group / Security Role / All Users are resolved and counted by email and mobile; All Workspace Smartphones counts active smartphones only | 161010 comment 12494032, BUG 162549, 162503 | REQ |
| R38 | Review > Event Details (left): Template Name, Title, Subtitle, Message (line breaks preserved), Category, Priority, Response Mode, Response Due, Attachment; back icon at the top right of the section returns to Details | 161010, BUG 161742 | REQ |
| R39 | Review > Recipients & Delivery Channels (right of Event Details): Total Selected, Mobile App (Push), Email, SMS counts; only enabled channels are shown; Email and SMS counts are computed from the recipients list | 161010, BUG 161977, 161740 | REQ |
| R40 | Estimated Reach (%) = recipients with at least one enabled and usable channel / Total selected x 100, each recipient counted once; green at 100% else amber; when below 100% show "[X] recipients will not receive this broadcast" and a View Recipients button listing them. Product kept Estimated Reach in templates ("No Change to Templates", 2026-08-12) | 161010, comment 12343543 | REQ |
| R41 | Save on the last step saves the template; Save always saves even with no edits; the new template appears in the grid | 161010, BUG 162151, 161657 | REQ |
| R42 | Dynamic recipients (All Users, AD Group, Security Role) are resolved at the time the Broadcast Event is created from the template, not frozen at save | 161010 comments 12343543, 12344265 | REQ |
| R43 | Using templates in Broadcast Events: the Broadcast Template select lists active templates and a "No Template Selected" option; selecting a template overrides Details, delivery, recipients and questionnaire; "No Template Selected" restores the defaults (Title, Subtitle, Message, Delivery); a template with a PDF can be sent; Follow-Up with another template updates Title, Category, Priority, Delivery Channels but keeps Response Mode | 161040 (via Broadcast spec pack R9), BUG 162337, 162520, 162958, 162590, 162576, 162594 | REQ |
| R44 | Audit log for template create/edit/delete: Entity Type "Broadcasts Template", Entity Name = the template name, exactly one record per create | BUG 162067, 162153, 162172 | BUG |
| R45 | A WPA user can open a Broadcast Template normally according to their permissions (no redirect to User Profile) | BUG 162126 | BUG |
| R46 | Template content is translated when French is selected (labels, options, tooltips, recipient types, token labels, default template content, pagination); Dark Mode keeps "Include all workspace users" and helper text readable | BUG 162223, 162127 | BUG |
| R47 | REST API (digest of the 162822 TXT): list uses GetList with skip default 0 and top default 10 (range 1-100), default order created descending, name/description/created sortable, search by template name; PATCH modifies (no PUT), recipients through dedicated operations; Copy duplicates recipients, uses a unique "Copy N" name and is not default; SetDefault clears the previous default; recipient batches are validated before save (invalid item saves nothing; duplicates rejected) | 162822 via ADO_Digest B034-REC-01, B034-TPL-01, B034-TPL-02 | REQ digest |

## 2. UI inventory
data-testid values were not captured (no UI session). Labels are copied from the requirement text; confirm exact wording on the build.

| ID | Control (label) | Type | Default state | Visible when / Enabled when | Tag |
|---|---|---|---|---|---|
| U1 | Broadcasts (tab under Workspace Settings > Templates) | Tab | Not selected | Reach licensed and enabled for the workspace | [REQ 161008, 161011] |
| U2 | Search box (Name or Description) | Text w/ search | Empty | Always | [REQ 161011] |
| U3 | Favorite (list) | Toggle (location not stated) | Not favorite | Always | [REQ 161011] |
| U4 | Created date filter (Start date, End date) | Filter panel | No filter | Always | [REQ 161011] |
| U5 | Show/Hide Columns menu | Menu | Name, Description, Created shown | Always | [GUESS: from bug 162035; not in task text] |
| U6 (SUPERSEDED 2026-11-22, see 0.2) | Grid: Name, Description, Created | Table | Sorted per Q5 | Rows selectable (bulk) | [REQ 161011, BUG 161666] |
| U7 | New Broadcast Template | Toolbar button | Enabled | No row selected | [REQ 161011] |
| U8 | Edit | Toolbar button | Hidden | Exactly 1 row selected | [REQ 161011] |
| U9 (SUPERSEDED 2026-11-22, see 0.2) | Delete | Toolbar button | Hidden | Exactly 1 row selected (multi-select: Q4) | [REQ 161011] |
| U10 (SUPERSEDED 2026-11-22, see 0.2) | Quick Actions menu: Edit Broadcast Template, Make a Copy | Row menu | Closed | Per row | [REQ 161011, BUG 162027] |
| U11 (SUPERSEDED 2026-11-22, see 0.2) | Empty state "No Broadcast Templates" | Icon + text | Hidden | List has no templates | [BUG 161651] |
| U12 | Dialog "New Broadcast Template" / "Edit Broadcast Template" | Dialog | Closed | Esc closes | [REQ 161010, BUG 162092] |
| U13 | Stepper: Info, Details, Questionnaire, Recipients, Review | Stepper | Info active | Questionnaire only when Response Mode = Questionnaire | [REQ 161010] |
| U14 | Template Name* (placeholder "Template Name*") | Text | Empty | Info step | [REQ 161010] |
| U15 | Description (placeholder "Description") | Text | Empty | Info step | [REQ 161010] |
| U16 | Default Template | Checkbox | Unchecked | Info step | [REQ 161010] |
| U17 | Content subhead; Title*, Subtitle*, Message* with token insert | Text w/ token | Defaults in R18 | Details step | [REQ 161010] |
| U18 | PDF Attachment (optional) / Upload PDF / uploaded PDF chip with remove | Label, button, chip | No PDF | Upload PDF enabled only while no PDF | [REQ 161010] |
| U19 | Category* | Single select | None | Details step | [REQ 161010] |
| U20 | Priority* | Single select | By Category, overridable | Details step | [REQ 161010] |
| U21 | Delivery subhead; Send alerts via; Activity & Push Notification, Email, SMS | Switches | All On | Details step | [REQ 161010] |
| U22 | Helper "Enable at least one delivery channel." | Text | Hidden | All three switches off | [REQ 161010] |
| U23 | Response Mode | Single select | Standard Response | Details step | [REQ 161010] |
| U24 | Questionnaire: Add Question, question table (Order, Question, Answer Type, Required, Display Rule, Quick Actions), Add/Edit Question dialog | Stepper content | Empty | Response Mode = Questionnaire | [REQ 161010] |
| U25 | Recipient List | Multi select | None | Recipients step | [REQ 161010] |
| U26 | User or AD Group search | Text w/ search | Empty | Enabled when Include all workspace users is unchecked | [REQ 161010] |
| U27 | Security Role search | Text w/ search | Empty | Enabled when Include all workspace users is unchecked | [REQ 161010] |
| U28 | Smartphone search ("Search Smartphones") | Text w/ search | Empty | Enabled when Include all workspace users is unchecked (as written in 161750) | [REQ 161750] |
| U29 | Mobile Number (+1 555-555-5555) | Text w/ search | Empty | Always | [REQ 161010] |
| U30 | Email Address (user@company.com) | Text w/ search | Empty | Always | [REQ 161010] |
| U31 | Include all workspace users | Checkbox | Unchecked | Recipients step | [REQ 161010] |
| U32 | Include all workspace smartphones | Checkbox | Unchecked | Recipients step | [REQ 161010] |
| U33 | Selected recipients (X) / "These recipients will receive the broadcast." / Remove Selected | Label, button | X = 0 | Recipients step | [REQ 161010] |
| U34 | Recipients table: checkbox, Name, Type, Contact/Identifier, Count (info icon), Quick Actions (Remove) | Table | Empty | Recipients step | [REQ 161010, 161009] |
| U35 | Review: Event Details section with back icon | Section, button | n/a | Review step | [REQ 161010] |
| U36 | Review: Recipients & Delivery Channels (Total Selected, Push, Email, SMS) | Section | n/a | Enabled channels only | [REQ 161010] |
| U37 | Review: Estimated Reach % + progress bar + "[X] recipients will not receive this broadcast" + View Recipients | Section | Green at 100% else amber | Message and View Recipients only below 100% | [REQ 161010] |
| U38 | Cancel / Back / Next / Save | Buttons | Cancel always; Back not on step 1; Next not on last; Save last step only | See R12, R23, R33 | [REQ 161010] |
| U39 | Delete confirm dialog | Dialog | Closed | Delete clicked | [REQ 161011] (text not specified: Q7) |

## 3. Behavior
| ID | Action | Precondition | Result | Error / empty / loading state | Req link | Tag |
|---|---|---|---|---|---|---|
| B1 | Open Workspace Settings > Templates > Broadcasts | Reach licensed, Workspace Admin | Tab shows the list, Name / Description / Created | Empty: "No Broadcast Templates" with icon | R2, R4, R11 | [REQ] |
| B2 | Open the tab in a workspace without Reach, or as a user without rights | No Reach / non-admin | Tab not available; role matrix not documented | Q1 | R1 | [GUESS] |
| B3 | Type a keyword in search | Templates with distinct names and descriptions | List shows templates whose Name or Description matches | Case and surrounding spaces: Q2. API text says name only (Q3) | R3 | [REQ 161011, BUG 162993] |
| B4 | Set Created Start and End date | Templates created on different dates | Only templates created in the range are listed; one specific date works | Boundary inclusion: Q6 | R10 | [REQ] |
| B5 | Check Created column against Workspace Date Format | Date format changed in workspace settings | Created uses the configured format | | R9 | [BUG 161849] |
| B6 (SUPERSEDED 2026-11-22, see 0.2) | Select no row / one row / several rows | List with 3+ rows | None: New only. One: Edit and Delete. Several: bulk select works; actions per Q4 | | R5, R6 | [REQ] |
| B7 | Click a row | Any template | Edit dialog opens | | R8 | [REQ 162086] |
| B8 (SUPERSEDED 2026-11-22, see 0.2) | Quick Actions > Make a Copy | Template with PDF, recipients, questions | Copy created with unique "Copy N" name, not default, with recipients and the PDF; where the copy opens (Info step or list): Q8 | | R7, R20, R47 | [REQ digest, BUG 162863] |
| B9 | Delete one template, confirm | Template created in this run | Template removed from the list; Cancel in the dialog keeps it | Deleting the default template: Q9; template already used by events: Q10 | R5 | [REQ] |
| B10 | New Broadcast Template, leave Info empty | Dialog open | Next disabled until Template Name is entered | | R15 | [REQ] |
| B11 | Enter an existing name; then the same name with leading/trailing spaces | Existing template | Helper "The Template Name is already in use."; Next disabled both times | Case-insensitive match: Q2 | R15, R16 | [REQ, BUG 162417, 162525] |
| B12 | Tick Default Template on template B while A is default; Save; reopen A and B | Two templates | B default, A no longer default; setting persists | | R17 | [REQ, BUG 162381] |
| B13 | Open Details with defaults | New dialog | Title and Subtitle `[category] Alert`; default Message in 5 lines; Category None; Priority empty or default per Q11; 3 switches On; Response Mode Standard Response | | R18, R21, R22, R24 | [REQ] |
| B14 | Choose each Category | Details step | Priority sets to the mapped value; user can override | Change Category after override: Q11 | R21 | [REQ] |
| B15 (SUPERSEDED 2026-11-22, see 0.2) | Insert each token in Title, Subtitle, Message | Details step | Token inserted; on Review/use the token resolves to Workspace Name / Category / Priority values | | R18 | [REQ] |
| B16 | Upload a PDF; try to upload a second; remove it; upload again | Details step | One PDF only; Upload PDF disabled while chip shown; remove re-enables it | Non-PDF, zero byte, large file: Q12 | R19 | [REQ] |
| B17 | Switch all three delivery channels off | Details step | Helper shown; Next and Back disabled; stepper navigation blocked; Cancel works. Turning one back on restores navigation | | R23 | [REQ] |
| B18 | Choose Response Mode None, Standard Response, Questionnaire | Details step | Questionnaire step appears only for Questionnaire | Switch back and forth with questions already added: Q13 | R24, R25 | [REQ] |
| B19 | Add Question | Questionnaire step | Button disabled until text entered; type chip shows Short text / Single select / Multi-select | Select type without options: Q14 | R26, R27 | [REQ] |
| B20 | Add a conditional Display Rule | 2+ questions | Rule uses an earlier question; Save Question disabled until an answer is selected | Remove/reorder a question that a rule depends on: Q15 | R26, R27 | [REQ] |
| B21 | Edit, Remove, drag a question to first and last position | 3+ questions | Edit shows existing answers; Remove deletes; order persists after Save and reopen | | R26, R27 | [REQ] |
| B22 | Recipients step with no recipient | Details completed | Next disabled | | R33 | [REQ] |
| B23 | Search and add a User, an AD Group, a Security Role, a Smartphone | Fixtures per section 10 | Each adds a row with the right Type, Contact/Identifier (smartphone = Device Name), avatar, Count | Invalid or empty search: no match message not specified | R30, R34, R35 | [REQ] |
| B24 | Add Mobile Number and Email Address, valid and invalid | Recipients step | Valid values add rows | Invalid format message: Q16 | R30 | [REQ] |
| B25 | Select two Recipient Lists, then add one more recipient manually | Two active lists | Lists populate rows; manual add leaves lists unchanged | Inactive list in dropdown: Q17 | R29 | [REQ] |
| B26 | Tick Include all workspace users | Recipients step | All Workspace Users row added; User/AD Group, Security Role, Smartphone search disabled; Mobile and Email stay enabled; Recipient List dropdown still selectable | | R29, R31 | [REQ] |
| B27 | Untick Include all workspace users, and separately Remove the row | After B26 | Row and count gone; checkbox unticks when the row is removed | | R32 | [REQ, BUG 162007, 161668] |
| B28 | Tick Include all workspace smartphones | Recipients step | All Workspace Smartphones row; name and badge both "All Workspace Smartphones"; count only active smartphones | | R31, R37 | [REQ, BUG 162882, 162503] |
| B29 | Replace recipients with All Users + All Devices, Save | Existing template | Saves successfully | | R41 | [BUG 162879] |
| B30 | Select rows, Remove Selected; row Quick Action Remove | 3+ recipients | Selected rows removed; "Selected recipients (X)" updates | | R34 | [REQ] |
| B31 | Reopen the template after saving recipients of mixed types | Template with User, Security Role, Smartphone | Same order as added; Security Role name unchanged | | R35 | [BUG 162655, 162599] |
| B32 | Review step | Template with known recipients | Details and counts match what was entered; Email/SMS counts follow R37; disabled channels hidden | | R38, R39 | [REQ] |
| B33 (SUPERSEDED 2026-11-22, see 0.2) | Review with at least one recipient lacking an enabled channel | e.g. Mobile Number only with SMS off | Estimated Reach below 100%, amber, "[X] recipients will not receive this broadcast", View Recipients opens the list | Exact thresholds: formula only | R40 | [REQ] |
| B34 | Click Save on Review | All steps valid | Dialog closes, template shown in grid, one audit record | Save with no edit on an existing template still saves | R41, R44 | [REQ] |
| B35 | Click Cancel, or press Esc, mid-wizard | Data entered | Dialog closes; nothing saved; no confirm dialog is specified (Q18) | | R12, R13 | [REQ] |
| B36 | Click steppers after finishing all steps | New dialog | Jump to Step 3 or 4 works | | R14 | [BUG 162069] |
| B37 | Create a Broadcast Event, pick the template in Details | Template with recipients, PDF, questions | Fields, channels, recipients and questions load; Review total includes the template recipients (CS-011) | Event limited to Pre-send; never click Send unless Total Selected = 1 | R43 | [REQ, BUG 162958] |
| B38 | Create an event with "No Template Selected" after choosing a template | Same | Defaults for Title, Subtitle, Message, Delivery return | | R43 | [BUG 162520] |
| B39 | Edit a template, then open an event created from it earlier | Existing event/draft | Event keeps its own copy of questions; effect of template edits on existing drafts: Q19 | | R28, R42 | [REQ] |
| B40 | Create, edit, delete a template, then open Audit Logs > Record Management | Audit access | One record per action; Entity Type "Broadcasts Template"; Entity Name = template name | | R44 | [BUG] |
| B41 | Switch the interface to French; Dark Mode | Language and theme changed | Template screens translated; contrast readable | Restore language and theme after | R46 | [BUG] |
| B42 | Change user language/permission to a WPA user and open a template | WPA user fixture | Template opens, no redirect | Q1 for the allowed actions | R45 | [BUG 162126] |

## 4. Business logic and rules
| ID | Rule | Roles / permissions | Limits / formula / format | Related screens | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | A template name is unique per workspace after trimming leading and trailing spaces | Workspace Admin | Case and Unicode handling unknown (Q2); length limit unknown (Q20) | Broadcast Events > Create | 161010, BUG 162417, 162525 | [REQ] |
| L2 | Only one default template per organization; setting a new default clears the old one | Workspace Admin | n/a | Broadcast Events: default preselected | 161010, digest B034-TPL-02 | [REQ] |
| L3 | Priority default = f(Category): Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low | Any | n/a | Same mapping as Broadcast Events | 161010 | [REQ] |
| L4 | All channels off blocks Next/Back/stepper; Cancel stays | Any | Helper text exact | Template and event wizard | 161010 | [REQ] |
| L5 | Estimated Reach = recipients with at least one enabled and usable channel / Total selected x 100; unique recipients; green 100%, amber below | Any | Whole number or decimal not specified | Review | 161010 | [REQ] |
| L6 | Channel counts: smartphone +1 Push (signed in or not); Mobile Number +1 SMS; Email Address +1 Email; User with both +1 Email and +1 SMS; group/role/all-users members resolved | Any | Count shown per row is current membership, recalculated on Review and when the template is used | Review, Recipients table | 161010 comments, BUG 162549 | [REQ] |
| L7 | AD Group / Security Role / All Workspace Users are dynamic: resolved and deduplicated when the Broadcast Event is created, not when the template is saved | n/a | Example from product: 1,000 users at save, 1,005 at use, event uses 1,005 | Broadcast Events > Recipients, Review | comments 12343543, 12344265 | [REQ] |
| L8 | Include all workspace users disables User/AD Group, Security Role and Smartphone search; Mobile and Email stay | n/a | n/a | Recipients step | 161010, 161750, comment 12344265 | [REQ] |
| L9 | Response Mode default Standard Response; Questionnaire adds a question step; questions are copied to events and independent after creation | n/a | Answer types Short text, Single select, Multi-select; Required default off (User Guide) | Broadcast Events > Questionnaire | 161010, User Guide extract | [REQ] |
| L10 | Inactive or deleted users/smartphones: bug 162999 asked to hide them from the template Recipients list, but the newest decision in the digest keeps the template presentation unchanged for this release and excludes inactive/deleted recipients when the Event is created or sent | n/a | | Template Recipients, Event Review | Gaps_Index B033-GAP-03, digest B168-RECIPIENT-RESOLUTION | [REQ digest] CONFLICT, Q21 |
| L11 | A template can add recipients to an event: with one chosen recipient the Review total can rise (22 observed on an older build) | n/a | Total must equal the intended recipients before any Send | Broadcast Events > Review | CS-011, Broadcast_Event_UI_Notes | [UI old] |
| L12 | Template list REST paging and ordering (skip 0, top 1-100 default 10; default order created desc; search template name) | Organization Admin per digest | See R47 | API only | 162822 | [REQ digest] |

## 5. UX / layout
No measured values exist. The Figma design (PLUS-5047 Settings > Templates > Broadcasts) is linked in ADO comments but was not exported to the workspace, so it is a design clarification and not a rule. Layout behaviours that earlier closed bugs expected (verify only with a measured or full-scale check): Message replacement icon at the top-right of the Message field (161658); no unnecessary whitespace at the top of the dialog (161744); no extra gaps between Template Name, Description and Default Template (161945); Smart Search inside the dialog boundaries (161654); no redundant vertical scrollbar in the Filter panel (161656) or Show/Hide Columns (162035); Delete icon of answer options centered with the answer field (162545).

| ID | Item | Measured value or Figma ref | Viewport | Tag |
|---|---|---|---|---|
| X1 | Dialog top whitespace, field gaps, Message icon position | Not measured | Not set | NOT TESTED until measured |

## 6. Open questions (send to BA)
| ID | Question | Why it matters | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Which roles can see and edit Settings > Templates > Broadcasts (Workspace Admin, users granted Broadcast Event Management, WPA)? What does a user without rights see? | B2, B42, permission cases | not asked | |
| Q2 | Is the duplicate-name check and the search case-insensitive? Is Unicode normalized? | B3, B11, L1 | not asked | |
| Q3 | Search: UI intent is Name or Description (161011, bug 162993) but the API text says name only. Which is canonical? | B3 | not asked (digest B038-GAP-03) | |
| Q4 | What do the toolbar and bulk actions do when several rows are selected (bulk delete only?) | B6, U9 | not asked | ANSWERED-OBS: several rows show no action (L9) |
| Q5 | Default sort order of the list: alphabetical, or created descending as in the API? | U6, B1 | not asked | ANSWERED-OBS: factory view newest first, no sort indicator (B2) |
| Q6 | Is the Created end date inclusive? What if only Start or only End is set? | B4 | not asked | ANSWERED-OBS: both ends inclusive; Start alone works; a later Start clears the End (L6, B6) |
| Q7 | Wording of the Delete confirm dialog; is a "Type Delete" confirmation needed? | U39, B9 | not asked | |
| Q8 | After Make a Copy, what opens (the Info step as for events, or the list)? What exact name does the copy get? | B8 | not asked | ANSWERED-OBS: copy is created at once as Copy of <Name> (1) (L11, B4) |
| Q9 | Can the default template be deleted? What becomes the default then? | B9, L2 | not asked | ANSWERED-OBS: no new default; new Events show No Template Selected (B9) |
| Q10 | What happens to events or drafts that used a template when the template is deleted or edited? | B9, B39 | not asked | |
| Q11 | If the user overrides Priority and then changes Category, does Priority reset? What is Priority when Category is None? | B13, B14 | not asked | |
| Q12 | PDF: allowed types, maximum size, zero byte, error text | B16 | not asked | |
| Q13 | Switching Response Mode away from Questionnaire and back: are the questions kept? | B18 | not asked | ANSWERED-OBS: kept in one session; gone after Save in None and reopen (Events OQ-18) |
| Q14 | Single/Multi-select question with no or one option: allowed? Limits on questions and options? | B19 | not asked | PARTLY: no option gives Invalid Answers (Round 6); no limit at 101 questions and 60 options (B10) |
| Q15 | Removing or reordering a question that another question's Display Rule depends on | B20 | not asked | |
| Q16 | Error text and rules for invalid Mobile Number / Email Address; maximum recipients | B24 | not asked | ANSWERED-OBS: Error - Invalid mobile number. (type lookup); email local part 64 ok, 65 rejected (P1, Round 6) |
| Q17 | Are inactive Recipient Lists shown in the Recipient List dropdown? | B25 | not asked | ANSWERED-OBS: inactive lists are not offered (Round 6) |
| Q18 | Is there an "unsaved changes" confirmation on Cancel/Esc? | B35 | not asked | ANSWERED-OBS: no confirmation on Cancel or Esc (Round 6) |
| Q19 | Do template edits change drafts or Scheduled events already created from it? | B39 | not asked | |
| Q20 | Length limits for Template Name, Description, Title, Subtitle, Message | Boundary cases | not asked | ANSWERED-OBS: Name 255 saved; 600 Name, Title or Subtitle closes the dialog on Save without a message; Message 6000 saved (P3, Round 6) |
| Q21 | Inactive users and smartphones in the template Recipients list: bug 162999 vs the digest decision to keep the presentation. Which behaviour is expected on the current build? | L10 | not asked | |
| Q22 | Subtitle is marked required in the template (Subtitle*) but is optional in the Broadcast Event editor. Which is intended? | U17, validation cases | not asked (digest B036-GAP-01) | ANSWERED-OBS: Subtitle is required in both dialogs (Events W5) |
| Q23 | Review still lists Response Due although the Response Due time was removed on 2026-08-11. Is the field shown in the template Review? | U35, B32 | not asked | ANSWERED-OBS: Response Due is not shown (D3) |
| Q24 | Smartphone search is "Enabled when Include all workspace users is unchecked" (161750). Should it follow Include all workspace smartphones instead? | U28, B26 | not asked | |
| Q25 | The Availability column was removed on 2026-08-19 but the description table still lists it. Confirm it must not appear. Also the description says "favorite the File template list": confirm where Favorite lives for this list | R4, U3 | partly answered (column removed); favorite not asked | |
| Q26 | If a user is both inside All Workspace Users and added individually, are they deduplicated in the Review counts and in the event? (Asked in ADO on 2026-08-12; the answer covers resolving at creation, not this exact case) | L6, L7 | not asked directly | |
| Q27 | Step numbers: bug titles call Details Step 2, Recipients Step 3, Review Step 4, but with the Questionnaire step Recipients and Review shift by one. Confirm the step list for each Response Mode | U13 | not asked | |

## 7. Known bugs / exclusions
States come from the local ADO raw store (checked 2026-11-12). Exclude no scenario unless the user approves. Bugs below are regression sources, not exclusions.

| ADO ID | State (date checked) | Scenario | Exclude from tests? |
|---|---|---|---|
| 162999 | Closed in raw store 2026-11-12; the knowledge snapshot of 2026-10-23 and the Broadcast Events spec pack call it Active/New | Inactive users and smartphones in the template Recipients list; re-read the state before testing L10 | No (state conflict) |
| 162587 | New per knowledge snapshot 2026-10-23, not re-read | Count column pushed out of view when the recipient name is too long (Edit > Recipients) | Only if the user approves excluding the exact scenario |
| 161657, 161662, 162006, 161667, 162417, 162525 | Closed | Created template missing from grid; Next enabled with no recipient or duplicate name | No |
| 161668, 162007, 162879, 162882, 162484, 162287 | Closed | Include all workspace users / smartphones behaviours, Recipient List multi-select | No |
| 162549, 162503, 161977, 162039, 162588, 162599, 162655, 162097, 162542, 162497 | Closed | Counts, identifier, order and Security Role display | No |
| 162151, 162381, 162863, 163190, 162069, 162092, 162126 | Closed | Save without changes, default value saved, copy keeps PDF, ° in PDF file name, stepper navigation, Esc, WPA redirect | No |
| 162457, 162462, 162471, 162844, 162846, 162945, 162547, 162458 | Closed | Questionnaire step defects | No |
| 161839, 161918, 161849, 161666, 162027, 161651 | Closed | List filter, date format, bulk select, copy label, empty state | No |
| 162067, 162153, 162172 | Closed | Audit log entity type, name, duplicate records | No |
| 162337, 162520, 162576, 162590, 162594, 162958 | Closed | Template use inside Broadcast Events | No |
| 162223, 162127 | Closed | French translation, Dark Mode contrast | No |
| 162993 | Closed (PLUS-6148) | Search does not match description keywords | No |
| Cosmetic, closed | Closed | 161654, 161656, 161658, 161661, 161742, 161744, 161944, 161945, 161978, 162009, 162029, 162030, 162031, 162035, 162152, 162545, 162589, 161736, 161740 | No |

## 8. Coverage checklist (2026-11-12 baseline; current coverage is the test suite, see 0.4)
List: Display, Empty state, Search (valid / no match / Name vs Description), Created filter (range / single date / boundary), Favorite, Sort, Bulk select, Date format, Row click, Quick Actions, Make a Copy, Delete confirm and cancel · Info: required, duplicate, trim, Default Template · Details: defaults, tokens, PDF (add / remove / second / re-add), Category to Priority, channels all off, Response Mode · Questionnaire: add / edit / remove / reorder / rules / required · Recipients: each search type, Recipient List, Include-all x2, Remove, counts, order, avatars, inactive · Review: fields, counts, Estimated Reach (100% and below), View Recipients, back icon · Save then reopen · Cancel and Esc · Audit log · Use in Broadcast Events (select / No Template / default preselect / Follow-Up) · Language and Dark Mode · Permission/role.
This list only prompts the search for evidence; it creates no case without a matching row in sections 1-5.

## 9. Test case candidates (WRITTEN, see 0.4; the original list is kept below)
| TC ID | Title | Links | Type | Priority |
|---|---|---|---|---|
| TC-BTPL-001 | List columns, toolbar states, empty state | R2-R5, R11, B1, B6 | Manual | High |
| TC-BTPL-002 | Search by Name and by Description | R3, B3 | Manual | High |
| TC-BTPL-003 | Created date filter range and single date | R10, B4 | Manual | High |
| TC-BTPL-004 | Make a Copy keeps recipients, questions and PDF | R7, R20, B8 | Manual | High |
| TC-BTPL-005 | Delete with cancel and confirm | R5, B9 | Manual | High |
| TC-BTPL-006 | Duplicate name with leading/trailing spaces | R15, R16, B11 | Manual | Critical |
| TC-BTPL-007 | Default Template swaps and persists | R17, B12 | Manual | Critical |
| TC-BTPL-008 | Details defaults, tokens and Category to Priority | R18, R21, B13-B15 | Manual | High |
| TC-BTPL-009 | PDF add, remove, re-add, ° in file name | R19, R20, B16 | Manual | High |
| TC-BTPL-010 | All channels off blocks navigation | R23, B17 | Manual | Critical |
| TC-BTPL-011 | Questionnaire step visibility and question table | R24-R27, B18-B21 | Manual | High |
| TC-BTPL-012 | Recipients step: each search type and Next gating | R30, R33, B22-B24 | Manual | Critical |
| TC-BTPL-013 | Include-all checkboxes and disabled searches | R31, R32, B26-B28 | Manual | Critical |
| TC-BTPL-014 | Recipient counts and order after save and reopen | R35-R37, B31 | Manual | High |
| TC-BTPL-015 | Review fields, channel counts and Estimated Reach | R38-R40, B32, B33 | Manual | Critical |
| TC-BTPL-016 | Save, no-change Save, Cancel and Esc | R41, B34, B35 | Manual | High |
| TC-BTPL-017 | Audit log for create, edit, delete | R44, B40 | Manual | Medium |
| TC-BTPL-018 | Template applied in a new Broadcast Event (Pre-send) | R43, B37, B38 | Semi | Critical |

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Recipient handling has the most closed bugs of any area in this feature (recipient types, counts, order, avatars, Include-all); the exact share was not counted | ADO bug list, 2026-11-12 |
| K2 | Past defect | Template recipients inflate the Review total in an event (22 on a 1-recipient test; 18 with template "Vu Template - Test Replacement Token"); recipient and questionnaire lists once failed to load when a template was selected (162958); a template with a PDF failed to send with a 403 (162590) | CS-011, Broadcast_Event_UI_Notes, ADO |
| K3 | Test data / naming | Prefix `AI_QA_TEST_TPL_<run>_`, for example `AI_QA_TEST_TPL_20261112_Dup`. Needed fixtures: 1 active user with email and mobile, 1 active user with email only, 1 AD Group, 1 Security Role, 1 active and 1 inactive smartphone, 1 active Recipient List, one small PDF and one PDF whose name contains the ° character | proposed |
| K4 | Approved recipient | Vu Nguyen (QA owner), label only; at most one; check Total Selected = 1 first. Template tests themselves do not send | test-data-safety |
| K5 | Environment / setup | Reach-licensed QA workspace, Workspace Admin account, a second non-admin and a WPA account for permission cases (does not exist in this pack, confirm which fixtures exist in the workspace Account folder), language and theme can be changed. Read the build in Avatar > About first | proposed |
| K6 | Cleanup | Delete only templates created in this run. Default Template is a shared workspace setting: record the previous default before any test and restore it afterwards. Restore language and theme. Preserve failure evidence before cleanup | test-data-safety |
| K7 | Out of scope | Sending Broadcasts and email/SMS delivery rendering (tasks 161992, 161994, Broadcast E2E); REST API contract tests (162822 attachment not read); performance of very large lists | proposed |
| K8 | Existing coverage | The team workbook of 203 cases for this area exists (knowledge\Test_Cases\TC_BROADCAST-SETTINGS-AUTO.md, IDs BROADCAST-SETTINGS-AUTO-NNN, open questions OQ-01..22). Check it before writing new cases to avoid duplicates; it also covers Recipient Lists and Broadcast Event Management | knowledge\Test_Cases\README.md |

## Defaults verification 2026-11-19 (rule default-values-fresh-item)
Read in the New Broadcast Template dialog (cancelled, nothing saved) and the Broadcasts template list, build 5.0.0.1183.
- CONFIRMS: steps Info, Details, Recipients, Review; Template Name empty and required; "Default template" unchecked (UI label is lower-case "template"); Title and Subtitle "[category] Alert"; Message starts "Attention:" with tokens [priority], [category], [Workspace Name]; Activity & Push, Email and SMS On; Response Mode = Standard Response; Category and Priority empty (required).
- CONFIRMS Category -> Priority mapping on selection: Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low.
- CONFIRMS Show/Hide Columns: Name, Description, Created all checked.
- NOT re-verified on a fresh item: defaults of the send/cancel dialogs that depend on existing events (Cancel dialog "Send Follow-up" selected, default template preselected on a new event).

## 11. Shared dialog with Broadcast Events (added 2026-11-22, Round 7)
CLAR-BT-002 (QA lead, chat 2026-11-22): "the Settings > Templates > Broadcast dialog and the Alert Center Broadcast Event dialog are the same component". The Events Spec Pack (Broadcast_Events_SpecPack.md section 2.2) lists the Event dialog ids with the prefix `settings-broadcast-event-dialog-`, which agrees. Consequence for test cases: behaviour that Events observed in the shared steps (Details, Questionnaire, Recipients, Review) is used as the Expected Result of the template dialog (Basis "Documented + QA derived", Derivation line names the Events source). It was NOT re-observed in the template dialog in this round (writing round only, no UI run). The template dialog differs only in: Info step (Template Name, Description, Default template), no Save as Draft, no Send or Schedule step, final "Save" on Review. Any template-specific difference found at execution is a finding, not a failed case.

| ID | Shared-component finding | Events source (build 1199 unless noted) | Status |
|---|---|---|---|
| SC1 | Event and Template dialogs are one component; template-only parts are listed above | CLAR-BT-002; Events pack 2.2 | QA LEAD STATEMENT |
| SC2 | The first step shows no Back button (Events: Details; Template: Info, see TC-BTPL-032) | Events update (e) W2 | OBSERVED + QA LEAD APPROVED (Events) |
| SC3 | Category blank with Priority selected independently: Next disabled. Priority is blank and enabled before a Category is chosen | Events update (e) W1, update (j) | OBSERVED + QA LEAD APPROVED (Events) |
| SC4 | Priority menu offers Critical, High, Normal, Low with no blank option; selecting the same value again or pressing Backspace keeps the value | Events update 2026-11-22 OQ-66 | OBSERVED + QA LEAD APPROVED (Events) |
| SC5 | A token is inserted at the caret (Category in Title, Workspace Name in Subtitle, Priority in Message gave AA[Category]ZZ, BB[Workspace Name]YY, CC[Priority]XX). Review shows the tokens LITERALLY, unresolved | Events update (j), OQ-67 | OBSERVED + QA LEAD APPROVED (Events). DIFFERS from R18/B15 and TC-BTPL-050..052 (Review resolves tokens) - see Q-040 |
| SC6 | Questionnaire: duplicate answer options are accepted for Single Selection and Multi-Select; Multi-Select duplicates persisted after Save and reopen; Single Selection duplicates were accepted in an unsaved edit only | Events update (f), OQ-51 | OBSERVED + QA LEAD APPROVED (Events), partial |
| SC7 | Questionnaire size limits (questions, options, answer length) are unknown; 50/50/500 are provisional QA thresholds only | Events Q&A CLAR-005 (2026-11-22) | NO LIMIT CONFIRMED |
| SC8 | Display Rule default is Always Visible; when enabled the Condition is read-only "is equal to"; of earlier Multi-Select, Short Text and Single Selection questions only Single Selection is offered as parent | Events update (f), OQ-52, OQ-53 | OBSERVED + QA LEAD APPROVED (Events) |
| SC9 | Edit Question for a selection question shows editable answer fields, Remove buttons and Add option; no reorder control visible (other reorder mechanisms not excluded) | Events update (l), 2026-11-22 OQ-51 | OBSERVED + QA LEAD APPROVED (Events), partial |
| SC10 | Switching Response Mode away from Questionnaire and back without saving keeps the questions; after Save in None and reopen, switching back to Questionnaire shows No questions | Events update (f) OQ-18, update (h) | OBSERVED + QA LEAD APPROVED (Events) |
| SC11 | Questionnaire step controls from the Events baseline only (legacy, not independently verified): search placeholder "Search by Question" and search returns matching questions; row menu lists Edit and Remove; Quick Actions header has no extra text; full text of a truncated question on hover or focus | Events BASE-549, BASE-074, BASE-431, BASE-075, BASE-509 (bugs 162487, 162488 cited there; states not re-read) | BASELINE ONLY - NEED VERIFICATION |
| SC12 | User or AD Group search: empty query lists users and groups; a non-matching text gives no options and no no-match message; an already selected user is listed again marked selected | Events update (r) | OBSERVED + QA LEAD APPROVED (Events) |
| SC13 | Recipients baseline checks: Include all workspace users and smartphones are unchecked initially; User or AD Group and Security Role searches are enabled while Include all workspace users is unchecked; the Security Role list scrolls to every role with the right Project/Subsite name; the header checkbox selects every row and Remove selected removes only ticked rows; the Mobile Number country code can be changed; a Recipient List row shows its count and removal restores totals | Events BASE-554, 619, 077, 420, 423, 425 | BASELINE ONLY - NEED VERIFICATION |
| SC14 | Review at 100% Estimated Reach hides the below-100% warning and the View Recipients action; the percentage and progress bar are green at 100% and amber below | Events BASE-542, BASE-557 | BASELINE ONLY - NEED VERIFICATION |
| SC15 | Category, Priority (default and overridden) and Response Mode survive Save and reopen; Make a Copy keeps them; a template-based start copies Category, Priority and Response Mode | Events cases 183-192 (Draft), 529-537 (Copy), updates (h), (o), (w) | OBSERVED + QA LEAD APPROVED (Events) |
| SC16 | Pressing Esc while a Questionnaire question-row menu is open closes the whole wizard with nothing saved | Events B8 (build 1016, old) | OLD OBSERVATION - NEED VERIFICATION |
| SC17 | Section labels from the Events baseline: Details "PDF Attachement (optional)" (spelling as shown), "Delivery", "Send alerts via"; Recipients "Add recipients", "Search and add users, AD groups, security roles, mobile numbers, or email addresses.", "These recipients will receive the broadcast." | Events BASE-572 | BASELINE ONLY - NEED VERIFICATION |

### Open questions added in Round 7
| ID | Question | Why it matters | Affects |
|---|---|---|---|
| Q-040 | Events Review shows inserted tokens literally (SC5), but R18/B15 and TC-BTPL-050..052 expect Review to resolve them. Which is correct for the template Review (resolved at save, at Event creation, or at send)? | Two cases give opposite Expected Results | TC-BTPL-050, 051, 052 and the new token Review case |
| Q-041 | What is the template Review instruction text? Events shows "Please review the details below before sending or scheduling this broadcast.", which does not fit a Save-only template | Label case | new Review text case |
| Q-042 | Do duplicate answer options of a Single Selection question persist after Save and reopen? (Events saw them only in an unsaved edit) | Persistence | new duplicate Single Selection case |
| Q-043 | What are the product limits for questions per questionnaire, options per question and answer length? (CLAR-005: unknown) | Limit case | new limits case |
| Q-044 | Does Esc with a question-row menu open close the whole template dialog, and is that intended? | Dismiss behaviour | new Esc case |
| Q-045 | Confirm with BA/Dev that the Info step, the final Save and the missing Send/Schedule step are the only differences between the template dialog and the Event dialog (CLAR-BT-002 assumption behind every Round 7 case) | Basis of the shared-component cases | all Round 7 cases |

## 12. UI probe 2026-11-22 (Round 8, build 5.0.0.1199)
Full findings with ids D1..D11 (shared dialog) and L1..L12 (Broadcasts list): `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md`. The ids D# and L# are the anchors cited by the Round 8 cases (rule CLAR-BT-001: observed build behaviour is the Expected Result). CLAR-BT-003 (QA lead, 2026-11-22): a template keeps its tokens as text; they are applied when an Event item is created from it.

Summary: D1 the template dialog uses the data-testid prefix `settings-broadcast-event-dialog-` (supports CLAR-BT-002); D2 tokens stay unresolved on Details, Review, after Save and reopen, and in a new Event editor; D3 Review instruction is the Events wording; D4/D5 labels differ from the Events baseline; D7-D10 Questionnaire step observations; L2 sort, page size and columns are remembered per user, search and date filter are not; L3-L4 sort rules; L5 search rules and empty state; L6 Created filter rules; L7 paging; L8 columns; L9 selection toolbar; L10-L12 Quick Actions, Make a Copy naming "(1)", Delete confirmation.

### Question status after the probe
| ID | Status |
|---|---|
| Q-040 | ANSWERED-OBS (D2): Review shows tokens unresolved; TC-BTPL-050..052 revised |
| Q-041 | ANSWERED-OBS (D3): same Review instruction as Events |
| Q-042 | OPEN (duplicate Single Selection options after Save not probed) |
| Q-043 | OPEN (questionnaire limits unknown) |
| Q-044 | ANSWERED-OBS (D10): Esc closes the whole dialog |
| Q-045 | PARTLY: D1 supports the shared component; template-only differences still to be confirmed by BA/Dev |
| Q-046 | OPEN: tie-break of same-day templates when sorting (TC-BTPL-202, 348) |
| Q-047 | OPEN: End date earlier than Start date on the Created filter (TC-BTPL-201, 365) |
| Q-048 | OPEN: sorting keeps the current page instead of returning to page 1 (L4); intended? |
| Q-049 | OPEN: search and sort when the Description or Created column is hidden |
| Q-050 | OPEN: factory default sort and page size (remembered per user on the used account) |
| Q-051 | OPEN: Clear link of the Created group and Cancel after a change in Show/Hide Columns were not exercised |
| Q-052 | OPEN: Make a Copy naming of the first and later copies (L11 shows "(1)" on the first copy) |
| Q-053 | OPEN: at which step an Event applies the template tokens (Draft save, Send) |

## 13. Blank workspace probe 2026-11-22 (Round 9, build 5.0.0.1199)
Environment: blank workspace https://vublankv40.360awareqa.com/ (rule blank-workspace, CS-020). Findings B1..B11 are in section C of `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md`; the anchors B# are cited by the Round 9 cases. Template data created there was deleted (0 templates again); one Event Draft created from a template was deleted.

Question status after the blank workspace probe (updates section 12):
| ID | Status |
|---|---|
| Q-042 | ANSWERED-OBS (B10): duplicate Single Selection options persist after Save |
| Q-043 | OPEN: no limit up to 101 questions and 60 options; the product limit is unknown |
| Q-046 | ANSWERED-OBS (L3, B3): same-day ties follow creation time |
| Q-047 | PARTLY (B6): picking a Start after the End clears the End; approval of the rule open |
| Q-048 | OPEN: sort keeps the page; page-size change keeps the first visible row (B5) |
| Q-049 | ANSWERED-OBS (B7): search still matches a hidden Description; the sort stays when Created is hidden |
| Q-050 | ANSWERED-OBS (B2): first visit shows page size 10, no sort indicator, newest first |
| Q-051 | ANSWERED-OBS (B6, B7): Created Clear keeps the search; Cancel discards the column change |
| Q-052 | PARTLY (B4): copy suffix grows by 2 ((1), (3), (5)); whether intended is open |
| Q-053 | ANSWERED-OBS (B11): tokens stay unresolved in Review and are applied when the Draft is saved |

## 14. Probe of open Need Verification cases 2026-11-22 (Round 10, build 5.0.0.1199)
Findings P1..P4 are in section D of `Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md` (anchors P#). New question: Q-054 - which recipient state produces an Estimated Reach below 100%? Observed behaviour was used as Expected (CLAR-BT-001). Silent save failure for 600-character Name/Title/Subtitle (P3) and the 20-role cap of the Security Role list (P1) are product questions, not approved rules.
