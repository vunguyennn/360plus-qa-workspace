# Case Study Index

| ID | Topic | Key lesson | Rule |
|---|---|---|---|
| CS-001 | Active-bug duplication | Verify bug states today; skip exact scenarios only; search before filing | active-bug-exclusion |
| CS-002 | ADO evidence | Upload + embed screenshots, QA URL/account/build/browser, reload to verify | azure-devops-bugs |
| CS-003 | Chrome connection | Verify connectivity; report exact error; do not fake or switch | browser-execution |
| CS-004 | Favorites > Rename | Measure layout; skip only 163112-type scenario; separate new vs known | qa-core |
| CS-005 | Operational Log | Read closing comments; separate env errors; withdraw wrong findings everywhere | story-regression, resolved-bug-retest |
| CS-006 | Broadcast audit logs | Derive auditable actions from the task; skip 163200-type; no assumptions | story-regression, requirements-analysis |
| CS-007 | Broadcast E2E | Check recipient counts before sending; verify both sides; compare original vs latest links | test-data-safety |
| CS-008 | Deliverable files | Verify files exist; update md + xlsx together | qa-reporting |

Related single-lesson notes: `Reports\Lessons\Case_Study_PLUS-5791_Rename_Dialog_Alignment.md` (detailed measurements).
Bug states in these files are dated snapshots — re-verify in ADO.
| CS-009 | Session token optimization | Stop identical retries; pre-clean outputs; read once; refs over coordinates; checkpoints | token-optimization |
| CS-018 | Defaults read on a worn-in list | Create a new AI_QA_TEST_ item and read defaults there; never copy from old views | default-values-fresh-item |
| CS-019 | Broadcast Events Category/Priority/Response Mode gaps | Cover every option value x action with default and override; no fixed macro value; test case = write, not run | tc-option-combinations |
| CS-020 | Empty states and factory defaults need a blank workspace | Use https://vublankv40.360awareqa.com/ for empty/first-use cases; delete what you create; state the environment | blank-workspace |
