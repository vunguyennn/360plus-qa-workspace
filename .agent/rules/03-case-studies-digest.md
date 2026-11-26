---
trigger: always_on
description: One-line lessons of case studies CS-001..CS-020; open the full file in knowledge\case-studies only when the topic applies
---

# Rule 03 - Case study digest (always on)

Full text: `knowledge\case-studies\CS-0NN-*.md` (index `INDEX.md`). Bug states quoted there are dated snapshots: re-verify in ADO. Each lesson became a permanent rule (right column).

| ID | Topic | Lesson | Enforced by |
|---|---|---|---|
| CS-001 | Active-bug duplication | Verify bug states today; skip only the exact Active-bug scenario; search before filing | skill qa-story-regression (active-bug-exclusion) |
| CS-002 | ADO evidence | Upload and embed screenshots; QA URL, account, build, browser; reload to verify (a local path is not evidence) | azure-devops-bugs |
| CS-003 | Chrome connection | Verify real connectivity; report the exact error; never fake or switch browser | browser-execution |
| CS-004 | Favorites > Rename (PLUS-5791) | Measure layout (px vs sibling dialog); separate new from known bugs | qa-core |
| CS-005 | Operational Log | Read closing comments; separate environment errors; withdraw a wrong finding everywhere | story-regression, resolved-bug-retest |
| CS-006 | Broadcast audit logs | Derive auditable actions from the task; skip 163200-type; no assumptions | story-regression, requirements-analysis |
| CS-007 | Broadcast E2E | Check recipient counts before sending; verify both sides; compare original vs latest links | test-data-safety |
| CS-008 | Deliverable files | Verify files exist; update md and xlsx together | qa-report-generator |
| CS-009 | Token optimization | Stop identical retries; pre-clean outputs; read once; refs over coordinates; checkpoints | token-optimization |
| CS-010 | Audit log format vs spec | "A record exists" is not "the format is correct": compare column by column against the sample before PASS | qa-core (Spec before PASS) |
| CS-011 | Template adds recipients | A template can add recipients (+21 observed); remove them and re-read Review before Send | test-data-safety |
| CS-012 | Build changed mid-session | Read the build at start and before filing; ask once re-test vs older Found In; never guess | qa-core (Build drift) |
| CS-013 | Questionnaire e2e with template + PDF | Reusable test set; recipient guard from CS-011 | skill qa-broadcast-e2e |
| CS-014 | Filing bugs through REST from the ADO tab | Repro Steps via REST, evidence upload path under F:\Claude\Reports, post-save verify | azure-devops-bugs rule 8, skill qa-azure-bug-filing |
| CS-015 | Using F:\360Plus_QA_Knowledge | Machine-extracted, not tested; start at the master index; never list the folder (3,312 files) | INDEX row "Reference knowledge from ADO" |
| CS-016 | KB revealed ticket changes | Daily knowledge diffs show ADO changes to your own tickets; review them before regression | skill qa-kb-review, kb_sync.ps1 |
| CS-017 | One function, many surfaces (Note Submitted, 46 bugs / 11 areas) | List every surface that shows or consumes a function, not only its config screen | impacted-areas |
| CS-018 | Defaults on a worn-in list (Routes: 25/page, Created desc) | Read defaults on a freshly created AI_QA_TEST_ item | default-values-fresh-item |
| CS-019 | Option-combination coverage | Every option value x action with default and override; no fixed macro value; "test case" = write, not run; list controls matrix; round trip on every field | tc-option-combinations |
| CS-020 | Empty states / factory defaults | Use the blank workspace; delete what you create; state the environment | blank-workspace |

Mistake log and self-check scenarios: `knowledge\Mistake_Log.md`, `knowledge\Rule_Selfcheck_Scenarios.md` (read before concluding after a mistake).
