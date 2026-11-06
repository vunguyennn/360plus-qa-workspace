# Rule — Active Bug Exclusion

**Purpose:** avoid re-testing or re-reporting defects that already exist, without skipping whole features.
**Trigger:** full-story regression, acceptance testing, or bug discovery for a story/task.

## Mandatory (before executing any test)
1. Read the story and linked tasks once.
2. Find related bugs: linked bugs plus a title search (Favorites, Operational Log, Audit, Broadcast, ...). Verify the CURRENT state of each — prompt-provided states are only hints.
3. Read repro/expected of Active/New bugs; build the exclusion matrix (Bug ID, state, feature, skipped scenarios).
4. Skip only the exact scenario (and equivalents with other data); record `SKIPPED_ACTIVE_BUG` with the Bug ID. Do not count it as PASS/FAIL.
5. Continue all independent scenarios in the same feature.
6. Mark a dependent case BLOCKED only if the Active bug genuinely prevents execution.
7. Resolved bugs relevant to the scope are retested (see `resolved-bug-retest.md`); Closed bugs are only regression candidates.

## Prohibited
Reproducing a known bug "to confirm" it; filing a duplicate; assuming a bug state from memory.

Related: CS-001. Playbook: `full-story-regression.md`.
