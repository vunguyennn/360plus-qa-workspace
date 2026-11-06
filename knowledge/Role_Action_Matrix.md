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
