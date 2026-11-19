# Case Study - Default values must be read on a fresh item: Routes list (CS-018)

## Context
Suite TC-ROUTE (Spec Pack Routes, build 1104 to 1160). TC-ROUTE-003 and TC-ROUTE-004 stated the Map Elements list defaults as "Created sorted descending" and "25 per page". User review on 2026-11-19: both wrong.

## Observed Problem
- Spec Pack row U5 read "25 per page, 1-25 of 1576" and "Created (sorted descending)" on Manage > Map Elements, a shared list opened many times by many testers.
- On a newly created project (AI_QA_TEST_ROUTE_DEFAULTS_20261119, id 27400, one route, build 5.0.0.1183) Project > Map Elements shows Items per page 10 (options 5, 10, 25, 50, 100, 250) and the sort arrow on Map Element Name, ascending. Created has no arrow.
- The shared Manage list still showed 25 per page and Created descending on the same build, so it carries remembered choices (page size, sort), not defaults.

## Root Cause
A default was taken from a worn-in view. Lists remember page size and sort per browser or user, so a view that has been used shows the last choice. The Spec Pack recorded it as the default and the test case copied it.

## Incorrect Approach
Reading "default" values from an existing list with lots of data, and writing them as Expected Results without a clean-state check.

## Improved Approach
1. For any default (page size, sort, columns, option, colour, toggle), create a new `AI_QA_TEST_` item that owns the view and read the value there; add 2 or more records when the order matters.
2. Test case Test Data says "newly created <item>, never opened"; steps start from that item.
3. Note the build, date and item id in the probe file; mention that older views may show remembered values.
4. If a fresh item cannot be made, mark NEEDS CLARIFICATION instead of copying an old value.

## Permanent Rule
`.claude\rules\default-values-fresh-item.md`.

## Verification Checklist
- [ ] Default read on an item created in this run
- [ ] Item and id logged in the Test Data Ledger
- [ ] Spec Pack and test case cite the probe, not an old row
- [ ] Worn-in view behaviour noted but not asserted

## Sources
`Reports\SpecPacks\Routes_SpecPack.md` U5; `Reports\SpecPacks\GPT\V3.5\ROUTE\360Plus_Routes_Test_Cases_V3_5_Round3_20261119.xlsx` (TC-ROUTE-003/004); probe `Reports\SpecPacks\Routes_Defaults_Fresh_Project_Probe_2026-11-19.md`.

## Confidence
Observed on one fresh project on build 1183. The Manage > Map Elements default on a truly clean profile was not read (the view remembers choices); not asserted.
