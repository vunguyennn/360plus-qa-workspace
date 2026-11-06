# Rule — Full Story Regression

**Purpose:** cover an entire story and its tasks to find NEW, unreported defects.
**Trigger:** request for full story regression / new bug discovery.

## Mandatory
- Read the story and EVERY linked task once (FE, BE, mockup, alias/related tasks only where they affect the story). Acceptance Criteria are often empty — then the Description items are the requirements; say so.
- Apply `active-bug-exclusion.md` first.
- Build a requirement coverage matrix (task, requirement, scenario, existing bug, decision TEST / SKIPPED_ACTIVE_BUG / BLOCKED / NEEDS CLARIFICATION). Every requirement ends as verified, covered by an existing bug, blocked, not tested (with reason) or needs clarification.
- Group tests by navigation path; reuse one project and one set of synthetic records.
- Cover happy, negative, boundary, persistence, UI/UX (measured), regression and permission where an account exists.
- New failure → re-check once → search ADO for duplicates → classify (existing Active / failed Resolved fix / Closed regression candidate / new). Check the closed bug's comments before calling a regression.
- Never claim the story is bug-free; list remaining gaps.

## Prohibited
Inventing requirements; filing bugs unless asked; skipping a whole feature because one bug exists.

Related: CS-004, CS-005, CS-006. Playbook: `full-story-regression.md`.
