# GPT Skill V3: Generate and Audit Atomic Test Cases

Version: 3.5 (V3 team configuration) | Created: 2026-11-09 | Updated: 2026-11-10 | Adoption status: Proposed for team adoption.
Mandatory policy: GPT_Rules_V3_5.md. Apply R0-R9 and the compact Test Data/no-Preconditions provisions; do not redefine them here.
Input: One current-run Spec Pack in any format and any mix of files (R1.3-R1.5), plus current-run clarifications; an existing suite only for a requested revision/comparison.
Output: English, one-sheet Excel QA test cases with literal UI-facing values in compact Test Data and numbered user actions starting at Step 1; preserve full audit separately when requested. Reply in Vietnamese when the user does.
Change from V3.4: Step 0 builds a per-file Input manifest with format and component; Step 1 normalizes each format first; QA knowledge handling in Steps 2-3; the reply lists every Open Question; Step 7 covers CLAR-driven revisions. Card structure, audit and Excel format are unchanged.

## Contents

0. Select the task and policy
1. Inspect the whole source
2. Build evidence and enumeration registers
3. Build the atomic coverage plan
4. Author cards
5. Build supporting sections
6. Audit, repair, and recount
7. Deliver and preserve revisions
8. Operational templates and example decisions

## Step 0. Select the task and policy

Read this file and GPT_Rules_V3_5.md completely. Check the active Project instructions for obsolete policies using R1.1. Do not claim that loading files changes the Project configuration.

Select Generate, Revise/add, Review/compare, or Policy maintenance. A short generation request is sufficient to start; do not ask the user to repeat a longer prompt. All files and product text in the current request form the Spec Pack under R1.3, except test-case workbooks (style sample or baseline), files the user excludes, and files about another feature. When no product source is supplied or none can be opened, say which input is missing instead of inventing a suite.

Create an Input manifest with one row per file: exact filename, format, role (Spec Pack / clarification / baseline suite / style sample / excluded with reason), components found (Requirement, UI, Behavior, Business logic, QA knowledge, Open questions/known bugs, Test case candidates; R1.4), readability (Readable / Partly readable / Unreadable / Not accessible - link only). Add: CLAR entries, policy version, source title/Status/Build/Date (or `Not supplied`), missing components, and suite creation date. Do not assume an approval or build. Use the user's PREFIX if given, otherwise derive the ID prefix once (R7); keep it stable.

Provide a brief Vietnamese progress message for substantial work. Continue within the current response without asking for permission. Do not promise background work. For review/compare requests, produce findings and mappings, not revised cases unless requested.

## Step 1. Inspect the whole source

First normalize each file by its format (R1.5): extract text in document order, every sheet/row, slide notes, comments and embedded images; list archive contents; record links as `Not accessible - link only`; never run macros or scripts. Then perform two evidence passes, not one text-only pass:

1. Read all text, tables, lists, headings, and appendices. Track exact file and page/section/paragraph/sheet-row locators.
2. Inspect every evidence-bearing screenshot/diagram/embedded image at usable resolution. Compare its readable fields and list members with the extracted text. Crop/zoom unclear regions where possible; preserve uncertainty where it remains.

Complete the Source Read Ledger. Explicitly record unreadable, unavailable, and not-applicable regions. Do not record a whole file as inspected merely because search returned a relevant excerpt. With raw DOCX, use document order and image index if pagination is unavailable; never substitute an invented page.

Do not consult a reference test suite to decipher an unreadable label or finish a symbol list. The source must establish the reading. Missing visual access or a missing component limits the output; continue with the supported subset and label the limitation.

## Step 2. Build evidence and enumeration registers

Create the Source Index under R2.2. Preserve official IDs and tags. Assign SRC anchors only when necessary (raw prose, unlabeled screenshots, rows without an ID); give clarifications CLAR anchors. Classify every entry by component (R1.4). Record each statement at the smallest independently meaningful location; one repeated statement can have multiple evidence locations rather than duplicate product rules.

Handle QA knowledge entries by R2.3: a note quoting a product source takes that source's class; risk areas, heuristics and past defects become coverage prompts, priority rationale or Qs; test data catalogs, naming conventions, approved recipients and cleanup procedures feed Test Data and readiness. Never turn a generic technique into a product rule.

For every explicit list, build an Enumeration Register BEFORE writing cards. Transcribe exact members, retaining spelling and symbols. Give each capability its own list. Record duplicate mentions separately. Classify it as `Static inventory - composite set assertion` or `Behavior variants - separate cases`. Preserve member-by-member traceability even if a static inventory maps to one card; never duplicate one presence case per header/option/icon.

For example, a source listing three upload types and two preview types requires independent upload and preview member mappings. These are illustrations, not fixed counts for a real pack. A screenshot listing forbidden symbols requires a character-by-character register, not one generic "special characters" case.

Create Q entries for conflicting prose/images or components, partial illegibility, unknown boundaries, missing permissions, unavailable settings/fixtures, and notification approvals. Separate behavioral questions from setup questions. Link questions to their source locations immediately.

## Step 3. Build the atomic coverage plan

Create a COV record for each independent principal outcome under R3. For fixed UI inventories, retain child member anchors but map them all to one parent set-equality COV and one composite card. For behavior variants, use distinct COVs/cases. Include exact variants in keys; deduplicate by `(source condition, fixture state, action, principal outcome, variant)`, not title.

Record each atom as Defined, Needs clarification, or Not covered. Keep Unmapped visible until resolved. A setup-pending atom may still have a defined expected outcome; it must not be represented as ready for execution. Pre-send checks and delivery outcomes are different atoms.

Apply supported dimensions: presence/default, valid/invalid/required input, boundary, lifecycle, navigation, filter/sort, loading, error, documented recovery, permissions, cross-screen effect, and time format. A QA knowledge checklist or risk list widens the search for support; it does not create atoms by itself (R3.1). Do not create a case solely because a dimension is on a checklist.

Plan groups in source/feature order; name each cluster (Search, Paging, Show/Hide column, ...) and draft its group header sentence now (R8.1b); a cluster that repeats on several screens keeps the same name and wording pattern. Within each, place positive before negative/boundary/edge. Determine risk-based Priority from impact (QA knowledge risks may raise it with rationale), not execution availability; include Critical pre-send recipient-total/reach/template-expansion scenarios where supported. Determine Original Test Type, Phase, Basis, Scope, and case-specific Automation Suitability under R6/R8. Assign `@smoke` to every active Critical/High case and no active Medium/Low case, independently of Design status/Readiness. Record a Smoke rationale for each tagged case; a tag never authorizes an unsafe execution step.

Publish a compact Coverage Plan in the progress message, then continue:

| Feature group | Source anchors | Defined atoms | Clarification atoms | Planned active cards | Excluded atoms / Q IDs |
|---|---|---:|---:|---:|---|
| <group> | <exact anchors> | <count> | <count> | <count> | <explicit IDs or None> |

Do not set a target count. Account for every source-supported enumeration member before drafting; later changes must update the plan and their reason.

## Step 4. Author cards

Use the canonical card structure below and export each complete card to one Excel row. Follow R4 for short, literal UI-facing Test Data and manual user actions that start immediately at Step 1; follow R5 for safety. Allocate sequential IDs for a new suite using Rules R7.1 (`TC-PROJECT-001` for a top-level screen; `TC-PROJECT-OVERVIEW-003` for a tab/section of a detail page; one counter per full prefix); preserve old IDs during revisions. Do not include credentials or unapproved real addresses in test fixture definitions. No separate `Preconditions`, `Fixture ID:` or generic `Role/access:` lines should appear in a standard case.

The `Source` line lists exact index IDs before ` | `, followed by exact source filenames and locators. `Assertion evidence` uses `1=SRC-001; 2=R3,Q-001` syntax to map each numbered result. Q references mark unresolved evidence, not confirmed behavior. `Coverage` lists COV IDs. These simple conventions support mechanical checks.

```markdown
#### TC-<PREFIX>-001 - Verify <one principal source-supported condition>

**Priority:** <Critical/High/Medium/Low>

**Automation Suitability:** <Yes/Partial/No/Not Assessed>

**Auto:**

**Test Data**

Record type / visible Name: <literal UI-facing record type/name, e.g., Route; Route-FS-Select-Address-001 (synthetic; To be prepared), or Not applicable - read-only UI>.
Context / initial state: <exact relevant screen, parent context, object state and mode; do not repeat generic login information>.
Input values: <literal Name, search query, source-approved destination/suggestion, numeric/date/option values>.
Setup / dependencies and cleanup: <only scenario-specific owner approval, prepared record/permission dependency, and safe cleanup; None - read-only for static cases>.

**Test Steps**

1. Click <documented navigation item or first actual UI action from a signed-in workspace>.
2. Click <next documented menu/button>.
3. Select <documented option, if required>.
4. Type <literal Test Data value> into <documented field>.
5. <Continue each user action in real execution order, one action per step; include any supported wait/readiness cue>.
6. <End at the documented observable state or take the documented Cancel action if that is required for safe cleanup>.

**Never create a `Preconditions` step. Never add mandatory `Fixture ID:` or generic `Role/access:` fields.** Keep any scenario-specific access/approval dependency in `Setup / dependencies` or the separate audit.

**Expected Results**

1. <one observable value/state/count/message, or NEEDS CLARIFICATION: Q-###>.

**Note**

Original Test Type: <one R8.2 type>
Source: <anchor IDs> | <exact source filename; location>
Coverage: <COV IDs>
Assertion evidence: 1=<source/Q IDs>
Phase: <one R8.2 phase>
Basis: <one R8.2 basis>
Scope: <Core/Direct impact>
Design status: <Defined/Needs clarification/Retired>
Readiness: <one R8.2 readiness>
Automation rationale: <case-specific reason>
Smoke rationale: <only for an active Critical/High card: mandatory priority tag plus specific risk/impact; omit for other cards>
Cleanup: <case-owned records and authorized restoration, or None - read-only>
Execution: Not Run

**Tag**

<@smoke for an active Critical/High card; blank for active Medium/Low and all Retired cards>
```

The manual Steps above are a **structure example**, not permission to invent UI control names or pad a simple case. A pure read-only label check can be shorter; a Create/Edit flow needs every documented navigation, required field and confirmation click. Test Steps always start with `1.` followed by an actual user action. Do not reintroduce `1. Preconditions:` or copy a generic signed-in/role statement into each case; store genuine setup dependencies in compact Test Data. Synthetic names in the template are only data-format examples, never product facts. Keep manual actions in Steps and evidence-backed observations in Expected Results.

Use the `Smoke rationale` line in the template only for an active Critical/High card. Remove the line entirely for an active Medium/Low or Retired card. Tagging a clarification, setup-pending, pre-send-only, or non-executable Critical/High case is classification, not authorization to run it. Add `Derivation` for QA-derived assertions. For an unknown-build screenshot, add `Re-verify on current build`. Retain `[UI old]` regression candidates with this note and do not elevate historical observations into verified current behavior. For Need Verification, include the linked Q and make the Note's last line exactly `NEED VERIFICATION: do not treat as confirmed bug.` Keep Tag outside Note in the card; in Excel it is the separate `Tag` column (not a line in Note).

For a retired card, preserve its ID and previous content/evidence, add `Retire: <reason>`, set Design status/Readiness to Retired, and leave Tag empty. Do not count it as active coverage.

Separate details that can produce independent outcomes; keep only explicitly composite criteria together. In a pure candidate case, do not state a hypothetical outcome as a fact. Missing setup alone does not require changing a supported Expected Result to an unknown behavior.

## Step 5. Build supporting sections

Maintain the following complete audit after the cards in an internal or separately delivered Markdown representation. Use the final card data to calculate counts, not the initial plan. **Do not create additional Excel worksheets for these sections.**

### Summary

Record the Input manifest (files, formats, roles, components, readability, CLAR entries), policy version, ID prefix, source approval/build/date, authoring date, scope, missing components, design limitations, and whether anchors are temporary. State `Execution: Not Run` once globally in addition to every card.

Use these exact count labels to support the optional validator. Priority/type/automation/group tables count ACTIVE cards, including clarification candidates, but excluding retired cards. Report `Smoke cards = active Critical + active High`; check that no Medium/Low or Retired card carries a tag. State that convention.

| Metric | Count |
|---|---:|
| Total cards | <active plus retired> |
| Active cards | <active count> |
| Retired cards | <retired count> |
| Smoke cards | <active canonical tags> |
| Identified atoms | <all testable COV records> |
| Defined atoms | <definite assertions> |
| Clarification atoms | <unresolved outcomes> |
| Not covered atoms | <explicit exclusions> |
| Unmapped atoms | <must be zero for a finished audit> |
| Setup-pending cards | <readiness count> |
| Pre-send-only cards | <readiness count> |
| Non-executable cards | <readiness count> |

Include `### Counts by Priority`, `### Counts by Original Test Type`, `### Counts by Automation Suitability`, and `### Counts by Feature Group`, each with a two-column category/count table. Report source accounting, defined-behavior coverage with its denominator, and readiness separately; show both `Planned smoke` and `Execution-ready smoke` with concrete blockers. `Setup pending`, `Pre-send only`, and `Not executable` do not count as execution-ready. Do not label any tests executed.

### Source Read Ledger

| Region | Exact filename, format and locator | Component | Text inspection | Visual inspection | Finding / limitation / Q |
|---|---|---|---|---|---|

### Source Index

| Anchor | Exact filename and locator | Component | Statement / UI evidence | Original tag / evidence class | COV IDs / Q IDs / disposition |
|---|---|---|---|---|---|

### Enumeration Register

| Enumeration ID | Source / capability | Exact member | COV IDs | Case IDs or exclusion / Q |
|---|---|---|---|---|

Use one row per member; explicitly state None when no enumeration exists. Represent a literal pipe symbol as a code point or HTML entity in tables so it cannot break columns; preserve the exact underlying character in the register's machine data when used.

### Atomic Coverage Matrix

| Atom | Source | Feature / condition / action / principal outcome / variant | Disposition | Case IDs | Q / exclusion / composite rationale |
|---|---|---|---|---|---|

### Test Data

| Fixture / dependency | Exact proposed state and input | Affected cases | Supplied or needs preparation | Owner / authorization | Cleanup |
|---|---|---|---|---|---|

### Open Questions

| ID | Category / feature | One answerable question | Source | COV / case IDs | Impact / owner if supplied |
|---|---|---|---|---|---|

### Not covered

| Source / atom | Scenario or region | Exact reason | Question / what unblocks it |
|---|---|---|---|

Include unsupported delivery, missing components and inaccessible evidence explicitly. Distinguish omitted design work from genuinely unclear requirements; the former needs author repair, not BA clarification.

### Traceability and Self-check

| Source anchor | COV IDs | Active case IDs / Q IDs / exclusion | Coverage meaning |
|---|---|---|---|

Include all R9.2 self-check items with Yes/No and evidence. Name audit method, actual checks performed, repair actions, unresolved items, and semantic-review limitations. Do not report product execution outcomes.

## Step 5b. Export exactly one Excel worksheet

Create one `.xlsx` review deliverable with worksheet name **`Test Cases`** and exactly ten columns in this order:

`Test Case ID | Test Case Name | Test Type | Priority | Test Data | Test Steps | Expected Result | Auto | Tag | Note`

1. One case per row. Row 1 is the header. Do not add a title banner row, Summary, Traceability, Test Data, Open Questions, or any other worksheet. Before the first case of each cluster (Search, Paging, Show/Hide column, ...) insert one **group header row** per Rules R8.1b: column A reads `<Screen or feature> - <Cluster>: the rows below contain the <Cluster> test cases (<what they cover>)`, bold, light fill across all ten columns, no ID/Priority/Tag. The same wording pattern is repeated for each cluster and for the same cluster on other screens. Group header rows are not cases and are not counted.
   Put the `Tag` value in its own column: `@smoke` for active Critical/High, blank otherwise.
2. Map canonical card `Original Test Type` to `Test Type`. Put compact, case-specific visible names, state, literal values and necessary setup/cleanup in `Test Data`; omit dedicated `Fixture ID:` and generic `Role/access:` fields. Number manual user actions from `1.` without any `Preconditions` step; keep numbered Expected Results in their own multiline cell. Keep `Auto` blank.
3. Put `Feature Group`, `Source`, `Coverage`, `Assertion evidence`, `Phase`, `Basis`, `Scope`, `Automation Suitability`, `Design status`, `Readiness`, `Automation rationale`, `Cleanup`, `Execution: Not Run` and any `Smoke rationale`, `Q IDs` and `NEED VERIFICATION` in the `Note` cell. `Tag` is NOT in Note; it is its own column. Preserve the final NEED VERIFICATION sentence as the final line of every unresolved Note.
4. Format headers distinctly, freeze row 1, enable filter on row 1, wrap and top-align cells, and make multiline data legible. Do not add output-result cells or imply execution.
5. Run a deterministic XLSX check: exactly one sheet, exact ten headers in order, count of case rows (group header rows excluded) equals active cases, a group header row precedes every cluster and none is empty, all IDs unique and following `TC-<PREFIX>-NNN` (R7.1), Tag column `@smoke` exactly for Critical/High; each row has a concrete visible record name when relevant, literal inputs, numbered user actions starting with `1.` (not `Preconditions`), numbered results, no missing Source, and matching Priority-to-smoke Tag. Mark unresolved permission/data prerequisites as setup dependencies, not as mandatory boilerplate fields.

## Step 6. Audit, repair, and recount

### A. Re-read source evidence

Perform a second review from source to atoms/cards, not just from cards back to source. For each file, page/sheet/image/list member, locate its index entry and atom or contextual disposition. Verify each claimed readable symbol against the image. Then review each Expected Result against its actual anchor. Do not treat your own Source Index as new independent proof.

### B. Mechanical audit

When a code tool is available, count and validate the final artifact. For Excel, confirm sheet count = 1, exact ten columns, row count, unique IDs, actual on-screen record names, first Step is a user action (not a precondition), meaningful manual action sequences, Note traceability, blank Auto, and absence of mandatory Fixture ID/Role boilerplate. The optional packaged `scripts/audit_test_cases_v3.py` accepts the canonical Markdown suite and a JSON audit manifest described in `references/AUDIT_SCHEMA_V3.md`:

```text
python scripts/audit_test_cases_v3.py --suite <suite.md> --manifest <suite.audit.json> --out <design-audit.json>
```

This validator is local-only and uses Python's standard library. It checks structure, mappings, enumerated sets, and reported totals; it cannot certify evidence transcription, semantic equivalence, permissions, or actual product behavior. The manifest must come from source review, not from treating the authored cards as the source.

For Project use without the packaged script, perform equivalent checks with available code tools or a documented manual audit. Do not claim the script was used when it was not available. A missing optional validator is not a missing mandatory policy file. Keep audit JSON internal unless the user requests it.

### C. Semantic audit

Review atomicity, unsupported assertions, QA-knowledge-to-result leaks, safety, cleanup, role assumptions, secrets, cross-source contamination, screenshot provenance, mandatory priority-based smoke mapping and rationales, case-specific automation assessment, and semantic duplicates. Flag uncertain findings rather than asserting a defect based on an unverified assumption. Record this as author review, not independent BA approval.

### D. Repair loop

Repair missing supported variants, invalid references, duplicate/overloaded cases, incorrect fields, and count mismatches. Re-run affected checks and recalculate the Summary. Preserve issued IDs during revisions. Do not "fix" discrepancies by dropping source atoms or promoting guesses.

If unresolved requirements remain, keep their candidates/exclusions and deliver a clearly labelled draft. If a source region is unreadable, retain that limitation even when all readable requirements are mapped. Do not claim universal completeness from a zero-error structural report.

## Step 7. Deliver and preserve revisions

Verify that the **single-sheet XLSX** exists, opens, contains every active case with complete Test Data/Steps/Results/Note, and matches reported counts. Return its download link with a concise Vietnamese reply under R8.1: first line `Spec Pack | Build | ID prefix`, counts, every Open Question as one line (`Q-### | question | affected case IDs`), unreadable files and missing components. Do not deliver a multi-sheet workbook. Deliver a separate audit Markdown only if requested. Do not paste the cards into chat. Do not imply deployment or product-test execution.

For revisions, also record added/revised/retired IDs, answered Qs (with their CLAR anchors) and source changes. Preserve active IDs; use a separate `Retired ID Registry` with old title, original sources, replacement IDs and archived baseline file to avoid bloating the active suite with hundreds of retired cards. Do not reuse retired numbers. For comparisons, use explicit file-qualified IDs to avoid collisions and distinguish omitted requirements from added unsupported cases. For a merge, preserve the selected baseline and append new IDs only after source verification.

If file creation is unavailable, split only at feature-group boundaries and state the part and what remains. Do not claim a future continuation will happen automatically.

## Step 8. Example decisions and team prompt

These examples are HYPOTHETICAL workflow tests, never product requirements:

- A list explicitly supports three upload extensions: create three upload atoms/cases. Finding three cases with one duplicate extension and one missing extension is still a gap.
- An inventory of 12 List column labels can be one case asserting the exact 12-member set; keep 12 member mappings in the enumeration register. A documented invalid-character list is behavior-driven and needs distinct cases if invalid characters have independent processing. If any screenshot characters are illegible, do not guess.
- A rule says "within 14 days" without an anchor or inclusivity: record boundary questions; do not assert the exact cutoff from memory.
- A screenshot shows Cancel: presence is observable. Discarding edits is not established merely by the presence of the button.
- Share has documented UI but no approved recipient: author pre-send cases; do not include a dispatch step or claim delivery coverage.
- Three High cases differ in readiness: tag all three `@smoke` as planned; count only verified executable ones as execution-ready. Do not reclassify Priority to reduce the smoke count.
- One all-channels-Off state contract should not become five duplicated cards just because it lists a helper, Next, Back, step navigation, and Cancel.
- A historical `[UI old]` observation should become a re-verification candidate (or be anchored to an explicit newer REQ) rather than disappearing into exclusions.
- A QA knowledge note says "past bug: duplicate names were accepted" with no product rule on uniqueness: add a regression candidate with `NEEDS CLARIFICATION: Q-###` for the expected outcome; do not assert "duplicate names are rejected".
- A QA knowledge note gives an approved recipient label and a naming convention: use them in Test Data and readiness; they do not prove any delivery outcome.
- A DOCX has requirement prose with no IDs and three embedded screenshots: index prose as SRC anchors with heading + paragraph, screenshots by image index; both can support cases under R2.3.
- An XLSX pack has a hidden sheet: inspect it and record it as hidden in the Source Read Ledger.
- A Figma link without an export: `Not accessible - link only`; exact labels for that screen become Qs.
- A synthetic test record must have a literal visible name and an initial state/input; manufacturing an internal fixture ID from a title does not prepare data.
- Example compact Test Data: `Record type / visible Name: Route; Route-FS-Select-Address-001 (synthetic; To be prepared)`. An optional internal fixture registry may track a separate ID, but the Excel case does not display a `Fixture ID:` line.
- Example Step 1: `1. Click "Manage" in the application navigation.` Do not precede it with a `Preconditions` step.
- Generic user-role and sign-in boilerplate belongs in suite-level setup; include a role-specific dependency only for tests whose source-supported result depends on it.
- A manual flow names each documented menu, button, field, literal input and confirmation action; do not compress it into "Create an item and check it". Do not invent control names to achieve a target number of steps.
- One-sheet Excel has ten columns and exactly one worksheet. Coverage/audit metadata belongs in the per-case Note and any separately requested audit document, not extra workbook tabs.

Standard generation prompt (optional; "tạo test case" alone is enough):

```text
Apply GPT_Rules_V3_5.md and GPT_Skill_Generate_TestCases_V3_5.md. Use only the attached current-run Spec Pack (any format; all attached files unless I exclude them). Read all text and evidence-bearing images. Build the Input manifest, Source Read Ledger, Source Index, Enumeration Register, and Atomic Coverage Matrix before writing case cards. Audit each listed variant, each expected assertion, safety, metadata, stable IDs, all active Critical/High @smoke tags, case-specific Automation Suitability, and actual counts. Distinguish source accounting, defined behavioral coverage, and readiness. Deliver a single-sheet English Excel file with exactly ten columns (including the Tag column), a group header row above every case cluster, IDs per R7.1, compact Test Data with exact UI-facing names and numbered user actions without a Preconditions step; list every Open Question in the reply. Reply in Vietnamese. Do not execute product tests.
```

Standard revision prompt:

```text
Revise TC-<PREFIX> using the attached baseline workbook and Spec Pack. Clarifications: Q-001: <answer>; Q-002: <answer>. Preserve IDs, update only affected cases, list added/revised/retired IDs.
```
