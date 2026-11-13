# <Module> UI notes (standard module note, K4)

Use these section titles so `kb_find.sh <title>` finds the same part in every note. Keep a rule to one line with its source. Do not invent expected results: no written rule = "needs BA confirmation".

## Scope and entry path
Menu path, URL pattern, which story/tasks (ADO IDs), mobile/web.

## Sources
List of SOURCE items with dates (ADO story/task IDs, TC digest `TC_<PREFIX>-AUTO.md`, ADO_Digest Rules file, manual folder file, Figma folder). Label: SOURCE / VERIFIED-ADO <date> / VERIFIED <build> / INFERRED / NOT RUN.

## Business rules
1. One rule per line + source (ID or file).

## Messages and validation
Exact texts, required fields, limits.

## Settings dependencies
Which setting changes the behaviour (Date & Time, time zone, custom names, security role column...).

## Roles and permissions
Who sees/does what; hidden vs disabled.

## Test data
Synthetic names (`AI_QA_TEST_` prefix), approved recipients, cleanup.

## Bug state
`VERIFIED-ADO <date>` live read, or `DIGEST <sync batch/date>` when not read live. Closed is not proof of a fix.

## Known pitfalls
Tester notes (unverified until re-tested), traps in the UI or data.

## Design reference
Figma folder / ADO attachments (mockup = design intent, `Visual_Design_Policy.md`).

## Test cases
TC prefix and the digest file; one case = `tools\tc_lookup.ps1 <ID>`.
