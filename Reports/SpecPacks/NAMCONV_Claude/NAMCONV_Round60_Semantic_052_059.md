# NAMCONV focused semantic review — cases 052–059

Reviewed against Round60 dump and Spec Pack R3/R4/R16, L1, P-NAM-20261205-06 through 12, and Q-018/Q-031–035. This is eight case reviews, not a whole-suite review. No test execution or workbook modification is recorded.

| Cases | Finding | Required revision |
|---|---|---|
| 052–055 | Create entry, reference type, fixture, validation action and restoration are not specified; each case labels cross-type rejection as observed although the cited sources include requirements and do not establish direct observation for each type. 053 must avoid exact New bug 164126 reproduction. | Specify the intended entry and literal subject/reference fixtures, validation and cleanup. Keep the requirement as target; distinguish actual same-type Geofence evidence from unobserved cross-type/type-specific capability and do not generalize validation wording. Record the bug exclusion for its exact scenario. |
| 056 | Create steps do not specify POI and Geofence inputs, both actual Create actions, IDs and persisted list evidence; cleanup directs deletion despite the current instruction to retain items. | Provide two explicit Create workflows, distinct IDs and reload/list checks, restore recorded setting and retain created data. Cite R3/B44 with the actual observed scope. |
| 057–059 | Details entry, explicit reference, Save/reload sequence and original-value restoration are underspecified. The general observed basis overstates type and scope. 057 references New 164128 without instructing avoidance of its exact scenario. | Specify entry, fixtures, steps and restored state; preserve requirement and Q-018 for unclear feedback. Distinguish Project/Subsite Geofence evidence from POI/Route observations and exclude the exact active bug case. |

All eight retain Execution: Not Run in Round60. Review findings are not fixes. Before editing, reconcile exact intended entry and source evidence; do not silently change a case's location. Continue from TC-NAMCONV-060 and later cases as well as unresolved earlier families after the planned probe matrix is reconciled.
