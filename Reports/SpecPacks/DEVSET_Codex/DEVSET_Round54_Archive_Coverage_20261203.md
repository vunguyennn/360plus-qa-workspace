# Device Settings — Round 54 Archive Move coverage

Baseline: Devices_Settings_Test_Cases_Round53_Clarified.xlsx. Output: Devices_Settings_Test_Cases_Round54_Archive.xlsx. IDs are retained and 55 cases are appended as TC-DEVSET-562–616.

## Clarification

CLAR-DEVSET-R54-20261203, QA lead: “Không có Bulk Move trực tiếp” on Main Map, Device Tracker and the six Dashboard/Project Map surfaces. Bulk Move coverage is consequently scoped to Manage, Site, Subsite, Team and Project Devices lists; it is not claimed for those Map or Device Tracker surfaces.

## Coverage

The 55 additions close the following matrix gaps for Camera, Smartphone, Smartwatch and Tracker, with Allow device move without archiving On and Off:

- 20 single Archive Move cases: Camera On/Off, Smartwatch Off and Tracker On/Off in each of Site, Subsite, Team and Project. Existing cases cover Smartphone On/Off and Smartwatch On in these spaces, and the four types in Manage.
- 35 bulk Archive Move cases: Camera Off and Smartphone, Smartwatch and Tracker On/Off at each of Manage, Site, Subsite, Team and Project. The existing Camera bulk On cases are 041, 148, 199, 250 and 301.
- Each added case specifies Save Move, reload, resulting source Archived and destination Active records, Fixed Asset ID comparison, switch restoration and a cleanup or retention plan. If a source archive cannot be uniquely associated with the fixture, the case marks that assertion NOT TESTED under Q-R40-03. It does not assume which record retains an ID.

This is authored scenario coverage, not proof of product support or execution readiness for every type/route. Cases require owned fixtures, permissions, a supported selection/action, destination, and recovery plan; stop as NOT TESTED if unavailable. Original single map/device tracker scenarios remain subject to their existing fixture and route limitations. Existing cases are preserved, including historical execution verdicts.

No UI test was executed, and no product data or shared settings were changed. Structural validation: 37/39; the two inherited failures C27 and C38 refer to the preserved execution verdicts on TC-DEVSET-510 and 512.
