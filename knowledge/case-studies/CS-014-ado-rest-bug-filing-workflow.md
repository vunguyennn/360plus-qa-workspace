# Case Study - Filing bugs through REST from the ADO tab (CS-014)

## Context
Bugs 163388 and 163389 filed at the user's request (before 2026-10-28 03:47Z, when 163389 was already Closed) (new bugs, not a comment on Resolved 163229).

## Observed Problems and fixes (verified)
- A REST call from the QA tab returned an empty body; ADO calls must run in the ADO tab.
- Output with `=`, `?`, `&` or URLs is BLOCKED and long output is truncated: sanitize and slice; one call can return all items.
- `file_upload` rejected Temp, scratchpad and Downloads paths; it accepted `F:\Claude\Reports\...`. The editor toolbar "Insert image" is a button; the hidden input[type=file] is the target.
- The image must go into the empty last paragraph under the Evidence caption; then click the work item's Save.
- Duplicate search needed only one WIQL with an `Id > floor` and keyword OR set, then workitemsbatch.
- Post-save verification in one call: state, assignee, tag, Found In, iteration, priority/severity, image HTTP 200 + image content type, relations.

## Improved Approach
Use `.claude\skills\qa-azure-bug-filing\references\ado-rest-snippets.md`. Parent story and related tasks copy from the original bug; split distinct defects into separate bugs; when the user asks for NEW bugs after a failed Resolved fix, link Related to the original bug (rule 8).

## Permanent Rule
`azure-devops-bugs.md` Rule 8; skill qa-azure-bug-filing.

## Sources
Bugs 163388, 163389 (State New, assigned Vu Nguyen, Found In 5.0.0.942, Sprint 253 - 1012).

## Confidence
Verified.
