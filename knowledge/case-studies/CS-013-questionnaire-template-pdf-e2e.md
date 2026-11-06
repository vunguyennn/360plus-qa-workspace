# Case Study - Questionnaire e2e with template and PDF (CS-013) - reusable test set

## Context
Template "Vu - Question Easy - PDF" (8 questions + PDF), event 2320 on build 5.0.0.942, email-only to the approved recipient.

## Observed (verified, PASS unless noted)
- Selecting the template sets Response Mode = Questionnaire, adds the Questionnaire step, loads 8 questions, attaches note-pdf-export.pdf (0.67 MB), Category Emergency, Priority Critical.
- Email: PDF link under Additional Info and "Respond to Broadcast" button. Response page: tokens replaced (Critical, Emergency, workspace name), PDF with size, Q1 Required, Submit disabled.
- Conditional logic: initially Q1, Q7, Q8; Q1=Yes shows Q2 and Q4 (Q4 required keeps Submit disabled), hides Q3; Q1=No shows Q3, hides Q2/Q4, Submit enabled.
- Submitted Q1=No, Q7=Option A and C, Q8 text and comment. Operator view: Responded 1 (100%); columns Question 1..8 show answers; Additional Comments shown. This resolves the earlier Q-08 NEEDS CLARIFICATION (build 920: answers not visible).
- Not tested: PDF download, Q4-Q6 path submission, reopening the link after submit, Q3 optional answer.
- Observations for BA: template message text has typo "Attention: Questionaire"; template name "Vu - Questionaire" misspelled; template adds recipients (CS-011).

## Improved Approach
Reuse this checklist for questionnaire retests; do the DOM text read for visible questions after each answer instead of screenshots.

## Permanent Rule
None new; see CS-011 for the recipient guard.

## Sources
Event 2320 `AI_QA_TEST_QUESTEASY_PDF_942` (Active), regression cases Q-01..Q-09 (`Reports\Broadcast_Full_Regression\cases.txt`).

## Confidence
Verified (observed).
