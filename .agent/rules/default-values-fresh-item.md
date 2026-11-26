---
trigger: always_on
description: Rule — Default values need a fresh item (always on)
---

# Rule — Default values need a fresh item (always on)

**Trigger:** writing, revising or probing a test case whose Expected Result states a DEFAULT (default page size, default sort, default column set, default selected option, default colour/thickness, default toggle state, initial filter).
1. Never take a default from an existing record, list or page the team has used. The browser, the user profile or the page may remember a past choice (page size, sort, column chooser, filters), so a worn-in view shows the remembered value, not the default (case: Map Elements showed 25 per page and Created descending on the shared view, while a new project showed 10 per page).
2. Create a new synthetic item (prefix `AI_QA_TEST_`, e.g. a new project or the smallest container that owns the view) and read the default there. For sort and order, add at least 2 records to it so the order is visible.
3. Record the value with build, date and the new item's name/id in the probe file and the Spec Pack; the test case Context states "newly created <item>, no prior interaction" and its steps start from that item.
4. If the default cannot be read on a fresh item (needs data, access scope, not creatable), mark the assertion `NEEDS CLARIFICATION` or NOT PROBED with the reason; do not copy a value from an old spec row.
5. List the created item in `Workspace\Test_Data_Ledger.md`; delete or keep it as the user says.

Related: [[specpack-findings-vs-knowledge]], [[test-data-safety]]. Origin: TC-ROUTE-003/004 (25 per page, Created descending) judged wrong by the user on 2026-11-19.
