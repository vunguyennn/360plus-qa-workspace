# Site Device naming workbook pilot — 2026-12-05

Baseline: Round60_MoveSave_Partial; output: Naming_Convention_Test_Cases_NAMCONV_Pilot_SiteDevice_Partial.xlsx. Scope: TC-NAMCONV-139–154, Site Device Details, four device types, Unique On/Off, unique/duplicate input. This is a partial workbook, not a release.

The four On/duplicate cases previously included an unrelated subsequent unique-name save. The pilot removes that extra outcome; rewrites the family steps consistently and preserves restoration and retained fixtures. Expected uniqueness is based on CLAR-NAMCONV-039, not execution of these cases. P-NAM-20261205-17 directly observed a Site Smartphone unique edit with Unique On, P-18 the duplicate with On. Site Unique Off and other device-type capabilities were not directly observed. Q-030 remains open; all 16 retain Need Verification.

Validation: 39/39 structural checks; baseline and output contain 1,586 ordered identical IDs, each Not Run; only 139–154 changed. Matrix checks for all 16 type, On/Off, input, clarification and status values returned zero errors; full text of cases 140, 143 and 146 was inspected. This is a family mapping check plus sample text review, not a claim that every case was fully reviewed semantically. No UI tests or probe were run.

Timing: 07:11:14–07:12:25 UTC, 71 seconds from family selection through script generation, workbook revision, structural verification, sample inspection and matrix checks. Initial policy/intake, this report and commit are excluded. Round60 had already been revised for this family, so this is an optimistic pilot; elapsed time divided by 16 does not measure earlier preparation, complex families, unresolved evidence, remaining probes or complete row-by-row semantic review.

Follow-up: inspect all 16 revised cases for exact manual usability and original evidence/notes consistency, then expand to a less-prepared family before projecting whole-suite completion. Keep 052–059 focused review findings open. Do not publish until remaining matrix and full semantic review are complete.
