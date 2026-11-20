# Rule — Azure DevOps Bugs (authoritative)

**Purpose:** every bug Claude creates or updates is complete, reproducible, evidenced and non-duplicate.
**Trigger:** only when the user asks to create/update/file ADO bugs (finding a failure during testing does NOT by itself authorize filing).
**Applies to:** https://appvity.visualstudio.com/ — project "360 Aware Web Project".
**Related:** skill `qa-azure-bug-filing`, case study CS-002.

## Prohibited
- Duplicate tickets (search Active/New/Resolved/Closed first; a failed Resolved/Closed fix is reported against the original bug, not as a new one).
- Passwords or any secret in a ticket, even when asked (Claude never types passwords into web fields; the user adds them manually).
- Changing State/Reason/Priority/Severity of existing bugs; guessing the Found In build.

## Rule 1 — Required structure of Repro Steps
Repro Steps must contain, in this order:
1. **Steps to Reproduce** — numbered: open the QA site, navigate, perform the actions, observe.
2. **Actual Result** — observed incorrect behavior, concise, with measured values where relevant.
3. **Expected Result** — correct behavior from the documented requirement (cite the task/story); if no written rule exists, say so and ask for BA confirmation.
4. **Environment**
   - QA URL: https://qaweb360plus.360awareqa.com/
   - Test Account: ntranhoang.vu@gmail.com (or the account actually used — flag any difference)
   - Build Version: read from 360 Plus > Avatar > About on the day of testing; log it in `F:\Claude\Workspace\QA_Build_Version.md`
   - Browser: actual browser + version (from `navigator.userAgent`)
   - Viewport: actual viewport when layout matters
5. **Evidence** — real screenshots embedded inline under this heading, each with a one-line caption.

## Rule 2 — QA domain is mandatory
Always state `QA URL: https://qaweb360plus.360awareqa.com/`. Never substitute production or another environment. If testing actually happened elsewhere (e.g. sraqa), state the true environment and flag the discrepancy.

## Rule 3 — Test account is mandatory
Always state the account actually used (default `ntranhoang.vu@gmail.com`). Never include passwords, tokens, cookies, response-link tokens or other secrets.
Do NOT add a "Credentials: ..." line or any reference to `F:\Claude\Account` in tickets (user rule, 2026-10-21).

## Rule 3b — Tags
Do NOT add the `AI_QA` tag. Use only the team's normal tags (e.g. `Vu Nguyen`) unless the user asks otherwise (user rule, 2026-10-21).

## Rule 4 — Screenshot evidence must be uploaded and embedded
- A local path (e.g. `F:\Claude\Reports\...\x.png`) is NOT evidence by itself.
- Upload the actual PNG/JPG to the work item and embed it inline in Repro Steps under **Evidence** with a caption.
- Upload every relevant screenshot; keep the local originals.
- After saving, reopen and confirm the image renders and belongs to the correct Bug ID.
- If inline embedding fails, attach the file, report "inline verification failed" and do NOT call the ticket compliant.
- Never fabricate or regenerate evidence; if the file is missing, record `EVIDENCE FILE MISSING`.
- Annotate every evidence image before uploading it (user rule, 2026-11-20): draw a red box or arrow on the defect area, add a short label (for example "Expected: 3 buttons / Actual: none"), keep the original untouched and upload the annotated copy; this applies to new bugs and to comments on existing bugs. Annotation only highlights real pixels, it never changes or adds content.

## Rule 5 — Preserve existing information when updating
Keep Bug ID, Title (unless a correction is needed), original steps, Actual/Expected, comments, attachments, Tags, Area, Iteration, Assigned To, links. Never change State, Reason, Priority or Severity. Do not duplicate screenshots. Only add or correct missing reporting information.

## Rule 6 — Pre-submission checklist
- [ ] Clear, specific title (`Area > Feature > Problem`)
- [ ] Complete Steps to Reproduce
- [ ] Actual Result
- [ ] Expected Result (with requirement source or "needs BA confirmation")
- [ ] QA URL, actual Test Account, accurate Environment (verified build, browser)
- [ ] Evidence images annotated (box/arrow + label on the defect), uploaded AND embedded inline, matching this bug
- [ ] No local path as sole evidence; no secrets; no "Credentials" line; no `AI_QA` tag
- [ ] Duplicate search done (Active/New/Resolved/Closed) — none found
- [ ] Re-checked on the current build before filing
- [ ] Default for new bugs: State New, Assigned To Vu Nguyen (vunguyen@appvity.com) unless told otherwise; parent = story, related = task

## Technique
Upload/composition method and editor pitfalls: skill `qa-azure-bug-filing`. Found In = build from Avatar > About.

## Rule 7 — Post-save verification
After every create/update: reopen the work item, read the saved Repro Steps, confirm QA URL, account, Actual/Expected, images render (no broken image), correct Bug ID. Fix and re-verify on failure. Never report success before this check.


## Rule 8 - New ticket vs original bug (added 2026-10-29, CS-014)
- Default: a failed Resolved/Closed fix is a comment on the original bug. If the user explicitly asks for NEW bugs (for example a new format defect found after the fix), create them, link Related to the original bug and its story/tasks, and say so in the Repro Steps.
- Split distinct defects into separate bugs (one root symptom each); do not bundle unrelated columns/screens.
- REST create/read snippets and the evidence-staging path (images must be under F:\Claude\Reports to be uploadable): `.claude\skills\qa-azure-bug-filing\references\ado-rest-snippets.md`.
