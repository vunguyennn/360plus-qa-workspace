# Project List and Create Project Test Cases

Source: Project_List_and_Create_Project_Test_Cases.xlsx

Supplement: image(1).png and user clarification — duplicate-name validation and configured date formats.

Total test cases: 289. Test Case IDs follow TC-PROJECT-NNN in document order. Existing case IDs and blank Auto values are preserved. Tag is @smoke for High/Critical and blank for other priorities. Automation Suitability is not an execution result.

## Project List

### Navigation and Layout

#### TC-PROJECT-001 — Verify Projects opens from Spaces

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least two permitted projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Inspect breadcrumb and page content.

**Expected Results**

1. The Projects list opens in the current workspace.
2. The breadcrumb shows Home \> Spaces \> the configured Project plural label.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-002 — Verify Project grid displays documented columns

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects with complete list data.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Read the grid header from left to right.

**Expected Results**

1. The grid displays selection, Photo, configured Project Name, Status, Team Name, Start Date, End Date, Created, and row quick actions.
2. Each value remains associated with the correct project.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-003 — Verify search placeholder uses the configured Project label

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Source configuration: Project singular = Project 1.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Inspect the search placeholder.

**Expected Results**

1. The placeholder reads Search by project 1 or team name for the source configuration.
2. For other configurations, the configured Project singular term replaces project 1.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-004 — Verify Create button is displayed on Project List

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

User with Project Create permission.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Locate the circular plus button beside search.

**Expected Results**

1. Create (+) is visible and enabled.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-005 — Verify rows display the correct Project and Team names

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_A under AI\_QA\_TEST\_Team\_A; AI\_QA\_TEST\_Project\_B under AI\_QA\_TEST\_Team\_B.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Locate both fixtures and compare their names and teams.

**Expected Results**

1. Both Project names match the prepared records.
2. Each row displays its own parent Team name.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-006 — Verify Active Project status is displayed

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_Active; Status: Active.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Locate the Active fixture.
5. Read the Status badge.

**Expected Results**

1. The badge displays Active.
2. The badge uses the green presentation shown in the source.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-007 — Verify Inactive Project status is displayed

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_Inactive; Status: Inactive.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Locate the Inactive fixture.
5. Read the Status badge.

**Expected Results**

1. The badge displays Inactive.
2. The badge uses the amber presentation shown in the source.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-008 — Verify Photo column displays project initials when no photo is set

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

AI\_QA\_TEST\_Project\_A without photo.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Inspect the Photo cell for the no-photo fixture.

**Expected Results**

1. An initials avatar is displayed.
2. There is no broken image or empty overlapping control.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-009 — Verify Start Date, End Date, and Created belong to the correct row

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Fixture A: Start 2026-10-20, End 2026-10-22; fixture B: End blank.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Find both fixtures.
5. Compare each date cell with its saved value.

**Expected Results**

1. Start and End match the saved dates.
2. A blank End date is not replaced by an invented date.
3. Created contains the record creation date.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-010 — Verify Project labels follow workspace terminology

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Source labels: Project singular Project 1; plural Projects 2.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Inspect navigation, breadcrumb, search, and Project Name header.

**Expected Results**

1. The plural label is used for the page/navigation.
2. The singular label is used for the Project Name header and search text.

**Note**

List \| Source: Word images 1 and 5. Use the existing configured labels; changing workspace settings is not necessary for this check.

### Favorite

#### TC-PROJECT-011 — Verify page quick actions displays Favorite

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects page is not already favorited.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open the three-dot menu in the page header beside Filter.

**Expected Results**

1. The menu displays Favorite with the outline star icon.
2. The action belongs to the Projects page.

**Note**

List \| Source: Word image 2.

#### TC-PROJECT-012 — Verify Favorite adds Projects to the top toolbar

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects page is not already favorited.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open the page-header three-dot menu.
5. Click Favorite.
6. Inspect the top favorites toolbar.

**Expected Results**

1. A Projects shortcut appears using the configured Project plural label.
2. The current grid remains usable.

**Note**

List \| Source: Word images 2 and 3.

#### TC-PROJECT-013 — Verify Favorite action becomes Unfavorite

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects page has just been favorited.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open the page-header three-dot menu.

**Expected Results**

1. The action reads Unfavorite and uses a filled star.
2. Favorite is no longer offered for the same page state.

**Note**

List \| Source: Word image 3.

#### TC-PROJECT-014 — Verify clicking the Projects favorite opens Project List

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects shortcut exists in the top toolbar.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Navigate to Home.
5. Click the Projects shortcut in the toolbar.

**Expected Results**

1. The Projects list opens in the active workspace.
2. The shortcut does not open an individual project.

**Note**

List \| Source: Word image 3. Additional regression derived from the page shortcut.

#### TC-PROJECT-015 — Verify Unfavorite removes the Projects toolbar shortcut

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects page is already favorited.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open the page-header menu.
5. Click Unfavorite.
6. Inspect the toolbar and reopen the page menu.

**Expected Results**

1. The Projects shortcut is removed.
2. The page action changes back to Favorite.

**Note**

List \| Source: Word image 3. Additional regression derived from the Favorite toggle.

#### TC-PROJECT-016 — Verify repeated Favorite toggles do not duplicate the shortcut

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Projects initially not favorited.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Favorite Projects.
5. Unfavorite Projects.
6. Favorite Projects again.
7. Count the Projects shortcuts.

**Expected Results**

1. Exactly one Projects shortcut exists.
2. The page menu shows Unfavorite.

**Note**

List \| Source: Word images 2 and 3. Additional regression.

#### TC-PROJECT-017 — Verify favorite persistence after refresh against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Projects page favorited by the current user.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Favorite Projects if necessary.
5. Refresh and inspect the toolbar and page menu.

**Expected Results**

1. Favorite state after refresh matches the approved user-preference persistence rule.

**Note**

List \| Source: Word image 3. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Empty State

#### TC-PROJECT-018 — Verify an empty workspace displays No Projects

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared QA workspace with zero Projects; no search or filters applied.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Inspect the center of the empty list.

**Expected Results**

1. The folder/star empty-state icon is displayed.
2. The title reads No Projects using the configured plural label.
3. Supporting text reads Get started by creating a new Project. using the configured singular label.
4. No stale Project rows are visible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

#### TC-PROJECT-019 — Verify empty Project List provides both Create entry points

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared QA workspace with zero Projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Inspect the toolbar and empty-state action.

**Expected Results**

1. The circular Create (+) button remains visible.
2. The central New Project button is visible with the configured singular label.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

#### TC-PROJECT-020 — Verify New Project from the empty state opens Create

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared QA workspace with zero Projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Click the central New Project button.
4. Inspect the modal and click Cancel.

**Expected Results**

1. The New Project dialog opens with the documented creation fields.
2. Cancel closes the dialog without adding a Project.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

#### TC-PROJECT-021 — Verify empty-state Create entry points open the same form

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Prepared QA workspace with zero Projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Open the form through New Project; record title, fields, and required states.
4. Click Cancel, then open through the toolbar Create (+).
5. Compare the forms.

**Expected Results**

1. Both entry points open the same New Project form.
2. Required fields, Password Type behavior, and available retention controls match for the same workspace settings.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

#### TC-PROJECT-022 — Verify empty Project List reports zero and disables paging

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Prepared QA workspace with zero Projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Read the footer and inspect all navigation arrows.

**Expected Results**

1. The range displays 0 of 0.
2. First, Previous, Next, and Last are disabled.
3. Items per page remains visible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

#### TC-PROJECT-023 — Verify creating the first Project replaces the empty state

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared QA workspace with zero Projects; Team AI\_QA\_TEST\_Team\_A exists.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Click New Project.
4. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and number, Active status, AI\_QA\_TEST\_Office, and a valid Start date. Keep System Generated.
5. Click Save and wait for success.
6. Clear any list search/filter.

**Expected Results**

1. The created Project appears.
2. No Projects and the empty-state central action are no longer displayed.
3. The total is one.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.4, image 5.

### Search

#### TC-PROJECT-024 — Verify search by exact Project name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Query: AI\_QA\_TEST\_Project\_A; prepare matching and nonmatching projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Enter AI\_QA\_TEST\_Project\_A in search.
5. Wait for results and inspect all returned rows across pages.

**Expected Results**

1. Every returned row matches the Project name query.
2. Known matching permitted fixtures are returned.
3. The footer reflects the filtered set.

**Note**

List \| Source: Word image 1. Additional search regression derived from the documented search placeholder.

#### TC-PROJECT-025 — Verify search by partial Project name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Query: Project\_A; prepare matching and nonmatching projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Enter Project\_A in search.
5. Wait for results and inspect all returned rows across pages.

**Expected Results**

1. Every returned row matches the Project name query.
2. Known matching permitted fixtures are returned.
3. The footer reflects the filtered set.

**Note**

List \| Source: Word image 1. Additional search regression derived from the documented search placeholder.

#### TC-PROJECT-026 — Verify search by exact Team name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Query: AI\_QA\_TEST\_Team\_A; prepare matching and nonmatching projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Enter AI\_QA\_TEST\_Team\_A in search.
5. Wait for results and inspect all returned rows across pages.

**Expected Results**

1. Every returned row matches the Team name query.
2. Known matching permitted fixtures are returned.
3. The footer reflects the filtered set.

**Note**

List \| Source: Word image 1. Additional search regression derived from the documented search placeholder.

#### TC-PROJECT-027 — Verify search by partial Team name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Query: Team\_A; prepare matching and nonmatching projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Enter Team\_A in search.
5. Wait for results and inspect all returned rows across pages.

**Expected Results**

1. Every returned row matches the Team name query.
2. Known matching permitted fixtures are returned.
3. The footer reflects the filtered set.

**Note**

List \| Source: Word image 1. Additional search regression derived from the documented search placeholder.

#### TC-PROJECT-028 — Verify search with no matches displays an empty result

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Query: AI\_QA\_TEST\_NOT\_FOUND\_\<unique run ID\>.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Enter the unmatched query.
5. Wait for results.

**Expected Results**

1. No project rows are shown.
2. The displayed total is zero and unavailable page controls are disabled.

**Note**

List \| Source: Word image 1. Additional search negative coverage; exact empty-state wording is not supplied.

#### TC-PROJECT-029 — Verify clearing search restores the Project list

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

An applied search matching a subset.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Apply AI\_QA\_TEST\_Project\_A in search.
5. Clear the text.
6. Wait for the grid update.

**Expected Results**

1. The original unfiltered permitted records and total return.
2. No stale search result remains.

**Note**

List \| Source: Word image 1. Additional search regression.

#### TC-PROJECT-030 — Verify unmatched search displays the documented no-result content

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Workspace contains Projects; search AI\_QA\_TEST\_NO\_MATCH\_\<unique run ID\>.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Enter the unmatched query and wait for results.
4. Inspect the empty-result content.

**Expected Results**

1. The no-result search icon is shown.
2. The title reads No results found.
3. Supporting text reads Try adjusting your search or filter options to find what you're looking for.
4. The search field keeps the entered text and displays its clear X.
5. Clear Filters is displayed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.5, image 6.

#### TC-PROJECT-031 — Verify Clear Filters restores Projects after an unmatched search

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Workspace contains Projects; record the unfiltered total.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Apply an unmatched search.
4. Click Clear Filters.
5. Inspect search, results, and footer.

**Expected Results**

1. The search text clears.
2. No results found disappears and the original Project set returns.
3. The footer matches the restored data.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.5, image 6.

#### TC-PROJECT-032 — Verify search clear X restores Projects from no results

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Workspace contains Projects; no other active filter.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Apply an unmatched search.
4. Click X in the search field.

**Expected Results**

1. The query clears.
2. The unfiltered Project rows and total return.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.5, image 6.

#### TC-PROJECT-033 — Verify no-result search keeps Create and zero-result paging

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Workspace contains Projects; an unmatched query is applied.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Navigate to Spaces \> Projects and wait for the list to load.
3. Inspect the Create button and footer.

**Expected Results**

1. The toolbar Create (+) button remains available.
2. The footer displays 0 of 0 and all paging arrows are disabled.
3. The screen displays No results found rather than the initial No Projects state.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, section 1.5, image 6.

### Filters

#### TC-PROJECT-034 — Verify Filter panel exposes Created and Status

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Source list view.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click Filter to display the panel if collapsed.
5. Inspect its controls.

**Expected Results**

1. The panel shows Created with a start/end date control.
2. Status offers Active and Inactive.

**Note**

List \| Source: Word image 1.

#### TC-PROJECT-035 — Verify Status filter returns Active projects

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepare both Active and Inactive projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open Filter.
5. Select only Active in Status.
6. Inspect the returned rows across pages.

**Expected Results**

1. Only Active projects are returned.
2. The footer count matches the filtered records.

**Note**

List \| Source: Word image 1. Additional filter regression derived from displayed options.

#### TC-PROJECT-036 — Verify Status filter returns Inactive projects

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepare both Active and Inactive projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open Filter.
5. Select only Inactive in Status.
6. Inspect the returned rows across pages.

**Expected Results**

1. Only Inactive projects are returned.
2. The footer count matches the filtered records.

**Note**

List \| Source: Word image 1. Additional filter regression derived from displayed options.

#### TC-PROJECT-037 — Verify Created date range filters Project List

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Fixtures created before, inside, and after a known range.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open Filter.
5. Set the Created range around the inside fixture.
6. Inspect all resulting pages.

**Expected Results**

1. Every returned record has a Created date inside the chosen range.
2. Known inside fixtures are included and outside fixtures excluded.

**Note**

List \| Source: Word image 1. Additional filter regression; confirm inclusive boundary and timezone rules before asserting exact cutoffs.

#### TC-PROJECT-038 — Verify search and Status filter apply together

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team A contains both statuses; Team B also contains Active projects.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Search for AI\_QA\_TEST\_Team\_A.
5. Apply Status Active.

**Expected Results**

1. Every returned row belongs to Team A and is Active.
2. Nonmatching teams and Inactive projects are excluded.

**Note**

List \| Source: Word image 1. Additional combined-filter regression.

### Paging

#### TC-PROJECT-039 — Verify Items per page provides the documented options

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Project list is loaded.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open Items per page.
5. Read every available option.

**Expected Results**

1. The options are 5, 10, 25, 50, 100, and 250.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-040 — Verify Items per page supports 5

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 5.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 5 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 5.
2. The first page contains 5 records when at least 5 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-041 — Verify Items per page supports 10

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 10.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 10 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 10.
2. The first page contains 10 records when at least 10 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-042 — Verify Items per page supports 25

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 25.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 25 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 25.
2. The first page contains 25 records when at least 25 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-043 — Verify Items per page supports 50

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 50.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 50 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 50.
2. The first page contains 50 records when at least 50 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-044 — Verify Items per page supports 100

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 100.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 100 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 100.
2. The first page contains 100 records when at least 100 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-045 — Verify Items per page supports 250

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 251 authorized AI\_QA\_TEST\_ projects; Page size: 250.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters.
5. Select 250 in Items per page.
6. Wait for the grid to update.
7. Count visible records and read the footer.

**Expected Results**

1. The control displays 250.
2. The first page contains 250 records when at least 250 records are available.
3. The footer range matches the rows and the total dataset count is unchanged.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-046 — Verify Next page navigation

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Page size: 5; at least 12 authorized projects; start on page 1 with at least three pages.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 5 items per page.
5. Prepare the state: start on page 1 with at least three pages.
6. Click Next.
7. Read rows and footer.

**Expected Results**

1. The second page is shown and the displayed range advances by the selected page size.
2. Rows match the displayed range without stale rows from the previous page.

**Note**

List \| Source: Word image 1. Additional pagination regression derived from visible controls.

#### TC-PROJECT-047 — Verify Previous page navigation

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Page size: 5; at least 12 authorized projects; start on page 2.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 5 items per page.
5. Prepare the state: start on page 2.
6. Click Previous.
7. Read rows and footer.

**Expected Results**

1. The previous page is shown and its displayed range is correct.
2. Rows match the displayed range without stale rows from the previous page.

**Note**

List \| Source: Word image 1. Additional pagination regression derived from visible controls.

#### TC-PROJECT-048 — Verify First page navigation

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Page size: 5; at least 12 authorized projects; start on a middle page.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 5 items per page.
5. Prepare the state: start on a middle page.
6. Click First.
7. Read rows and footer.

**Expected Results**

1. Page 1 is shown and First/Previous are disabled.
2. Rows match the displayed range without stale rows from the previous page.

**Note**

List \| Source: Word image 1. Additional pagination regression derived from visible controls.

#### TC-PROJECT-049 — Verify Last page navigation

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Page size: 5; at least 12 authorized projects; start on page 1 with multiple pages.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 5 items per page.
5. Prepare the state: start on page 1 with multiple pages.
6. Click Last.
7. Read rows and footer.

**Expected Results**

1. The last valid page is shown and Next/Last are disabled.
2. Rows match the displayed range without stale rows from the previous page.

**Note**

List \| Source: Word image 1. Additional pagination regression derived from visible controls.

#### TC-PROJECT-050 — Verify final page displays the remaining records

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Exactly 12 permitted projects; Page size: 5.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 5 items per page.
5. Click Last.

**Expected Results**

1. Two records are displayed.
2. The footer reads 11–12 of 12 and Next/Last are disabled.

**Note**

List \| Source: Word image 1. Additional pagination boundary coverage.

#### TC-PROJECT-051 — Verify total count remains stable when page size changes

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least 251 permitted projects; no concurrent data changes.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Clear search and filters and record the total.
5. Select 5, 10, 25, 50, 100, and 250 in turn.
6. Compare the total after each change.

**Expected Results**

1. The total stays unchanged.
2. The visible range and number of pages reflect the selected size.

**Note**

List \| Source: Word image 4.

#### TC-PROJECT-052 — Verify Items per page persistence after refresh against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Page size set to 50.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select 50 items per page.
5. Refresh and inspect page-size value and rows.

**Expected Results**

1. Page size and rows match the approved persistence rule.

**Note**

List \| Source: Word image 4. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Show/Hide Columns

#### TC-PROJECT-053 — Verify Show Hide Columns opens from the grid header

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Grid header column-chooser icon.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the Show/Hide Columns icon at the right of the grid header.

**Expected Results**

1. The column-selection control opens without changing project data.

**Note**

List \| Source: Word image 1. The source shows the entry point only; supported options and persistence require confirmation.

#### TC-PROJECT-054 — Verify Show Hide Columns displays the complete documented control list

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Configured Project singular: Project 1.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns using the grid-header icon.
4. Inspect the options and footer.

**Expected Results**

1. Select All and the seven columns Photo, Project 1 Name, Status, Team Name, Start Date, End Date, and Created are displayed.
2. Each column has a checkbox.
3. Cancel and OK are displayed.

**Note**

List \| Source: image(3).png and user clarification on column reordering. Use the configured Project singular label in place of Project 1 in other workspaces.

#### TC-PROJECT-055 — Verify column checkbox states match grid visibility

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Source screenshot state: Photo visible; other six data columns hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the source visibility state through Show/Hide Columns and OK.
4. Reopen Show/Hide Columns.
5. Compare every checkbox with the grid.

**Expected Results**

1. Photo is checked; Project Name, Status, Team Name, Start Date, End Date, and Created are unchecked.
2. Only Photo is visible among the seven configurable data columns.
3. Selection checkboxes and row quick actions remain usable.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-056 — Verify hiding Photo removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Photo.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Photo.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Photo header and cells are hidden.
2. Photo is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-057 — Verify hiding Project Name removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Project Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Project Name.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Project Name header and cells are hidden.
2. Project Name is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-058 — Verify hiding Status removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Status.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Status.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Status header and cells are hidden.
2. Status is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-059 — Verify hiding Team Name removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Team Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Team Name.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Team Name header and cells are hidden.
2. Team Name is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-060 — Verify hiding Start Date removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Start Date.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Start Date.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Start Date header and cells are hidden.
2. Start Date is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-061 — Verify hiding End Date removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: End Date.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only End Date.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. End Date header and cells are hidden.
2. End Date is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-062 — Verify hiding Created removes its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible; target: Created.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns, select all seven columns, and click OK.
4. Record the current visible row order and total.
5. Reopen Show/Hide Columns.
6. Uncheck only Created.
7. Click OK.
8. Reopen the chooser and inspect its state.

**Expected Results**

1. Created header and cells are hidden.
2. Created is unchecked in the chooser; the other six columns remain checked and visible.
3. The Project rows, total count, and row order are unchanged.
4. The grid realigns without blank gaps or overlapping row controls.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-063 — Verify showing hidden Photo restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Photo hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Photo through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Photo.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Photo is displayed once with values belonging to the correct Project.
2. Photo is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-064 — Verify showing hidden Project Name restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Project Name hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Project Name through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Project Name.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Project Name is displayed once with values belonging to the correct Project.
2. Project Name is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-065 — Verify showing hidden Status restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Status hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Status through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Status.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Status is displayed once with values belonging to the correct Project.
2. Status is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-066 — Verify showing hidden Team Name restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team Name hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Team Name through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Team Name.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Team Name is displayed once with values belonging to the correct Project.
2. Team Name is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-067 — Verify showing hidden Start Date restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Start Date hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Start Date through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Start Date.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Start Date is displayed once with values belonging to the correct Project.
2. Start Date is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-068 — Verify showing hidden End Date restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

End Date hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide End Date through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check End Date.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. End Date is displayed once with values belonging to the correct Project.
2. End Date is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-069 — Verify showing hidden Created restores its header and cells

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Created hidden; at least one other column visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Hide Created through Show/Hide Columns and click OK.
4. Reopen the chooser.
5. Check Created.
6. Click OK.
7. Inspect the grid and reopen the chooser.

**Expected Results**

1. Created is displayed once with values belonging to the correct Project.
2. Created is checked when the chooser is reopened.
3. Other visibility selections remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-070 — Verify Select All shows all configurable Project columns

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Only Photo initially visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns.
4. Click Select All so every column is checked.
5. Click OK.
6. Reopen Show/Hide Columns.

**Expected Results**

1. All seven configurable columns are visible.
2. Every column checkbox and Select All are checked.
3. The row-selection and quick-action controls remain usable.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-071 — Verify Select All is indeterminate for a partial selection

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least two columns visible; at least one hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns.
4. Check Photo and Project Name and uncheck the remaining data columns.
5. Inspect Select All.

**Expected Results**

1. Select All displays an indeterminate/minus state.
2. The individual checkboxes reflect the partial selection.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-072 — Verify Cancel discards pending column visibility changes

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns.
4. Uncheck Team Name and End Date.
5. Click Cancel.
6. Inspect the grid and reopen the chooser.

**Expected Results**

1. Team Name and End Date remain visible.
2. The chooser shows both columns checked.
3. No pending visibility change was applied.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-073 — Verify OK applies multiple column visibility changes together

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All seven columns visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns.
4. Uncheck Status, Start Date, and End Date.
5. Click OK.
6. Reopen the chooser.

**Expected Results**

1. The chooser closes after OK.
2. Status, Start Date, and End Date are hidden.
3. Photo, Project Name, Team Name, and Created remain visible.
4. The saved checkbox states match the grid.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-074 — Verify keeping only Photo visible matches the supplied screenshot

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Initial columns: all visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Open Show/Hide Columns.
4. Keep Photo checked and uncheck the other six columns.
5. Click OK.

**Expected Results**

1. Photo remains visible and displays the row avatars.
2. The other six data columns are hidden.
3. Selection checkboxes, row quick actions, and pagination remain usable.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

### Reorder Columns

#### TC-PROJECT-075 — Verify dragging a column from right to left changes grid order

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns visible; baseline order: Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the baseline column order and show all seven columns.
4. Drag Created from its header to immediately before Project Name.
5. Read all headers and compare row data.

**Expected Results**

1. The new order is Photo \> Created \> Project Name \> Status \> Team Name \> Start Date \> End Date.
2. No header or cell is duplicated or lost.
3. Each row retains its own values under the correct header.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-076 — Verify dragging a column from left to right changes grid order

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns visible; baseline order: Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the baseline order.
4. Drag Team Name to immediately after End Date.
5. Read all headers and compare row data.

**Expected Results**

1. The new order is Photo \> Project Name \> Status \> Start Date \> End Date \> Team Name \> Created.
2. The Team Name values move with the Team Name header.
3. Project identities and total count stay unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-077 — Verify Show Hide Columns follows the reordered grid columns

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns visible; baseline order: Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the baseline order.
4. Drag Created to immediately before Project Name.
5. Open Show/Hide Columns.
6. Compare the chooser column order from top to bottom with the grid headers from left to right.

**Expected Results**

1. The chooser order is Photo \> Created \> Project Name \> Status \> Team Name \> Start Date \> End Date.
2. The chooser order exactly matches the reordered grid.
3. All seven column checkboxes remain checked.
4. Select All stays at the top and Cancel/OK remain in the footer.

**Note**

List \| Source: image(3).png and user clarification on column reordering. This is the explicit user requirement: reordering grid columns must also reorder the Show/Hide Columns list.

#### TC-PROJECT-078 — Verify Show Hide Columns follows multiple consecutive column moves

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns visible; baseline order: Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the baseline order.
4. Move Created to immediately before Project Name.
5. Move Team Name to immediately after Photo.
6. Open Show/Hide Columns.

**Expected Results**

1. The grid and chooser both use Photo \> Team Name \> Created \> Project Name \> Status \> Start Date \> End Date.
2. Every data column appears once in both locations.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-079 — Verify reopening the chooser retains the latest column order

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Reordered grid: Created immediately before Project Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Show all seven columns and move Created before Project Name.
4. Open the chooser and record its order.
5. Click Cancel without changing any checkbox.
6. Reopen the chooser.

**Expected Results**

1. The chooser shows the same latest order on both openings.
2. Cancel does not revert a grid reorder completed before opening the chooser.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-080 — Verify hiding a reordered column preserves the order of remaining columns

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns visible; Created moved immediately before Project Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the reordered grid.
4. Open Show/Hide Columns.
5. Uncheck Created and click OK.
6. Reopen the chooser.

**Expected Results**

1. Created is hidden and unchecked.
2. The remaining visible grid columns retain their relative order.
3. The relative order of checked entries in the chooser matches the visible grid headers.
4. The hidden Created entry remains available for showing again.

**Note**

List \| Source: image(3).png and user clarification on column reordering. The exact position assigned to a hidden entry after future moves is not specified; compare the visible-column relative order.

#### TC-PROJECT-081 — Verify showing a hidden column keeps grid and chooser order synchronized

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Created reordered before Project Name and then hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Show all columns, move Created before Project Name, then hide Created and apply.
4. Reopen the chooser, check Created, and click OK.
5. Read the grid order.
6. Reopen the chooser and compare its column order.

**Expected Results**

1. Created returns exactly once with the correct values.
2. The full chooser order matches the full visible grid order after restoration.
3. Other column checkboxes remain unchanged.

**Note**

List \| Source: image(3).png and user clarification on column reordering. Restoration position is not separately specified; this case asserts synchronization rather than inventing a restore-position rule.

#### TC-PROJECT-082 — Verify Select All after reordering preserves the current column sequence

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

All columns reordered with Created before Project Name; then Status hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the stated order and visibility.
4. Open Show/Hide Columns.
5. Select All and click OK.
6. Reopen the chooser and compare order.

**Expected Results**

1. All seven columns are visible and checked.
2. Previously visible columns keep their relative order.
3. The chooser order matches the grid order.
4. Showing all columns does not reset the grid to an unrelated default order.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-083 — Verify Cancel after reordering preserves applied order and visibility

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Created moved before Project Name; all columns visible.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Prepare the reordered grid.
4. Open Show/Hide Columns and uncheck Team Name.
5. Click Cancel.
6. Reopen the chooser.

**Expected Results**

1. The completed grid reorder remains applied.
2. Team Name remains visible and checked.
3. The chooser order continues to match the grid order.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-084 — Verify restoring the original column order updates the chooser

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Baseline: Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created; start with Created before Project Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Show all columns and place Created before Project Name.
4. Drag Created back to immediately after End Date.
5. Open Show/Hide Columns.

**Expected Results**

1. Both the grid and chooser show Photo \> Project Name \> Status \> Team Name \> Start Date \> End Date \> Created.
2. No stale reordered entry remains.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-085 — Verify search preserves current column order and visibility

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_A exists; Created reordered before Project Name; End Date hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Show all columns, move Created before Project Name, then hide End Date and apply.
4. Search for AI\_QA\_TEST\_Project\_A.
5. Open Show/Hide Columns and compare its entries with the grid.

**Expected Results**

1. The search results retain the current column order.
2. End Date stays hidden and unchecked.
3. Checked chooser entries match the visible grid headers in relative order.
4. Rows and totals reflect the search results.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-086 — Verify pagination preserves current column order and visibility

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least 12 permitted projects; page size 5; Created reordered; End Date hidden.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Select 5 items per page.
4. Move Created before Project Name and hide End Date.
5. Navigate to the next page.
6. Open Show/Hide Columns.

**Expected Results**

1. The new page keeps the same column order and visibility.
2. The chooser matches the current headers.
3. Rows belong to the current page and values remain under the correct headers.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

#### TC-PROJECT-087 — Verify sorting a reordered column sorts its own values

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least three distinct Created dates; Created moved before Project Name.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to load.
3. Show all columns and move Created before Project Name.
4. Click Created until descending sort is active.
5. Inspect the dates, sort indicator, and corresponding Project names.
6. Open Show/Hide Columns.

**Expected Results**

1. Created values are sorted newest first.
2. The active indicator belongs to Created in its new position.
3. Each Project retains its associated values.
4. The chooser order still matches the grid.

**Note**

List \| Source: image(3).png and user clarification on column reordering.

### Sorting

#### TC-PROJECT-088 — Verify initial Created sort indicator points downward

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use a clean list preference state.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Inspect the Created header and compare the visible creation dates.

**Expected Results**

1. Created displays a downward sort indicator as shown in the source.
2. The visible creation dates are ordered newest first.

**Note**

List \| Source: Word image 1. The screenshot shows this initial state; use clean preferences to avoid a saved-sort override.

#### TC-PROJECT-089 — Verify Project Name sorts ascending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_A; AI\_QA\_TEST\_Project\_B; AI\_QA\_TEST\_Project\_C.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Project Name header until ascending sort is active.
5. Read the Project Name values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Project Name and shows ascending.
2. Matching fixtures occur in this order: AI\_QA\_TEST\_Project\_A \> AI\_QA\_TEST\_Project\_B \> AI\_QA\_TEST\_Project\_C.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Use the configured Project singular label for Project Name; simple ASCII fixtures avoid undefined locale or case collation.

#### TC-PROJECT-090 — Verify Project Name sorts descending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Project\_A; AI\_QA\_TEST\_Project\_B; AI\_QA\_TEST\_Project\_C.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Project Name header until descending sort is active.
5. Read the Project Name values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Project Name and shows descending.
2. Matching fixtures occur in this order: AI\_QA\_TEST\_Project\_C \> AI\_QA\_TEST\_Project\_B \> AI\_QA\_TEST\_Project\_A.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Use the configured Project singular label for Project Name; simple ASCII fixtures avoid undefined locale or case collation.

#### TC-PROJECT-091 — Verify Status sorts ascending

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

At least two Active and two Inactive synthetic Projects.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Status header until ascending sort is active.
5. Read the Status values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Status and shows ascending.
2. Matching fixtures occur in this order: Active before Inactive.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Proposed label ordering: Active/Inactive. Confirm if the product defines sorting by an internal status code instead; set the approved order before execution.

#### TC-PROJECT-092 — Verify Status sorts descending

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

At least two Active and two Inactive synthetic Projects.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Status header until descending sort is active.
5. Read the Status values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Status and shows descending.
2. Matching fixtures occur in this order: Inactive before Active.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Proposed label ordering: Active/Inactive. Confirm if the product defines sorting by an internal status code instead; set the approved order before execution.

#### TC-PROJECT-093 — Verify Team Name sorts ascending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects under AI\_QA\_TEST\_Team\_A, AI\_QA\_TEST\_Team\_B, and AI\_QA\_TEST\_Team\_C.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Team Name header until ascending sort is active.
5. Read the Team Name values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Team Name and shows ascending.
2. Matching fixtures occur in this order: AI\_QA\_TEST\_Team\_A \> AI\_QA\_TEST\_Team\_B \> AI\_QA\_TEST\_Team\_C.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Use the configured Project singular label for Project Name; simple ASCII fixtures avoid undefined locale or case collation.

#### TC-PROJECT-094 — Verify Team Name sorts descending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Projects under AI\_QA\_TEST\_Team\_A, AI\_QA\_TEST\_Team\_B, and AI\_QA\_TEST\_Team\_C.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Team Name header until descending sort is active.
5. Read the Team Name values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Team Name and shows descending.
2. Matching fixtures occur in this order: AI\_QA\_TEST\_Team\_C \> AI\_QA\_TEST\_Team\_B \> AI\_QA\_TEST\_Team\_A.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Use the configured Project singular label for Project Name; simple ASCII fixtures avoid undefined locale or case collation.

#### TC-PROJECT-095 — Verify Start Date sorts ascending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Nonblank Start dates: 2026-09-30, 2026-10-02, 2027-01-01.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Start Date header until ascending sort is active.
5. Read the Start Date values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Start Date and shows ascending.
2. Matching fixtures occur in this order: 2026-09-30 \> 2026-10-02 \> 2027-01-01.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-096 — Verify Start Date sorts descending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Nonblank Start dates: 2026-09-30, 2026-10-02, 2027-01-01.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Start Date header until descending sort is active.
5. Read the Start Date values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Start Date and shows descending.
2. Matching fixtures occur in this order: 2027-01-01 \> 2026-10-02 \> 2026-09-30.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-097 — Verify End Date sorts ascending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Nonblank End dates: 2026-10-22, 2026-11-01, 2027-01-02; valid earlier Start dates.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the End Date header until ascending sort is active.
5. Read the End Date values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on End Date and shows ascending.
2. Matching fixtures occur in this order: 2026-10-22 \> 2026-11-01 \> 2027-01-02.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-098 — Verify End Date sorts descending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Nonblank End dates: 2026-10-22, 2026-11-01, 2027-01-02; valid earlier Start dates.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the End Date header until descending sort is active.
5. Read the End Date values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on End Date and shows descending.
2. Matching fixtures occur in this order: 2027-01-02 \> 2026-11-01 \> 2026-10-22.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-099 — Verify Created sorts ascending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Existing synthetic Projects created on at least three distinct dates; record the saved Created timestamps before testing.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Created header until ascending sort is active.
5. Read the Created values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Created and shows ascending.
2. Matching fixtures occur in this order: Oldest Created date/time to newest.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-100 — Verify Created sorts descending

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Existing synthetic Projects created on at least three distinct dates; record the saved Created timestamps before testing.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Click the Created header until descending sort is active.
5. Read the Created values, sort indicator, and associated Project names.
6. Compare all returned rows, navigating across pages when needed.

**Expected Results**

1. The active sort indicator is on Created and shows descending.
2. Matching fixtures occur in this order: Newest Created date/time to oldest.
3. The ordering applies to the entire result set, not only the current page.
4. All fields stay associated with their original Project.

**Note**

List \| Sort coverage requested by user. Compare chronological values, not the formatted date strings. Fixtures in this case have nonblank target values.

#### TC-PROJECT-101 — Verify changing sort column updates the active indicator

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least three Projects with different Project Names and Start dates.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Sort Project Name ascending.
5. Click Start Date until descending is active.
6. Inspect both headers and the returned rows.

**Expected Results**

1. Start Date is the sole active sort indicator.
2. Project Name no longer displays an active sort indicator.
3. Rows are ordered by Start Date newest first.

**Note**

List \| Sort coverage requested by user. Tests single-column sorting; no multi-column modifier key is used.

#### TC-PROJECT-102 — Verify repeated sort direction changes retain every Project

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Record all permitted Project IDs and total before testing; Project Names have different values.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Sort Project Name ascending.
5. Record all result IDs across pages.
6. Sort Project Name descending.
7. Record all result IDs across pages again.

**Expected Results**

1. The ascending and descending result sets contain the same Project IDs and total.
2. Each Project appears once in each complete traversal.
3. The respective non-tied values follow the selected direction.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-103 — Verify sorting remains correct after search

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least three fixtures matching AI\_QA\_TEST\_Sort with distinct Start dates; other nonmatching Projects.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Search for AI\_QA\_TEST\_Sort.
5. Sort Start Date ascending.
6. Compare results across every filtered page.

**Expected Results**

1. Only matching Projects are returned.
2. Start dates are ordered oldest first across the filtered result set.
3. The sort indicator, visible values, and filtered count agree.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-104 — Verify sorting remains correct after Status filtering

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least three Active and three Inactive synthetic Projects with distinct Project Names.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Apply only Active in the Status filter.
5. Sort Project Name descending.
6. Inspect all filtered pages.

**Expected Results**

1. Every returned Project is Active.
2. Project Names follow descending order across the filtered result set.
3. The filtered count is correct.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-105 — Verify sorting remains active across pagination

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

At least 12 permitted Projects with distinct Start dates; page size 5.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Select 5 items per page.
5. Sort Start Date ascending.
6. Record all rows on page 1 and navigate to page 2.
7. Compare the last Start date on page 1 with the first Start date on page 2.

**Expected Results**

1. The Start Date ascending indicator remains active.
2. The first date on page 2 is not earlier than the last date on page 1.
3. No Project is duplicated or lost across the boundary.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-106 — Verify changing page size retains the selected sort

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least 30 Projects with distinct Project Names.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Select 5 items per page.
5. Sort Project Name ascending.
6. Change Items per page to 10 and then 25.
7. Inspect the indicator, total, and order after each change.

**Expected Results**

1. Project Name ascending remains active.
2. The displayed rows follow the selected order after each change.
3. Only the page range changes; the dataset total is unchanged.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-107 — Verify End Date sorting handles blank values using the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

At least two Projects with blank End dates and three with nonblank End dates.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Confirm the approved position of blank End dates for each sort direction.
5. Sort End Date ascending and traverse every page.
6. Sort End Date descending and traverse every page.

**Expected Results**

1. Blank End dates appear in the confirmed position for each direction.
2. Nonblank values are chronologically ordered in the selected direction.
3. Blank values are not displayed as fabricated dates.
4. Every Project remains present exactly once.

**Note**

List \| Sort coverage requested by user. Confirmation required: placement of blank End dates is not documented; obtain the approved null ordering before automation.

#### TC-PROJECT-108 — Verify tied sort values retain all matching Projects

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least three distinct Project IDs sharing the same Start Date; additional dates before and after the tie.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Sort Start Date ascending.
5. Record Project IDs in the tied-date group.
6. Sort Start Date descending.
7. Record the tied-date group again.

**Expected Results**

1. Every tied Project remains present exactly once.
2. The tied group occurs at the correct chronological position.
3. No fixed tie-break order is asserted without a documented secondary-sort rule.

**Note**

List \| Sort coverage requested by user.

#### TC-PROJECT-109 — Verify Photo column sorting availability against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Projects with uploaded images and initials avatars.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Confirm whether the Photo column is sortable and obtain its sort key if supported.
5. Inspect the Photo header and attempt sorting.
6. If sorting is supported, test both directions against the approved key.

**Expected Results**

1. If Photo is not sortable, the action does not reorder rows or show an active Photo sort indicator.
2. If Photo is sortable, both directions follow the approved sort key and preserve row associations.

**Note**

List \| Sort coverage requested by user. Confirmation required: Photo sorting support and sort key are not defined by the supplied material.

#### TC-PROJECT-110 — Verify selected sort after browser refresh against the approved preference rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Project Name sorted descending; record the active preference settings.

**Test Steps**

1. Sign in as a user with Project View permission in the target QA workspace.
2. Open Spaces \> Projects and wait for the grid to finish loading.
3. Clear search and filters; use Show/Hide Columns to display the target column.
4. Confirm the approved sort persistence behavior.
5. Sort Project Name descending.
6. Refresh and reopen Projects if necessary.
7. Inspect the active sort indicator and rows.

**Expected Results**

1. The refreshed sort matches the approved preference behavior.
2. The displayed ordering agrees with its active indicator.

**Note**

List \| Sort coverage requested by user. Confirmation required: sort persistence after refresh is not specified for this page.

### Row Selection and Quick Actions

#### TC-PROJECT-111 — Verify row selection toggles independently

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

At least three authorized project rows.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Select the first row checkbox.
5. Inspect the other rows.
6. Clear the selected checkbox.

**Expected Results**

1. Only the chosen row is selected initially.
2. Clearing its checkbox deselects that row.

**Note**

List \| Source: Word image 1. Additional grid regression; toolbar actions after selection require separate requirements.

#### TC-PROJECT-112 — Verify row quick actions opens beside the selected project

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Two distinct permitted project rows.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Open the first row three-dot menu.
5. Close it and open the second row menu.

**Expected Results**

1. Each menu is anchored to the intended row.
2. No action is executed merely by opening a menu.

**Note**

List \| Source: Word image 1. The source does not enumerate row actions; do not assume the page Favorite menu is a row menu.

### Permissions

#### TC-PROJECT-113 — Verify Project View restrictions against the approved role matrix

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared role without Project View and a saved Projects URL.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Sign in as the prepared restricted user.
5. Try Spaces \> Projects and the saved direct URL.

**Expected Results**

1. Only access allowed by the approved role matrix is possible.
2. Restricted Project data is not displayed.

**Note**

List \| Source: Word image 1. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-114 — Verify Create visibility against the approved role matrix

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Prepared user with Project View and without Project Create.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Sign in as the prepared role.
5. Open Projects and inspect the Create entry point.

**Expected Results**

1. Create visibility and access match the approved role matrix.
2. The user cannot create a Project without the required permission.

**Note**

List \| Source: Word image 1. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Project Row Quick Actions

#### TC-PROJECT-115 — Verify row Quick Actions displays the documented Project operations

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. No row selected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open the row quick-actions menu for Project A.
4. Read all displayed actions and icons.

**Expected Results**

1. Export \[Project singular\] Data is displayed with the export/download icon.
2. Assign Team is displayed with the plus icon.
3. Delete is displayed with a red trash icon and red text.
4. The labels use the configured Project terminology.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.6, image 7. Only entry-point visibility is checked. Export workflow, generation, and file content tests are deferred to the separate export sheet requested in the Word file.

#### TC-PROJECT-116 — Verify Assign Team from a row targets that Project rather than a previous row

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Projects A and B have different IDs and names.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Quick Actions on A and choose Assign Team.
4. Read the dialog title and click Cancel.
5. Open Quick Actions on B and choose Assign Team.
6. Read the dialog title and click Cancel.

**Expected Results**

1. The first title identifies Project A.
2. The second title identifies Project B.
3. Neither Project is reassigned by opening or canceling the dialog.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.6, image 7.

#### TC-PROJECT-117 — Verify row Delete targets the intended Project after sorting and searching

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Projects A and B visible to the user.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Sort Project Name descending and search for Project B.
4. Open the matching row Quick Actions and click Delete.
5. Read the confirmation message, then click Cancel.

**Expected Results**

1. The confirmation identifies Project B by name.
2. It does not reuse Project A or a stale row index.
3. Cancel leaves both Projects unchanged.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.6, image 7.

### Selection Toolbar

#### TC-PROJECT-118 — Verify selecting one Project shows its selection toolbar

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. At least three Project rows; initially no selection.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select only the checkbox for Project A.
4. Inspect the toolbar.

**Expected Results**

1. The toolbar displays 1 item selected.
2. Export, Assign Team (+), and Delete actions are displayed.
3. The normal grid search/Create area is replaced by the selected-item toolbar as shown in the source.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9. Export execution remains outside this workbook scope.

#### TC-PROJECT-119 — Verify selecting multiple Projects shows only bulk Delete

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. At least three rows.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B.
4. Inspect the selection toolbar.

**Expected Results**

1. The toolbar displays 2 items selected.
2. Delete is available.
3. Single-Project Export and Assign Team are not displayed in the bulk toolbar.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

#### TC-PROJECT-120 — Verify deselecting from two Projects to one restores single-item actions

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. A and B selected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B.
4. Clear B.
5. Inspect the toolbar and checked rows.

**Expected Results**

1. Only A remains checked and the count reads 1 item selected.
2. Export, Assign Team, and Delete reappear for the single selected Project.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

#### TC-PROJECT-121 — Verify clearing the final selected row restores the normal toolbar

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Only A selected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A, then clear its checkbox.
4. Inspect the toolbar.

**Expected Results**

1. No selection count remains.
2. The normal search field and Create (+) button return.
3. The selection Delete and Assign Team actions are no longer displayed.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

#### TC-PROJECT-122 — Verify selection count follows every checked Project

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. At least four visible Projects.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A, B, and C in sequence.
4. Read the selected count after each selection.
5. Clear B.

**Expected Results**

1. Counts change to 1 item selected, 2 items selected, and 3 items selected.
2. After clearing B the count becomes 2 items selected.
3. The displayed count matches the checked rows.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

#### TC-PROJECT-123 — Verify header checkbox selects the visible page

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Exactly 12 permitted synthetic Projects; page size 5.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select 5 items per page.
4. Click the header selection checkbox.
5. Count checked rows and read the toolbar.

**Expected Results**

1. All five visible rows are checked.
2. The toolbar reads 5 items selected and exposes bulk Delete.
3. The header checkbox is checked.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9. This case covers visible-page selection; selection across pages is not asserted without a documented cross-page rule.

#### TC-PROJECT-124 — Verify partially selected rows show an indeterminate header checkbox

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. At least three visible rows.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and leave at least one other visible row unchecked.
4. Inspect the header checkbox.

**Expected Results**

1. The header checkbox displays the indeterminate/minus state shown in the source.
2. The selected count matches the checked rows.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

#### TC-PROJECT-125 — Verify toolbar operations target the selected Project after filtering

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. A and B have distinct names.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Search for Project B.
4. Check only the Project B result.
5. Click Assign Team (+) in the toolbar.
6. Read the dialog title and click Cancel.

**Expected Results**

1. The selection count is one.
2. The dialog identifies Project B.
3. No hidden or previously selected Project is reassigned.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.7–1.8, images 8–9.

### Delete Projects

#### TC-PROJECT-126 — Verify row Delete opens the named single-Project confirmation

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Project A exists and no selection is active.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Quick Actions for A and click Delete.
4. Inspect the modal.

**Expected Results**

1. The title reads Confirm.
2. The message reads To delete AI\_QA\_TEST\_Project\_A, type Delete, then click Permanently Delete.
3. A text input displays Type Delete.
4. Cancel and Permanently Delete are displayed.
5. Permanently Delete is disabled while the input is empty.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-127 — Verify toolbar Delete for one selected Project names the correct Project

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Only Project A selected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A.
4. Click toolbar Delete.
5. Inspect the confirmation without confirming deletion.

**Expected Results**

1. The dialog identifies Project A, not another row.
2. The confirmation requires typing Delete.
3. No Project is deleted merely by opening the dialog.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11. The row-action screenshot defines the named single-item message; toolbar parity is regression coverage.

#### TC-PROJECT-128 — Verify bulk Delete confirmation displays the selected count

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Select only A and B; C must remain unselected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B, then click toolbar Delete.
4. Read the confirmation message.

**Expected Results**

1. The title reads Confirm.
2. The message reads To delete 2 selected items, type Delete, then click Permanently Delete.
3. The text input, Cancel, and initially disabled Permanently Delete are displayed.
4. No Project is removed before confirmation.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-129 — Verify blank confirmation text cannot enable permanent deletion

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Bulk selection A and B; confirmation text: \<blank\>.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B and click toolbar Delete.
4. Leave Type Delete empty.
5. Inspect Permanently Delete without bypassing the disabled state.
6. Click Cancel.

**Expected Results**

1. Permanently Delete stays disabled.
2. A and B remain present.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11. The required confirmation token is Delete. Case sensitivity and whitespace normalization are not assumed.

#### TC-PROJECT-130 — Verify incorrect confirmation text cannot enable permanent deletion

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Bulk selection A and B; confirmation text: Remove.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B and click toolbar Delete.
4. Enter Remove in Type Delete.
5. Inspect Permanently Delete without bypassing the disabled state.
6. Click Cancel.

**Expected Results**

1. Permanently Delete stays disabled.
2. A and B remain present.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11. The required confirmation token is Delete. Case sensitivity and whitespace normalization are not assumed.

#### TC-PROJECT-131 — Verify incomplete confirmation text cannot enable permanent deletion

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Bulk selection A and B; confirmation text: Delet.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B and click toolbar Delete.
4. Enter Delet in Type Delete.
5. Inspect Permanently Delete without bypassing the disabled state.
6. Click Cancel.

**Expected Results**

1. Permanently Delete stays disabled.
2. A and B remain present.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11. The required confirmation token is Delete. Case sensitivity and whitespace normalization are not assumed.

#### TC-PROJECT-132 — Verify exact Delete text enables Permanently Delete

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. A and B selected; exact token Delete.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B and open Delete confirmation.
4. Type exactly Delete.
5. Inspect the button, then click Cancel.

**Expected Results**

1. Permanently Delete becomes enabled.
2. Typing the token alone does not delete records.
3. Cancel preserves A and B.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-133 — Verify clearing a valid Delete token disables the destructive action again

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. A and B selected.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open bulk Delete confirmation.
4. Type Delete and verify the button becomes enabled.
5. Clear the input.
6. Inspect the button and click Cancel.

**Expected Results**

1. Permanently Delete returns to disabled.
2. Neither selected Project is deleted.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-134 — Verify canceling row Delete preserves all Projects

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Row action for A.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open A Quick Actions and click Delete.
4. Type Delete.
5. Click Cancel.
6. Refresh, clear filters, and search each fixture by its unique name.

**Expected Results**

1. The confirmation closes.
2. A, B, and C remain present with the same IDs.
3. The dataset count is unchanged.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-135 — Verify canceling bulk Delete preserves all Projects

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Toolbar selection A and B.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B and click toolbar Delete.
4. Type Delete.
5. Click Cancel.
6. Refresh, clear filters, and search each fixture by its unique name.

**Expected Results**

1. The confirmation closes.
2. A, B, and C remain present with the same IDs.
3. The dataset count is unchanged.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-136 — Verify confirming row Delete removes only the named Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Disposable A, B, C exist; record the unfiltered total N.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Record the current total.
4. Open A Quick Actions and click Delete.
5. Type Delete and click Permanently Delete once.
6. Wait for success; clear any search/filter and inspect the results.

**Expected Results**

1. A is removed.
2. B and C remain unchanged.
3. The unfiltered total decreases by one.
4. The confirmation closes after successful deletion.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-137 — Verify toolbar Delete removes the single selected Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Disposable A, B, C exist.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select only B and click toolbar Delete.
4. Confirm the target, type Delete, and click Permanently Delete.
5. Wait for success and inspect the list.

**Expected Results**

1. Only B is removed.
2. A and C remain.
3. The deleted row is no longer checked and no stale selected-item action targets it.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-138 — Verify confirming bulk Delete removes every selected Project and no others

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Disposable A, B, C exist; select A and C only; record total N.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Record the unfiltered total.
4. Select A and C while leaving B unselected.
5. Click toolbar Delete and verify the selected count is two.
6. Type Delete and click Permanently Delete once.
7. Wait for success and inspect the grid.

**Expected Results**

1. A and C are removed.
2. B remains unchanged.
3. The total decreases by two.
4. Selection no longer includes the deleted IDs.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-139 — Verify deleted Projects remain absent after browser refresh

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Disposable A and B to delete; C is the retained control.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select A and B; click Delete, enter Delete, and confirm.
4. Wait for success and refresh.
5. Clear filters and search for A, B, and C separately.

**Expected Results**

1. A and B remain absent.
2. C remains available with its original ID.
3. The refreshed total excludes both deleted Projects.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-140 — Verify deleting the last Project displays the initial empty state

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Isolated QA workspace containing only disposable Project A.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Delete A through its row confirmation using the exact Delete token.
4. Wait for the grid update.

**Expected Results**

1. No Projects and the New Project action are displayed.
2. No stale A row remains.
3. The footer displays 0 of 0 and paging controls are disabled.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

#### TC-PROJECT-141 — Verify deletion on the last page leaves a valid page and range

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Exactly 11 permitted disposable Projects; page size 5; last page contains one Project.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select 5 items per page and go to Last.
4. Delete the sole last-page fixture through its confirmation.
5. Wait for the grid to update.

**Expected Results**

1. The grid displays a valid remaining page rather than a blank out-of-range page.
2. The total becomes 10.
3. Rows match the displayed range and paging boundaries.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11. A specific fallback page number is not mandated by the source; assert a valid range.

#### TC-PROJECT-142 — Verify a new Delete dialog does not reuse a previous confirmation token

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Disposable A and B exist.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open A Delete confirmation and type Delete.
4. Click Cancel.
5. Open B Delete confirmation.

**Expected Results**

1. The new confirmation identifies B.
2. Type Delete starts empty and Permanently Delete is disabled.
3. The previous token does not authorize deletion of another Project.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, sections 1.9–1.10, images 10–11.

### Assign Team

#### TC-PROJECT-143 — Verify Assign Team dialog displays the documented controls

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Inspect the title, list, and footer.

**Expected Results**

1. The title reads Assign AI\_QA\_TEST\_Project\_A to Team.
2. A Search input and Team column are displayed.
3. Each Team row has a radio selection control.
4. Cancel and Save Assignment are displayed.
5. The Team list scrolls when its content exceeds the available height.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-144 — Verify toolbar Assign Team opens the same assignment form

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select only A and click toolbar Assign Team (+).
4. Inspect the dialog, then click Cancel.
5. Open Assign Team from A row Quick Actions and compare the forms.

**Expected Results**

1. Both entry points identify Project A.
2. Both display the same Team chooser, search input, and footer actions.
3. No reassignment occurs by opening or canceling.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-145 — Verify Assign Team lists destinations from the current workspace

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Record all current-workspace Teams; use a user permitted to view and assign all destinations.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Spaces \> Teams and record the available Team IDs and names.
4. Return to Projects.
5. Open Project A row Quick Actions and choose Assign Team.
6. Scroll the full Team list and compare with the prepared Team fixtures.

**Expected Results**

1. Eligible Teams created in the current workspace are available as destinations.
2. Team B is listed with its correct name.
3. Team C from the other workspace is not listed.
4. No duplicate destination Team ID is displayed.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12. The source does not specify whether the currently assigned Team is hidden or preselected; do not assert that detail without confirmation.

#### TC-PROJECT-146 — Verify assignment search matches a exact Team name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Search: AI\_QA\_TEST\_Team\_B.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Enter AI\_QA\_TEST\_Team\_B in Search.
5. Wait for the filtered Team list.

**Expected Results**

1. Team B is returned.
2. Every displayed destination matches the query.
3. Unrelated Teams are excluded.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12. Regression derived from the documented assignment Search control.

#### TC-PROJECT-147 — Verify assignment search matches a partial Team name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Search: Team\_B.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Enter Team\_B in Search.
5. Wait for the filtered Team list.

**Expected Results**

1. Team B is returned.
2. Every displayed destination matches the query.
3. Unrelated Teams are excluded.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12. Regression derived from the documented assignment Search control.

#### TC-PROJECT-148 — Verify unmatched assignment search does not display unrelated Teams

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Query: AI\_QA\_TEST\_NO\_TEAM\_\<unique run ID\>.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Enter the unique unmatched query and wait for the list to update.

**Expected Results**

1. No Team row matches or remains as a stale result.
2. No new Team is created by entering search text.
3. Cancel remains available.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12. The source does not provide the exact no-result wording for this dialog.

#### TC-PROJECT-149 — Verify clearing assignment search restores the destination list

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Search for AI\_QA\_TEST\_Team\_B.
5. Clear all search text and wait for the list update.

**Expected Results**

1. The full permitted destination list returns.
2. Team B appears once and other eligible Teams return.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-150 — Verify Assign Team supports only one destination selection

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Additional eligible Team D = AI\_QA\_TEST\_Team\_D in the current workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Select Team B.
5. Select Team D.
6. Inspect the radio controls.

**Expected Results**

1. Only Team D is selected after the second choice.
2. Team B is no longer selected.
3. The Project is not assigned before Save Assignment.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-151 — Verify a Team below the initial viewport can be selected

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. At least 20 eligible Teams; target AI\_QA\_TEST\_Team\_Last beyond the initial viewport.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Scroll the Team list until the prepared target appears.
5. Select its radio control.

**Expected Results**

1. The target can be reached and selected.
2. Its full identity corresponds to the intended destination.
3. Scrolling does not close the dialog or reset the choice.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-152 — Verify Cancel discards a pending Team assignment

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Select Team B.
5. Click Cancel.
6. Refresh Project List and locate A.

**Expected Results**

1. The dialog closes.
2. A still belongs to Team A.
3. No other Project changes Team.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-153 — Verify Save Assignment reassigns only the intended Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace. Project B is a control that must not change Team.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Select Team B and click Save Assignment.
5. Wait for success and locate Projects A and B.

**Expected Results**

1. Project A Team Name becomes AI\_QA\_TEST\_Team\_B.
2. A retains its Project ID, Name, Status, and dates.
3. Control Project B retains its original Team.
4. The assignment dialog closes after success.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-154 — Verify assignment from the single-selection toolbar updates its selected Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Select only A.
4. Click toolbar Assign Team (+).
5. Select Team B and click Save Assignment.
6. Wait for success and inspect A.

**Expected Results**

1. The selected Project A is assigned to Team B.
2. An unselected Project is not reassigned.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-155 — Verify saved Team assignment persists after refresh

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Select Team B and click Save Assignment.
5. Refresh Project List and search for A.

**Expected Results**

1. A still displays Team B.
2. A appears once with its original Project ID.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

#### TC-PROJECT-156 — Verify Team-name searches use the updated assignment

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Synthetic Projects A = AI\_QA\_TEST\_Project\_A, B = AI\_QA\_TEST\_Project\_B, C = AI\_QA\_TEST\_Project\_C. Record their IDs; only these disposable fixtures may be selected for mutation. User can view and manage all fixtures. Reset fixtures before each independent case. Existing Teams A = AI\_QA\_TEST\_Team\_A and B = AI\_QA\_TEST\_Team\_B in the current workspace; Project A initially belongs to Team A. Team C = AI\_QA\_TEST\_Team\_Other exists only in another workspace.

**Test Steps**

1. Sign in as a Workspace Administrator in the prepared QA workspace.
2. Open Spaces \> Projects, clear search and filters, and wait for the grid to load.
3. Open Project A row Quick Actions and choose Assign Team.
4. Assign A to Team B and wait for success.
5. Search Project List by the old exact Team A name; inspect results.
6. Search by Team B name; inspect results.

**Expected Results**

1. A is absent from the old Team A result set.
2. A is included under Team B.
3. The row Team Name agrees with the new assignment.

**Note**

Source: Test Case Auto Project List and Create Project(3).docx, section 1.11, image 12.

## Create Project

### Dialog and Layout

#### TC-PROJECT-157 — Verify Create opens the New Project dialog

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

User with Create permission.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Inspect the dialog title and page overlay.

**Expected Results**

1. One modal opens with New plus the configured Project singular label.
2. The grid is visible behind the dialog.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-158 — Verify New Project displays all documented fields

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Fresh New Project dialog.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Read all fields and footer controls.

**Expected Results**

1. Team, Project Name, Project Status, Project Number, Office, Start date, End date, Project Description, Password Type, Choose Photo, Cancel, and Save are displayed.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-159 — Verify required indicators match the documented fields

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Fresh New Project dialog.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Inspect required markers.

**Expected Results**

1. Team, Project Name, Project Status, Project Number, Office, Start date, and Password Type display required indicators.
2. End date and Description have no required marker.

**Note**

Create \| Source: Word image 5.

### Required Fields

#### TC-PROJECT-160 — Verify Save is disabled while required data is missing

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Required fields left blank.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Keep all required fields blank.
6. Inspect Save.

**Expected Results**

1. Save is disabled.
2. No project is created.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-161 — Verify Team is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Team.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Enter a unique AI\_QA\_TEST\_Project\_\<run ID\> in Project Name. Select Active in Project Status. Enter a unique AI\_QA\_TEST\_PRJ\_\<run ID\> in Project Number. Enter AI\_QA\_TEST\_Office in Office. Set Start date to 2026-10-20.
6. Leave Team blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Team shows required validation.
2. For the source Project label, the inline message reads "Team is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-162 — Verify Project Name is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Project Name.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Select Active in Project Status. Enter a unique AI\_QA\_TEST\_PRJ\_\<run ID\> in Project Number. Enter AI\_QA\_TEST\_Office in Office. Set Start date to 2026-10-20.
6. Leave Project Name blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Project Name shows required validation.
2. For the source Project label, the inline message reads "Project 1 name is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5. Replace Project 1 with the configured Project singular label for other workspaces.

#### TC-PROJECT-163 — Verify Project Status is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Project Status.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project\_\<run ID\> in Project Name. Enter a unique AI\_QA\_TEST\_PRJ\_\<run ID\> in Project Number. Enter AI\_QA\_TEST\_Office in Office. Set Start date to 2026-10-20.
6. Leave Project Status blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Project Status shows required validation.
2. For the source Project label, the inline message reads "Project 1 Status is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5. Replace Project 1 with the configured Project singular label for other workspaces.

#### TC-PROJECT-164 — Verify Project Number is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Project Number.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project\_\<run ID\> in Project Name. Select Active in Project Status. Enter AI\_QA\_TEST\_Office in Office. Set Start date to 2026-10-20.
6. Leave Project Number blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Project Number shows required validation.
2. For the source Project label, the inline message reads "Project 1 Number is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5. Replace Project 1 with the configured Project singular label for other workspaces.

#### TC-PROJECT-165 — Verify Office is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Office.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project\_\<run ID\> in Project Name. Select Active in Project Status. Enter a unique AI\_QA\_TEST\_PRJ\_\<run ID\> in Project Number. Set Start date to 2026-10-20.
6. Leave Office blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Office shows required validation.
2. For the source Project label, the inline message reads "Office is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-166 — Verify Start date is required

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Missing field: Start date.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project\_\<run ID\> in Project Name. Select Active in Project Status. Enter a unique AI\_QA\_TEST\_PRJ\_\<run ID\> in Project Number. Enter AI\_QA\_TEST\_Office in Office.
6. Leave Start date blank or unselected; clear a prefilled value if one exists.
7. Focus the empty control and move focus away.
8. Inspect the inline message and Save.

**Expected Results**

1. Start date shows required validation.
2. For the source Project label, the inline message reads "Start date is required.".
3. Save is disabled and no record is created.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-167 — Verify correcting required values clears validation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Focus and blur the empty Team, Name, Status, Number, Office, and Start date fields.
6. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
7. Inspect required messages and Save.

**Expected Results**

1. Required messages clear after their fields become valid.
2. Save is enabled when every required field is valid.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-168 — Verify Save becomes disabled again when required data is cleared

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Verify Save is enabled.
7. Clear Project Name.
8. Re-enter the unique Project Name.

**Expected Results**

1. Clearing Name disables Save.
2. Restoring a valid Name enables Save again.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-169 — Verify spaces-only Project Name against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Name: three spaces.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter three spaces in Project Name.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Whitespace-only input follows the confirmed required-field normalization rule.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-170 — Verify spaces-only Project Number against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Number: three spaces.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter three spaces in Project Number.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Whitespace-only input follows the confirmed Project Number validation rule.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-171 — Verify spaces-only Office against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Office: three spaces.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter three spaces in Office.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Whitespace-only input follows the confirmed Office validation rule.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Team Selection

#### TC-PROJECT-172 — Verify Team dropdown lists selectable permitted Teams

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

AI\_QA\_TEST\_Team\_A and AI\_QA\_TEST\_Team\_B are available to the user.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open Team.
6. Locate both fixtures.
7. Select AI\_QA\_TEST\_Team\_A.

**Expected Results**

1. Both permitted Teams can be found.
2. The dropdown closes and the Team field displays AI\_QA\_TEST\_Team\_A.

**Note**

Create \| Source: Word image 5. Additional selection coverage derived from the Team dropdown.

#### TC-PROJECT-173 — Verify Team selection remains while completing other fields

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A.
6. Enter a unique Project Name, Project Number, Office, Status, and Start date.
7. Inspect Team.

**Expected Results**

1. Team remains AI\_QA\_TEST\_Team\_A.
2. Other inputs do not silently change the Team.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-174 — Verify Team dropdown lists Teams created in the current workspace

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Workspace A: AI\_QA\_TEST\_Workspace\_A with existing Teams AI\_QA\_TEST\_Team\_A and AI\_QA\_TEST\_Team\_B. Workspace B: AI\_QA\_TEST\_Workspace\_B with AI\_QA\_TEST\_Team\_Other. Use a Workspace Administrator who can view all Teams in Workspace A. Record the complete current Team list in Workspace A before opening Create Project.

**Test Steps**

1. Sign in as the prepared Workspace Administrator.
2. Select AI\_QA\_TEST\_Workspace\_A.
3. Open Spaces \> Teams and record all Teams currently created in this workspace, including the two prepared fixtures.
4. Navigate to Spaces \> Projects.
5. Click Create (+).
6. Open the required Team dropdown.
7. Scroll through the full list and compare every option with the recorded Workspace A Team list.
8. Select AI\_QA\_TEST\_Team\_A.

**Expected Results**

1. The Team dropdown displays the Teams already created in the current workspace.
2. Every Team recorded from Workspace A is listed once, with its correct name.
3. AI\_QA\_TEST\_Team\_Other from Workspace B is not listed.
4. The list scrolls when its options exceed the visible area, allowing all Teams to be reached.
5. Selecting AI\_QA\_TEST\_Team\_A closes the list and displays that Team in the field.

**Note**

Create \| Source: user clarification and image(2).png. Compare using an administrator with access to all Teams; this case does not assume a permission rule for restricted users. Auto left blank; not executed.

### Project Status

#### TC-PROJECT-175 — Verify Project Status can select Active

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Status: Active.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open Project Status.
6. Select Active.

**Expected Results**

1. Active is available.
2. The field displays Active after selection.

**Note**

Create \| Source: Word image 6.

#### TC-PROJECT-176 — Verify Project Status can select Inactive

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Status: Inactive.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open Project Status.
6. Select Inactive.

**Expected Results**

1. Inactive is available.
2. The field displays Inactive after selection.

**Note**

Create \| Source: Word image 6.

#### TC-PROJECT-177 — Verify Project Status dropdown provides Active and Inactive

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

New Project dialog.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open Project Status.
6. Inspect the options.

**Expected Results**

1. The displayed options are Active and Inactive.

**Note**

Create \| Source: Word image 6.

### Project Fields and Description

#### TC-PROJECT-178 — Verify Project Name accepts a valid synthetic name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Name: AI\_QA\_TEST\_Project\_A.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Enter AI\_QA\_TEST\_Project\_A in Project Name.
6. Move focus away.

**Expected Results**

1. The entered value is displayed without corruption.
2. No required error remains for Name.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-179 — Verify Project Number accepts a valid synthetic identifier

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Number: AI\_QA\_TEST\_PRJ\_001.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Enter AI\_QA\_TEST\_PRJ\_001 in Project Number.
6. Move focus away.

**Expected Results**

1. The entered identifier is displayed.
2. No required error remains for Project Number.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-180 — Verify Office accepts a valid value

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Office: AI\_QA\_TEST\_Office.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Enter AI\_QA\_TEST\_Office in Office.
6. Move focus away.

**Expected Results**

1. The Office value is displayed.
2. No required error remains for Office.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-181 — Verify optional Description can remain blank

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Keep Description blank and inspect Save.

**Expected Results**

1. Blank Description has no required error.
2. Save is enabled with all mandatory fields valid.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-182 — Verify Description accepts multiline text

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Description: AI\_QA\_TEST\_Description line 1 followed by a newline and line 2.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter the two-line Description.
7. Click Save.
8. Open the created Project and inspect Description.

**Expected Results**

1. The Project is created.
2. Both lines and their line break are preserved.

**Note**

Create \| Source: Word image 5. Additional regression derived from the multiline Description control.

#### TC-PROJECT-183 — Verify duplicate Project Name shows an inline error and blocks creation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. An existing Project named AI_QA_TEST_Project_A under Team A; use a new unique Project Number for the duplicate attempt.

**Test Steps**

1. Open Spaces > Projects and click Create (+).
2. Select Team A and enter the exact existing name AI_QA_TEST_Project_A.
3. Move focus away and wait for name validation.
4. Complete all other required fields with valid data, including a unique Project Number and a valid Start date.
5. Inspect the Name field and Save; if Save remains clickable, attempt submission.
6. Cancel the dialog, refresh the list, and check the existing Project and the unique attempted Project Number.

**Expected Results**

1. The Name field displays an inline duplicate-name error.
2. For the source singular label Project 1, the message is "Project 1 name is already in use."; use the configured singular label in other workspaces.
3. The duplicate cannot be saved even when all other required fields are valid.
4. The original Project is unchanged and no new Project with the attempted unique number is created.

**Note**

Create | Source: user confirmation and image(1).png. This replaces the previous unconfirmed duplicate-name expectation. Uses an exact name under the same Team; case sensitivity, whitespace normalization, and cross-Team uniqueness are not established by this screenshot.

#### TC-PROJECT-184 — Verify duplicate Project Number against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Existing AI\_QA\_TEST\_PRJ\_001.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Use the existing Project Number with a unique Name.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Creation or duplicate validation matches the approved Project Number uniqueness rule.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-185 — Verify maximum Project Name length against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Approved Name maximum L; synthetic strings of L and L+1 characters.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter L characters, then L+1 characters in Project Name.
7. Inspect the result against the approved requirement.

**Expected Results**

1. The confirmed maximum is enforced with no silent truncation or data corruption.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Dates

#### TC-PROJECT-186 — Verify optional End date can remain blank

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Keep End date blank and inspect Save.

**Expected Results**

1. Blank End date has no required validation.
2. Save is enabled when mandatory values are valid.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-187 — Verify Start date can be chosen from the calendar

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Start date: 2026-10-20.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open the Start date calendar.
6. Choose 20 October 2026.
7. Move focus away.

**Expected Results**

1. Start date contains the selected calendar date.
2. The required error clears.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-188 — Verify End date later than Start date is accepted

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Start: 2026-10-20; End: 2026-10-22.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-22.

**Expected Results**

1. Both dates remain as entered.
2. No date-order error is shown.
3. Save is enabled.

**Note**

Create \| Source: Word image 10.

#### TC-PROJECT-189 — Verify End date earlier than Start date blocks creation

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Start: 2026-10-20; End: 2026-10-18.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-18.
7. Move focus away.
8. Inspect the date validation and Save.

**Expected Results**

1. The message reads "The Start Date field must be less than End Date field."
2. Save is disabled.
3. No Project is created with the invalid date range.

**Note**

Create \| Source: Word image 10.

#### TC-PROJECT-190 — Verify changing Start date past an existing End date shows an error

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Initial Start: 2026-10-20; End: 2026-10-22; changed Start: 2026-10-23.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-22.
7. Change Start date to 2026-10-23.
8. Move focus away.

**Expected Results**

1. The date-order error is shown.
2. Save becomes disabled until the range is corrected.

**Note**

Create \| Source: Word image 10. Additional reverse-entry regression derived from the date-order rule.

#### TC-PROJECT-191 — Verify correcting End date clears the date-order error

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Invalid Start 2026-10-20 / End 2026-10-18; corrected End 2026-10-22.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-18 and trigger validation.
7. Change End date to 2026-10-22.

**Expected Results**

1. The date-order error clears.
2. Save is enabled without reopening the dialog.

**Note**

Create \| Source: Word image 10.

#### TC-PROJECT-192 — Verify clearing End date removes an invalid optional range

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Start: 2026-10-20; invalid End: 2026-10-18.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-18 and trigger validation.
7. Clear End date and move focus away.

**Expected Results**

1. The date-order error clears.
2. End date remains blank and Save is enabled.

**Note**

Create \| Source: Word images 5 and 10.

#### TC-PROJECT-193 — Verify adjacent dates across a month boundary are accepted

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Start: 2026-10-31; End: 2026-11-01.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set Start date to 2026-10-31 and End date to 2026-11-01.

**Expected Results**

1. The range is accepted because End date is later than Start date.
2. No date-order error is displayed.

**Note**

Create \| Source: Word image 10. Additional boundary coverage.

#### TC-PROJECT-194 — Verify adjacent dates across a year boundary are accepted

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Start: 2026-12-31; End: 2027-01-01.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set Start date to 2026-12-31 and End date to 2027-01-01.

**Expected Results**

1. The range is accepted.
2. No date-order error is displayed.

**Note**

Create \| Source: Word image 10. Additional boundary coverage.

#### TC-PROJECT-195 — Verify equal Start and End dates against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Start: 2026-10-20; End: 2026-10-20.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date equal to Start date.
7. Inspect validation and Save against the approved equality rule.

**Expected Results**

1. The equality behavior matches the confirmed requirement.
2. An accepted range is stored unchanged; a rejected range blocks creation.

**Note**

Create \| Source: Word image 10. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation. The wording says less than, but the narrative only specifies End earlier than Start.

#### TC-PROJECT-196 — Verify date values are preserved after Save and refresh

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Start: 2026-10-20; End: 2026-10-22.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-22.
7. Save, refresh, and locate the Project.
8. Compare the grid dates and saved Project dates.

**Expected Results**

1. The saved calendar dates remain 20 October 2026 and 22 October 2026; their displayed strings follow Settings > General > Date & Time > Date Format.
2. Calendar dates do not shift on refresh.

**Note**

Create \| Source: Word images 1 and 10. Additional date persistence regression.

### Password

#### TC-PROJECT-197 — Verify initial Password Type is System Generated

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Fresh New Project dialog.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Read Password Type and inspect the password field area.

**Expected Results**

1. System Generated is selected.
2. The editable Custom Password field is not displayed.

**Note**

Create \| Source: Word images 5 and 7.

#### TC-PROJECT-198 — Verify Password Type provides the documented choices

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

New Project dialog.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Open Password Type.
6. Inspect the options.

**Expected Results**

1. Custom Password and System Generated are displayed.
2. System Generated is the initial selected option.

**Note**

Create \| Source: Word image 7.

#### TC-PROJECT-199 — Verify Custom Password displays a required password field

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Password Type: Custom Password.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select Custom Password.
6. Inspect the newly displayed control.

**Expected Results**

1. The configured Project Password field appears.
2. The field has a required indicator.

**Note**

Create \| Source: Word image 9.

#### TC-PROJECT-200 — Verify blank Custom Password blocks creation

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: blank.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password.
7. Leave Password blank and move focus away.

**Expected Results**

1. Save is disabled.
2. A Project cannot be created without a custom password.

**Note**

Create \| Source: Word image 9. Required state follows the password field asterisk; exact empty-password message is not supplied.

#### TC-PROJECT-201 — Verify 1-character Custom Password is rejected

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: 1.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password.
7. Enter 1 in Password.
8. Move focus away.

**Expected Results**

1. The message reads "Project password must have a minimum of 8 characters".
2. Save is disabled and no Project is created.

**Note**

Create \| Source: Word image 9.

#### TC-PROJECT-202 — Verify 7-character Custom Password is rejected

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: 1111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password.
7. Enter 1111111 in Password.
8. Move focus away.

**Expected Results**

1. The message reads "Project password must have a minimum of 8 characters".
2. Save is disabled and no Project is created.

**Note**

Create \| Source: Word image 9.

#### TC-PROJECT-203 — Verify 8-character Custom Password meets the minimum

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: 11111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password.
7. Enter 11111111 in Password.
8. Move focus away.

**Expected Results**

1. The minimum-length error is absent.
2. Save is enabled when all other values are valid.

**Note**

Create \| Source: Word image 9. The supplied rule is minimum length 8; no character-composition requirement is documented.

#### TC-PROJECT-204 — Verify 9-character Custom Password meets the minimum

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: 111111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password.
7. Enter 111111111 in Password.
8. Move focus away.

**Expected Results**

1. The minimum-length error is absent.
2. Save is enabled when all other values are valid.

**Note**

Create \| Source: Word image 9. The supplied rule is minimum length 8; no character-composition requirement is documented.

#### TC-PROJECT-205 — Verify correcting a short Custom Password enables Save

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Custom Password: 1111111 then 11111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter 1111111.
7. Trigger validation.
8. Add one more 1.

**Expected Results**

1. The minimum-length message clears at eight characters.
2. Save becomes enabled.

**Note**

Create \| Source: Word image 9.

#### TC-PROJECT-206 — Verify shortening a valid Custom Password disables Save

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Custom Password: 11111111 then 1111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter 11111111.
7. Remove one character and move focus away.

**Expected Results**

1. The minimum-length error appears.
2. Save becomes disabled.

**Note**

Create \| Source: Word image 9.

#### TC-PROJECT-207 — Verify System Generated hides the Custom Password field

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter 11111111.
7. Change Password Type to System Generated.

**Expected Results**

1. The editable custom password field is hidden.
2. The form is valid without a custom password input.

**Note**

Create \| Source: Word images 7 and 9.

#### TC-PROJECT-208 — Verify switching from invalid Custom Password to System Generated clears the blocker

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter 1111111.
7. Trigger the minimum-length error.
8. Switch to System Generated.

**Expected Results**

1. The hidden custom password error no longer blocks the form.
2. Save is enabled when other values are valid.

**Note**

Create \| Source: Word images 7 and 9.

#### TC-PROJECT-209 — Verify generated password is assigned after successful creation

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Save and wait for successful creation.
7. Open the created Project and use the authorized password display supported by the product.

**Expected Results**

1. The Project has a non-empty system-generated password.
2. The user did not have to enter a custom password.

**Note**

Create \| Source: Word text below image 7. Confirm where an authorized user can inspect the generated password; the Word file does not show that screen. Do not invent a password length, randomness test, or API route.

#### TC-PROJECT-210 — Verify Custom Password is assigned after successful creation

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Password Type: Custom Password; Password: 11111111.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter 11111111.
7. Click Save and wait for success.
8. Open the created Project and inspect the password through the authorized product UI.

**Expected Results**

1. The Project uses the supplied custom password.
2. It is not replaced by a system-generated value.

**Note**

Create \| Source: Word image 9. Confirm the authorized password verification screen before automation; do not expose real project passwords.

#### TC-PROJECT-211 — Verify maximum Custom Password length against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Approved password maximum P; strings of P and P+1 characters.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter P, then P+1 characters.
7. Inspect the result against the approved requirement.

**Expected Results**

1. The confirmed upper limit is enforced; the minimum remains eight characters.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-212 — Verify spaces in Custom Password against the approved rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Custom Password: eight spaces; then leading/trailing-space variants.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Custom Password and enter each whitespace fixture.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Acceptance, trimming, and stored value match the approved whitespace rule.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Photo

#### TC-PROJECT-213 — Verify Choose Photo opens an image-selection input

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Image fixture: AI\_QA\_TEST\_project.png.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Click Choose Photo.
6. Inspect the file-selection control.

**Expected Results**

1. The user can select a photo file.
2. Opening the selector alone does not create a Project.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-214 — Verify a valid PNG photo can be selected

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Valid small PNG: AI\_QA\_TEST\_project.png.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Choose AI\_QA\_TEST\_project.png using the photo input.
6. Inspect the image area.

**Expected Results**

1. The selected image can be previewed.
2. The form remains usable.

**Note**

Create \| Source: Word image 5. Additional photo regression; use a small valid image because upload size limits are not documented.

#### TC-PROJECT-215 — Verify a selected photo can be replaced before Save

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Valid PNG AI\_QA\_TEST\_project.png; valid JPG AI\_QA\_TEST\_project\_2.jpg.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select the PNG photo.
6. Select the JPG photo using Choose Photo.
7. Inspect the preview.

**Expected Results**

1. The preview shows the latest selected photo.
2. No extra Project is created by selecting either image.

**Note**

Create \| Source: Word image 5. Additional photo regression.

#### TC-PROJECT-216 — Verify canceling photo selection preserves the dialog

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

New Project dialog with Name already entered.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Enter AI\_QA\_TEST\_Project\_PhotoCancel in Name.
6. Open Choose Photo.
7. Cancel the file chooser.

**Expected Results**

1. The Project dialog remains open.
2. Name remains unchanged.
3. The existing photo state is retained.

**Note**

Create \| Source: Word image 5. Additional photo regression.

#### TC-PROJECT-217 — Verify uploaded photo persists after creation and refresh

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Photo: AI\_QA\_TEST\_project.png.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select the valid PNG fixture.
7. Click Save.
8. Refresh and locate the created Project.

**Expected Results**

1. The Photo column displays the uploaded image.
2. The image belongs to the correct Project and is not broken.

**Note**

Create \| Source: Word images 1 and 5. Additional photo persistence regression.

#### TC-PROJECT-218 — Verify invalid photo type against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. AI\_QA\_TEST\_not\_image.txt.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Attempt to select the text fixture through Choose Photo.
7. Inspect the result against the approved requirement.

**Expected Results**

1. The confirmed supported-file rule is enforced with a usable validation state.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-219 — Verify oversized photo against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Approved upload limit M; valid images at M and above M.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Attempt each upload around the approved size limit.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Acceptance and rejection match the approved upload limit.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Save and Persistence

#### TC-PROJECT-220 — Verify user can create an Active Project with System Generated password

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Override Status: Active.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Active in Project Status.
7. Click Save once.
8. Wait for success.
9. Clear list filters and search for the unique Project Name.

**Expected Results**

1. The dialog closes after successful creation.
2. Exactly one matching Project is found.
3. Status displays Active.
4. Team and Start date match the input; End date remains blank.

**Note**

Create \| Source: Word images 5 through 7.

#### TC-PROJECT-221 — Verify user can create an Inactive Project with System Generated password

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Override Status: Inactive.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Select Inactive in Project Status.
7. Click Save once.
8. Wait for success.
9. Clear list filters and search for the unique Project Name.

**Expected Results**

1. The dialog closes after successful creation.
2. Exactly one matching Project is found.
3. Status displays Inactive.
4. Team and Start date match the input; End date remains blank.

**Note**

Create \| Source: Word images 5 through 7.

#### TC-PROJECT-222 — Verify user can create a Project with all optional values

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. End: 2026-10-22; Description: AI\_QA\_TEST\_Complete\_Project; Photo: AI\_QA\_TEST\_project.png.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Set End date to 2026-10-22.
7. Enter AI\_QA\_TEST\_Complete\_Project in Description.
8. Select the valid PNG photo.
9. Click Save and locate the created Project.
10. Open the saved Project to inspect Description.

**Expected Results**

1. The Project is created with the selected Team, Name, Status, Number, Office, and dates.
2. Description and photo are stored.

**Note**

Create \| Source: Word image 5. Additional complete-create coverage.

#### TC-PROJECT-223 — Verify a Project can be created without optional values

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Save.
7. Locate the new Project and inspect its stored fields.

**Expected Results**

1. Creation succeeds with End date, Description, and Photo omitted.
2. The Project has the entered required values.
3. A fallback avatar is displayed when no photo is set.

**Note**

Create \| Source: Word images 1 and 5.

#### TC-PROJECT-224 — Verify created Project remains after refresh

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Save and wait for success.
7. Refresh the browser.
8. Return to Projects if needed.
9. Clear filters and search for the unique Project Name.

**Expected Results**

1. The same Project remains available exactly once.
2. Team, Status, and dates are unchanged.

**Note**

Create \| Source: Word image 5. Additional persistence regression.

#### TC-PROJECT-225 — Verify a created Project belongs to the selected Team

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Alternate selectable Team: AI\_QA\_TEST\_Team\_B.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Change Team to AI\_QA\_TEST\_Team\_B.
7. Click Save and locate the Project.

**Expected Results**

1. The Project row displays AI\_QA\_TEST\_Team\_B.
2. The record is not assigned to AI\_QA\_TEST\_Team\_A.

**Note**

Create \| Source: Word images 1 and 5.

#### TC-PROJECT-226 — Verify Create leaves the grid consistent after success

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Save and wait for completion.
7. Clear list search and filters as needed.
8. Search for the new Project.

**Expected Results**

1. The saved Project can be found without duplicate rows.
2. The footer count and visible result set agree.

**Note**

Create \| Source: Word images 1 and 5. Additional create/list integration regression.

#### TC-PROJECT-227 — Verify one Save creates one Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Save once.
7. Wait for completion and search the unique name.

**Expected Results**

1. Exactly one Project is created.
2. No duplicate row exists after refresh.

**Note**

Create \| Source: Word image 5. Additional submission regression.

#### TC-PROJECT-228 — Verify double-click Save does not create duplicate Projects

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Double-click Save quickly.
7. Wait for the save flow to finish.
8. Refresh and search for the unique name and number.

**Expected Results**

1. At most one Project is created.
2. The UI does not present two successful records for the same submission.

**Note**

Create \| Source: Word image 5. Additional duplicate-submission regression.

### Cancel and Dialog Behavior

#### TC-PROJECT-229 — Verify Cancel closes Create without saving

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Cancel.
7. Search for the unique Project Name.

**Expected Results**

1. The dialog closes.
2. No Project with the unsaved unique name was created.

**Note**

Create \| Source: Word image 5.

#### TC-PROJECT-230 — Verify reopening Create does not restore canceled Project values

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Click Cancel.
7. Click Create again.

**Expected Results**

1. A new creation dialog opens.
2. The canceled unique Project Name and Project Number are not carried into a new Project.

**Note**

Create \| Source: Word image 5. Additional cancel regression.

#### TC-PROJECT-231 — Verify Escape key while Create is open against the approved rule

**Priority:** Low

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Unsaved unique Name.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter the unique Name and press Escape.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Close or retain the dialog according to the confirmed modal behavior; no Project is silently created.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

#### TC-PROJECT-232 — Verify backdrop click while Create is open against the approved rule

**Priority:** Low

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Team: AI\_QA\_TEST\_Team\_A; Name: AI\_QA\_TEST\_Project\_\<unique run ID\>; Status: Active; Number: AI\_QA\_TEST\_PRJ\_\<unique run ID\>; Office: AI\_QA\_TEST\_Office; Start date: 2026-10-20; End date: blank; Description: blank; Password Type: System Generated; Photo: none. Unsaved unique Name.

**Test Steps**

1. Sign in as a user with Project View and Create permissions in the target QA workspace.
2. Open Spaces \> Projects using the configured Project plural label.
3. Wait for the grid to finish loading.
4. Click the circular Create (+) button.
5. Select AI\_QA\_TEST\_Team\_A. Enter a unique AI\_QA\_TEST\_Project name and AI\_QA\_TEST\_PRJ number. Select Active. Enter AI\_QA\_TEST\_Office. Set Start date to 2026-10-20. Keep End date and Description blank, Password Type System Generated, and no photo.
6. Enter the unique Name and click outside the modal.
7. Inspect the result against the approved requirement.

**Expected Results**

1. Close or retain the dialog according to the confirmed backdrop behavior; no Project is silently created.

**Note**

Create \| Source: Word images 5 and 9. Confirmation required before execution: this behavior is not defined by the supplied Word file; obtain the approved rule and set the assertion before automation.

### Retention Override Visibility

#### TC-PROJECT-233 — Verify Never Save shows only enabled workspace overrides (000)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = Off/Off/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos Off; Stream Only (Audio & Video) Off; Stream and Record (Audio & Video) Off. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. None of the three 60-day retention controls is displayed.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-234 — Verify Never Save shows only enabled workspace overrides (001)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = Off/Off/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos Off; Stream Only (Audio & Video) Off; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 1 retention controls are displayed: Save Stream and Record Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-235 — Verify Never Save shows only enabled workspace overrides (010)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = Off/On/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos Off; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) Off. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 1 retention controls are displayed: Save Stream Only Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-236 — Verify Never Save shows only enabled workspace overrides (011)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = Off/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos Off; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 2 retention controls are displayed: Save Stream Only Collects for 60 Days; Save Stream and Record Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-237 — Verify Never Save shows only enabled workspace overrides (100)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = On/Off/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) Off; Stream and Record (Audio & Video) Off. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 1 retention controls are displayed: Save Photo Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-238 — Verify Never Save shows only enabled workspace overrides (101)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = On/Off/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) Off; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 2 retention controls are displayed: Save Photo Collects for 60 Days; Save Stream and Record Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-239 — Verify Never Save shows only enabled workspace overrides (110)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = On/On/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) Off. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 2 retention controls are displayed: Save Photo Collects for 60 Days; Save Stream Only Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-240 — Verify Never Save shows only enabled workspace overrides (111)

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Save; eligibility Photos/Stream Only/Stream and Record = On/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. Exactly 3 retention controls are displayed: Save Photo Collects for 60 Days; Save Stream Only Collects for 60 Days; Save Stream and Record Collects for 60 Days.
2. Every workspace-disabled override is absent from Create Project.
3. The remaining creation fields and buttons remain accessible.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-241 — Verify Never Delete hides all Project override toggles

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Never Delete; start with all eligibility toggles enabled under Never Save.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects; set Never Save with all three Project Override options On and save.
3. Change Retention Setting to Never Delete and save.
4. Open Spaces \> Projects \> Create (+).
5. Inspect the area below Password Type.

**Expected Results**

1. None of the three Save ... Collects for 60 Days toggles is displayed.
2. No hidden override field blocks creation.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-242 — Verify Custom Timeframe hides all Project override toggles

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace mode Custom Timeframe; start with all eligibility toggles enabled under Never Save.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects; set Never Save with all three Project Override options On and save.
3. Change Retention Setting to Custom Timeframe; configure a valid duration accepted by the settings form and save.
4. Open Spaces \> Projects \> Create (+).
5. Inspect the area below Password Type.

**Expected Results**

1. None of the three Save ... Collects for 60 Days toggles is displayed.
2. No hidden override field blocks creation.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

### Retention Override Controls

#### TC-PROJECT-243 — Verify enabled Project override controls show the documented labels and initial state

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.

**Expected Results**

1. The toggle label reads Save Photo Collects for 60 Days.
2. The toggle label reads Save Stream Only Collects for 60 Days.
3. The toggle label reads Save Stream and Record Collects for 60 Days.
4. All three project controls initially appear On as shown in image 13.
5. Photo retention is separate from the Choose Photo Project-avatar control.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-244 — Verify Photos override can be toggled independently

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; target Save Photo Collects for 60 Days.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Record all three project toggle states. Switch Save Photo Collects for 60 Days Off, then On.

**Expected Results**

1. Only the target Photos toggle changes each time.
2. The other two states remain unchanged.
3. Toggling retention does not clear Team, Project Name, or other entered creation values.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-245 — Verify Stream Only (Audio & Video) override can be toggled independently

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; target Save Stream Only Collects for 60 Days.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Record all three project toggle states. Switch Save Stream Only Collects for 60 Days Off, then On.

**Expected Results**

1. Only the target Stream Only (Audio & Video) toggle changes each time.
2. The other two states remain unchanged.
3. Toggling retention does not clear Team, Project Name, or other entered creation values.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-246 — Verify Stream and Record (Audio & Video) override can be toggled independently

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; target Save Stream and Record Collects for 60 Days.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Record all three project toggle states. Switch Save Stream and Record Collects for 60 Days Off, then On.

**Expected Results**

1. Only the target Stream and Record (Audio & Video) toggle changes each time.
2. The other two states remain unchanged.
3. Toggling retention does not clear Team, Project Name, or other entered creation values.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-247 — Verify Project override changes do not modify workspace eligibility

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Switch all three project retention toggles Off.
8. Click Cancel.
9. Reopen Workspace Settings \> Security Policies \> Data Retention \> Collects and inspect its configuration.

**Expected Results**

1. Workspace Retention Setting remains Never Save.
2. All three workspace Project Override options remain On.
3. No Project was created by the canceled form.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

### Retention Override Save

#### TC-PROJECT-248 — Verify Project creation accepts override combination 000

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = Off/Off/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days Off; Save Stream Only Collects for 60 Days Off; Save Stream and Record Collects for 60 Days Off.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-249 — Verify Project creation accepts override combination 001

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = Off/Off/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days Off; Save Stream Only Collects for 60 Days Off; Save Stream and Record Collects for 60 Days On.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-250 — Verify Project creation accepts override combination 010

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = Off/On/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days Off; Save Stream Only Collects for 60 Days On; Save Stream and Record Collects for 60 Days Off.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-251 — Verify Project creation accepts override combination 011

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = Off/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days Off; Save Stream Only Collects for 60 Days On; Save Stream and Record Collects for 60 Days On.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-252 — Verify Project creation accepts override combination 100

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = On/Off/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days On; Save Stream Only Collects for 60 Days Off; Save Stream and Record Collects for 60 Days Off.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-253 — Verify Project creation accepts override combination 101

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = On/Off/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days On; Save Stream Only Collects for 60 Days Off; Save Stream and Record Collects for 60 Days On.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-254 — Verify Project creation accepts override combination 110

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = On/On/Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days On; Save Stream Only Collects for 60 Days On; Save Stream and Record Collects for 60 Days Off.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-255 — Verify Project creation accepts override combination 111

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Workspace: Never Save, eligibility On/On/On. Project selections Photo/Stream Only/Stream and Record = On/On/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set project retention switches: Save Photo Collects for 60 Days On; Save Stream Only Collects for 60 Days On; Save Stream and Record Collects for 60 Days On.
9. Inspect Save, then click it once.
10. Find the unique Project in Project List.

**Expected Results**

1. Save is enabled with valid mandatory data regardless of this optional retention combination.
2. Exactly one Project is successfully created.
3. The retention switches are not treated as required checkboxes.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-256 — Verify retention choices are stored with the new Project

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; project selection On/Off/On.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Photo Collects for 60 Days On; Save Stream Only Collects for 60 Days Off; Save Stream and Record Collects for 60 Days On.
9. Save the new Project.
10. Refresh, reopen the saved Project, and inspect retention through the approved Project settings screen.

**Expected Results**

1. The saved Project retains Photo On, Stream Only Off, and Stream and Record On.
2. The choices are not replaced by the workspace eligibility states.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. The Word file does not show the saved-Project retention screen; confirm the supported verification location before automating.

#### TC-PROJECT-257 — Verify Cancel does not save a Project or its retention choices

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; eligibility On/On/On; unique unsaved Project Name.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo Off, Stream Only On, and Stream and Record Off.
9. Click Cancel.
10. Search Project List for the unique name.

**Expected Results**

1. No Project with the canceled name exists.
2. The canceled form does not update another Project or workspace retention settings.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

### Collect Retention Behavior

#### TC-PROJECT-258 — Verify Photo Collects are retained before 60 days when their override is On

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project: Never Save with eligibility On/On/On; only the Photos project override On. Fresh and 59-day-old Photo Collect fixtures in Photo mode; retain exact Collect IDs.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set only Save Photo Collects for 60 Days On and the other two controls Off. Save the Project.
9. Prepare the approved completed Photo fixtures under this Project, including a fresh Collect and one younger than 60 days (59 days).
10. Open Project \> Collects and locate each fixture by its exact ID.
11. Refresh and confirm visibility.

**Expected Results**

1. The fresh and 59-day-old Photo Collects remain visible in this Project.
2. The saved media can be opened through its permitted viewer.
3. The selected category is not discarded by the workspace Never Save policy.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Requires an approved aged-media fixture process; do not assume the retention age timestamp, a clock-change capability, or an undocumented API.

#### TC-PROJECT-259 — Verify Photo Collects are automatically removed after 60 days

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project with Photos override On; completed Photo fixture older than 60 days (61 days); matching 59-day control; known retention cleanup execution.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Photo Collects for 60 Days On and save the Project.
9. Prepare the approved 61-day and 59-day completed Photo fixtures and record their IDs.
10. Allow the scheduled retention cleanup to run using the approved QA verification method.
11. Refresh Project \> Collects and search each ID.

**Expected Results**

1. The 61-day-old Photo Collect is automatically removed from the Project.
2. The 59-day-old control remains.
3. No manual Delete action is needed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Confirm the retention age reference and cleanup schedule. If aged fixtures or cleanup verification are unavailable, mark execution Blocked, not Pass. Physical media deletion outside the Project is not asserted because the source does not define that scope.

#### TC-PROJECT-260 — Verify Audio Stream Only Collects are retained before 60 days when their override is On

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project: Never Save with eligibility On/On/On; only the Stream Only (Audio & Video) project override On. Fresh and 59-day-old Audio Collect fixtures in Audio Stream Only mode; retain exact Collect IDs.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set only Save Stream Only Collects for 60 Days On and the other two controls Off. Save the Project.
9. Prepare the approved completed Audio Stream Only fixtures under this Project, including a fresh Collect and one younger than 60 days (59 days).
10. Open Project \> Collects and locate each fixture by its exact ID.
11. Refresh and confirm visibility.

**Expected Results**

1. The fresh and 59-day-old Audio Stream Only Collects remain visible in this Project.
2. The saved media can be opened through its permitted viewer.
3. The selected category is not discarded by the workspace Never Save policy.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Requires an approved aged-media fixture process; do not assume the retention age timestamp, a clock-change capability, or an undocumented API.

#### TC-PROJECT-261 — Verify Audio Stream Only Collects are automatically removed after 60 days

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project with Stream Only (Audio & Video) override On; completed Audio Stream Only fixture older than 60 days (61 days); matching 59-day control; known retention cleanup execution.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream Only Collects for 60 Days On and save the Project.
9. Prepare the approved 61-day and 59-day completed Audio Stream Only fixtures and record their IDs.
10. Allow the scheduled retention cleanup to run using the approved QA verification method.
11. Refresh Project \> Collects and search each ID.

**Expected Results**

1. The 61-day-old Audio Stream Only Collect is automatically removed from the Project.
2. The 59-day-old control remains.
3. No manual Delete action is needed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Confirm the retention age reference and cleanup schedule. If aged fixtures or cleanup verification are unavailable, mark execution Blocked, not Pass. Physical media deletion outside the Project is not asserted because the source does not define that scope.

#### TC-PROJECT-262 — Verify Video Stream Only Collects are retained before 60 days when their override is On

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project: Never Save with eligibility On/On/On; only the Stream Only (Audio & Video) project override On. Fresh and 59-day-old Video Collect fixtures in Video Stream Only mode; retain exact Collect IDs.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set only Save Stream Only Collects for 60 Days On and the other two controls Off. Save the Project.
9. Prepare the approved completed Video Stream Only fixtures under this Project, including a fresh Collect and one younger than 60 days (59 days).
10. Open Project \> Collects and locate each fixture by its exact ID.
11. Refresh and confirm visibility.

**Expected Results**

1. The fresh and 59-day-old Video Stream Only Collects remain visible in this Project.
2. The saved media can be opened through its permitted viewer.
3. The selected category is not discarded by the workspace Never Save policy.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Requires an approved aged-media fixture process; do not assume the retention age timestamp, a clock-change capability, or an undocumented API.

#### TC-PROJECT-263 — Verify Video Stream Only Collects are automatically removed after 60 days

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project with Stream Only (Audio & Video) override On; completed Video Stream Only fixture older than 60 days (61 days); matching 59-day control; known retention cleanup execution.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream Only Collects for 60 Days On and save the Project.
9. Prepare the approved 61-day and 59-day completed Video Stream Only fixtures and record their IDs.
10. Allow the scheduled retention cleanup to run using the approved QA verification method.
11. Refresh Project \> Collects and search each ID.

**Expected Results**

1. The 61-day-old Video Stream Only Collect is automatically removed from the Project.
2. The 59-day-old control remains.
3. No manual Delete action is needed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Confirm the retention age reference and cleanup schedule. If aged fixtures or cleanup verification are unavailable, mark execution Blocked, not Pass. Physical media deletion outside the Project is not asserted because the source does not define that scope.

#### TC-PROJECT-264 — Verify Audio Stream and Record Collects are retained before 60 days when their override is On

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project: Never Save with eligibility On/On/On; only the Stream and Record (Audio & Video) project override On. Fresh and 59-day-old Audio Collect fixtures in Audio Stream and Record mode; retain exact Collect IDs.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set only Save Stream and Record Collects for 60 Days On and the other two controls Off. Save the Project.
9. Prepare the approved completed Audio Stream and Record fixtures under this Project, including a fresh Collect and one younger than 60 days (59 days).
10. Open Project \> Collects and locate each fixture by its exact ID.
11. Refresh and confirm visibility.

**Expected Results**

1. The fresh and 59-day-old Audio Stream and Record Collects remain visible in this Project.
2. The saved media can be opened through its permitted viewer.
3. The selected category is not discarded by the workspace Never Save policy.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Requires an approved aged-media fixture process; do not assume the retention age timestamp, a clock-change capability, or an undocumented API.

#### TC-PROJECT-265 — Verify Audio Stream and Record Collects are automatically removed after 60 days

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project with Stream and Record (Audio & Video) override On; completed Audio Stream and Record fixture older than 60 days (61 days); matching 59-day control; known retention cleanup execution.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream and Record Collects for 60 Days On and save the Project.
9. Prepare the approved 61-day and 59-day completed Audio Stream and Record fixtures and record their IDs.
10. Allow the scheduled retention cleanup to run using the approved QA verification method.
11. Refresh Project \> Collects and search each ID.

**Expected Results**

1. The 61-day-old Audio Stream and Record Collect is automatically removed from the Project.
2. The 59-day-old control remains.
3. No manual Delete action is needed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Confirm the retention age reference and cleanup schedule. If aged fixtures or cleanup verification are unavailable, mark execution Blocked, not Pass. Physical media deletion outside the Project is not asserted because the source does not define that scope.

#### TC-PROJECT-266 — Verify Video Stream and Record Collects are retained before 60 days when their override is On

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project: Never Save with eligibility On/On/On; only the Stream and Record (Audio & Video) project override On. Fresh and 59-day-old Video Collect fixtures in Video Stream and Record mode; retain exact Collect IDs.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set only Save Stream and Record Collects for 60 Days On and the other two controls Off. Save the Project.
9. Prepare the approved completed Video Stream and Record fixtures under this Project, including a fresh Collect and one younger than 60 days (59 days).
10. Open Project \> Collects and locate each fixture by its exact ID.
11. Refresh and confirm visibility.

**Expected Results**

1. The fresh and 59-day-old Video Stream and Record Collects remain visible in this Project.
2. The saved media can be opened through its permitted viewer.
3. The selected category is not discarded by the workspace Never Save policy.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Requires an approved aged-media fixture process; do not assume the retention age timestamp, a clock-change capability, or an undocumented API.

#### TC-PROJECT-267 — Verify Video Stream and Record Collects are automatically removed after 60 days

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Project with Stream and Record (Audio & Video) override On; completed Video Stream and Record fixture older than 60 days (61 days); matching 59-day control; known retention cleanup execution.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream and Record Collects for 60 Days On and save the Project.
9. Prepare the approved 61-day and 59-day completed Video Stream and Record fixtures and record their IDs.
10. Allow the scheduled retention cleanup to run using the approved QA verification method.
11. Refresh Project \> Collects and search each ID.

**Expected Results**

1. The 61-day-old Video Stream and Record Collect is automatically removed from the Project.
2. The 59-day-old control remains.
3. No manual Delete action is needed.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. Confirm the retention age reference and cleanup schedule. If aged fixtures or cleanup verification are unavailable, mark execution Blocked, not Pass. Physical media deletion outside the Project is not asserted because the source does not define that scope.

### Collect Retention Boundaries

#### TC-PROJECT-268 — Verify the exact 60-day boundary against the confirmed retention rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Enabled override for each category; completed fixtures at 60 days minus 1 second, exactly 60 days, and 60 days plus 1 second.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Confirm which timestamp starts the retention period, the comparison at exactly 60 days, applicable timezone, and cleanup schedule.
3. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
4. Set Retention Setting to Never Save.
5. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
6. Open Spaces \> Projects and click Create (+).
7. Scroll to the area below Password Type.
8. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
9. Keep all three project switches On and save.
10. Prepare approved boundary fixtures for Photo, Audio/Video Stream Only, and Audio/Video Stream and Record.
11. Run or observe scheduled cleanup by the approved method and inspect each ID.

**Expected Results**

1. Fixture retention matches the confirmed boundary comparison.
2. Photo and Audio/Video categories apply the same confirmed 60-day definition.
3. The observed result accounts for the confirmed cleanup execution time.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook. The narrative says older than 60 days but does not define exact equality, reference timestamp, timezone, or scheduling precision; clarify those before automation.

### Collect Retention Combinations

#### TC-PROJECT-269 — Verify completed Audio and Video retention with Stream Only/Stream and Record On/On

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; project Photo On; Stream Only On; Stream and Record On. Fresh completed Audio and Video in both acquisition modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo On, Stream Only On, and Stream and Record On; save the Project.
9. Create synthetic Audio and Video Collects in Stream Only mode and in Stream and Record mode. End every stream. Record each Collect ID.
10. Wait for normal completion processing and refresh Project \> Collects.

**Expected Results**

1. Completed Stream Only Audio and Video remain visible under the 60-day override.
2. Completed Stream and Record Audio and Video remain visible under the 60-day override.
3. Photo retention is unaffected by the Audio/Video switch combination.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-270 — Verify completed Audio and Video retention with Stream Only/Stream and Record On/Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; project Photo On; Stream Only On; Stream and Record Off. Fresh completed Audio and Video in both acquisition modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo On, Stream Only On, and Stream and Record Off; save the Project.
9. Create synthetic Audio and Video Collects in Stream Only mode and in Stream and Record mode. End every stream. Record each Collect ID.
10. Wait for normal completion processing and refresh Project \> Collects.

**Expected Results**

1. Completed Stream Only Audio and Video remain visible under the 60-day override.
2. Completed Stream and Record Audio and Video are not retained under Never Save.
3. Photo retention is unaffected by the Audio/Video switch combination.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-271 — Verify completed Audio and Video retention with Stream Only/Stream and Record Off/On

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; project Photo On; Stream Only Off; Stream and Record On. Fresh completed Audio and Video in both acquisition modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo On, Stream Only Off, and Stream and Record On; save the Project.
9. Create synthetic Audio and Video Collects in Stream Only mode and in Stream and Record mode. End every stream. Record each Collect ID.
10. Wait for normal completion processing and refresh Project \> Collects.

**Expected Results**

1. Completed Stream Only Audio and Video are not retained under Never Save.
2. Completed Stream and Record Audio and Video remain visible under the 60-day override.
3. Photo retention is unaffected by the Audio/Video switch combination.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-272 — Verify completed Audio and Video retention with Stream Only/Stream and Record Off/Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; project Photo On; Stream Only Off; Stream and Record Off. Fresh completed Audio and Video in both acquisition modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo On, Stream Only Off, and Stream and Record Off; save the Project.
9. Create synthetic Audio and Video Collects in Stream Only mode and in Stream and Record mode. End every stream. Record each Collect ID.
10. Wait for normal completion processing and refresh Project \> Collects.

**Expected Results**

1. Completed Stream Only Audio and Video are not retained under Never Save.
2. Completed Stream and Record Audio and Video are not retained under Never Save.
3. Photo retention is unaffected by the Audio/Video switch combination.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-273 — Verify all three overrides Off removes completed media but preserves active streams until they end

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; all project overrides Off; Photo plus Audio/Video in both modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Switch all three project retention controls Off and save.
9. Take a synthetic Photo and create/finish synthetic Audio/Video Collects in both modes.
10. Start additional synthetic Audio and Video streams in both modes and keep them live.
11. Inspect Project \> Collects.
12. End the remaining streams, wait for completion processing, and refresh.

**Expected Results**

1. Completed Photo, Audio, and Video Collects are not retained in the Project.
2. Active streams remain visible until they end.
3. After all streams end, no Collect from this fixture set remains in the Project.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-274 — Verify Photo Off does not remove Audio and Video with enabled stream overrides

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; eligibility On/On/On; project Photo Off, both stream overrides On; fresh Photo and completed Audio/Video in both modes.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo Off and both Audio/Video overrides On; save.
9. Take a synthetic Photo and create/finish synthetic Audio and Video Collects in both modes.
10. Refresh Project \> Collects and inspect the recorded IDs.

**Expected Results**

1. The Photo is not retained.
2. The fresh completed Audio/Video Collects in both enabled modes remain available.
3. Each mode follows its own toggle.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-275 — Verify Photo On remains effective when both stream overrides are Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; eligibility On/On/On; project Photo On and both stream overrides Off.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Photo On and both Audio/Video controls Off; save.
9. Take a synthetic Photo and create/finish synthetic Audio and Video Collects in both modes.
10. Refresh Project \> Collects.

**Expected Results**

1. The fresh Photo remains retained.
2. Completed Audio and Video in both disabled modes are not retained.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

### Live Collects and Stream Completion

#### TC-PROJECT-276 — Verify live Audio Stream Only remains visible until completion when its override is Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; only the opposite Audio/Video project override On; target: live Audio Stream Only.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream Only Collects for 60 Days Off; set the other Audio/Video mode On; leave Photo On. Save the Project.
9. Start a synthetic Audio Stream Only Collect and keep it live.
10. Open Project \> Collects and confirm it is represented while streaming.
11. End the stream; wait for completion processing and refresh.

**Expected Results**

1. The live Audio Stream Only Collect remains visible while the stream is active.
2. After the stream ends, the Collect is not retained because its own mode override is Off.
3. The enabled opposite-mode override does not retain this Collect.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-277 — Verify live Video Stream Only remains visible until completion when its override is Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; only the opposite Audio/Video project override On; target: live Video Stream Only.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream Only Collects for 60 Days Off; set the other Audio/Video mode On; leave Photo On. Save the Project.
9. Start a synthetic Video Stream Only Collect and keep it live.
10. Open Project \> Collects and confirm it is represented while streaming.
11. End the stream; wait for completion processing and refresh.

**Expected Results**

1. The live Video Stream Only Collect remains visible while the stream is active.
2. After the stream ends, the Collect is not retained because its own mode override is Off.
3. The enabled opposite-mode override does not retain this Collect.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-278 — Verify live Audio Stream and Record remains visible until completion when its override is Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; only the opposite Audio/Video project override On; target: live Audio Stream and Record.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream and Record Collects for 60 Days Off; set the other Audio/Video mode On; leave Photo On. Save the Project.
9. Start a synthetic Audio Stream and Record Collect and keep it live.
10. Open Project \> Collects and confirm it is represented while streaming.
11. End the stream; wait for completion processing and refresh.

**Expected Results**

1. The live Audio Stream and Record Collect remains visible while the stream is active.
2. After the stream ends, the Collect is not retained because its own mode override is Off.
3. The enabled opposite-mode override does not retain this Collect.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

#### TC-PROJECT-279 — Verify live Video Stream and Record remains visible until completion when its override is Off

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; Workspace Administrator; existing AI\_QA\_TEST\_Team\_A. All records and media use AI\_QA\_TEST\_. Record original workspace retention settings for restoration. Valid creation data: unique Project Name and Number, Team A, Active, Office AI\_QA\_TEST\_Office, Start 2026-10-20, System Generated. Never Save; workspace eligibility On/On/On; only the opposite Audio/Video project override On; target: live Video Stream and Record.

**Test Steps**

1. Sign in as Workspace Administrator in the prepared QA workspace.
2. Open Workspace Settings \> Security Policies \> Data Retention \> Collects.
3. Set Retention Setting to Never Save.
4. Set workspace Project Override eligibility: Photos On; Stream Only (Audio & Video) On; Stream and Record (Audio & Video) On. Save the settings.
5. Open Spaces \> Projects and click Create (+).
6. Scroll to the area below Password Type.
7. Select AI\_QA\_TEST\_Team\_A. Enter unique AI\_QA\_TEST\_Project\_\<run ID\> and AI\_QA\_TEST\_PRJ\_\<run ID\> values, Active status, AI\_QA\_TEST\_Office, and Start date 2026-10-20. Keep System Generated and optional fields blank.
8. Set Save Stream and Record Collects for 60 Days Off; set the other Audio/Video mode On; leave Photo On. Save the Project.
9. Start a synthetic Video Stream and Record Collect and keep it live.
10. Open Project \> Collects and confirm it is represented while streaming.
11. End the stream; wait for completion processing and refresh.

**Expected Results**

1. The live Video Stream and Record Collect remains visible while the stream is active.
2. After the stream ends, the Collect is not retained because its own mode override is Off.
3. The enabled opposite-mode override does not retain this Collect.

**Note**

Source: Test Case Auto Project List and Create Project(2).docx, retention requirements and images 13–14. Use an isolated QA workspace and restore its original retention settings after the scenario. These are test specifications; no retention setting or data is changed by writing this workbook.

### Duplicate Project Name Validation

#### TC-PROJECT-280 — Verify correcting a duplicate Project Name clears the error and permits creation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Existing Project AI_QA_TEST_Project_A under Team A; a verified unused replacement name AI_QA_TEST_Project_Unique_<run ID>.

**Test Steps**

1. Open Create Project and fill all required fields with valid data.
2. Enter the existing Project name, move focus away, and wait for the duplicate error.
3. Replace it with the unused name; move focus away and wait for validation.
4. Save, refresh Project List, and locate the newly created Project by its unique number.

**Expected Results**

1. The duplicate-name error clears after the unused name is validated.
2. Save is available when all required data is valid.
3. Exactly one new Project is created with the corrected name; the existing Project is unchanged.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

### Create Project Date Format

#### TC-PROJECT-281 — Verify Create Project Start and End dates use MM/DD/YYYY

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: MM/DD/YYYY; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format MM/DD/YYYY, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 10/14/2026; End date displays 10/20/2026.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-282 — Verify Create Project Start and End dates use DD/MM/YYYY

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: DD/MM/YYYY; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format DD/MM/YYYY, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 14/10/2026; End date displays 20/10/2026.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-283 — Verify Create Project Start and End dates use YYYY/MM/DD

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: YYYY/MM/DD; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format YYYY/MM/DD, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 2026/10/14; End date displays 2026/10/20.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-284 — Verify Create Project Start and End dates use MM-DD-YYYY

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: MM-DD-YYYY; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format MM-DD-YYYY, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 10-14-2026; End date displays 10-20-2026.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-285 — Verify Create Project Start and End dates use DD-MM-YYYY

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: DD-MM-YYYY; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format DD-MM-YYYY, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 14-10-2026; End date displays 20-10-2026.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-286 — Verify Create Project Start and End dates use YYYY-MM-DD

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Date Format: YYYY-MM-DD; Start: 14 October 2026; End: 20 October 2026.

**Test Steps**

1. Open Settings > General > Date & Time, select Date Format YYYY-MM-DD, and save the setting.
2. Open Spaces > Projects > Create (+) after the setting is saved.
3. Complete all required fields and use the calendar controls to select 14 October 2026 for Start date and 20 October 2026 for End date.
4. Inspect both date fields after moving focus away.
5. Save the Project, refresh, and open its Details to verify the saved dates.
6. Restore the original Date Format setting.

**Expected Results**

1. Start date displays 2026-10-14; End date displays 2026-10-20.
2. Both field values use the configured component order and separator.
3. The Project saves with Start 14 October 2026 and End 20 October 2026; the calendar values are not swapped or shifted.
4. Reopened date values use the selected format while that setting is active.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-287 — Verify changing Date Format applies to a newly opened Create Project dialog

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Use DD-MM-YYYY first, then MM/DD/YYYY. Start 14 October 2026; End 20 October 2026.

**Test Steps**

1. Save DD-MM-YYYY under Settings > General > Date & Time.
2. Open Create Project, select the prepared dates, and verify 14-10-2026 and 20-10-2026.
3. Cancel the dialog. Change Date Format to MM/DD/YYYY and save.
4. Reopen Create Project, select the same calendar dates, and inspect both values.
5. Restore the original setting.

**Expected Results**

1. The newly opened dialog displays 10/14/2026 and 10/20/2026 after the setting change.
2. The form uses the saved setting rather than the previous format.
3. Changing display format does not change the selected calendar dates.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-288 — Verify ambiguous day and month values retain their intended dates

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Start 5 June 2026; End 7 June 2026. Run with MM/DD/YYYY and DD/MM/YYYY; use unique Project data for each run.

**Test Steps**

1. Save the first format, open Create Project, and complete required fields.
2. Choose 5 June 2026 and 7 June 2026 using the calendar controls.
3. Check the displayed values, then save and reopen the Project Details.
4. Repeat with the second format and fresh Project data.
5. Restore the original setting.

**Expected Results**

1. MM/DD/YYYY displays Start 06/05/2026 and End 06/07/2026.
2. DD/MM/YYYY displays Start 05/06/2026 and End 07/06/2026.
3. Both runs save 5 June and 7 June, not 6 May or 6 July.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

#### TC-PROJECT-289 — Verify date-order validation uses calendar dates in every configured format

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Isolated QA workspace; authorized user; Team AI_QA_TEST_Team_A; unique Project Name and Project Number; Active status; Office AI_QA_TEST_Office; Password Type System Generated. Record the original Date Format setting and restore it after each format scenario. Run with all six documented date formats. Invalid range: Start 20 October 2026, End 14 October 2026. Corrected End: 22 October 2026.

**Test Steps**

1. Save the format under Settings > General > Date & Time.
2. Open Create Project and complete all other required fields with valid unique data.
3. Select Start 20 October 2026 and End 14 October 2026 using the calendars, then move focus away.
4. Inspect the displayed format, date-order validation, and Save state.
5. Correct End date to 22 October 2026 and inspect validation again.
6. Cancel and repeat for the next format; restore the original setting afterward.

**Expected Results**

1. Both fields display their selected dates in the saved format.
2. For the invalid range, "The Start Date field must be less than End Date field." is displayed and Save is disabled.
3. Correcting End date clears the date-order error and enables Save when other fields are valid.
4. The same chronological rule applies across all six formats.

**Note**

Create | Source: user requirement and image(1).png. Date & Time is the settings section; the depicted Start date and End date controls contain dates only.

