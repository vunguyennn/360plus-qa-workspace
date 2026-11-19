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

## Knowledge delta 2026-11-19 (Spec Pack `Note_Submitted_Rule_SpecPack.md`, TC-NSR; build 5.0.0.1172; SOURCE: ADO read + UI probe, status OBSERVED, not BA-approved)
- CONFIRMS: trigger order and NEW badge (P2); Note Templates first in Trigger Details, optional multi-select (P3); Alert defaults "[EVENT] Alert" and "[EVENT] alert has been triggered from [ASSET]." (P5); one Note Submitted rule per Project, radio greyed on New Rule (P2); Home Recent Alerts Trigger filter has Note Submitted and FEMA IPAWS (P8); Info Alerts header has a Note Submitted card (P7).
- NEW: dialog is "New Rule" with steps Details, Trigger, Alert, Recipients; last step buttons "Save but Don't Activate" and "Save and Activate"; Quick Actions are Activate, Alert Forward, Delete (P1). Note Templates dropdown has "Select All" and per-template checkboxes; closed field shows names with an ellipsis, no "All" text (P3). Insert Token list: EVENT, ASSET, DATETIME, ADDRESS, LATITUDE, LONGITUDE, ALTITUDE, SPEED, HEADING, ACCURACY (P5). Alert step has Alert Type, Include Live Link, send channels, Live Link expiry, Additional Info, PDF Attachment (P5). Info Alerts Filters panel: Device Select, Rule Name Select, Rule Title Select (P7).
- DIFFERS: Action configuration is not present for this trigger; Advanced holds Ignore Duplicates only (P4). Bug 161960 asked for Action; bug 162218 (removal) is what the build does. Bug 162156 names Time, Location, Log, Lat tokens; the picker names are DATETIME, ADDRESS, LATITUDE (no Log). Bug 162045 names a Rule Subtitle filter; Alert Center has none (Q-011).
- Test data: project 00 Vu Web Plus Project 02/03/23 & already has the rule "vin add note 222" (another tester, Inactive); use a QA-owned project for create cases.
- Impacted surfaces of this trigger: see `360Plus_Impacted_Areas_Map.md` (Rules).

## Knowledge delta 2026-11-19 (real trigger test, build 5.0.0.1172; report `Reports\Note_Submitted_Trigger_Probe_20261119.md`; status OBSERVED)
- CONFIRMS: a Note with the selected template raises one Info alert within about 40 s (Alert Center Info 71 to 72; Note Submitted card 0 to 1); a Note with another template raises none; alert text "Note Submitted alert has been triggered from <Note title>."; Note icon in Activity and Home Recent Alerts; saved template kept on reopen; Alert Detail has Alert Collects, Attachments and Battery History.
- NEW: [EVENT] resolves to "Note Submitted", [ASSET] to the Note title (alert Rule Title and Subtitle "Note Submitted Alert"); alert Type default Info Alert; Home > Recently Visited lists opened Alert Detail; first loads are slow (project Alerts tab about 20 s empty state, Alert Detail and edit dialog 15 to 20 s).
- DIFFERS: Attachments shows one bar "Drop a file to attach, or browse" and no separate Upload button (bug 162438 mentions an Upload button; Q-013).
- Test data: rule created and deleted; Notes A and B and the alert kept (ledger).

## Clarification 2026-11-19 (CLAR-NSR-001, QA lead in chat; status APPROVED-BY-QA-LEAD, not BA, not seen on the UI)
- Subsites cannot create Notes, so the Note Submitted trigger does not apply to Subsites (answers OQ-02 and Q-001). Matches bugs 161834 and 161835. Task 161211 title "Projects/Subsites" is out of date. TC-NSR-063 expects no Note Submitted option in Subsite Create Rule.
- UI evidence 2026-11-19 (build 5.0.0.1172, Subsite "00 Vu Subsite 12/06/2023", read-only): Subsite tabs have no Notes tab; Subsite Create Rule Trigger step has eight options (Check-in, Collect, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS), no Note Submitted. Suite cases TC-NSR-063 and 066.
