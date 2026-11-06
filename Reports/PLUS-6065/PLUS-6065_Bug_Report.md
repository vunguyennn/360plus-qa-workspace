# PLUS-6065 Bug Report

## Progress message reads "Please wait..." instead of exact "Please wait"
- **Preconditions:** QA, Settings > Security Policies > Security Roles, Technical 7 expanded, Description edited
- **Steps:** 1. Change Description. 2. Click Save. 3. Read the text on the progress overlay.
- **Actual:** "Please wait..." (with trailing ellipsis)
- **Expected:** Exact message "Please wait"
- **Evidence:** evidence\timing_log.json (in-page observer recorded WAIT_ON text on two saves)
- **Suggested severity:** Low (confirm with product whether the ellipsis is acceptable)

Observation, not a defect: no explicit success message after Save; the Delete button appears where Save was.
