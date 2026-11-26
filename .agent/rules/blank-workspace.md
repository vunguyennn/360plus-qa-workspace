---
trigger: always_on
description: Rule — Blank workspace (always on)
---

# Rule — Blank workspace (always on)

**Trigger:** a test case or probe needs an empty state, a factory default (first sort, page size, columns), a first-item flow, or exact counts from zero that the busy QA workspace cannot give.
- **Blank workspace:** https://vublankv40.360awareqa.com/ (given by the user 2026-11-22; signed-in account "Vu Nguyen Testing User 23"; verified on build 5.0.0.1199: 0 Broadcast Templates and 2 older Draft events "AI_QA_TEST_LIST_SPEC_A" (11/19, not created by Claude; leave them), Workspace Name "Vu Blank v40", workspace date format MM/dd/yyyy, list ranges Today/Week/Month/All).
- Use it for: empty list states (TC-BTPL-004: "No broadcast templates / Get started by creating a new broadcast template. / New Broadcast Template"), defaults on a view nobody has touched (default-values-fresh-item), first create/copy/delete, paging with exact totals (create N items yourself).
- It is a different environment from the QA URL: switch only for the task that needs it, say so in the report, test case Context ("Blank workspace https://vublankv40.360awareqa.com/, no templates") and any ADO bug Environment line. Never sign in or type passwords; if the sign-in page shows, ask the user.
- Create only `AI_QA_TEST_` items and delete them before leaving, so the workspace is empty again (the emptiness is the asset). List them in `Workspace\Test_Data_Ledger.md` with the workspace noted. No sends from it unless the request authorizes one to the approved recipient.
- Re-read Avatar > About there too (build can differ from the QA URL). A sort, page size or column choice is remembered per user: write the remembered value if one exists, never call it the factory default without a first-visit read.

Related: [[default-values-fresh-item]], [[test-data-safety]], CS-020.

