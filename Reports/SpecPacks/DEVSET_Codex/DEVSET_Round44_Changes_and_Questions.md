# DEVSET Round 44 — revision and open questions

Baseline: Devices_Settings_Test_Cases_Round43_Maps.xlsx. Revision: Devices_Settings_Test_Cases_Round44_Maps.xlsx. Scope: TC-DEVSET-757–828 only. Sources: Devices_Settings_SpecPack.md P-R47–P-R51 and CLAR-DEVSET-R49; DEVSET_Round43_Review_20261202.md. Historical probe build 5.0.0.1250. No UI probe or test was performed during this revision.

- RV43-01: 48 archive cases now compare the source Archived and destination Active Fixed Asset IDs against the exact recorded pre-Move value; preserve archive-baseline/identity safeguards. P-R49 observed this for Camera; CLAR-DEVSET-R49 extends the expected to other types.
- RV43-02: 18 Camera cases explicitly stop before Move pending Q-R40-01 rather than assuming the smartphone Overview route. Main Map Camera Access is cited as an observation, not asserted as the route on the six screens.
- RV43-03: all 72 cases retain setup pending and the stop condition for missing fixture, location, authorization or recovery. No fixture, settings authorization, owner approval or retention plan was created or verified.
- RV43-04: 24 On/archive cases inspect the selection before changing it and assert Archive initially selected; P-R50/P-R51 observed Smartphone and user-directed extension is identified as not executed.
- RV43-05: marker search adds a Quick Filter fallback and records/restores original selections if used. Live Map cases for non-Smartphone types describe the new tab as a Smartphone observation, not a confirmed behavior for every type.

Open questions:
- Q-R40-01: Confirm each Camera surface's actual path from marker to source project Move control. 18 cases are Need Verification; the other non-Smartphone routes remain user-directed expectations rather than individually probed observations.
- Q-R40-02: Assign a QA owner and prepare authorized map-visible fixtures, distinct usable projects, a safe location/telemetry mechanism and an approved cleanup or archive-retention plan for all 72 cases. No execution readiness claimed.
- Q-R40-03: For 48 archive cases, confirm the new Archived record can be uniquely associated to the fixture against the baseline; otherwise mark that assertion NOT TESTED.

All 457 IDs retained; 72 cases revised, none added or retired. 15 Critical, 422 High, 19 Medium, 1 Low; 437 planned smoke; 18 Need Verification. All 72 scoped cases remain Not Run and setup pending; execution-ready smoke count for the other 385 cases was not evaluated. Structure validator: 39/39 PASS. No product or ADO data changed. Audit-log coverage is outside this six-map branch revision and is not claimed as complete.
