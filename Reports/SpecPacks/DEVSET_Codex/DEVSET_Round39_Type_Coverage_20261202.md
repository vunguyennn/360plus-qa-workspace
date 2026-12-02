# Device Settings — device type and entry-point coverage review

Source: Round 38 workbook and Devices_Settings_SpecPack.md. This is a design review and workbook revision; no product UI, settings or devices were changed. User-reported Map entry point is recorded as CLAR-DEVSET-R39-MAP and has not been probed here.

## Findings

| Finding | Severity | Before | Revision |
| --- | --- | --- | --- |
| RV39-001 | MAJOR | Create with Require On/Off had candidates for all four types, but explicit per-type Device Details edit On/Off was missing. | Added 749–756. |
| RV39-002 | MAJOR | Device Tracker 700–704 used Smartphone only; Camera, Smartwatch and Tracker were not explicitly covered. | Added 725–739, five scenarios per missing type. |
| RV39-003 | MAJOR | No separate case covered the user-reported Map > Manage Device > Access > Move route. | Added 705–724, five scenarios for each of four types. |
| RV39-004 | MAJOR | Individual lifecycle Move coverage was concentrated on Smartphone; per-type branches were not all explicit for Manage. | Added 740–748 for Camera, Smartwatch and Tracker; Smartphone retained in 055, 057 and 059. |

## Matrix of designed cases

| Type | Require Create On/Off (Manage) | Require Edit On/Off | Map Move | Dashboard Device Tracker Move | Manage additional lifecycle |
| --- | --- | --- | --- | --- | --- |
| Camera | 144–146 | 749–750 | 705–709 | 725–729 | 740–742 |
| Smartphone | 138–140 | 751–752 | 710–714 | 700–704 | 055, 057, 059 |
| Smartwatch | 141–143 | 753–754 | 715–719 | 730–734 | 743–745 |
| Tracker | 147–149 | 755–756 | 720–724 | 735–739 | 746–748 |

Each Map and Dashboard group contains On/Off dialog cases, an On non-archive Move, an On archive Move and an Off archive Move. Actual lifecycle cases require newly prepared owned fixtures, source/destination identity baselines, Save, reload and cleanup. The matrix is a design inventory, not a claim that these cases passed or that every combination and surface has been exhaustively covered.

## Open dependencies

- Map route for all four types is user-reported and must be verified in UI. Camera, Smartwatch and Tracker Device Tracker binding and their Move actions are not established by the Smartphone probe. If unavailable, record BLOCKED or NOT TESTED with evidence; do not infer a defect merely from unsupported fixtures.
- Device type fixtures, access, map visibility, dashboard widgets, destinations and safe cleanup must be prepared and verified. None of the new fixture names is a claim that a record exists. Synthetic records must be owned and created for the run.
- Widget state after Move, all device types in all scopes, bulk combinations, and restricted-role behavior have not been fully assessed. Real execution and environment-specific verification are still needed.
- Existing cases and prior historical observations remain unchanged. Spec Pack's independent API requirement is outside this UI revision and remains untested.
