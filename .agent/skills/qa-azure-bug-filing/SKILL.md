---
name: qa-azure-bug-filing
description: Create or update Azure DevOps bugs for 360 Aware QA findings — duplicate search, required Repro Steps structure (QA URL, test account, build, browser), screenshots uploaded and embedded inline, post-save verification. Use whenever the user asks to file, create, post, fix, update or correct an ADO bug or its evidence.
---

# QA Azure DevOps Bug Filing

Full rule text (rules 1-8, checklist, post-save verification): `references\azure-devops-bugs-full.md`; the always-on rule `azure-devops-bugs` is its summary and holds the non-negotiables (structure, QA URL/account, inline evidence, no secrets, no AI_QA tag, no Credentials line, no state changes). This skill is the how-to.

## Create
1. Re-check the defect on the current build; read Avatar > About; append to `Workspace\QA_Build_Version.md`.
2. Search ADO (Active/New/Resolved/Closed; keyword + feature + story). Existing → reference it, do not file. Failed Resolved fix → report against the original.
3. Create: title `Area > Feature > Problem`, State New, assigned to Vu Nguyen (vunguyen@appvity.com), tag `Vu Nguyen`, Area `360 Aware Web Project`, Iteration like sibling bugs, Found In = build, Priority 2, severity by impact, parent = story, related = task. Copy field defaults from a recent sibling bug (read-only REST in the signed-in ADO tab is fine for lookups).
4. Repro Steps HTML: Steps / Actual (measured values) / Expected (source or "needs BA confirmation") / Environment list / Evidence. Template: `knowledge\templates\bug-report.md`.

## Evidence upload (verified technique)
- Open the bug in the ADO tab; click inside Repro Steps; `find` the hidden file input in the editor toolbar ("Insert image"); put the caret in the paragraph where the image goes; `file_upload` the local PNG/JPG. The image is stored by ADO and embedded inline (it does not show under the Attachments tab).
- Typing "- " lines in the editor auto-builds broken lists and can cut URLs: build the Environment/Evidence paragraphs in the editor DOM, then click the work item's own **Save**.
- Local file paths in the ticket do not count as evidence.

## Annotate evidence (user rule 2026-11-20, before every upload)
Applies to new bugs and to comments. Save the screenshot with `save_to_disk`, copy it to `F:ClaudeReports<Evidence_ID>`, then draw on a COPY named `*_annotated.png` with PowerShell `System.Drawing` (load, `Graphics.DrawRectangle` red 4 px around the defect area, optional arrow line, `DrawString` label such as "Actual: buttons missing", save PNG). Take box coordinates from the screenshot frame (scale 1 = full size). Keep the original file; upload only the annotated one; caption it in the ticket. Never alter the content, only highlight it. Check the result with Read (image) before uploading.

## Verify (mandatory)
Reload the bug; check QA URL, account, Actual/Expected, image count; each `<img>` fetches with HTTP 200 and an image content type; State/Severity/Priority/tags/links unchanged. Output filters block text containing `=`, `?`, `&` — return booleans/counts. Report IDs only after this check.

Fixing old tickets: preserve everything, add only the missing information, never create duplicates. Lesson: `knowledge\case-studies\CS-002`.

## Fast technique (2026-10-29)
Copy-paste REST read/create/verify snippets, the output-filter sanitizer and the evidence staging path (images must be under `F:\Claude\Reports\` before `file_upload`): `references\ado-rest-snippets.md`. Failed fix of a Resolved bug = comment on the original unless the user asks for new bugs (rule 8). Build changed during the session: see qa-core "Build drift". Lesson: `knowledge\case-studies\CS-012, CS-014`.
