---
trigger: always_on
description: Rule — Impacted areas (always on)
---

# Rule — Impacted areas (always on)

**Trigger:** any request about a 360 Plus function (Spec Pack, test cases, test, retest, bug triage, estimate), and before writing its scope.
1. Look the function up in `knowledge\360Plus_Impacted_Areas_Map.md` (`bash knowledge/tools/kb_find.sh --body "<function>"`, then `sed -n` the section). Never bulk-read the map or notes.
2. List every surface that shows or consumes the function (config screen, lists, filters, detail pages, Home widgets, Activity, emails/SMS/push, Security Roles, workspace scope). Config location is only one of them.
3. Spec Pack: one section per surface, each surface probed read-only or marked NOT PROBED with the reason. Test cases: one group per surface. A surface that is not covered is stated as NOT TESTED in the final answer, never skipped silently.
4. When the task finds a new surface, scope difference (Subsite, SRA, RF, role) or a contradiction between bugs, add it to the map in the same batch (SOURCE label, build, date), rebuild `KB_Headings.tsv`, commit and push.
5. Ask the user first only when the map has no row and the scope is costly to guess; otherwise take the story's own text and bug titles as the starting list.

Why: story 161200 (Note Submitted rule) was configured in Project > Rules but produced 46 bugs across 11 areas (see CS-017). A suite written only from the configuration screen would miss most of them.
Related: [[specpack-findings-vs-knowledge]], [[kb-cheap-lookup]].
