# Note Submitted rule trigger UI notes

## Scope and entry path
Projects > [Project] > Rules > New Rule > Trigger "Note Submitted". Stories/tasks 161200, 161201 (R5.0). Alerts appear in Alert Center Info or Action Alerts and Project alert lists. Web; applies to Plus/Track/Protect/Collect/AFP per 161200.

## Sources
- SOURCE: `Test_Cases\TC_RULES-NOTE-SUBMITTED-AUTO.md` (31 cases, read 2026-11-13); ADO_Digest rules B002-RULE-01/02, B015-RULE-01 (161200/161201), B142-163359, B145-163084, B152-162428/162429/162475.
- Bug state DIGEST sync batch 382 (2026-11-13); not read live. NOT RUN.

## Business rules
1. Trigger Details: Note Templates is the first optional multi-select; selected templates are saved and shown again (TC 2, 3). A rule with no templates fires for any new Note in the Project; with templates only for notes using them (161201; TC 12, 13; tester notes OQ-01).
2. Only one Note Submitted rule per Project (TC 5).
3. Alert step reuses the Alert/Recipients steps with editable Title, Subtitle, Message. Defaults: "[EVENT] Alert", "[EVENT] Alert", "[EVENT] alert has been triggered from [ASSET]"; EVENT resolves to Note Submitted (161201; TC 6).
4. The trigger is not offered in Subsite rules (TC 9, OQ-02), nor in the SRA or RF workspaces (TC 10, 11; need those workspaces).
5. Permission: Note Submitted is hidden when Notes > View is unchecked (TC 30).
6. Alert appears with status New after a Collect/Note is submitted (TC 1); editing an existing note: behaviour is OQ-03 (not defined).
7. A saved Operational Log with an enabled Note Submitted alert rule raises the alert (163359).

## Messages and validation
REST: alert subscription with unsupported alertType (for example 999) must be rejected with a validation response, not HTTP 200 (163084; REST-API TC 9). Other texts: from the build.

## Settings dependencies
Note Templates configured in the workspace; Alert/Recipient settings; alert Review step name from Settings > General > Alert.

## Roles and permissions
See rule 5; Rules create/edit permission as for other Project rules.

## Test data
Own rule (delete afterwards); Alert Forward only to the one approved recipient (TC 26); C2 actions only on a test device, never on real devices (TC 29); no sends beyond the approved recipient.

## Bug state
DIGEST 2026-11-13 (Items by title; none Active found for "Note Submitted" with ID over 150000 not Closed). Closed history: 162428 (header count vs filtered Note Submitted alerts), 162429 (Rule Title filter false empty), 162475 (Assign Alert activity icon), French translation bugs 162159-162165. Closed is not proof of a fix. Re-read live before use.

## Known pitfalls
Single rule per Project; verify new alerts do not duplicate; remember cleanup of rules and alerts.

## Design reference
None exported.

## Test cases
Prefix RULES-NOTE-SUBMITTED (`tools\tc_lookup.ps1 RULES-NOTE-SUBMITTED-AUTO-NNN`); also REST-API-R50 case 9.
