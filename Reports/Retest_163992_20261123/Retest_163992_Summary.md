# Retest bug 163992 — NOT TESTED

Date: 2026-11-23. Scope: Devices and User, with phone-number boundary checks in User Profile.

## Summary

| PASS | FAIL | NOT TESTED |
|---:|---:|---:|
| 0 | 0 | 3 |

## Existing bugs checked

- **163992 — Resolved / Fixed** (live ADO read on 2026-11-23). Its resolution comment says the total of country code plus local number is capped at 50 and the limit is reapplied when the country changes. No ADO fields or comments were changed.
- **163685 — Resolved.** Adjacent item in the prior phone-number impacted-area report, but its title concerns History Reports and it is not the same field-limit symptom.
- A work-item search for phone number + country code + 50 characters returned 163992 only.

## Test cases

| ID | Scenario | Status |
|---|---|---|
| 163992-T01 | Enter a synthetic phone value totaling exactly 50 characters including country code | NOT TESTED |
| 163992-T02 | Attempt a total of 51 characters including country code | NOT TESTED |
| 163992-T03 | Change country code and verify the remaining number length is recalculated to keep the total at or below 50 | NOT TESTED |

## Blocker

The required Codex Chrome runtime could not initialize. Bootstrap requested `F:\AI-Workspace\CodexHome\plugins\cache\openai-bundled\browser\26.1117.41037\scripts\browser-service.mjs`; that exact file is missing. The available Chrome and Browser package directories are version `26.1013.31256`. Therefore Chrome tabs could not be listed, the QA app could not be opened, and build could not be read through Avatar > About. Testing stopped before UI access.

## Data and changes

No synthetic data was created, no existing profile was edited, no notification was sent, and ADO was not changed.

## Coverage gaps

User and Devices UI behavior remain NOT TESTED. Build remains unverified. No defect verdict is made.
