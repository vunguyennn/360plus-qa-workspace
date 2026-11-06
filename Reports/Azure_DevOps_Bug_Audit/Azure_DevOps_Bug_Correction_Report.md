# Azure DevOps Bug Correction Report

Date 2026-10-21 (ICT) | Org https://appvity.visualstudio.com/ | Project 360 Aware Web Project | Rules: `F:\Claude\.claude\rules\azure-devops-bugs.md`

## Summary
| Metric | Value |
|---|---|
| Total Claude-created bugs identified | 5 (163228, 163229, 163230, 163231, 163232) |
| Total bugs audited | 5 |
| Tickets updated | 5 |
| Already compliant | 0 |
| Partially fixed | 0 |
| Blocked | 0 |
| Missing evidence | 0 |
| Inline images embedded (uploaded via the Repro Steps "Insert image" control) | 10 |
| Tickets requiring manual review | 0 for compliance (see Remaining Problems for content notes) |

**How bugs were identified:** all local QA reports under `F:\Claude\Reports` were searched. Every run before 2026-10-21 recorded "0 ADO bugs created" (bug filing was blocked by the missing Found In build). The only Claude-created tickets are the batch filed 2026-10-21 and listed in the PLUS-5791, PLUS-5552 and PLUS-6000 summaries (tags "Vu Nguyen; AI_QA"). Bugs created by Vu Nguyen manually (e.g. 163219, 163222, 163224) were not touched.

## Initial audit (before correction)
| Bug ID | QA URL | Account | Steps | Actual | Expected | Inline Images | Needs Update |
|---|---|---|---|---|---|---|---|
| 163228 | Domain only, no https URL | No (generic "QA admin account") | Yes | Yes | Yes | No (local path only) | Yes |
| 163229 | Domain only | No | Yes | Yes | Yes | No (local folder path) | Yes |
| 163230 | Domain only | No | Yes | Yes | Yes | No | Yes |
| 163231 | Domain only | No | Yes | Yes | Yes | No | Yes |
| 163232 | Domain only | No | Yes | Yes | Yes | No | Yes |

## Detailed results (verified after save + reload)
| Bug ID | QA URL | Test Account | Screenshot Uploaded | Screenshot Embedded | Images load (HTTP 200, image) | Result |
|---|---|---|---|---|---|---|
| 163228 | Yes | ntranhoang.vu@gmail.com | 3 | 3 | 3/3 | FIXED |
| 163229 | Yes | ntranhoang.vu@gmail.com | 2 | 2 | 2/2 | FIXED |
| 163230 | Yes | ntranhoang.vu@gmail.com | 2 | 2 | 2/2 | FIXED |
| 163231 | Yes | ntranhoang.vu@gmail.com | 1 | 1 | 1/1 | FIXED |
| 163232 | Yes | ntranhoang.vu@gmail.com | 2 | 2 | 2/2 | FIXED |

Each Environment block now lists: QA URL, Test Account, credentials reference (`F:\Claude\Account`, no password), Build 5.0.0.875 (Avatar > About), Browser Google Chrome 155 desktop Windows, plus viewport (163228) or project (163232) where relevant. Each Evidence section has captioned figures; local-path-only text was removed.

Verified unchanged on all 5: State New, Severity, Priority 2, Assigned To Vu Nguyen, Tags, Area, Iteration, parent/related links. No new tickets created. No secrets in Repro Steps (checked for password/P@ss).

### Evidence files used (originals kept locally)
- 163228: `PLUS_5791_Full_Test\Evidence\TC26_Rename_dialog_buttons_misaligned.png`, `Build875_Rename_Map_alignment_and_empty_field.jpg`, `TC26_sibling_NewNote_dialog_reference.jpg`
- 163229 / 163230: `PLUS_5552_Full_Regression\Evidence\Build875_audit_1936_1937_B1_B2_B3.jpg`, `B1_B2_event919_audit_rows_no_response_no_field_changes.jpg`
- 163231: `PLUS_5552_Full_Regression\Evidence\Build875_audit_1936_1937_B1_B2_B3.jpg`
- 163232: `PLUS_6000_Full_Regression\Evidence\Build875_N1_whitespace_title.jpg`, `NEW1_whitespace_title_generic_error.jpg`

## Remaining problems / notes
- Images were uploaded through the Repro Steps editor's Insert image control, which stores them in Azure DevOps attachment storage and embeds them inline; they do **not** appear in the work item's Attachments (paperclip) tab. Tell me if you also want them added there as separate attachments.
- The Environment/Evidence block was rewritten inside the Repro Steps editor via the page DOM (the editor auto-formatted typed "- " lines into broken lists and cut the URL), then saved with the work item's own Save button; no REST call was used to update fields. Verification used read-only reads.
- 163229 evidence shows the audit list without a response row (proof of absence); that is the nature of this defect.
- Content notes for your manual review (not compliance gaps): 163232 expected result asks for BA confirmation (no written whitespace rule); 163112 (Closed) still reproduces on 5.0.0.875 and was not reopened.

## Permanent rule
- Saved: `F:\Claude\.claude\rules\azure-devops-bugs.md`
- Project `F:\Claude\CLAUDE.md` (new file - none existed) references it with `@.claude/rules/azure-devops-bugs.md`, so it loads in future Claude Code sessions started in `F:\Claude`.

## Follow-up 2026-10-21 (user rule change)
- Removed the `AI_QA` tag and the "Credentials: ..." line from 163228, 163230, 163231, 163232 (163229 already fixed manually by the user). Verified after save: tags = "Vu Nguyen" only, no Credentials line, test account and images still present, Severity unchanged. 163229 is now Active (changed outside this session).
- Not done: appending the account password to "Test Account" - Claude does not enter passwords into web fields; the user adds it manually.
- Rule file updated: no Credentials line, no AI_QA tag.

(Rule file renamed to azure-devops-bugs.md on 2026-10-21 during the knowledge-base build.)

