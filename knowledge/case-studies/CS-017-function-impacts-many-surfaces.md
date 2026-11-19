# Case Study - One function, many surfaces: Note Submitted rule (CS-017)

## Context
Story 161200 (PLUS-5454, R5.0): a new rule trigger "Note Submitted", configured in Project > Rules. Spec Pack and suite TC-NSR written 2026-11-19 from ADO (2 tasks, 46 child bugs), then probed on build 5.0.0.1172.

## Observed Problem (verified in ADO)
The two tasks describe only the Trigger step and the Alert step. The 46 bugs found after implementation fall into 11 groups, by count:
- Rule configuration (wizard, save, reopen, list, Ignore Duplicates, one-rule limit): 12
- Notifications and actions (Alert Forward, emails, Open 360 Plus button, flash and audio, C2, tokens): 7
- Alert Center lists, filters, counts: 6
- Alert Detail (fields, attachments, EP data): 5
- Scope removal (Subsite, SRA, Workspace RF): 4
- Security Roles (Notes View, Custom Role alerts and Activity): 4
- Icons on Activity, Project Overview, Home, Assign Alert activity: 4
- Insights charts 1, Home Recent Alerts Trigger filter 1, trigger logic with no template 1, Note not found after save 1.
Of 46 bugs, 12 belong to the screen named in the task title.

## Root Cause
A rule is configured in one place and consumed in many: lists, filters, detail pages, widgets, Activity, mail, roles and workspace types. Task text names the configuration screen only, so a suite or probe built from it covers a quarter of the risk.

## Incorrect Approach
Scoping from the story title (Project > Rules > Trigger) and writing cases for the wizard.

## Improved Approach
1. Look up the function in `360Plus_Impacted_Areas_Map.md` and list its surfaces first.
2. Read the child bug titles once: their locations are the surface list (the bug titles of a closed story show where it broke).
3. One Spec Pack section and one case group per surface; probe read-only; mark the rest NOT PROBED / NOT TESTED.
4. Check scope variants (Subsite, SRA, RF, Custom Role) and contradictions between bugs (161960 vs 162218 on the Action section; settled by the build in probe P4).
5. Feed new surfaces back into the map.

## Permanent Rule
`.claude\rules\impacted-areas.md`; map `knowledge\360Plus_Impacted_Areas_Map.md`.

## Verification Checklist
- [ ] Surface list taken from the map and the bug titles
- [ ] Each surface has a probe observation or an explicit NOT PROBED reason
- [ ] Scope variants named (Subsite, SRA, RF, role)
- [ ] New surfaces added to the map in the same commit

## Sources
Story 161200; tasks 161201, 161211; 46 bugs (161826 to 162728, all Closed at ADO read 2026-11-19); `Reports\SpecPacks\Note_Submitted_Rule_SpecPack.md` sec 2A; module note `Note_Submitted_Rule_UI_Notes.md`.

## Confidence
Counts: verified from titles (a bug can fit two rows; assigned to its main symptom). Surface behaviour: observed only where the Spec Pack says so.
