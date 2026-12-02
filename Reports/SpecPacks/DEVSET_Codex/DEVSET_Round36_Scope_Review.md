# Devices Settings — Round 36 scope review

Scope: only direct behavior of Allow device move without archiving and Require Fixed Asset ID in 360 Plus UI. Source: Round 35 and Devices_Settings_SpecPack.md. Historical probe results are retained in the pack, but are not authorization to run unrelated tests.

Retained: 328; removed from this workbook: 362; source total: 690. Existing IDs and retained case values are preserved. No cases executed. Structural validator: 39/39 passed; 0 NEED VERIFICATION. Readiness labels: 1 Ready, 12 Ready for preparation, 315 Setup pending. These labels were retained from the source and are not a new fixture verification.

Retained: setting controls and persistence, audit and access to settings, Required On/Off create and edit, Move/Archive options and outcomes, and the Targets dependency for Required. Setup readiness is not established by scope selection.

Removed: independent Merge, delete/archive operations, Log lifecycle, unrelated field validation, separate naming rules, generic list/filter/search/sort/column/export, unrelated security-role behavior and independent Map/Report/Alert displays. An exported Fixed Asset ID or unrelated field is not enough by itself to establish an effect of either switch.

The REST API requirement in the source pack remains a separate documented requirement and untested coverage gap outside this UI workbook; it is not declared unaffected. Some kept cases still require fixture and scope verification before execution.

## Removed case traceability

| Case | Original title |
| --- | --- |
| TC-DEVSET-022 | Verify Tracker cannot advance while Model is empty even with Fixed Asset ID present |
| TC-DEVSET-025 | Verify RTMP Camera requires Serial Number before Next is enabled |
| TC-DEVSET-027 | Verify IP Camera Credentials requires the URL field |
| TC-DEVSET-028 | Verify RTMPS Camera requires Serial Number |
| TC-DEVSET-029 | Verify RTMPS Credentials generates a read-only URL without manual entry |
| TC-DEVSET-030 | Verify Fixed Asset ID accepts 1 character when Require is On |
| TC-DEVSET-031 | Verify a Fixed Asset ID of exactly 50 characters is accepted |
| TC-DEVSET-032 | Verify Fixed Asset ID input truncates values longer than 50 characters |
| TC-DEVSET-033 | Verify creating a Smartwatch permits an existing Fixed Asset ID value |
| TC-DEVSET-037 | Verify Unicode and special characters in Fixed Asset ID persist exactly |
| TC-DEVSET-040 | Verify editing an Active device permits a Fixed Asset ID already used by another Active device |
| TC-DEVSET-041 | Verify Archived device identifiers are read-only in Device Details |
| TC-DEVSET-042 | Verify Devices list includes Fixed Asset ID and Target Singular when Targets is On |
| TC-DEVSET-043 | Verify Devices list hides target-related columns when Targets is Off |
| TC-DEVSET-044 | Verify CSV device export preserves visible Fixed Asset ID values |
| TC-DEVSET-045 | Verify Excel Devices export includes its documented metadata and table |
| TC-DEVSET-046 | Verify JSON Devices export includes the Fixed Asset ID key and value |
| TC-DEVSET-047 | Verify the Device Type wording of Smartwatch rows in the Devices CSV export |
| TC-DEVSET-052 | Verify Move cannot save an unassigned destination project |
| TC-DEVSET-053 | Verify Archive confirmation keyword is case-sensitive in the Move dialog |
| TC-DEVSET-054 | Verify Move with Archive rejects a Device Name already used by another Active device |
| TC-DEVSET-056 | Verify a single moved device takes the configured default destination name |
| TC-DEVSET-064 | Verify bulk Move does not show a per-device Device Name input |
| TC-DEVSET-065 | Verify bulk Move preserves original names when Rename Device When Moved is On |
| TC-DEVSET-066 | Verify bulk Move clears Target Singular to None when the destination project has no Target |
| TC-DEVSET-068 | Verify Move Target Singular choices depend on the destination project |
| TC-DEVSET-069 | Verify Archive Name uses the workspace Date Format |
| TC-DEVSET-070 | Verify destination Device Name equal to the current source name is allowed during archival Move |
| TC-DEVSET-071 | Verify Naming Convention Part dropdown contains the documented six options |
| TC-DEVSET-072 | Verify choosing Fixed Asset ID as Part 3 updates Default Device Naming |
| TC-DEVSET-073 | Verify Move Device Name uses Fixed Asset ID when Naming Convention includes it |
| TC-DEVSET-078 | Verify the Devices permission grid exposes the documented permission columns |
| TC-DEVSET-079 | Verify custom Device Actions contains Forward, Live Links, Move and Share |
| TC-DEVSET-080 | Verify default role permission rows are read-only |
| TC-DEVSET-082 | Verify Move permission can be configured separately from Edit in a custom role |
| TC-DEVSET-087 | Verify Target and Fixed Asset ID device columns return after Targets is re-enabled |
| TC-DEVSET-089 | Verify Archived device row actions exclude active-only operations |
| TC-DEVSET-090 | Verify Archived device does not offer Restore in its detail actions |
| TC-DEVSET-091 | Verify Delete dialog names the targeted Archived device and project before confirmation |
| TC-DEVSET-092 | Verify Merge picker offers Active destination devices |
| TC-DEVSET-093 | Verify Merge transfers test-device Logs and Collects to the selected Active device |
| TC-DEVSET-094 | Verify Merge leaves its source device present without historical data |
| TC-DEVSET-095 | Verify deleting a Plus Smartwatch changes its status to Deleted and appends the deletion date |
| TC-DEVSET-096 | Verify Smart Search finds a visited device by its visible name |
| TC-DEVSET-097 | Verify Smart Search returns no results for a query containing only a Fixed Asset ID |
| TC-DEVSET-098 | Verify Plus Archive and New Copy archives the original and creates a new Active device |
| TC-DEVSET-099 | Verify the list outcome when a synthetic Camera is deleted |
| TC-DEVSET-100 | Verify the encoding and column layout of the Devices CSV export |
| TC-DEVSET-101 | Verify the Devices list search box returns no results for a Fixed Asset ID value |
| TC-DEVSET-102 | Verify the Devices list search box finds a device by name and shows its Fixed Asset ID |
| TC-DEVSET-103 | Verify the Devices list search box placeholder names the searchable fields |
| TC-DEVSET-104 | Verify the column chooser lists Fixed Asset ID and Target Singular as selectable columns |
| TC-DEVSET-105 | Verify unticking Fixed Asset ID in the column chooser hides only that column and ticking it restores it |
| TC-DEVSET-106 | Verify the hidden Fixed Asset ID column choice survives a page reload |
| TC-DEVSET-107 | Verify sorting the Fixed Asset ID column toggles ascending and descending and sorts one column at a time |
| TC-DEVSET-108 | Verify Fixed Asset ID sorting ignores letter case |
| TC-DEVSET-109 | Verify the Devices Filters panel offers no Fixed Asset ID group |
| TC-DEVSET-110 | Verify the device-type cards can be selected together and All Devices returns to a single selection |
| TC-DEVSET-111 | Verify the Filters panel adds the Tracker Models group only on the All Devices and Trackers cards |
| TC-DEVSET-112 | Verify Move with Archive rejects the name of an Active device that is not in the loaded Devices list |
| TC-DEVSET-113 | Verify OK in the column chooser saves the column choice to the user's server-side settings |
| TC-DEVSET-122 | Verify Alert Detail Device Info for a device that has a Fixed Asset ID |
| TC-DEVSET-123 | Verify the Map popup of a device that has a Fixed Asset ID |
| TC-DEVSET-124 | Verify the Reports History of a device that has a Fixed Asset ID |
| TC-DEVSET-126 | Verify a user whose role has Device Actions Move = No cannot move a device |
| TC-DEVSET-130 | Verify deleting an Archived Smartphone shows Deleted |
| TC-DEVSET-152 | Verify the Fixed Asset ID input accepts at most 50 characters |
| TC-DEVSET-161 | Verify generated Move name A reflects the populated Fixed Asset ID |
| TC-DEVSET-162 | Verify generated Move name B reflects the blank Fixed Asset ID |
| TC-DEVSET-163 | Verify Target Name and Fixed Asset ID naming parts combine during Move |
| TC-DEVSET-165 | Verify an Archived device with an ID displays it in list and disabled details |
| TC-DEVSET-166 | Verify a Device Log entry can be archived and restored in both Require states |
| TC-DEVSET-167 | Verify Devices list displays Fixed Asset ID and Target columns |
| TC-DEVSET-168 | Verify CSV export retains populated and blank Fixed Asset IDs |
| TC-DEVSET-169 | Verify Global Map popup handles Fixed Asset ID for populated and blank devices |
| TC-DEVSET-170 | Verify Alert Detail Device Info handles Fixed Asset ID for populated and blank devices |
| TC-DEVSET-171 | Verify Reports History handles Fixed Asset ID for populated and blank devices |
| TC-DEVSET-173 | Verify a restricted user is prevented from moving a device |
| TC-DEVSET-216 | Verify Site - Tracker cannot advance while Model is empty even with Fixed Asset ID present |
| TC-DEVSET-219 | Verify Site - RTMP Camera requires Serial Number before Next is enabled |
| TC-DEVSET-221 | Verify Site - IP Camera Credentials requires the URL field |
| TC-DEVSET-222 | Verify Site - RTMPS Camera requires Serial Number |
| TC-DEVSET-223 | Verify Site - RTMPS Credentials generates a read-only URL without manual entry |
| TC-DEVSET-224 | Verify Site - Fixed Asset ID accepts 1 character when Require is On |
| TC-DEVSET-225 | Verify Site - a Fixed Asset ID of exactly 50 characters is accepted |
| TC-DEVSET-226 | Verify Site - Fixed Asset ID input truncates values longer than 50 characters |
| TC-DEVSET-227 | Verify Site - creating a Smartwatch permits an existing Fixed Asset ID value |
| TC-DEVSET-231 | Verify Site - Unicode and special characters in Fixed Asset ID persist exactly |
| TC-DEVSET-234 | Verify Site - editing an Active device permits a Fixed Asset ID already used by another Active device |
| TC-DEVSET-235 | Verify Site - Archived device identifiers are read-only in Device Details |
| TC-DEVSET-236 | Verify Site - Devices list includes Fixed Asset ID and Target Singular when Targets is On |
| TC-DEVSET-237 | Verify Site - Devices list hides target-related columns when Targets is Off |
| TC-DEVSET-238 | Verify Site - CSV device export preserves visible Fixed Asset ID values |
| TC-DEVSET-239 | Verify Site - Excel Devices export includes its documented metadata and table |
| TC-DEVSET-240 | Verify Site - JSON Devices export includes the Fixed Asset ID key and value |
| TC-DEVSET-241 | Verify Site - the Device Type wording of Smartwatch rows in the Devices CSV export |
| TC-DEVSET-246 | Verify Site - Move cannot save an unassigned destination project |
| TC-DEVSET-247 | Verify Site - Archive confirmation keyword is case-sensitive in the Move dialog |
| TC-DEVSET-248 | Verify Site - Move with Archive rejects a Device Name already used by another Active device |
| TC-DEVSET-250 | Verify Site - a single moved device takes the configured default destination name |
| TC-DEVSET-258 | Verify Site - bulk Move does not show a per-device Device Name input |
| TC-DEVSET-259 | Verify Site - bulk Move preserves original names when Rename Device When Moved is On |
| TC-DEVSET-260 | Verify Site - bulk Move clears Target Singular to None when the destination project has no Target |
| TC-DEVSET-261 | Verify Site - Move Target Singular choices depend on the destination project |
| TC-DEVSET-262 | Verify Site - Archive Name uses the workspace Date Format |
| TC-DEVSET-263 | Verify Site - destination Device Name equal to the current source name is allowed during archival Move |
| TC-DEVSET-264 | Verify Site - Move Device Name uses Fixed Asset ID when Naming Convention includes it |
| TC-DEVSET-267 | Verify Site - Target and Fixed Asset ID device columns return after Targets is re-enabled |
| TC-DEVSET-269 | Verify Site - Archived device row actions exclude active-only operations |
| TC-DEVSET-270 | Verify Site - Archived device does not offer Restore in its detail actions |
| TC-DEVSET-271 | Verify Site - Delete dialog names the targeted Archived device and project before confirmation |
| TC-DEVSET-272 | Verify Site - Merge picker offers Active destination devices |
| TC-DEVSET-273 | Verify Site - Merge transfers test-device Logs and Collects to the selected Active device |
| TC-DEVSET-274 | Verify Site - Merge leaves its source device present without historical data |
| TC-DEVSET-275 | Verify Site - deleting a Plus Smartwatch changes its status to Deleted and appends the deletion date |
| TC-DEVSET-276 | Verify Site - Smart Search finds a visited device by its visible name |
| TC-DEVSET-277 | Verify Site - Smart Search returns no results for a query containing only a Fixed Asset ID |
| TC-DEVSET-278 | Verify Site - Plus Archive and New Copy archives the original and creates a new Active device |
| TC-DEVSET-279 | Verify Site - the list outcome when a synthetic Camera is deleted |
| TC-DEVSET-280 | Verify Site - the encoding and column layout of the Devices CSV export |
| TC-DEVSET-281 | Verify Site - the Devices list search box returns no results for a Fixed Asset ID value |
| TC-DEVSET-282 | Verify Site - the Devices list search box finds a device by name and shows its Fixed Asset ID |
| TC-DEVSET-283 | Verify Site - the Devices list search box placeholder names the searchable fields |
| TC-DEVSET-284 | Verify Site - the column chooser lists Fixed Asset ID and Target Singular as selectable columns |
| TC-DEVSET-285 | Verify Site - unticking Fixed Asset ID in the column chooser hides only that column and ticking it restores it |
| TC-DEVSET-286 | Verify Site - the hidden Fixed Asset ID column choice survives a page reload |
| TC-DEVSET-287 | Verify Site - sorting the Fixed Asset ID column toggles ascending and descending and sorts one column at a time |
| TC-DEVSET-288 | Verify Site - Fixed Asset ID sorting ignores letter case |
| TC-DEVSET-289 | Verify Site - the Devices Filters panel offers no Fixed Asset ID group |
| TC-DEVSET-290 | Verify Site - the device-type cards can be selected together and All Devices returns to a single selection |
| TC-DEVSET-291 | Verify Site - the Filters panel adds the Tracker Models group only on the All Devices and Trackers cards |
| TC-DEVSET-292 | Verify Site - Move with Archive rejects the name of an Active device that is not in the loaded Devices list |
| TC-DEVSET-293 | Verify Site - OK in the column chooser saves the column choice to the user's server-side settings |
| TC-DEVSET-294 | Verify Site - a user whose role has Device Actions Move = No cannot move a device |
| TC-DEVSET-298 | Verify Site - deleting an Archived Smartphone shows Deleted |
| TC-DEVSET-313 | Verify Site - the Fixed Asset ID input accepts at most 50 characters |
| TC-DEVSET-319 | Verify Site - generated Move name A reflects the populated Fixed Asset ID |
| TC-DEVSET-320 | Verify Site - generated Move name B reflects the blank Fixed Asset ID |
| TC-DEVSET-321 | Verify Site - Target Name and Fixed Asset ID naming parts combine during Move |
| TC-DEVSET-323 | Verify Site - an Archived device with an ID displays it in list and disabled details |
| TC-DEVSET-324 | Verify Site - a Device Log entry can be archived and restored in both Require states |
| TC-DEVSET-325 | Verify Site - Devices list displays Fixed Asset ID and Target columns |
| TC-DEVSET-326 | Verify Site - CSV export retains populated and blank Fixed Asset IDs |
| TC-DEVSET-327 | Verify Site - a restricted user is prevented from moving a device |
| TC-DEVSET-333 | Verify Subsite - Tracker cannot advance while Model is empty even with Fixed Asset ID present |
| TC-DEVSET-336 | Verify Subsite - RTMP Camera requires Serial Number before Next is enabled |
| TC-DEVSET-338 | Verify Subsite - IP Camera Credentials requires the URL field |
| TC-DEVSET-339 | Verify Subsite - RTMPS Camera requires Serial Number |
| TC-DEVSET-340 | Verify Subsite - RTMPS Credentials generates a read-only URL without manual entry |
| TC-DEVSET-341 | Verify Subsite - Fixed Asset ID accepts 1 character when Require is On |
| TC-DEVSET-342 | Verify Subsite - a Fixed Asset ID of exactly 50 characters is accepted |
| TC-DEVSET-343 | Verify Subsite - Fixed Asset ID input truncates values longer than 50 characters |
| TC-DEVSET-344 | Verify Subsite - creating a Smartwatch permits an existing Fixed Asset ID value |
| TC-DEVSET-348 | Verify Subsite - Unicode and special characters in Fixed Asset ID persist exactly |
| TC-DEVSET-351 | Verify Subsite - editing an Active device permits a Fixed Asset ID already used by another Active device |
| TC-DEVSET-352 | Verify Subsite - Archived device identifiers are read-only in Device Details |
| TC-DEVSET-353 | Verify Subsite - Devices list includes Fixed Asset ID and Target Singular when Targets is On |
| TC-DEVSET-354 | Verify Subsite - Devices list hides target-related columns when Targets is Off |
| TC-DEVSET-355 | Verify Subsite - CSV device export preserves visible Fixed Asset ID values |
| TC-DEVSET-356 | Verify Subsite - Excel Devices export includes its documented metadata and table |
| TC-DEVSET-357 | Verify Subsite - JSON Devices export includes the Fixed Asset ID key and value |
| TC-DEVSET-358 | Verify Subsite - the Device Type wording of Smartwatch rows in the Devices CSV export |
| TC-DEVSET-363 | Verify Subsite - Move cannot save an unassigned destination project |
| TC-DEVSET-364 | Verify Subsite - Archive confirmation keyword is case-sensitive in the Move dialog |
| TC-DEVSET-365 | Verify Subsite - Move with Archive rejects a Device Name already used by another Active device |
| TC-DEVSET-367 | Verify Subsite - a single moved device takes the configured default destination name |
| TC-DEVSET-375 | Verify Subsite - bulk Move does not show a per-device Device Name input |
| TC-DEVSET-376 | Verify Subsite - bulk Move preserves original names when Rename Device When Moved is On |
| TC-DEVSET-377 | Verify Subsite - bulk Move clears Target Singular to None when the destination project has no Target |
| TC-DEVSET-378 | Verify Subsite - Move Target Singular choices depend on the destination project |
| TC-DEVSET-379 | Verify Subsite - Archive Name uses the workspace Date Format |
| TC-DEVSET-380 | Verify Subsite - destination Device Name equal to the current source name is allowed during archival Move |
| TC-DEVSET-381 | Verify Subsite - Move Device Name uses Fixed Asset ID when Naming Convention includes it |
| TC-DEVSET-384 | Verify Subsite - Target and Fixed Asset ID device columns return after Targets is re-enabled |
| TC-DEVSET-386 | Verify Subsite - Archived device row actions exclude active-only operations |
| TC-DEVSET-387 | Verify Subsite - Archived device does not offer Restore in its detail actions |
| TC-DEVSET-388 | Verify Subsite - Delete dialog names the targeted Archived device and project before confirmation |
| TC-DEVSET-389 | Verify Subsite - Merge picker offers Active destination devices |
| TC-DEVSET-390 | Verify Subsite - Merge transfers test-device Logs and Collects to the selected Active device |
| TC-DEVSET-391 | Verify Subsite - Merge leaves its source device present without historical data |
| TC-DEVSET-392 | Verify Subsite - deleting a Plus Smartwatch changes its status to Deleted and appends the deletion date |
| TC-DEVSET-393 | Verify Subsite - Smart Search finds a visited device by its visible name |
| TC-DEVSET-394 | Verify Subsite - Smart Search returns no results for a query containing only a Fixed Asset ID |
| TC-DEVSET-395 | Verify Subsite - Plus Archive and New Copy archives the original and creates a new Active device |
| TC-DEVSET-396 | Verify Subsite - the list outcome when a synthetic Camera is deleted |
| TC-DEVSET-397 | Verify Subsite - the encoding and column layout of the Devices CSV export |
| TC-DEVSET-398 | Verify Subsite - the Devices list search box returns no results for a Fixed Asset ID value |
| TC-DEVSET-399 | Verify Subsite - the Devices list search box finds a device by name and shows its Fixed Asset ID |
| TC-DEVSET-400 | Verify Subsite - the Devices list search box placeholder names the searchable fields |
| TC-DEVSET-401 | Verify Subsite - the column chooser lists Fixed Asset ID and Target Singular as selectable columns |
| TC-DEVSET-402 | Verify Subsite - unticking Fixed Asset ID in the column chooser hides only that column and ticking it restores it |
| TC-DEVSET-403 | Verify Subsite - the hidden Fixed Asset ID column choice survives a page reload |
| TC-DEVSET-404 | Verify Subsite - sorting the Fixed Asset ID column toggles ascending and descending and sorts one column at a time |
| TC-DEVSET-405 | Verify Subsite - Fixed Asset ID sorting ignores letter case |
| TC-DEVSET-406 | Verify Subsite - the Devices Filters panel offers no Fixed Asset ID group |
| TC-DEVSET-407 | Verify Subsite - the device-type cards can be selected together and All Devices returns to a single selection |
| TC-DEVSET-408 | Verify Subsite - the Filters panel adds the Tracker Models group only on the All Devices and Trackers cards |
| TC-DEVSET-409 | Verify Subsite - Move with Archive rejects the name of an Active device that is not in the loaded Devices list |
| TC-DEVSET-410 | Verify Subsite - OK in the column chooser saves the column choice to the user's server-side settings |
| TC-DEVSET-411 | Verify Subsite - a user whose role has Device Actions Move = No cannot move a device |
| TC-DEVSET-415 | Verify Subsite - deleting an Archived Smartphone shows Deleted |
| TC-DEVSET-430 | Verify Subsite - the Fixed Asset ID input accepts at most 50 characters |
| TC-DEVSET-436 | Verify Subsite - generated Move name A reflects the populated Fixed Asset ID |
| TC-DEVSET-437 | Verify Subsite - generated Move name B reflects the blank Fixed Asset ID |
| TC-DEVSET-438 | Verify Subsite - Target Name and Fixed Asset ID naming parts combine during Move |
| TC-DEVSET-440 | Verify Subsite - an Archived device with an ID displays it in list and disabled details |
| TC-DEVSET-441 | Verify Subsite - a Device Log entry can be archived and restored in both Require states |
| TC-DEVSET-442 | Verify Subsite - Devices list displays Fixed Asset ID and Target columns |
| TC-DEVSET-443 | Verify Subsite - CSV export retains populated and blank Fixed Asset IDs |
| TC-DEVSET-444 | Verify Subsite - a restricted user is prevented from moving a device |
| TC-DEVSET-450 | Verify Team - Tracker cannot advance while Model is empty even with Fixed Asset ID present |
| TC-DEVSET-453 | Verify Team - RTMP Camera requires Serial Number before Next is enabled |
| TC-DEVSET-455 | Verify Team - IP Camera Credentials requires the URL field |
| TC-DEVSET-456 | Verify Team - RTMPS Camera requires Serial Number |
| TC-DEVSET-457 | Verify Team - RTMPS Credentials generates a read-only URL without manual entry |
| TC-DEVSET-458 | Verify Team - Fixed Asset ID accepts 1 character when Require is On |
| TC-DEVSET-459 | Verify Team - a Fixed Asset ID of exactly 50 characters is accepted |
| TC-DEVSET-460 | Verify Team - Fixed Asset ID input truncates values longer than 50 characters |
| TC-DEVSET-461 | Verify Team - creating a Smartwatch permits an existing Fixed Asset ID value |
| TC-DEVSET-465 | Verify Team - Unicode and special characters in Fixed Asset ID persist exactly |
| TC-DEVSET-468 | Verify Team - editing an Active device permits a Fixed Asset ID already used by another Active device |
| TC-DEVSET-469 | Verify Team - Archived device identifiers are read-only in Device Details |
| TC-DEVSET-470 | Verify Team - Devices list includes Fixed Asset ID and Target Singular when Targets is On |
| TC-DEVSET-471 | Verify Team - Devices list hides target-related columns when Targets is Off |
| TC-DEVSET-472 | Verify Team - CSV device export preserves visible Fixed Asset ID values |
| TC-DEVSET-473 | Verify Team - Excel Devices export includes its documented metadata and table |
| TC-DEVSET-474 | Verify Team - JSON Devices export includes the Fixed Asset ID key and value |
| TC-DEVSET-475 | Verify Team - the Device Type wording of Smartwatch rows in the Devices CSV export |
| TC-DEVSET-480 | Verify Team - Move cannot save an unassigned destination project |
| TC-DEVSET-481 | Verify Team - Archive confirmation keyword is case-sensitive in the Move dialog |
| TC-DEVSET-482 | Verify Team - Move with Archive rejects a Device Name already used by another Active device |
| TC-DEVSET-484 | Verify Team - a single moved device takes the configured default destination name |
| TC-DEVSET-492 | Verify Team - bulk Move does not show a per-device Device Name input |
| TC-DEVSET-493 | Verify Team - bulk Move preserves original names when Rename Device When Moved is On |
| TC-DEVSET-494 | Verify Team - bulk Move clears Target Singular to None when the destination project has no Target |
| TC-DEVSET-495 | Verify Team - Move Target Singular choices depend on the destination project |
| TC-DEVSET-496 | Verify Team - Archive Name uses the workspace Date Format |
| TC-DEVSET-497 | Verify Team - destination Device Name equal to the current source name is allowed during archival Move |
| TC-DEVSET-498 | Verify Team - Move Device Name uses Fixed Asset ID when Naming Convention includes it |
| TC-DEVSET-501 | Verify Team - Target and Fixed Asset ID device columns return after Targets is re-enabled |
| TC-DEVSET-503 | Verify Team - Archived device row actions exclude active-only operations |
| TC-DEVSET-504 | Verify Team - Archived device does not offer Restore in its detail actions |
| TC-DEVSET-505 | Verify Team - Delete dialog names the targeted Archived device and project before confirmation |
| TC-DEVSET-506 | Verify Team - Merge picker offers Active destination devices |
| TC-DEVSET-507 | Verify Team - Merge transfers test-device Logs and Collects to the selected Active device |
| TC-DEVSET-508 | Verify Team - Merge leaves its source device present without historical data |
| TC-DEVSET-509 | Verify Team - deleting a Plus Smartwatch changes its status to Deleted and appends the deletion date |
| TC-DEVSET-510 | Verify Team - Smart Search finds a visited device by its visible name |
| TC-DEVSET-511 | Verify Team - Smart Search returns no results for a query containing only a Fixed Asset ID |
| TC-DEVSET-512 | Verify Team - Plus Archive and New Copy archives the original and creates a new Active device |
| TC-DEVSET-513 | Verify Team - the list outcome when a synthetic Camera is deleted |
| TC-DEVSET-514 | Verify Team - the encoding and column layout of the Devices CSV export |
| TC-DEVSET-515 | Verify Team - the Devices list search box returns no results for a Fixed Asset ID value |
| TC-DEVSET-516 | Verify Team - the Devices list search box finds a device by name and shows its Fixed Asset ID |
| TC-DEVSET-517 | Verify Team - the Devices list search box placeholder names the searchable fields |
| TC-DEVSET-518 | Verify Team - the column chooser lists Fixed Asset ID and Target Singular as selectable columns |
| TC-DEVSET-519 | Verify Team - unticking Fixed Asset ID in the column chooser hides only that column and ticking it restores it |
| TC-DEVSET-520 | Verify Team - the hidden Fixed Asset ID column choice survives a page reload |
| TC-DEVSET-521 | Verify Team - sorting the Fixed Asset ID column toggles ascending and descending and sorts one column at a time |
| TC-DEVSET-522 | Verify Team - Fixed Asset ID sorting ignores letter case |
| TC-DEVSET-523 | Verify Team - the Devices Filters panel offers no Fixed Asset ID group |
| TC-DEVSET-524 | Verify Team - the device-type cards can be selected together and All Devices returns to a single selection |
| TC-DEVSET-525 | Verify Team - the Filters panel adds the Tracker Models group only on the All Devices and Trackers cards |
| TC-DEVSET-526 | Verify Team - Move with Archive rejects the name of an Active device that is not in the loaded Devices list |
| TC-DEVSET-527 | Verify Team - OK in the column chooser saves the column choice to the user's server-side settings |
| TC-DEVSET-528 | Verify Team - a user whose role has Device Actions Move = No cannot move a device |
| TC-DEVSET-532 | Verify Team - deleting an Archived Smartphone shows Deleted |
| TC-DEVSET-547 | Verify Team - the Fixed Asset ID input accepts at most 50 characters |
| TC-DEVSET-553 | Verify Team - generated Move name A reflects the populated Fixed Asset ID |
| TC-DEVSET-554 | Verify Team - generated Move name B reflects the blank Fixed Asset ID |
| TC-DEVSET-555 | Verify Team - Target Name and Fixed Asset ID naming parts combine during Move |
| TC-DEVSET-557 | Verify Team - an Archived device with an ID displays it in list and disabled details |
| TC-DEVSET-558 | Verify Team - a Device Log entry can be archived and restored in both Require states |
| TC-DEVSET-559 | Verify Team - Devices list displays Fixed Asset ID and Target columns |
| TC-DEVSET-560 | Verify Team - CSV export retains populated and blank Fixed Asset IDs |
| TC-DEVSET-561 | Verify Team - a restricted user is prevented from moving a device |
| TC-DEVSET-567 | Verify Project - Tracker cannot advance while Model is empty even with Fixed Asset ID present |
| TC-DEVSET-570 | Verify Project - RTMP Camera requires Serial Number before Next is enabled |
| TC-DEVSET-572 | Verify Project - IP Camera Credentials requires the URL field |
| TC-DEVSET-573 | Verify Project - RTMPS Camera requires Serial Number |
| TC-DEVSET-574 | Verify Project - RTMPS Credentials generates a read-only URL without manual entry |
| TC-DEVSET-575 | Verify Project - Fixed Asset ID accepts 1 character when Require is On |
| TC-DEVSET-576 | Verify Project - a Fixed Asset ID of exactly 50 characters is accepted |
| TC-DEVSET-577 | Verify Project - Fixed Asset ID input truncates values longer than 50 characters |
| TC-DEVSET-578 | Verify Project - creating a Smartwatch permits an existing Fixed Asset ID value |
| TC-DEVSET-582 | Verify Project - Unicode and special characters in Fixed Asset ID persist exactly |
| TC-DEVSET-585 | Verify Project - editing an Active device permits a Fixed Asset ID already used by another Active device |
| TC-DEVSET-586 | Verify Project - Archived device identifiers are read-only in Device Details |
| TC-DEVSET-587 | Verify Project - Devices list includes Fixed Asset ID and Target Singular when Targets is On |
| TC-DEVSET-588 | Verify Project - Devices list hides target-related columns when Targets is Off |
| TC-DEVSET-589 | Verify Project - CSV device export preserves visible Fixed Asset ID values |
| TC-DEVSET-590 | Verify Project - Excel Devices export includes its documented metadata and table |
| TC-DEVSET-591 | Verify Project - JSON Devices export includes the Fixed Asset ID key and value |
| TC-DEVSET-592 | Verify Project - the Device Type wording of Smartwatch rows in the Devices CSV export |
| TC-DEVSET-597 | Verify Project - Move cannot save an unassigned destination project |
| TC-DEVSET-598 | Verify Project - Archive confirmation keyword is case-sensitive in the Move dialog |
| TC-DEVSET-599 | Verify Project - Move with Archive rejects a Device Name already used by another Active device |
| TC-DEVSET-601 | Verify Project - a single moved device takes the configured default destination name |
| TC-DEVSET-609 | Verify Project - bulk Move does not show a per-device Device Name input |
| TC-DEVSET-610 | Verify Project - bulk Move preserves original names when Rename Device When Moved is On |
| TC-DEVSET-611 | Verify Project - bulk Move clears Target Singular to None when the destination project has no Target |
| TC-DEVSET-612 | Verify Project - Move Target Singular choices depend on the destination project |
| TC-DEVSET-613 | Verify Project - Archive Name uses the workspace Date Format |
| TC-DEVSET-614 | Verify Project - destination Device Name equal to the current source name is allowed during archival Move |
| TC-DEVSET-615 | Verify Project - Move Device Name uses Fixed Asset ID when Naming Convention includes it |
| TC-DEVSET-618 | Verify Project - Target and Fixed Asset ID device columns return after Targets is re-enabled |
| TC-DEVSET-620 | Verify Project - Archived device row actions exclude active-only operations |
| TC-DEVSET-621 | Verify Project - Archived device does not offer Restore in its detail actions |
| TC-DEVSET-622 | Verify Project - Delete dialog names the targeted Archived device and project before confirmation |
| TC-DEVSET-623 | Verify Project - Merge picker offers Active destination devices |
| TC-DEVSET-624 | Verify Project - Merge transfers test-device Logs and Collects to the selected Active device |
| TC-DEVSET-625 | Verify Project - Merge leaves its source device present without historical data |
| TC-DEVSET-626 | Verify Project - deleting a Plus Smartwatch changes its status to Deleted and appends the deletion date |
| TC-DEVSET-627 | Verify Project - Smart Search finds a visited device by its visible name |
| TC-DEVSET-628 | Verify Project - Smart Search returns no results for a query containing only a Fixed Asset ID |
| TC-DEVSET-629 | Verify Project - Plus Archive and New Copy archives the original and creates a new Active device |
| TC-DEVSET-630 | Verify Project - the list outcome when a synthetic Camera is deleted |
| TC-DEVSET-631 | Verify Project - the encoding and column layout of the Devices CSV export |
| TC-DEVSET-632 | Verify Project - the Devices list search box returns no results for a Fixed Asset ID value |
| TC-DEVSET-633 | Verify Project - the Devices list search box finds a device by name and shows its Fixed Asset ID |
| TC-DEVSET-634 | Verify Project - the Devices list search box placeholder names the searchable fields |
| TC-DEVSET-635 | Verify Project - the column chooser lists Fixed Asset ID and Target Singular as selectable columns |
| TC-DEVSET-636 | Verify Project - unticking Fixed Asset ID in the column chooser hides only that column and ticking it restores it |
| TC-DEVSET-637 | Verify Project - the hidden Fixed Asset ID column choice survives a page reload |
| TC-DEVSET-638 | Verify Project - sorting the Fixed Asset ID column toggles ascending and descending and sorts one column at a time |
| TC-DEVSET-639 | Verify Project - Fixed Asset ID sorting ignores letter case |
| TC-DEVSET-640 | Verify Project - the Devices Filters panel offers no Fixed Asset ID group |
| TC-DEVSET-641 | Verify Project - the device-type cards can be selected together and All Devices returns to a single selection |
| TC-DEVSET-642 | Verify Project - the Filters panel adds the Tracker Models group only on the All Devices and Trackers cards |
| TC-DEVSET-643 | Verify Project - Move with Archive rejects the name of an Active device that is not in the loaded Devices list |
| TC-DEVSET-644 | Verify Project - OK in the column chooser saves the column choice to the user's server-side settings |
| TC-DEVSET-645 | Verify Project - a user whose role has Device Actions Move = No cannot move a device |
| TC-DEVSET-649 | Verify Project - deleting an Archived Smartphone shows Deleted |
| TC-DEVSET-664 | Verify Project - the Fixed Asset ID input accepts at most 50 characters |
| TC-DEVSET-670 | Verify Project - generated Move name A reflects the populated Fixed Asset ID |
| TC-DEVSET-671 | Verify Project - generated Move name B reflects the blank Fixed Asset ID |
| TC-DEVSET-672 | Verify Project - Target Name and Fixed Asset ID naming parts combine during Move |
| TC-DEVSET-674 | Verify Project - an Archived device with an ID displays it in list and disabled details |
| TC-DEVSET-675 | Verify Project - a Device Log entry can be archived and restored in both Require states |
| TC-DEVSET-676 | Verify Project - Devices list displays Fixed Asset ID and Target columns |
| TC-DEVSET-677 | Verify Project - CSV export retains populated and blank Fixed Asset IDs |
| TC-DEVSET-678 | Verify Project - a restricted user is prevented from moving a device |
| TC-DEVSET-679 | Verify Manage Devices Export visibility with a selected device |
| TC-DEVSET-680 | Verify Site Devices Export visibility with a selected device |
| TC-DEVSET-681 | Verify Subsite Devices Export visibility with a selected device |
| TC-DEVSET-682 | Verify Team Devices Export visibility with a selected device |
| TC-DEVSET-683 | Verify Project Devices Export visibility with a selected device |
| TC-DEVSET-684 | Verify Manage Move name persists after reload with Target None |
| TC-DEVSET-685 | Verify Site Move name persists after reload with Target None |
| TC-DEVSET-686 | Verify Subsite Move name persists after reload with Target None |
| TC-DEVSET-687 | Verify Team Move name persists after reload with Target None |
| TC-DEVSET-688 | Verify Project Move name persists after reload with Target None |
| TC-DEVSET-689 | Verify Manage Move name persists after reload with Target Alpha |
| TC-DEVSET-690 | Verify Site Move name persists after reload with Target Alpha |
| TC-DEVSET-691 | Verify Subsite Move name persists after reload with Target Alpha |
| TC-DEVSET-692 | Verify Team Move name persists after reload with Target Alpha |
| TC-DEVSET-693 | Verify Project Move name persists after reload with Target Alpha |
| TC-DEVSET-695 | Verify Manage Devices Export returns after the selected device is cleared |
| TC-DEVSET-696 | Verify Site Devices Export returns after the selected device is cleared |
| TC-DEVSET-697 | Verify Subsite Devices Export returns after the selected device is cleared |
| TC-DEVSET-698 | Verify Team Devices Export returns after the selected device is cleared |
| TC-DEVSET-699 | Verify Project Devices Export returns after the selected device is cleared |
