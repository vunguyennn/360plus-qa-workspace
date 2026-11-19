ID prefix: TC-NSR-

# Open Questions — Note Submitted rule (Story 161200)

| Field | Value |
|---|---|
| Spec Pack | `Reports\SpecPacks\Note_Submitted_Rule_SpecPack.md` (ADO read 2026-11-19: story, 2 tasks, 46 bugs; UI probe section 2A, build 5.0.0.1172) |
| Suite | `Reports\SpecPacks\NSR_Claude\360Plus_Note_Submitted_Rule_Test_Cases_NSR.xlsx` (65 cases, 8 groups, validator 39/39; 57 Defined, 8 Needs clarification; 13 cases based on probe observations) |
| Author | Claude, rules GPT_Rules_V3_5 + Skill V3.5, 2026-11-19 (round 2: probe and revise) |
| Status | Draft. Observed is not BA-approved. Execution: Not Run. |

| Q | Question | Affected cases | Answer | Status |
|---|---|---|---|---|
| Q-001 | Task 161211 says Projects/Subsites, but bugs 161834, 161835, 161991, 162041 remove the trigger from Subsites, SRA and Workspace RF. Is the trigger Project-only? | TC-NSR-063, 066 | CLAR-NSR-001 (QA lead, chat 2026-11-19): Subsites cannot create Notes, so the Note Submitted trigger does not apply to Subsites. Task 161211 title is out of date. UI evidence 2026-11-19 (P14): Subsite has no Notes tab and its Trigger step has eight options, no Note Submitted. | ANSWERED-CLAR + OBS |
| Q-002 | Is default alert content different for this trigger? | TC-NSR-018 to 020 | UI shows Title/Subtitle "[EVENT] Alert" and Message "[EVENT] alert has been triggered from [ASSET]." (P5). | ANSWERED-OBS |
| Q-003 | Control for "all templates" and behaviour for templates created later | TC-NSR-012, 013 | Control is "Select All" on top of the dropdown; all rows ticked when saved (P3). Auto-select of a new template not probed (013 stays Needs clarification). | ANSWERED-OBS (control) |
| Q-004 | Is the Action configuration present for this trigger? | TC-NSR-022, 024, 057 | No. Advanced holds Ignore Duplicates only; Action columns in the Rules list are empty (P4). Bug 162218 is the final behaviour; 161960 and 162095 are superseded. | ANSWERED-OBS |
| Q-005 | Does the rule need a "No Template" option for Notes without a template? | TC-NSR-029 | 162413 expects no trigger for a template-less Note under All. Case Defined on that basis. Not probed (needs a Note). | KEPT-REQ |
| Q-006 | Does editing an existing Note trigger the rule? | TC-NSR-031 | KB: saved Operational Log raises the alert (163359); editing a Note is undefined (KB OQ-03). | OPEN (BA) |
| Q-007 | Text or tooltip of the greyed-out Note Submitted radio | TC-NSR-015 | None: radio greyed, no tooltip on hover (P2). QA lead decides whether this is a defect. | ANSWERED-OBS |
| Q-008 | Content of Additional Info for a Note Submit alert | TC-NSR-043 | 162388: only relevant information. Observed empty when the rule Additional Info is empty (P12); filled value not tested. | OPEN |
| Q-009 | Time limit for EP data loading (162419) | TC-NSR-045 | None. | OPEN (BA) |
| Q-010 | Tokens for a Note alert | TC-NSR-034 | Ten tokens listed (P5): EVENT, ASSET, DATETIME, ADDRESS, LATITUDE, LONGITUDE, ALTITUDE, SPEED, HEADING, ACCURACY. Rendered: [EVENT] = "Note Submitted", [ASSET] = Note title (P11); DATETIME, ADDRESS, SPEED not exercised. | ANSWERED-OBS (names, EVENT, ASSET); other values OPEN |
| Q-011 | Bug 162045 names a Rule Subtitle filter; Alert Center has Rule Name Select and Rule Title Select | TC-NSR-038 | Rule Subtitle is a column only (P7). | OPEN (BA) |
| Q-013 | Is a separate Upload button expected in Alert Detail > Attachments (bug 162438)? | TC-NSR-044 | Build shows one bar "Drop a file to attach, or browse" and no separate button (P12). | OPEN (BA) |
| Q-012 | Must the Note Templates field say "All Note Templates" when everything is ticked (bug 162237)? | TC-NSR-012 | Field shows the names with an ellipsis (P3). | OPEN (BA) |

Real trigger test 2026-11-19 (P10-P13, `Reports\Note_Submitted_Trigger_Probe_20261119.md`): 17 checks in the report: 14 PASS, 2 PARTIAL, 1 Needs clarification (Q-013). Q-005 and Q-006 still not tested (Note without template, Note edit). Not probed: assignment emails and Action Alert flow, Insights charts, Alert Forward, flash and audio; Custom Role cases (role not prepared); Subsite, SRA and Workspace RF (accounts not prepared). The shared project already has the Note Submitted rule of another tester, so create-rule cases use a QA-owned project (To be prepared) and the disabled-radio case reads the existing rule only.
