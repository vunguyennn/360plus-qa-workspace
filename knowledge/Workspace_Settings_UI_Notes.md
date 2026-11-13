# Workspace Settings — QA notes (Date & Time, Security Roles, Retention, Templates)

Sources: suite `Test_Cases\TC_WORKSPACE-SETTINGS-AUTO.md` (36 cases, 15 Critical, 23 tester notes), `ADO_Digest\Rules_02_Security_Roles_and_Permissions.md` and `Rules_09` (grep by ID), live ADO read 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Time rules also in `Time_Handling_Notes.md` and `UTC_Offset_Display_Locations.md`; role matrix in `Role_Action_Matrix.md`.

## Rules (SOURCE, rule id / ADO)
- **Date & Time**: workspace Date Format and Time Format must apply across the app, time inputs, reports, exports, report subscriptions, email/SMS alert times and rule tokens (suite 001-012). Example defect pattern: a warrant expiry email used 24-hour time while the workspace was 12-hour (163152, rule B144-163152, expected 11:59:59 PM). Licensing expiry must respect time zone and DST (162947).
- **Security Roles** (157638, 153072, 158492/158493, 162186, 163123): Full Name control under Devices > Custom Fields (predefined roles Yes and disabled); Main Menu & Toolbars access per item with View Yes/No, including Help > Resources after Help > Release Notes; Chat permission must allow every value (No, Chats & Channels, Chats & Manage Channels); role-save auditing is a proposal (163123): one event per role save with previous and new values. Hidden menu items must be enforced, not only hidden in the UI (suite 015).
- **Data Retention** (158339, 159850, 73898/73899): Files panel has required "Retention on Archived and Inactive Devices": Never Save, Never Delete (default), Custom Timeframe (value 1-30 default 30, units Hours/Days/Months/Years default Years, Cancel and Save appear on change). Label "Device Metadata" replaces "Locations"; help text lists locations, alerts, events, battery info, cell state, fuel.
- **Templates**: Device Forward templates (156525: Template Name required, unique per workspace, Default Template off), Home Screen templates, Emitter/Receiver config templates (RF workspace only). Delete the templates you create.
- **Documents/Resources** (163253): unsupported Office preview shows "This file doesn't have a preview we can show you" with a download, not a failure.

## Tester notes from the suite (unverified)
- Almost every Date & Time and retention case says restore afterwards (001-007, 009, 011, 023, 024, 026, 027). Changing Date/Time Format or retention affects every tester in the shared workspace: record the original values first and restore them last.
- Approved recipient only for email/SMS time and token checks (010, 012). 017 and 036 need a test device or RF workspace; 021 needs an SRA workspace; 022 an RF workspace; 028 Push-to-Talk: no credentials. 013: OQ-02; 006: OQ-01; 028: OQ-03.

## Bug state, VERIFIED-ADO 2026-11-13 (keyword match, not exhaustive)
- New: 162186 (Custom Role > Main Menu & Toolbars > Chat cannot select all values), 157430 (Home screen blank after changing Device Template or Home Screen Template), 157552 (Home Screen templates export fails after search).
- Resolved (retest on current build only after confirming state): 163762 (rule trigger email date ignores workspace Date Format), 163784 (no warning after clearing Default Time Zone), 162298, 162299, 162302, 162352 (Push-to-Talk channels).
- No Active bug found with these keywords. Re-read state and search duplicates live before filing.

## Pitfalls
- Time Format changes must be verified in more than one place (list, detail, picker, export, email); a single page passing is not coverage.
- Security-role cases need a dedicated custom role; never edit predefined roles or other users' roles.
- Settings that look saved can revert on reload: reload after Save and re-read.

## Addendum 2026-11-13 (Main Menu & Toolbars)
Active: 163803 (Role Permissions > Main Menu & Toolbars > Report Toolbar Export) and 163829 (List Toolbar Export); Resolved 163788 (Spaces still appears for a role). See `Improved_Navigation_UI_Notes.md`.

## Design reference (Figma exports, saved 2026-11-13)
- Settings reorganization frames (General, Customize, Security Roles, Tags, Templates, 3rd Party): `Figma\Improved_Navigation_PLUS-4806\` (prefix 5465). Recipient Lists (Customize): `Figma\Recipient_Lists_Customize_PLUS-5884\` (162085). Broadcast templates: `Figma\Broadcast_Templates_PLUS-5047\` (161009).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
