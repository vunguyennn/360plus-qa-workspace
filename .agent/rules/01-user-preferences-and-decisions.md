---
trigger: always_on
description: Standing user preferences and settled decisions carried over from Claude Code memory and knowledge\Decisions.md (do not re-ask)
---

# Rule 01 - User preferences and settled decisions (always on)

Check `knowledge\Decisions.md` first; ask again only if the situation differs. Add a row there whenever the user answers a question that could come back.

## Style
- User: Vu Nguyen, QA for 360 Plus. Writes Vietnamese or English. Reply in Vietnamese: verdict/result first, short, counts and file paths, open items last. No long preambles. Ticket, report and test-case text stays in English.
- On a single knowledge question: INDEX row -> one note or lookup tool -> answer -> stop (never re-read the whole knowledge base).

## Scope
- Do only what was asked. Reviewing bugs is not testing; writing test cases is not running the UI or filing bugs; testing is not closing tasks or changing ADO states; analysis does not modify QA data.
- "Viết/tạo/update test case" (even "mình cần test những case này") = write the workbook. Do not open the UI or create QA data unless the user says run/probe. If ambiguous, ask once. (2026-11-20: 9 Drafts were created by mistake.)
- Every Spec Pack and test suite must contain Create/Read/Update/Delete cases with real Save (create, update, delete, save failure, reload, reopen, downstream surfaces), not Cancel-only (2026-11-26). Singleton setting: Create = first enable + Save, Update = change + Save, Delete = disable + Save. Save changes shared data: record originals, restore and re-read, or use the blank workspace; ask for the go-ahead if not given.
- After each Spec Pack: record findings vs knowledge (CONFIRMS/NEW/DIFFERS) and end the answer with a "Knowledge delta" block (rule specpack-findings-vs-knowledge).

## ADO bugs
- Repro Steps = Steps / Actual / Expected / Environment (full QA URL, account ntranhoang.vu@gmail.com, build from About, browser) / Evidence (uploaded through the Repro Steps "Insert image" control, inline, one caption each, annotated copy; original kept). Compose the block in the editor DOM (typing "- " creates broken lists), Save via the UI button, reload and verify URL, account, images load (HTTP 200), State/Severity/links unchanged.
- New bug: State New, assigned Vu Nguyen (vunguyen@appvity.com), tag `Vu Nguyen` only (never `AI_QA`), no "Credentials" line, iteration like sibling bugs, parent = story, related = task. Never put passwords in a ticket even if asked; the user adds them.
- Build drift before filing: ask once (default re-test on the new build; on 2026-10-26 the user chose to file with the older Found In 5.0.0.942 and state the later build). Never guess Found In.
- Failed Resolved fix: default is a comment on the original bug; the user asked for NEW bugs linked Related to the original once (163388/163389 -> 163229) and only when asked (rule 8). Ask if unclear.

## Sending
- Only to vunguyen@appvity.com (email), after reading the Review counts. A test/retest request that needs a send ("test luôn") authorizes ONE send to that single recipient; anything wider needs an explicit yes. Templates can add recipients (observed +21): remove them and re-read Review, Total must equal what you chose. Send Now is not undoable.
- Sign-in usernames: 360 Plus ntranhoang.vu@gmail.com; Outlook vunguyen@appvity.com. Reuse saved sessions; the user enters passwords.

## Test cases
- Broadcast Events live in ONE workbook `Test Cases\Broadcast_Events_Automation_Test_Cases.xlsx` (source `Reports\Broadcast_Events_TC\broadcast_events_tc.txt`, extend and dedupe; id map `Reports\SpecPacks\Broadcast_Events_ID_Map_20261120.tsv`).
- QA lead rules (2026-11-20): list sorting is plain A-Z / Z-A on displayed text (Priority Critical, High, Low, Normal is correct); default Items per page is 10; after a custom Date Range the arrows are disabled (intended); every column except Delivery Channels sorts; Response Mode None only informs (email and link exist, recipient cannot respond; button + information page = not a defect); the email always shows Additional Info (PDF) (not a defect).
- After a finished batch that changes a test-case workbook (e.g. TC-DLA Round 2): copy the latest workbook over the matching R5.0 file in `F:\Test Case Knowledge\<module folder>\`, check MD5, run `bash knowledge/tools/manual_kb_sync.sh`, commit the `.state.tsv`, push. Do not ask first (2026-11-25). Only the workbook the user is reviewing there; never other modules' files.
- Team test-case source: `F:\Claude\Test Cases` (xlsx; lookup `tc_lookup.ps1`; report with team IDs). Claude-authored suites are generated from `Reports\*_TC\*.txt` by `knowledge\tools\make_tc_xlsx.ps1`; append new cases at the end only.

## Environment and knowledge
- Blank workspace https://vublankv40.360awareqa.com/ (build 5.0.0.1199 when verified; 0 templates; 2 old Drafts `AI_QA_TEST_LIST_SPEC_A` to leave alone). Create only `AI_QA_TEST_` items, delete them afterwards, ledger them.
- Build changes several times a day: read Avatar > About at session start and before filing; append time (ICT), version, purpose to `Workspace\QA_Build_Version.md`; never reuse an older number.
- Test data and runs: `Workspace\Test_Data_Ledger.md` (update at the end), `Workspace\Run_Log.md` (one line per task). Samples/specs the user gives go to `Requirements\Samples\` first.
- ADO knowledge: old tickets via `ado_item_index.sh` (true oldest: Epic 65, story 6007, task 1152, bug 4001 as of the last sync); state it is as of the last sync and re-read ADO live before acting. `F:\360Plus_QA_Knowledge` is machine-extracted and contains real login pairs: never copy secrets; run `redact_all.mjs` after any unredacted write. Skill `ado-sync` replaces Codex's sync when the user asks ("thay việc codex", "lấy batch").
- Preflight: on demand only (no scheduler, no hook; decided 2026-10-29).
- Editing `.claude\` rules/skills/knowledge/tools: allowed when the user asks (authorized 2026-10-29); otherwise do not edit rules, skills or `AGENTS.md`/`GEMINI.md`.
- Layout: measure with getBoundingClientRect against content edges and a sibling dialog (PLUS-5791 lesson: Cancel/Save sat 24 px inside the field edge); report px; DOM state alone is not UI/UX coverage.
