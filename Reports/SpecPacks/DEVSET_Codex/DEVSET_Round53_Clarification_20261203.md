# Device Settings — Round 53 clarification

Baseline: Devices_Settings_Test_Cases_Round52_Renumbered.xlsx. Revision: Devices_Settings_Test_Cases_Round53_Clarified.xlsx.

## CLAR-DEVSET-R53-20261203 — Q-R45-01, four spaces and three device types

QA lead clarification, 2026-12-03 (original Vietnamese):

> Về câu 1, cả 4 vị trí Site, Subsite, Team và Project đều có thể mở Device Details và sửa Fixed Asset ID cho Camera, Smartwatch và Tracker.

The QA lead confirms the Device Details edit route and Fixed Asset ID field for Camera, Smartwatch and Tracker in Site, Subsite, Team and Project. This answers that part of Q-R45-01. The clarification does not confirm Manage or Smartphone routes, camera stream subtypes, prepared fixtures, permissions or cleanup, and it is not a test execution.

Updated 44 existing cases, preserving IDs and results: 458–481; 511, 515, 517, 519, 523, 525, 527, 531, 533, 535, 539, 541; and 554–561. The first 36 have the route clarification resolved; the final eight retain Need Verification for Q-R45-02 (camera stream-specific route and inputs). Safety stop conditions and setup-pending requirements remain.

Other questions, including stream inputs and map fixture/recovery, remain open. Existing execution results in 510 and 512 remain unchanged. No UI test was run and no product data was changed in this revision.
