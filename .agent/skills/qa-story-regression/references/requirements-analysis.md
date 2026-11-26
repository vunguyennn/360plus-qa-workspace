# Rule — Requirements Analysis

**Purpose:** use the right source of truth and say when requirements are incomplete.
**Trigger:** reading stories/tasks/documents to derive expected behavior.

## Source priority
1. ADO acceptance criteria and confirmed clarifications/comments → 2. linked implementation tasks (FE/BE) → 3. `Requirements/` knowledge documents → 4. Figma (`Figma/`, links in comments) → 5. established product behavior.

## Mandatory
- Distinguish documented behavior from QA judgement and cite the source in each finding.
- Check closed-bug comments and task comments for removed/changed requirements before treating a story line as current (e.g. user columns removed from a task but still in the story text — CS-005).
- Do not invent requirements; if the rule is not written, mark NEEDS CLARIFICATION and ask for BA confirmation.
- Only declare something auditable/required if a requirement says so (CS-006).
- Folder names: use the actual folders `Requirements`, `Guides`, `Figma` (prompts may say `requirement`, `user guide`, `figma`); say when a referenced file does not exist.
- DOCX text: extract `word/document.xml` with System.IO.Compression and strip tags; ADO descriptions: strip HTML and URLs; query-string-like output is blocked, so remove `?&=` before printing.

Related: CS-005, CS-006.
