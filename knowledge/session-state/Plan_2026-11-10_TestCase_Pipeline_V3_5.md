# Plan 2026-11-10 — Test case pipeline V3.5 (Spec Pack → ChatGPT → Excel)

Status: OPEN · Owner: Vu Nguyen · Agent: Claude Code (F:\Claude)
Supersedes "Việc tiếp theo" of `Handoff_2026-11-10_SpecPacks_Broadcast.md` for the pipeline part; the Broadcast scan items there are folded into Phase C.

## Current state (verified 2026-11-10)
- Policy V3.5 written: `Reports\SpecPacks\GPT\V3.5\` (Project_Instructions 6.6K chars, Rules, Skill). Not yet installed in ChatGPT, not yet piloted.
- Older policy files still present: `GPT\GPT_Rules.md`, `GPT\GPT_Skill_Generate_TestCases.md`, `GPT\GPT_Instructions_Short.md`, `GPT\V3.2\*`.
- Spec Packs: `Routes_SpecPack.md` (v3, scanned on 1104/1105), `Broadcast_Events_SpecPack.md` (v4, partly scanned on 1105). Template `_TEMPLATE_SpecPack.md` has no explicit QA knowledge section.
- Latest build in `Workspace\QA_Build_Version.md`: 5.0.0.1115 (Spec Packs were built on 1104/1105 → build drift).
- Synthetic event AI_QA_TEST_BE_ACT_1110 (Active) still exists on QA.
- Uncommitted: Reports\SpecPacks\, knowledge\UTC_Offset_Display_Locations.md, Workspace logs, this plan.

## Phase A — Make V3.5 usable by the team (agent, no browser)
| # | Task | Output | Done when |
|---|---|---|---|
| A1 | Update `_TEMPLATE_SpecPack.md` to the 5 components (add **QA knowledge**: risk areas, past defects, test data/naming, approved recipient label, cleanup); state that any format is accepted and the template is optional | Template v2 | Each R1.4 component has a section; tags explained |
| A2 | Update `_REVIEW_CHECKLIST.md` for the reviewer of a generated workbook (1 sheet/9 columns, no Preconditions, literal Test Data, smoke = Critical+High, every Q listed, NEED VERIFICATION line) | Checklist v2 | Maps 1:1 to Rules R9.2 |
| A3 | Write team guide `Reports\SpecPacks\GPT\V3.5\README_QA_Team.md` (Vietnamese): install steps for the ChatGPT Project, generate prompt, revise prompt with answers, what to check | Guide | A new QA can run the loop from it alone |
| A4 | Mark old files superseded (move `GPT\*.md` and `V3.2\` to `GPT\_archive\`) | Archive | Only V3.5 left at top level — **ask user before moving** |
| A5 | Local validator `knowledge\tools\check_tc_xlsx.py` (stdlib/openpyxl, read-only): sheet count, 9 headers, unique IDs, Steps start `1.` not Preconditions, numbered results, Tag ↔ Priority, required Note fields, NEED VERIFICATION last line, no Fixture ID/Role boilerplate, no URL/token patterns | Script + sample output | Runs on a workbook and prints PASS/FAIL per check with row IDs |

## Phase B — Pilot V3.5 (user runs ChatGPT, agent reviews)
| # | Task | Owner | Done when |
|---|---|---|---|
| B1 | Install V3.5 in the ChatGPT Project (paste Project Instructions, replace Knowledge files, delete older ones) | User | Confirmed by user |
| B2 | Run "tạo test case" with `Routes_SpecPack.md` (structured, tagged) | User | xlsx saved to `Reports\SpecPacks\GPT\Pilot\` |
| B3 | Run with a raw input (e.g. one DOCX requirement + screenshots, no IDs) to test R1.5/SRC anchors | User | xlsx saved |
| B4 | Agent reviews each workbook: A5 validator + semantic sample (10-15 cases against the Spec Pack: unsupported results, QA-knowledge leaks, invented labels, safety) | Agent | Review report `Pilot\Review_<pack>.md` with defects per rule |
| B5 | Revise loop test: answer 2-3 Qs, ask ChatGPT to revise; check IDs preserved and only affected cases changed | User + Agent | Change list verified |
| B6 | Fix policy gaps found in B4/B5 → V3.5.1 (Rules/Skill/Project in sync, Project ≤ 8000 chars) | Agent | Changelog entry |

## Phase C — Bring Spec Packs up to date (browser, needs user sign-in)
| # | Task | Notes |
|---|---|---|
| C1 | Read build (Avatar > About), log it | Expect 1115 or later |
| C2 | Re-verify Routes and Broadcast `[UI]` rows on the current build; retag stale rows `[UI old]` | No data changes needed for read-only rows |
| C3 | Finish Broadcast scan from the handoff: Details/History of AI_QA_TEST_BE_ACT_1110, Follow-Up (only vunguyen@appvity.com, Review Total must be 1), Complete, Audit Logs, Export | Send only after Review count check (CS-007/CS-011) |
| C4 | Add QA knowledge section to both packs (known bugs with states from ADO, risk areas, approved recipient label, cleanup) | Read-only ADO lookup |
| C5 | Cleanup decision for AI_QA_TEST_BE_ACT_1110; update `Workspace\Test_Data_Ledger.md` | **Ask user before deleting** |

## Phase D — Close the loop
- D1 Consolidate Open Questions from both packs and pilot outputs into one BA list (`Reports\SpecPacks\Open_Questions_BA.md`), deduplicated, with affected case IDs.
- D2 After BA answers: run revision (B5 flow) and freeze reviewed suites.
- D3 Later (separate plan): convert approved `Automation Suitability = Yes` cases into Playwright; fill `Auto` only after scripts exist.
- D4 ADO bugs PQ-07 and "empty draft from Save as Draft + Schedule" — file only if the user asks.
- D5 Commit Reports\SpecPacks\ and knowledge changes — only when the user asks.

## Decisions needed from user
1. Move old GPT policy files to `_archive` (A4)? 
2. Which raw-format sample to use for B3 (which feature/file)?
3. Delete AI_QA_TEST_BE_ACT_1110 after C3, or keep for further tests?
4. Who receives the BA question list (D1)?

## Next action
Phase A1-A3 and A5 (no browser, no approvals needed), then hand over B1-B3 to the user.
