# GPT Skill V3.2: Generate and Audit Atomic Test Cases

Version: 3.2 (V3 team configuration + amendments in section 9) | Created: 2026-11-09 | Updated: 2026-11-09 | Adoption status: Proposed for team adoption.
Mandatory policy: GPT_Rules_V3.2.md. Apply its R1-R9 sections; do not redefine them here.
Input: One expressly selected current-run Spec Pack; an existing suite only for a requested revision/comparison.
Output: English Markdown case cards with evidence, coverage accounting, and an honest design audit. Reply in Vietnamese when the user does.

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

Read this file and GPT_Rules_V3.2.md completely. Check the active Project instructions for obsolete policies using R1.1. Do not claim that loading files changes the Project configuration.

Select Generate, Revise/add, Review/compare, or Policy maintenance. A short generation request is sufficient to start; do not ask the user to repeat a longer prompt. For an unambiguous single attachment, treat it as the current Spec Pack. When the product source itself is missing or inaccessible, say which input is missing instead of inventing a suite.

Create an input manifest: exact current Spec Pack files, supplied clarifications, baseline suite (if any), style-only references, excluded files, policy version, source title/Status/Build/Date, and suite creation date. Do not assume an approval or build. Derive the ID prefix once; keep it stable.

Provide a brief Vietnamese progress message for substantial work. Continue within the current response without asking for permission. Do not promise background work. For review/compare requests, produce findings and mappings, not revised cases unless requested.

## Step 1. Inspect the whole source

Perform two evidence passes, not one text-only pass:

1. Read all text, tables, lists, headings, and appendices. Track exact file and page/section/paragraph locators.
2. Inspect every evidence-bearing screenshot/diagram at usable resolution. Compare its readable fields and list members with the extracted text. Crop/zoom unclear regions where possible; preserve uncertainty where it remains.

Complete the Source Read Ledger. Explicitly record unreadable, unavailable, and not-applicable regions. Do not record a whole file as inspected merely because search returned a relevant excerpt. With raw DOCX, use document order and image index if pagination is unavailable; never substitute an invented page.

Do not consult a reference test suite to decipher an unreadable label or finish a symbol list. The source must establish the reading. Missing visual access limits the output; continue with the supported subset and label the source-read limitation.

## Step 2. Build evidence and enumeration registers

Create the Source Index under R2.2. Preserve official IDs and tags. Assign SRC anchors only when necessary. Record each statement at the smallest independently meaningful location; one repeated statement can have multiple evidence locations rather than duplicate product rules.

For every explicit list, build an Enumeration Register BEFORE writing cards. Transcribe exact members, retaining spelling and symbols. Give each capability its own list. Record duplicate mentions separately; do not duplicate cases for the same value/capability.

For example, a source listing three upload types and two preview types requires independent upload and preview member mappings. These are illustrations, not fixed counts for a real pack. A screenshot listing forbidden symbols requires a character-by-character register, not one generic "special characters" case.

Create Q entries for conflicting prose/images, partial illegibility, unknown boundaries, missing permissions, unavailable settings/fixtures, and notification approvals. Separate behavioral questions from setup questions. Link questions to their source locations immediately.

## Step 3. Build the atomic coverage plan

Create a COV record for each testable principal outcome under R3. Each enumeration member gets its own child atom. Include the exact variant in its key. Use `(source condition, fixture state, action, principal outcome, variant)` to find duplicates; do not compare titles alone.

Record each atom as Defined, Needs clarification, or Not covered. Keep Unmapped visible until resolved. A setup-pending atom may still have a defined expected outcome; it must not be represented as ready for execution. Pre-send checks and delivery outcomes are different atoms.

Apply supported dimensions: presence/default, valid/invalid/required input, boundary, lifecycle, navigation, filter/sort, loading, error, documented recovery, permissions, cross-screen effect, and time format. Do not create a case solely because a dimension is on this checklist.

Plan groups in source/feature order. Within each, place positive before negative/boundary/edge. Determine risk-based Priority, Original Test Type, Phase, Basis, Scope, and case-specific Automation Suitability under R6/R8. Assign `@smoke` to every active Critical/High case and no active Medium/Low case, independently of Design status/Readiness. Record a Smoke rationale for each tagged case; a tag never authorizes an unsafe execution step.

Publish a compact Coverage Plan in the deliverable, then continue:

| Feature group | Source anchors | Defined atoms | Clarification atoms | Planned active cards | Excluded atoms / Q IDs |
|---|---|---:|---:|---:|---|
| <group> | <exact anchors> | <count> | <count> | <count> | <explicit IDs or None> |

Do not set a target count. Account for every source-supported enumeration member before drafting; later changes must update the plan and their reason.

## Step 4. Author cards

Use the exact card structure below. Follow R4 for data/assertions and R5 for safety. Allocate sequential IDs for a new suite; preserve old IDs during revisions. Do not include credentials or real addresses in fixture definitions.

The `Source` line lists exact index IDs before ` | `, followed by exact source filenames and locators. `Assertion evidence` uses `1=SRC-001; 2=SRC-002,Q-001` syntax to map each numbered result. Q references mark unresolved evidence, not confirmed behavior. `Coverage` lists COV IDs. These simple conventions support mechanical checks.

```markdown
#### TC-<AREA>-001 - Verify <one principal source-supported condition>

**Priority:** <Critical/High/Medium/Low>

**Automation Suitability:** <Yes/Partial/No/Not Assessed>

**Auto:**

**Test Data**

Fixture: AI_QA_TEST_<SPECIFIC_PURPOSE>_<RUN_ID>; preparation: <supplied or To be prepared>.
Role/access: <source-specified role or setup Q reference>.
State and settings: <this case's exact initial state and isolated configuration>.
Input: <precise synthetic nonsecret value, or protected fixture reference>.
Dependencies: <specific dependencies, or None identified in source>.

**Test Steps**

1. Preconditions: The tester signs in with <permitted role/setup dependency> and opens <screen> with <case-owned fixture and prepared state>.
2. <one action>.
3. <one action>.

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

Use the `Smoke rationale` line in the template only for an active Critical/High card. Remove the line entirely for an active Medium/Low or Retired card. Tagging a clarification, setup-pending, pre-send-only, or non-executable Critical/High case is classification, not authorization to run it. Add `Derivation` for QA-derived assertions. For an unknown-build screenshot, add `Re-verify on current build`. For Need Verification, include the linked Q and make the Note's last line exactly `NEED VERIFICATION: do not treat as confirmed bug.` Keep Tag outside Note.

For a retired card, preserve its ID and previous content/evidence, add `Retire: <reason>`, set Design status/Readiness to Retired, and leave Tag empty. Do not count it as active coverage.

Separate details that can produce independent outcomes; keep only explicitly composite criteria together. In a pure candidate case, do not state a hypothetical outcome as a fact. Missing setup alone does not require changing a supported Expected Result to an unknown behavior.

## Step 5. Build supporting sections

Place the following after the cards. Use the final card data to calculate counts, not the initial plan.

### Summary

Record input manifest, policy version, ID prefix, source approval/build/date, authoring date, scope, design limitations, and whether anchors are temporary. State `Execution: Not Run` once globally in addition to every card.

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

Include `### Counts by Priority`, `### Counts by Original Test Type`, `### Counts by Automation Suitability`, and `### Counts by Feature Group`, each with a two-column category/count table. Report source accounting, defined-behavior coverage with its denominator, and readiness separately; do not label any of these as tests executed.

### Source Read Ledger

| Region | Exact filename and locator | Text inspection | Visual inspection | Finding / limitation / Q |
|---|---|---|---|---|

### Source Index

| Anchor | Exact filename and locator | Statement / UI evidence | Original tag / evidence class | COV IDs / Q IDs / disposition |
|---|---|---|---|---|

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

Include unsupported delivery and inaccessible evidence explicitly. Distinguish omitted design work from genuinely unclear requirements; the former needs author repair, not BA clarification.

### Traceability and Self-check

| Source anchor | COV IDs | Active case IDs / Q IDs / exclusion | Coverage meaning |
|---|---|---|---|

Include all R9.2 self-check items with Yes/No and evidence. Name audit method, actual checks performed, repair actions, unresolved items, and semantic-review limitations. Do not report product execution outcomes.

## Step 6. Audit, repair, and recount

### A. Re-read source evidence

Perform a second review from source to atoms/cards, not just from cards back to source. For each page/image/list member, locate its index entry and atom or contextual disposition. Verify each claimed readable symbol against the image. Then review each Expected Result against its actual anchor. Do not treat your own Source Index as new independent proof.

### B. Mechanical audit

When a code tool is available, count and validate the final artifact. The optional packaged `scripts/audit_test_cases_v3.py` accepts the canonical Markdown suite and a JSON audit manifest described in `references/AUDIT_SCHEMA_V3.md`:

```text
python scripts/audit_test_cases_v3.py --suite <suite.md> --manifest <suite.audit.json> --out <design-audit.json>
```

This validator is local-only and uses Python's standard library. It checks structure, mappings, enumerated sets, and reported totals; it cannot certify evidence transcription, semantic equivalence, permissions, or actual product behavior. The manifest must come from source review, not from treating the authored cards as the source.

For Project use without the packaged script, perform equivalent checks with available code tools or a documented manual audit. Do not claim the script was used when it was not available. A missing optional validator is not a missing mandatory policy file. Keep audit JSON internal unless the user requests it; record findings in the Markdown suite.

### C. Semantic audit

Review atomicity, unsupported assertions, safety, cleanup, role assumptions, secrets, cross-source contamination, screenshot provenance, mandatory priority-based smoke mapping and rationales, case-specific automation assessment, and semantic duplicates. Flag uncertain findings rather than asserting a defect based on an unverified assumption. Record this as author review, not independent BA approval.

### D. Repair loop

Repair missing supported variants, invalid references, duplicate/overloaded cases, incorrect fields, and count mismatches. Re-run affected checks and recalculate the Summary. Preserve issued IDs during revisions. Do not "fix" discrepancies by dropping source atoms or promoting guesses.

If unresolved requirements remain, keep their candidates/exclusions and deliver a clearly labelled draft. If a source region is unreadable, retain that limitation even when all readable requirements are mapped. Do not claim universal completeness from a zero-error structural report.

## Step 7. Deliver and preserve revisions

Verify that the delivered file exists, opens, has all intended sections/cards, and matches reported counts. Return its download link with a concise Vietnamese summary identifying Spec Pack, Build, and prefix. Report material gaps, not hundreds of cards in chat. Do not imply deployment or product-test execution.

For revisions, also record added/revised/retired IDs and source changes. For comparisons, use explicit file-qualified IDs to avoid collisions and distinguish omitted requirements from added unsupported cases. For a merge, preserve the selected baseline and append new IDs only after source verification.

If file creation is unavailable, split only at feature-group boundaries and state the part and what remains. Do not claim a future continuation will happen automatically.

## Step 8. Example decisions and team prompt

These examples are HYPOTHETICAL workflow tests, never product requirements:

- A list explicitly supports three upload extensions: create three upload atoms/cases. Finding three cases with one duplicate extension and one missing extension is still a gap.
- A screenshot contains a legible list of invalid characters: transcribe and map each character. If some are illegible, do not copy a conventional filesystem list.
- A rule says "within 14 days" without an anchor or inclusivity: record boundary questions; do not assert the exact cutoff from memory.
- A screenshot shows Cancel: presence is observable. Discarding edits is not established merely by the presence of the button.
- Share has documented UI but no approved recipient: author pre-send cases; do not include a dispatch step or claim delivery coverage.
- Three High cases differ in execution readiness: give all three `@smoke` with distinct risk rationales; keep setup/clarification/send restrictions on the affected cases. Do not reclassify Priority merely to reduce the smoke count.

Standard generation prompt:

```text
Apply GPT_Rules_V3.2.md and GPT_Skill_Generate_TestCases_V3.md. Use only the attached current-run Spec Pack. Read all text and evidence-bearing images. Build the Source Read Ledger, Source Index, Enumeration Register, and Atomic Coverage Matrix before writing case cards. Audit each listed variant, each expected assertion, safety, metadata, stable IDs, all active Critical/High @smoke tags, case-specific Automation Suitability, and actual counts. Distinguish source accounting, defined behavioral coverage, and readiness. Deliver one complete English Markdown file; reply in Vietnamese. Do not execute product tests.
```

## 9. V3.2 amendments (override earlier steps where they conflict)

1. Follow `GPT_Rules_V3.2.md` section 10 for tag-to-Basis mapping (R10.1), known bugs (R10.2), grouping (R10.3), Test Data and Steps (R10.4), approved recipient (R10.5), priority and smoke reporting (R10.6) and output without file creation (R10.7).
2. Step 2: when the Spec Pack has official ids, do not rewrite its rows into a Source Index. Index only SRC anchors and gaps; cite official ids on cards.
3. Step 3: build atoms per R10.3. One display card per screen area for lists the Spec Pack defines as one check; per-member cards only for independently variable outcomes.
4. Step 4 card template: Step 1 reads `1. Preconditions: <role> on <page>, <data state>.` Test Data names the shared fixture and what differs; Automation rationale is card-specific.
5. Step 5: the Summary adds the smoke breakdown of R10.6. The Atomic Coverage Matrix and the Traceability table may be merged.
6. Step 6: audit that no more than a few cards share the same Automation rationale or the same Test Data sentence, that no card exists only to state "control exists" when a screen-area card covers it, that every Closed/Resolved bug in the Spec Pack has a regression card, and that [UI old] rows have cards with `Re-verify on current build`.
7. Prompt addition: "Apply V3.2 amendments. Group lists defined as one check, one regression card per Closed or Resolved bug, one send card only when the Spec Pack names an approved recipient label."
