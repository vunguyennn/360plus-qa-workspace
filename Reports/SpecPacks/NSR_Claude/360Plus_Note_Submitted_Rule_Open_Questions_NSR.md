ID prefix: TC-NSR-

# Open Questions — Note Submitted rule (Story 161200)

| Field | Value |
|---|---|
| Spec Pack | `Reports\SpecPacks\Note_Submitted_Rule_SpecPack.md` (from ADO 2026-11-19: story, 2 tasks, 46 bugs; no UI scan yet) |
| Suite | `Reports\SpecPacks\NSR_Claude\360Plus_Note_Submitted_Rule_Test_Cases_NSR.xlsx` (65 cases, 8 groups, validator 39/39) |
| Author | Claude, rules GPT_Rules_V3_5 + Skill V3.5, 2026-11-19 |
| Status | Draft. Not BA-approved. Execution: Not Run. |

| Q | Question | Affected cases | Answer from the pack | Status |
|---|---|---|---|---|
| Q-001 | Task 161211 says Projects/Subsites, but bugs 161834, 161835, 161991, 162041 remove the trigger from Subsites, SRA and Workspace RF. Is the trigger Project-only? | TC-NSR-063 | Bugs point to Project-only; task title not updated. | OPEN |
| Q-002 | Task 161201 items 5 and 6 repeat the Alert/Recipients step. Is default alert content different? | TC-NSR-018 to 020 | Defaults given in the UI table (R12); no difference found. | ANSWERED (pack R12) |
| Q-003 | What does the Note Templates field show for "all selected", and does it cover templates created later? | TC-NSR-012, 013 | Bugs 162237, 162052 expect an "all" indication and auto-select; control not described. | OPEN (UI probe) |
| Q-004 | Action configuration: 161960 wants it shown, 162218 removes it, 162095 expects C2 sent. Which is final? | TC-NSR-022, 024, 057 | Latest bug (162218) says hidden. | OPEN (UI probe) |
| Q-005 | Does the rule need a "No Template" option for Notes without a template? | TC-NSR-029 | 162413 expects no trigger for a template-less Note under All. Case is Defined on that basis. | KEPT-REQ |
| Q-006 | Does editing an existing Note or an Operational Log entry trigger the rule? | TC-NSR-031 | User guide says edit does not trigger; no ADO text. | OPEN |
| Q-007 | Text or tooltip of the greyed-out Note Submitted radio. | TC-NSR-015 | Disabled state documented (161954); text not. | OPEN (UI probe) |
| Q-008 | Content of Additional Info for a Note Submit alert. | TC-NSR-043 | 162388: "only relevant information". | OPEN |
| Q-009 | Time limit for EP data loading (162419). | TC-NSR-045 | None. | OPEN |
| Q-010 | Which tokens apply to a Note alert; [EVENT] and [ASSET] meaning. | TC-NSR-034 | 162156 names Time, Speed, Location, Log, Lat. | OPEN (UI probe) |

Case numbers are positions in the workbook; confirm against the Test Case ID column after any rebuild.
