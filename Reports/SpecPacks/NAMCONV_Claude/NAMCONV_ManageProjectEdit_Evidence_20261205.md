# NAMCONV Manage and Project Edit evidence mapping

Scope: TC-557–620 Manage and TC-621–684 Project > Map Elements > Overview, build and evidence per entry. Each subject and reference type remains as in the original title. R3/R4/R16 define cross-type and uniqueness expectations; shared-component derivation is test design, not an executed test.

| Entry | Unique Off | Unique On | Limits |
|---|---|---|---|
| Manage | P-NAM-20261204-07, build 5.0.0.1250: Geofence unique then same-type duplicate name saved and reread | P-NAM-20261204-18, build 5.0.0.1250: unique name saved and reread; duplicate did not persist after reload; no visible feedback | Direct evidence uses Geofence reference; Q-018 feedback/cause is unresolved. |
| Project | P-NAM-20261204-19, build 5.0.0.1250: unique then same-type duplicate saved and reread | P-NAM-20261205-07, build 5.0.0.1251: duplicate did not persist after reload; no visible feedback | Direct evidence uses Geofence reference; unique-On success and cross-type cases are requirement-derived. |

128 cases have explicit named subject/reference/unused replacement, access scope, exact entry, Save/reload and restoration. Ninety-six unique-name or Unique Off cases use documented plus QA-derived expectations; 32 Unique On duplicate cases retain Q-018 and require a live exact-bug scope check before execution. Fixture and access availability remain preparation dependencies. No case executed.

Validation against the Subsite-reviewed input: exactly 128 changed rows 557–684; 1,586 ordered IDs unchanged and all Not Run; 128 explicit fixture setups and restoration steps; correct Manage/Project entry; 32 Q-018 Expected Results. Validator: 39/39, 106 groups, 173 planned smoke, 1,283 Need Verification. Workbook SHA-256 3BDAAE904FA71621793BFC47849EB5BB724A838F6365CE7E5295CE793FF8D7F0. Partial only; do not publish.