---
name: qa-build-smoke
description: Fast smoke test (about 10 calls) of 360 Plus QA after the build number changes - log the build, check Broadcast list, new-event dialog and template list without sending, operator details, audit log search - and report PASS/FAIL per check. Use when Avatar > About shows a new build, at the start of a long test session, or when the user asks to smoke test the new build.
---

# QA Build Smoke

Goal: find blocking breakage early and record the build; not a regression. No notification is sent, no event is created (cancel dialogs). Use DOM reads, 3 screenshots at most (scaled 0.5).

1. `tabs_context_mcp` (createIfEmpty); QA tab signed in? If a sign-in page: ask the user, never type passwords.
2. Avatar > About: build (snippet in `qa-broadcast-e2e\scripts\browser-snippets.md`); compare to the last line of `Workspace\QA_Build_Version.md`; append the new value with the task name. If it differs from the build of earlier results in the session, say so (qa-core "Build drift").
3. Broadcast list loads with range All (wait 10-25 s): header cards numbers present, at least one row, no error toast. PASS/FAIL.
4. `+` New Broadcast Event opens; Template list has options (count > 0); Details required fields present; Next disabled until Category and Priority are set; then Cancel (no draft saved).
5. Open one existing event details (any of mine in `Workspace\Test_Data_Ledger.md`): recipients table and counts render.
6. Reports > Audit Logs > Record Management: opens, search by an event id returns rows; Entity Types filter contains "Broadcast Event" and "Broadcast Event Response".
7. Avatar > About again only if anything looked different.
8. Report 6 lines: build, previous build, checks 3 to 6 PASS/FAIL/NOT TESTED with the observation, bugs to retest from the Resolved queue (`references\ado-rest-snippets.md` WIQL), and a recommendation. Append one row to `Workspace\Run_Log.md`.

Escalate (stop and tell the user): sign-in required, a page does not load after one retry, build older than before.
