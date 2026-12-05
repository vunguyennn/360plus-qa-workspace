# Pilot review and second-family benchmark — 2026-12-05

## Site Device Details: 16 cases reviewed

Reviewed each ID's type, Site entry, toggle, input, expected result, restoration and evidence scope against CLAR-NAMCONV-039 and P-NAM-20261205-17/18. All cases remain Not Run and Need Verification. The subject/reference fixtures require preparation; non-Smartphone Site capability remains Q-030. Site Unique Off was not directly probed.

| Case | Type | Unique | Input | Review |
|---|---|---|---|---|
| 139 | Camera | On | New | Derived; Q-030 |
| 140 | Camera | On | Reference | Derived; Q-030 entry and feedback |
| 141 | Camera | Off | New | Derived; Q-030 |
| 142 | Camera | Off | Reference | Derived; Q-030 |
| 143 | Smartphone | On | New | P-17 directly supports scoped unique edit; fixture and setup still require preparation |
| 144 | Smartphone | On | Reference | P-18 supports scoped duplicate rejection; feedback Q-030; fixed expected numbering 1,2 |
| 145 | Smartphone | Off | New | CLAR-derived; Site Off not directly observed |
| 146 | Smartphone | Off | Reference | CLAR-derived; Site Off not directly observed |
| 147 | Smartwatch | On | New | Derived; Q-030 |
| 148 | Smartwatch | On | Reference | Derived; Q-030 entry and feedback |
| 149 | Smartwatch | Off | New | Derived; Q-030 |
| 150 | Smartwatch | Off | Reference | Derived; Q-030 |
| 151 | Tracker | On | New | Derived; Q-030 |
| 152 | Tracker | On | Reference | Derived; Q-030 entry and feedback |
| 153 | Tracker | Off | New | Derived; Q-030 |
| 154 | Tracker | Off | Reference | Derived; Q-030 |

Common remaining usability gap: prepared Site and device fixtures must be supplied, and type-specific access/control availability remains unverified. Site search and subject name must be restored, then Naming settings re-saved and reread; fixtures retained. No UI execution or PASS claim.

## Map element uniqueness: nine cases

052–060 had only a single vague step and overstated observation. Revised as a partial draft using R3/R4/R16 and B44, preserving the requirement target and distinguishing actual observed scope. Q-013, Q-018 and Q-031 stay open; type-specific creation inputs, exact route/overlay edit capability, POI inputs and required feedback need verification. Cases 053 and 057 explicitly exclude the exact relevant bug scenario while New/Active. Existing user-directed fixture retention replaces deletion. Some steps remain non-executable pending those answers; no semantic completion is claimed. No new probe was performed.

Benchmark: 07:14:02–07:15:02 UTC = 60 seconds for a partially prepared group of 9, including evidence lookup, revision generation, workbook processing, structural check and reading revised cases; excludes earlier review 052–059, final ID comparison, report and commit. Site pilot was 71 seconds for 16, excluding its prior preparation and subsequent full-family review. Neither is an end-to-end throughput measurement.

Final partial workbook: Naming_Convention_Test_Cases_NAMCONV_Pilot_MapFamily_Partial.xlsx. Structural checks 39/39, 1,586 IDs in same order, all Not Run; 1,427 Need Verification. Compared to Site pilot only 052–060 and 144 changed. Scope of completed content review: 139–154; 052–060 reviewed and revised but unresolved. 1,561 other IDs have not been demonstrated completely reviewed in these pilots. Prior completed revisions and the focused 052–059 review exist but are not a full-suite semantic review.

Estimate: 1,570 cases outside the fully reviewed Site family at the second pilot's 60 seconds per 9 is approximately 2.9 hours of similarly shaped batch work. A provisional 4–8 working hours adds 1–5 hours for varied family complexity, manual exceptions and final audit, assuming existing evidence suffices and comparable grouping applies. This is a rough planning scenario, not a forecast grounded in representative throughput: the pilot excludes prior work and remaining QA UI probes, preparation, bug/role dependencies, BA answers, and remediation requiring new evidence. Those can add substantial time; BA or access waiting is separate. Re-estimate after a larger previously unreviewed family and track elapsed time end to end.
