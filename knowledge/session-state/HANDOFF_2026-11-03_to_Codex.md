# Handoff 2026-11-03 - Claude Code → Codex

Read first: `F:\Claude\AGENTS.md`. Re-verify volatile facts (build, bug states, Chrome connection) before using anything below.

## State
- Last build seen: 5.0.0.1019 (2026-10-30). Read Avatar > About again before testing.
- ADO digest synced to batch 136 (`knowledge\ADO_Digest\Changelog.md` top entry UNREVIEWED: +6 rules, +11 bugs, 6 state changes, +2 gaps, 26 dossiers) → run skill qa-kb-review.
- ADO store `F:\360Plus_QA_Knowledge`: cleaned 6.4 GB → 0.65 GB (backup zips in `backup\`); sync rules in `Sync_State\README_Resume.md` (newest changed first, then unprocessed ids, full coverage of 91,714 items as the goal). Prompt: `Reports\ADO_Sync_Restructure\Prompt_for_sync_tool.md`.

## Open work
| Item | Where | Next action |
|---|---|---|
| PQ-01..PQ-06 (F-5/F-3 re-run, 2 route candidate bugs, 5 NOT TESTED route reqs, route 29168 cleanup) | `knowledge\Pending_QA_Items.md` | ask the user before filing or deleting |
| 47 open BA questions | `knowledge\Open_BA_Questions.md` | none until BA answers |
| Release smoke/regression knowledge (items 1, 2, 4, 6, 8) | data ready: Critical lists per suite, 33 open bugs from the store | write Release_Smoke_Checklist.md, Regression_Tiers.md, Module_Impact_Map.md, Release_Exclusions.md, Release_Exit_Criteria.md |
| ADO full coverage, phase A (raw harvest by script) | `Reports\ADO_Sync_Restructure\` | user to choose sign-in: Azure CLI (not installed) or read-only PAT |
| `C:\Users\appvityuser\.codex` → junction to `F:\AI-Workspace\CodexHome` | `F:\AI-Workspace\move_codex_junction.ps1` + log | blocked: a SYSTEM-level handle on `.codex\.chatgpt-projects`; user to run resmon or Sysinternals handle; nothing changed on C: |
| Playwright project (Broadcast) | `F:\360Plus_Playwright\HANDOFF_CODEX.md` | Outlook sign-in, then BC-RESP-01 / BC-LIFE-01; ask before BC-LIFE-02 |
| Migration checks | `Reports\Migrate_to_Codex\Migration_Flow.md` section 7 | run the 8 checks in Codex |

## Test data still in QA
Route AI_QA_TEST_ROUTE_FS_1030 (map element 29168); events 2319, 2363, 2364, 2365 (`Workspace\Test_Data_Ledger.md`).
