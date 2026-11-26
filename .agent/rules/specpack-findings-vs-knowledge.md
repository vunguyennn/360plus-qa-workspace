---
trigger: always_on
description: Rule — Spec Pack findings vs knowledge (always on)
---

# Rule — Spec Pack findings vs knowledge (always on)

**Trigger:** a Spec Pack (or its open-question / clarification probe round) is finished, i.e. before the final answer of that pack. Also when a UI probe contradicts a knowledge note.

1. Collect the findings of the pack (observed UI/network behaviour, BA/Dev answers, reviewer decisions) as one short list: finding, build, date, source (probe file / Word review / ADO id).
2. Compare each finding with existing knowledge, cheaply: `bash knowledge/tools/kb_find.sh <keyword>` then `--body <keyword>`, `sed -n` only the hit section. Never bulk-read notes.
3. Classify each finding: CONFIRMS (same as knowledge, no edit except adding the new evidence date), NEW (not in knowledge), DIFFERS (contradicts or refines a knowledge statement).
4. NEW and DIFFERS go into the matching module note (or a new note from the module-note template) with: SOURCE label, build, date, status OBSERVED or APPROVED-BY-BA, link to the probe/report. For DIFFERS keep the old statement, mark it `SUPERSEDED <date> by <finding>`, do not silently delete it.
5. Observed is not approved: write the Expected Result as approved only when a BA/Dev answer or written requirement exists; otherwise keep `NEEDS CLARIFICATION: Q-###`.
6. Add or update the INDEX row for any new note, run `bash knowledge/tools/kb_find.sh --build`, commit `KB_Headings.tsv` with the batch, then push (commit cadence rule).
7. The final answer of the pack ends with a "Knowledge delta" block: counts of CONFIRMS / NEW / DIFFERS and the files touched. If a DIFFERS item changes a rule or a test-case Expected Result, say so and ask before editing the test-case workbook.
8. Never copy credentials, tokens or `Account\` data into knowledge notes. Bug states quoted in notes carry their VERIFIED-ADO date.

Related: [[manual-knowledge-folder]], [[kb-cheap-lookup]], Reports\Broadcast_Templates_Clarification_Probe_20261117.md (first use case: Total Selected counts destinations, Template stores recipient-list snapshots, backend 400 on long Name).
