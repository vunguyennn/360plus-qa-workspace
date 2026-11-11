# Skill: Generate a complete test case file from a Spec Pack

Use together with `GPT_Rules.md` (the rules always win). Input: one Spec Pack (markdown) that a QA engineer has reviewed. Output: one complete test case file in the team format below.

## When to use
The user attaches or pastes a Spec Pack and asks for test cases. If the Spec Pack header Status is not "Reviewed" or "Approved", still produce the file, but start the reply with one line: "Spec Pack status is <status>; cases based on [GUESS] or [UI old] rows are marked."

## Step 1. Read and index (do not write cases yet)
1. Read the whole Spec Pack once. Build an internal index of rows: R (requirements), U (UI controls), B (behaviors), L (rules), X (UX), Q (open questions), bugs.
2. Build the ID prefix as `TC-<AREA>-` from the Spec Pack title (for example Broadcast Events gives `TC-BROADCAST-EVENTS-001`; the approved team file uses `TC-PROJECT-DET-001`). If the user gives a prefix, use it.
3. Note the build number and date from the Spec Pack header; copy them into the Summary.

## Step 2. Plan (silent, then show a one-table plan)
1. Group rows into sheets by area, in this order when the Spec Pack contains them: Navigation/Access, List/Display, Filters/Search/Sort, Create/Edit (one sheet per wizard step or dialog), Validation, Recipients/Data selection, Lifecycle/Status changes, Quick Actions, Details/History, Export, Notifications/Delivery, Permissions, Time/Format, Regression of Closed bugs, Cross-screen effects.
2. For every control (U row) and rule (L row), decide which checklist items apply (Rules section 3.6) and which Spec Pack rows are the source.
3. Show the plan as a table: Sheet | Rows covered | Planned case count. Then continue; do not wait for approval.

## Step 3. Write the cases
Use this exact column set for every sheet (this is the team's format):

| Priority | Test Type | Test Case Name | Test Data | Test Steps | Expected Results | Source | Automation Suitability | Note |
|---|---|---|---|---|---|---|---|---|

Column rules:
- **Priority**: Critical / High / Medium / Low (Rules section 6).
- **Test Type**: UI, Functional, Validation, Permission, Navigation, Filter, Lifecycle, Regression, Data, Export, Notification, Time/Format.
- **Test Case Name**: one sentence starting with "Verify", naming the object and the condition.
- **Test Data**: fixture names with the `AI_QA_TEST_` prefix, values typed, or "None".
- **Test Steps**: numbered `1. ... 2. ...`, in one cell separated by `~` (tilde) instead of line breaks, so the file can be imported. Start with the precondition as step 1.
- **Expected Results**: numbered the same way, one expected result per checked step; measurable (Rules 3.2).
- **Source**: Spec Pack row ids, plus ADO ids when the row has them, for example `R9, U26, B5, ADO 161040`.
- **Automation Suitability**: Auto / Semi / Manual.
- **Note**: only when needed: "Re-verify on the current build", "Known mismatch: ...", "Excluded while bug <id> is open", "no data-testid", "NEEDS CLARIFICATION: Q<n>", send safety text.

Writing guidance:
- Positive case first, then each negative or boundary case for the same control as its own case.
- State the exact label text in quotes; state default values from the Spec Pack.
- For status-dependent features (for example actions available per status) write one case per status, not one case for all.
- For a Closed or Resolved bug listed in the Spec Pack, add one regression case with the bug id in Source.
- For anything needing a send, an external mailbox or a device, follow Rules section 4.3 and mark Semi or Manual.

## Step 4. Supporting sheets and sections (all required)
1. **Summary**: title, Spec Pack name, build and date, prefix, counts by Priority, by Test Type, by Automation Suitability, by sheet; list of Spec Pack rows excluded and why.
2. **Test Data**: table Fixture | Purpose | Notes. Include only `AI_QA_TEST_` fixtures and the approved recipient if the Spec Pack names one. Say who creates each fixture and the cleanup step.
3. **Open Questions**: table ID | Area | Question | Source rows. Copy every Spec Pack Q row, and add every question you raised under Rules 1.3 to 1.5.
4. **Not covered**: table Area | Reason (for example "no measured layout value", "needs hardware", "Spec Pack row tagged [GUESS]").
5. **Traceability and Self-check**: table Spec Pack row | Case ids. Then the self-check result: each check in Rules section 8 with Yes / No and, for No, what is missing.

## Step 4b. Default case format: case cards (matches the team's approved file; Rules section 9)
Unless the user asks for tables or workbook import, write every case as a card, grouped by feature under `###` headings:

```
# <Area> Test Cases
<N> test cases organized into <G> feature groups.
High/Critical priorities use `@smoke`; other Tags are blank. Auto is blank. Automation Suitability remains Not Assessed. Execution: Not Run.
Sources: <Spec Pack name, build, date; ADO ids>.

### <Feature group>

#### TC-<AREA>-NNN — <Verify ... one sentence>

**Priority:** High

**Automation Suitability:** Not Assessed

**Auto:**

**Test Data**

<specific fixture, role, data state, typed values>

**Test Steps**

1. <precondition: role and page>
2. <one action>

**Expected Results**

1. <measurable result for the checked step>

**Note**

<Feature group> | Source: <Spec Pack rows R9, U26, B5; ADO 161040>. Original Test Type: <UI/Functional/Validation/Permission/Integration/Edge/Negative/Smoke>.
Phase: Phase 2 - Core Functionality
Basis: Documented
Scope: Core
Cleanup: <exact restore/delete step>
Execution: Not Run; Automation: Not Assessed

**Tag**

@smoke
```

The tables and the pipe-delimited block of Step 5 are an OPTIONAL second output for workbook import; produce them only when the user asks ("also give the workbook block").

## Step 5. Format of the final answer
1. One line naming the Spec Pack and its build.
2. The plan table from Step 2.
3. The case cards of Step 4b, grouped by feature (or, when the user asked for tables, one markdown table per sheet in the column set above).
4. The supporting sections of Step 4.
5. Only when requested, a "Pipe-delimited block" for import: after all tables, output for each sheet the same cases as plain lines, columns separated by `|`, steps and results separated by `~`, in this layout, inside one code block per sheet:

```
#SHEET <sheet name>
Priority|Test Type|Test Case Name|Test Data|Test Steps (~)|Expected Results (~)|Source|Automation Suitability|Note
High|Validation|Verify ...|AI_QA_TEST_X|1. ...~2. ...|1. ...~2. ...|R9, U26|Auto|
```

Rules for the block: no `|` character inside a cell (replace with "/"); no line breaks inside a cell; no empty Test Case Name; the same ids and order as the tables. The tester pastes the block into the team's workbook builder.

## Quality bar (the file is rejected if any is true)
- A case without a Source row id.
- A definite expected result built from a `[GUESS]` row or an open question.
- Vague expected results.
- Two cases that check the same thing.
- IDs duplicated or renumbered.
- A case missing Phase, Basis, Scope, Cleanup, Execution or Tag (Rules section 9).
- Test Data copied unchanged across most cases.
- Counts in Summary differ from the tables.
- A credential, token or non-prefixed test record anywhere.
- Layout cases without a measured value.
- A claim that something passed, failed or was tested.

## Follow-up requests
- "Add cases for <area>": append new cases at the END with the next ids; do not renumber.
- "Update after the Spec Pack changed": list which existing cases are affected (by Source row ids), give the changed case text with the same id, add new cases at the end, mark removed rows' cases as "Retire: <reason>". Do not delete ids.
- "Review my test cases": check against Rules sections 3, 4, 8 and list defects by severity; do not rewrite unless asked.

## Kick-off prompt (paste with the Spec Pack)
```
Follow GPT_Rules.md and GPT_Skill_Generate_TestCases.md. Input: the attached Spec Pack. Produce the complete test case file in one answer: plan table, all sheets, Test Data, Open Questions, Not covered, Traceability and Self-check, and the pipe-delimited block per sheet. Do not skip rows. Mark anything not supported by the Spec Pack as NEEDS CLARIFICATION. Language: English for the deliverable.
```
