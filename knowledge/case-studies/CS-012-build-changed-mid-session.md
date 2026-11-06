# Case Study - Build changed mid-session before filing bugs (CS-012)

## Context
2026-10-26: retests ran on 5.0.0.942 (read at 22:07 EST). Several hours of work later, before filing bugs 163388/163389, Avatar > About showed 5.0.0.951.

## Observed Problem (verified)
Audit-log rows supporting the new bugs had been created on 942. Filing "Found In" with the old build, or silently using 951, would both be wrong; re-checking needed a new send/response.

## Root Cause
Build was read once at the start; QA deploys during the day.

## Incorrect Approach
Reusing the stored build number; guessing Found In.

## Improved Approach
Read the build at the start and immediately before filing; log each reading in `Workspace\QA_Build_Version.md`. If it changed: ask once (re-test on the new build, recommended, or file with the older Found In and state "later build 951 not re-checked" in Environment). The user chose the second option here; both bugs say so.

## Permanent Rule
`qa-core.md` "Verification gates - Build drift"; skill qa-azure-bug-filing step 1.

## Verification Checklist
- [ ] Build read before filing  - [ ] Difference stated in Environment  - [ ] Decision recorded

## Sources
`Workspace\QA_Build_Version.md` rows 2026-10-26 (942 and 951); bugs 163388, 163389.

## Confidence
Verified.
