# Case Study — PLUS-5818 Broadcast End-to-End Testing (CS-007)

## Context
Task 161699 (parent 161698), response webpage reached from SMS/Email links; Activity panel requested. Sources: `Reports\PLUS_5818\`, bug 163033 (Resolved, titles on the response page).

## Original Goal
Send real test events to controlled recipients; verify delivery, response page, follow-up, cancel, complete and Activity notifications; verify responses in 360 Plus.

## Observed Problem (verified)
- SMS could not be sent safely: the Mobile Number field rejected the approved number as VoIP; the QA user and the fixture security role resolved to ~14 push devices and no SMS; AD Group 10 added 3 unknown email recipients. The Review step counts (Total/Push/Email/SMS) exposed this before sending; only an email-only send to the approved address (Review = 1 recipient) was safe.
- Results: email delivered, response page title/controls correct, Acknowledge and Need Help recorded with comment; follow-up link shows "Updated Broadcast"; the ORIGINAL link did not show the follow-up; after Cancel and Complete, titles stayed "Respond/Updated Broadcast" (163033 still reproducing); a duplicate email was seen once; SMS and Activity panel BLOCKED; PDF, categories, negative cases NOT TESTED.
- Technique: the email's button opens the response page via a new tab; opening it through JavaScript `window.open` produced a blank page — clicking the button works.

## Root Cause
Recipient configuration, not the test plan, limited coverage; an unrelated tester's events also reach the same phone.

## Incorrect Approach
Sending when the Review counts exceed the chosen recipients; counting "sent" as proof of receipt; assuming SMS-capable recipients exist.

## Improved Approach
Verify recipient route first (read Review counts); single approved recipient; verify BOTH sides: sender (list, details, response counts, comment) and recipient (inbox, link, page); open original links after each lifecycle action; check Activity heading separately from event title; record BLOCKED with the exact missing prerequisite.

## Permanent Rule
`test-data-safety.md`; playbook `broadcast-e2e-testing.md`.

## Verification Checklist
- [ ] Review counts match the intent  - [ ] Delivery observed in Outlook/RingCentral  - [ ] Original and latest links compared  - [ ] Responses verified in 360 Plus

## Sources
Events 852, 865, 919, 1936/1937; build 5.0.0.871-875.

## Confidence
Verified (observed); the VoIP rejection cause is inferred from the UI warning text.
