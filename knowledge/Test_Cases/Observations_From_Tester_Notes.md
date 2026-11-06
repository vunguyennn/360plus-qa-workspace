# Observations recorded by testers in the test case files (unverified by Claude)

Source: Note columns of the team suites (2026-10-29 copy). These are attributed observations, not confirmed defects: re-test on the current build, check the requirement, search duplicates (live ADO + `ADO_Digest\Bugs_Index.md`; a keyword check on 2026-10-29 found no matching bug for any row below), and file only when the user asks.

## Possible defects (behavior differs from the case's expected result)
| Case | Area | Tester note (summary) | Suspected pattern |
|---|---|---|---|
| SITE-AUTO-068 | Sites grid, create | Unicode Site Name "Ca Phe Site 咖啡" saved as "... ?? ..." with extra spaces | Unicode / encoding |
| SITE-AUTO-082 | Sites grid, image upload | Invalid image file type: no message shown | Missing validation message |
| SITE-AUTO-173 | Sites grid, paging | Changing items per page does not reset to the first page | Paging state |
| SITE-AUTO-105 / 109 / 136 / 137 | Sites grid, Quick Actions and column menu | Cannot open menu 2 while menu 1 open; Next page clickable with menu open; column menu does not close on outside click; Escape does not focus/close | Menu/overlay behavior |
| SITE-DETAILS-AUTO-311 | Site Details > Devices > Move | The current Subsite can still be selected as the destination | Missing guard |
| SITE-DETAILS-AUTO-327 | Devices > recipient | Invalid phone "123ABC" accepted | Input validation |
| SITE-DETAILS-AUTO-418 | Devices > send | Email and SMS both unchecked but Send stays enabled | Required channel |
| SITE-DETAILS-AUTO-618 | Forward > Email | No validation message when Email is blank (button disabled correctly) | Missing message |
| SITE-DETAILS-AUTO-649 | Forward > Web Service | Invalid URL "forward-test" accepted, Activate Forward 1 enabled | Input validation |
| SITE-DETAILS-AUTO-650 | Forward > Web Service credentials | Password is not masked | Security / masking |
| SITE-DETAILS-AUTO-261 | Devices > Created date filter | Cannot choose only an end date | Date range input |
| SUBSITE-DETAILS-AUTO-700 / 702 / 704 | Subsite > Map Elements > Geofence | Polygon/Rectangle/Circle cannot be resized from map element details | Map editing |
| SUBSITE-DETAILS-AUTO-723 | Subsite > Map Elements > Route | Cannot add points when editing a route | Map editing |
| SUBSITE-DETAILS-AUTO-025 | Subsite > Overview photo | Choose Photo image restriction "not working" | File type restriction |
| SUBSITE-AUTO-102 / 104 / 112 / 011 | Subsite grid | Multiple-space validation and Unicode Name/Description/labels cases "not working on the site" | Validation / Unicode |

## Not defects without BA (design or scope notes)
| Case | Note | Question |
|---|---|---|
| SUBSITE-DETAILS-AUTO-798 / 799 | Bulk activate/deactivate and bulk delete of rules not allowed | Are bulk rule actions in scope? (BA-20) |
| SUBSITE-DETAILS-AUTO-893 | No "36 Minutes" repeat option | Which repeat values are specified? (BA-20) |
| SITE-DETAILS-AUTO-621 / 622 | Format and Frequency preselected, cannot be cleared | Then "required" cases are not applicable (design note) |
| SITE-DETAILS-AUTO-051 / 053 / 056 | Search/Export hidden when the device list is empty | Case expectation vs design to confirm |
| SUBSITE-AUTO-201 | "This case is not as design" | Case to fix or remove |
| SITE-AUTO-022 | "khong ro yeu cau" (requirement unclear) | Console/network error acceptance criteria |

Pattern summary for `knowledge\Defect_Patterns.md`: input validation gaps (phone, URL, file type, missing messages), Unicode handling (names, labels), overlay/menu focus, paging state, map element editing, credential masking.

## Data quality
- map element test case.xlsx: TC-ME-114, 116, 117, 118 each identify two different tests (real ID collisions); TC-ME-147 and TC-ME-152 are shared by 43 data-driven format tests (by design).
