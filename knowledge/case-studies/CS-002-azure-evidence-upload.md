# Case Study — Incorrect Azure DevOps Evidence Handling (CS-002)

## Context
Bugs 163228-163232 filed 2026-10-21 (Rename dialog alignment, Audit Logs, Operational Log). Sources: ADO tickets, `Reports\Azure_DevOps_Bug_Audit\Azure_DevOps_Bug_Correction_Report.md`.

## Original Goal
File complete, reproducible bugs with evidence.

## Observed Problem
Verified: the first versions put only local file paths in "Evidence" (e.g. an F:\ path to a PNG), gave the domain without the https URL, no test account and no browser version. A later user rule also removed the AI_QA tag and the "Credentials" line.

## Root Cause
Verified: evidence was written as text because inline upload had not been attempted; the Environment block was generic ("QA admin account").

## Incorrect Approach
Local path as evidence; "see local folder"; claiming a ticket complete without reopening it; typing into the Repro editor with "- " (auto-lists broke the URL); adding credentials/password lines or the AI_QA tag.

## Improved Approach
1. Compose Steps / Actual / Expected / Environment (QA URL, account, build from Avatar > About, browser, viewport) / Evidence.
2. Upload each screenshot via the Repro Steps editor's hidden file input (`find` the ref, caret at the target paragraph, `file_upload`).
3. Save with the work item's Save button.
4. Reload; verify URL, account, images load (HTTP 200, image/*), State/Severity/links unchanged.

## Permanent Rule
`.claude/rules/azure-devops-bugs.md`; playbook `azure-bug-management.md`.

## Verification Checklist
- [ ] Images render after reload  - [ ] No local path/secret  - [ ] No AI_QA tag / Credentials line  - [ ] Correct Bug ID

## Sources
163228 (reference ticket), 163229-163232, correction report. Password entry into ticket fields was requested by the user and declined (Claude never types passwords) — the user adds it manually.

## Confidence
Verified.
