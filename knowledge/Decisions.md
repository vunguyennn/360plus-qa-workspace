# Decisions confirmed by the user (do not re-ask; re-ask only if the situation differs)
| Date | Situation | Decision | Source |
|---|---|---|---|
| 2026-12-17 | Future 360 Plus videos in existing and new chats | Vu prefers Device Move v6 with the v7 logo and centered Add button. Follow Video_Build_Method_Bridge.md A and C, reuse src/kit/PlusLogo.tsx with public/brand/360-plus.png. Preserve the format unless Vu requests a change. | Device Move feedback |
| 2026-10-21 | ADO ticket content | No "Credentials" line, no `AI_QA` tag; tag `Vu Nguyen`; State New; assigned Vu Nguyen (vunguyen@appvity.com); iteration like sibling bugs | azure-devops-bugs rules 3, 3b, 6 |
| 2026-10-26 | Build changed 942 to 951 before filing | File with Found In 5.0.0.942 and state in Environment that 951 was not re-checked | CS-012 |
| 2026-10-26 | Retest of 163229 needs a real send | A single email to vunguyen@appvity.com is allowed when the request is a retest/test that needs it; read Review counts first | session 2026-10-26 |
| 2026-10-26 | Format defects after a Resolved fix (audit log) | User asked for NEW bugs (163388, 163389), not a comment on 163229; link Related to the original | CS-014, rule 8 |
| 2026-10-29 | Questionnaire test with template | "Test luon": send allowed to the single approved recipient after removing template recipients | CS-011, CS-013 |
| 2026-10-29 | Files under `.claude\`, `knowledge\` | User authorised edits to add rules, case studies, skills and tools (earlier default: do not edit unless asked) | session 2026-10-29 |
| standing | Language and style | Replies in Vietnamese, result first, short; counts and file paths; open items listed | handoff 2026-10-26 |
| standing | Scope | Do only what was asked (review != test, test != file bugs, test != close tasks, no ADO state changes) | qa-core |
| 2026-10-29 | Daily ADO knowledge updates by Codex into F:\360Plus_QA_Knowledge | Claude keeps knowledge up to date: preflight runs kb_sync (change detection + digest + Changelog); skill qa-kb-review folds UNREVIEWED entries into knowledge; scheduling the sync is the user's choice | CS-015, CS-016 |
| 2026-10-29 | User said "lam het luon" for the testing-leverage list | Added smoke skill, retest queue, risk pack, patterns, role/time/responsive/boundary notes, export compare, observation snippets (network observation is read-only, UI stays the verdict) | session 2026-10-29 |
| 2026-10-29 | How to keep the ADO digest current | Option A: sync on demand at "chay preflight"; no scheduled task and no SessionStart hook (Codex runs at irregular times) | preflight-trigger memory |

Add a row whenever the user answers a question that could come back.
| 2026-10-21 | ADO bug content and evidence (from agent memory) | Repro Steps = Steps / Actual / Expected / Environment (full QA URL, account ntranhoang.vu@gmail.com, build from About, browser) / Evidence uploaded through the Repro Steps image control, captioned; compose in the editor DOM (typing "- " breaks lists); Save via UI; reload and verify URL, account, images HTTP 200, State/Severity/links unchanged | memory export 2026-11-03 |
| 2026-10-21 | Build number source | Avatar > About "Version 5.0.0.xxx"; read at the start of each run and right before filing; append time, version, purpose to Workspace\QA_Build_Version.md; never reuse an older build | memory export 2026-11-03 |
| 2026-10-21 | Layout checks | Measure dialogs with getBoundingClientRect (title/fields vs footer buttons) and compare with a sibling dialog; report px; otherwise NOT TESTED (PLUS-5791 lesson) | memory export 2026-11-03 |
| 2026-10-26 | Reply style | Vietnamese replies, result first, short, counts and file paths, open items last; ticket and report text in English | memory export 2026-11-03 |
| 2026-10-29 | Preflight | "chạy preflight" = preflight.ps1, qa-kb-review if UNREVIEWED, then (only if testing follows) Avatar > About + excluded bug states; "preflight_brief" = one line; no scheduler or hook; never test/send/file during preflight; offer once if the phrase is missing | memory export 2026-11-03 |
| 2026-10-29 | Agent configuration edits | The user allowed edits to rules, case studies, skills and tools on 2026-10-29; default is still not to edit AGENTS.md, agents\rules or skills unless asked | memory export 2026-11-03 |
| 2026-11-03 | Move to Codex | Codex becomes the main agent: AGENTS.md + agents\rules + skills in F:\AI-Workspace\CodexHome\skills; Claude Code config kept for rollback until the checks in Reports\Migrate_to_Codex\Migration_Flow.md section 7 pass twice | user request 2026-11-03 |
| 2026-11-03 | Sign-in usernames | 360 Plus: ntranhoang.vu@gmail.com; Outlook: vunguyen@appvity.com. Reuse saved sessions; the user enters passwords. No passwords in code, logs or knowledge. | user instruction 2026-11-03 |
