# Role x action matrix (Broadcast + Audit Logs) - plan, nothing executed yet

Rules to read first: `ADO_Digest\Rules_02_Security_Roles_and_Permissions.md` (grep "Broadcast", "audit", "Record Management"); requirement 161048/161250 say Broadcast Create/Edit/Permanent Delete and Response Create are audited and visible to admins (161047). Do not change security roles (test-data-safety): use existing accounts and read-only observation; role creation needs the user's decision.

| Action | Admin | Operator with Broadcast access | User without Reach/Broadcast | Notes |
|---|---|---|---|---|
| See Broadcast Events menu | NT | NT | NT | Hidden when Reach license invalid (162963) |
| Create/send/cancel/complete | NT | NT | NT | |
| View recipients and responses | NT | NT | NT | |
| Export list, recipients, history | NT | NT | NT | header toggle (163174) |
| Open Audit Logs > Record Management | NT | NT | NT | admin audit visibility (161047) |
| See Broadcast Event / Broadcast Event Response entity types | NT | NT | NT | |
| Respond via email link (no login) | n/a | n/a | n/a | token link, actor "mobile" fixed by 163466/163467 |

Fill with P/F/NT and the account used. Needed from the user: which accounts represent each role (fixtures in `Account\`, never print secrets).

## Cross-module role checks (plan 2026-11-13, nothing executed; fill with P/F/NT and account)
Sources are the module notes and suites; each row is a check to add when testing that module. Use dedicated custom roles, never edit predefined roles.
| Module | Role check to include | Source | Result |
|---|---|---|---|
| Dashboards | Edit/Delete hidden for viewer and custom role without Delete on global dashboards; C&C shows only devices the role may command; Collect and Tracker widgets not blank for custom role | Dashboards note (163208, 163226, 163209, 163252, 163227) | NT |
| Devices | Role with "Select Config Template Only" cannot edit Device Details or individual config; shared-device edits; Archive Records permission for Device Log actions | Devices note (163812, 160257) | NT |
| Alert Center | Status visibility per role (Unassigned, Assigned, Review, Resolved) and where a transition returns; Full Name in Device Info follows Security Roles | Alert Center note (155021, 157636) | NT |
| Workspace Settings | Main Menu & Toolbars access hidden items enforced; Alert Center main-menu role; Chat permission values; member management on custom space roles | Workspace Settings note (153072, 162186, suite 013-018) | NT |
| Projects | Create Devices permission with warrants (150893); Replicate Rule not shown in Project/Subsite rules | Projects note | NT |
| Reports | Chat report and Device Forward role defaults; security trimming of rows | Reports note (suite 003, 007, 013) | NT |
| Map | Go Invisible for trackers; permission case MAP-AUTO-041 | Map note | NT |
Needed from the user: accounts for each role (fixtures in `Account\`, never print secrets).
