# CLAUDE.md reference (moved out of `F:\Claude\CLAUDE.md`, load on demand)

## Skills (`.claude\skills`, loaded on demand — descriptions only at startup)
qa-story-regression · qa-resolved-bug-retest · qa-task-acceptance · qa-broadcast-e2e · qa-azure-bug-filing · qa-report-generator · qa-chrome-troubleshooting · qa-build-smoke · qa-kb-review · qa-specpack-author (Spec Pack: ADO + read-only UI probe + CRUD with Save + impacted areas) · qa-testcase-review (review workbook: impacted areas, real CRUD Save, clear Expected; report only) · qa-testcase-author (agent `qa-testcase-writer`: Spec Pack -> V3.5 test cases -> own Open Questions -> UI probe -> revise) · qa-testcase-run (execute existing cases in the UI, record per case, comment on the original bug) · qa-role-permission-probe (restricted-user probe, AI_QA_TEST_ custom role, matrix) · qa-ui-layout-probe (measured layout, siblings, breakpoints, Figma policy) · qa-export-verify (downloaded Excel/CSV/PDF/ZIP vs UI and spec) · qa-bug-triage (read-only bug review, match to existing, audit our bugs)

## Knowledge (load on demand — do not bulk-read)
- Index: `knowledge\INDEX.md` (case studies, templates, session-state checkpoints, GPT_Work references: test data catalog, Interactive Dashboards knowledge, historical report map).
- Always-on rules (`.claude\rules\`, loaded at session start; do not re-read): impacted-areas · qa-core · azure-devops-bugs · browser-execution · test-data-safety · token-optimization · ui-filter-chips · specpack-findings-vs-knowledge · default-values-fresh-item · tc-option-combinations · blank-workspace · settings-probe-restore · new-chat-reminder · agy-helpers · codex-helpers · video-flow-guide.
- "chạy preflight" = run `knowledge\tools\preflight.ps1` (ADO digest sync from Codex + checklist); ADO knowledge digest: `knowledge\ADO_Digest\README.md` (reference only).
- Token optimization: apply `.claude/rules/token-optimization.md` at the start of each QA task; maintain lightweight checkpoints (`knowledge\session-state\`) for long tasks. Never compromise accuracy to save tokens.
- Video production (Remotion; shared bridge for Claude, Codex, agy): `knowledge\Video_Production_Playbook.md`; skill `qa-remotion-video`.
- Video flow guide (Vu gives bullets for a component/flow; shared bridge): `knowledge\Video_Flow_Guide_Playbook.md`; rule `video-flow-guide`; skill `qa-video-flow-guide`.
