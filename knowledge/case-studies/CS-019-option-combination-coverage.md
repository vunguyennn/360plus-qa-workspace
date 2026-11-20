# Case Study - Test cases must cover option combinations, and "test case" means write, not run (CS-019)

## Context
Suite BROADCAST-EVENTS-AUTO (196 cases, 2026-10-29). On 2026-11-20 the user asked whether the suite covers Draft, Send Now and Schedule with different Priority, Category and Response Mode values.

## Observed Problem
- Category x Priority was covered only as "select Category, read default Priority" (5 cases) and one override case. Nothing saved a Draft, sent or scheduled with each combination, and Priority Critical/High was never sent.
- Response Mode (None, Standard Response, Questionnaire) was covered per screen (Details cards, Follow-Up) but never crossed with Category/Priority or with Draft/Send/Schedule.
- Send, Schedule, Follow-Up and Make a Copy used one fixed Category/Priority (Test / Drill, Low) from a shared precondition macro, so the same value was re-verified everywhere.
- The reply said "chưa đủ" and offered to add cases. The user answered "test luôn". The assistant read this as "run the tests" and created 9 Drafts in the QA UI. The user stopped it: they wanted test cases written, not executed.

## Root Cause
1. Coverage was derived per screen (list, wizard, follow-up), not per option dimension. A fixed precondition macro hid the dimension.
2. A request in a test-case task ("mình cần test những case này") was read as execution. In the author skill, executing is a separate step the user asks for.

## Improved Approach
1. Before writing a suite, list the option dimensions of the feature (Category 5, Priority 4, Response Mode 3, action Draft / Send Now / Schedule / Follow-Up / Copy). Build a small matrix and give every value of every dimension at least one case per action, with default AND overridden values (override must not reset to the Category default).
2. Do not use one fixed value in a shared precondition macro for a dimension under test; set it in the case steps.
3. Pairwise is enough for sends: each Category once with default Priority and once with an override, each Response Mode 3+ times. Draft and Schedule cases cost no send, so cover them fully.
4. Cross-surface assertion per send case: list row, Details, History, email subject and tokens ([priority] [category] resolve to the selected Priority, not the Category default).
5. Ask-for-clarification cases for behaviour nobody has defined (Priority after changing Category with an override; Response Mode None cards and follow-up options; sort order of Priority; minimum schedule lead time; questions lost when Response Mode changes).
6. "Test case" / "viết test case" / "update test case" = write and validate the workbook. Do not open the browser or create data unless the user says "chạy", "test thật" or "lấy answer" (qa-testcase-author Phase 3). If unsure, ask once.

## Permanent Rule
`.claude\rules\tc-option-combinations.md`; skill `qa-testcase-author` section "Option-combination matrix".

## Verification Checklist
- [ ] Dimension list and matrix written before the cases
- [ ] Every value of every dimension appears in a case with default and override
- [ ] No fixed value for a tested dimension in a precondition macro
- [ ] Undefined behaviour kept as NEEDS CLARIFICATION with an OQ
- [ ] No UI run or data created unless the user asked for execution
Origin: BROADCAST-EVENTS-AUTO, sheet "Category Priority Response Mode" (44 cases, IDs 197-240, OQ-16..21).

## Addendum 2026-11-20 - list controls
The user asked next whether date range, header filter, filter panel with search and paging were covered. Each control had a single-purpose case; no case crossed them. Sheet "List Range Search Filter Paging" (IDs 241-275, OQ-22..25) was written after a read-only browser probe (user allowed it): filter panel applies at once with indicators; card click filters rows without recounting the cards; Clear All also clears search and card; header click only sorts (single column, asc/desc toggle, Priority alphabetical Critical, High, Low, Normal); paging options 5/10/25/50/100/250, filter change returns to page 1; custom Date Range through More Actions (picker only, arrows disabled). Items per page showed 250 on the used account, so the default was left NOT PROBED (rule default-values-fresh-item).

## Addendum 2 - answering open questions by probing
When the user says "vào browser lấy câu trả lời", probe each OQ with the cheapest safe path: wizards you Cancel (Priority reset, mode switch, schedule validation up to the disabled Schedule button), existing events for read-only views, list controls for range/search/sort. Never click Send Broadcast Now or Schedule Broadcast. Record the result as observed (not BA-approved) and keep the question open when only intent is unknown (OQ-24, OQ-16, OQ-19). A single slow click that does nothing (Send Follow-Up from Details once) is a timing or layout shift: retry once before calling it a defect. The user's own answers (default page size 10, arrows disabled intended, all columns except Delivery Channels sort) overrule observation.
