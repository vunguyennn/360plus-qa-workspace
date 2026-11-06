# Case Study - Broadcast template silently adds recipients (CS-011)

## Context
Questionnaire test with template "Vu - Question Easy - PDF" on build 5.0.0.942 (2026-10-29), after the user authorized a send to the approved recipient.

## Observed Problem (verified)
After choosing the template and adding vunguyen@appvity.com, the Review step reported Total 22 (Push 15, Email 5, SMS 2) and "All 22 recipients will receive this broadcast". The Recipients table held 7 rows: Security Role "Vu Project - Broadcast Event", AD Group 10 (3), two users, a smartphone, my email and a mobile number. Sending would have reached other people (same pattern as CS-007).

## Root Cause
The template stores recipients; selecting it fills the recipient list. The Next button was already enabled before any recipient was added, which was the hint.

## Incorrect Approach
Adding the approved email and clicking Next through Review without reading the counts.

## Improved Approach
Read the Review counts every time; at Recipients select all rows, untick the own row, click "Remove selected", return to Review: Total 1, Email 1, Push 0, SMS 0, then send. A Back button on Review returns to Recipients without losing data.

## Permanent Rule
`test-data-safety.md` "Templates add recipients"; skill qa-broadcast-e2e additions.

## Verification Checklist
- [ ] Review Total equals chosen recipients  - [ ] Push/SMS 0 when email-only  - [ ] Template-added rows removed

## Sources
Event 2320 `AI_QA_TEST_QUESTEASY_PDF_942`; template "Vu - Question Easy - PDF" (8 questions, PDF note-pdf-export.pdf 0.67 MB).

## Confidence
Verified (observed). Whether recipients in templates are intended is a BA question.
