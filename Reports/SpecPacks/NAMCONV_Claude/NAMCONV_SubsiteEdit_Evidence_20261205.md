# NAMCONV Subsite Edit evidence-to-case mapping

Scope: Subsite > Map Elements > Overview, edit Name; build 5.0.0.1251. Rows 685–748 retain their original subject and reference types. The shared-component decision is recorded in the enhanced execution plan. This is test design, not test execution.

| Key | Representative evidence and depth | Application and limits |
|---|---|---|
| Unique Off, duplicate, same type | P-NAM-20261205-11: Geofence 57714 saved the Geofence 57713 name; both names listed together after reload, then subject restored. | R16 and shared flow derive sibling expectations. Same-type sibling cases are not directly executed. |
| Unique On, duplicate, same type | P-NAM-20261205-12: Geofence 57714 duplicate attempt showed no visible error and original returned after reload. | Q-018 intended feedback remains open; cause/network not observed. Do not generalize the silent behavior as expected. |
| Unique Off, unique edit | P-11 restored a unique subject name and reread it; no independent sibling/reference assertion was observed. | R16/shared flow provides design basis; exact fixture and reference preservation require case execution. |
| Unique On, unique edit | P-12 establishes this Geofence entry for a duplicate attempt only. | Unique-name Save and reload are expected by R16, but were not directly observed in this scenario. |
| Cross-type reference, On/Off | P-11/12 used Geofence reference only. | Keep each reference type and distinct collision-scope dependency; no claim of cross-type observation. |

Patch adds scoped source notes to all 64 IDs 685–748, replaces an entry-only Q-031 Expected qualifier for sibling subject types with a shared-flow design qualifier where present, and retains all Need Verification markers. Other Q-031 entry/access prerequisites and Q-018 feedback are not resolved. Existing steps, IDs, fixtures, execution status, priority and type are unchanged. This batch is evidence application, not full semantic disposition; generic case setup/cleanup and row-specific open questions still require review.

Validation: 1,586 ordered IDs unchanged, 1,586 Not Run; 64 changed rows, only Expected Result and Note cells changed; 106 group rows, 173 planned smoke, 1,427 Need Verification; 39/39 structural checks. Workbook SHA-256 304983D3A8633C47CCEE7D9468A0B3D11EAA66EF2B24657D360885EC257EB8C9.
## Semantic pass on TC-685–748

Each row was reconciled against its original subject/reference and R3/R4/R16. Literal OLD, REF and unused NEW fixture names, target Subsite, record IDs, Save/reload and restore/retain steps are now explicit. R3/R4 provide the cross-type expectation; P-11/12 remain same-type Geofence observations, not proof of cross-type execution. Entry-only Q-031 was removed from the affected Subsite shared-flow cases; actual fixture/access preparation and any unexpected unavailable entry remain execution dependencies. Forty-eight unique-name or Unique Off cases are documented plus QA-derived; sixteen Unique On duplicate cases retain Q-018 and Need Verification, and require checking the current exact bug scope before execution. No test case was run.

Validated against the previous workbook: 64 changed rows limited to 685–748; ordered 1,586 IDs unchanged and all Not Run; 64 rows have named fixture inputs and restore steps; 16 duplicate-On Expected Results retain Q-018. Structural validator 39/39, 106 group rows, 173 planned smoke, 1,379 Need Verification. Reviewed workbook SHA-256 F70F547393F10D0E89824A3D0EF9849BA41851F2763DAE3510791DC8D0D250C1. The workbook remains partial; do not publish.