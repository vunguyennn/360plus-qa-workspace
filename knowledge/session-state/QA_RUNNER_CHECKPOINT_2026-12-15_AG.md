# QA Runner checkpoint AG (2026-12-15)

Continues AF with one Codex and two requested AGY slots. Connected Chrome discovery returned two local extension profiles. The available QA application tabs showed the sign-in page. No fresh About build or viewport was recorded. No UI probe, tab mutation, P2, production change, or QA data change occurred.

## Agent status

- Codex a1 completed offline via the in-session fallback used in AF. Confirmed `Test Cases/Improved_Navigation_Automation_Test_Cases.xlsx` exists and checked the existing hints against the inventory and source. All five remain NOT TESTED live.
- AGY Hydrogen completed the offline fixture and initial state matrix using the original launcher. Exit 0 and output reviewed at `F:/Claude_agy_work/runner-ag-hydrogen/run.log`. All five cases need two exact, accessible fixtures, clear Created and Layout filters, and no selected rows. The source labels the fixtures To be prepared. Presence is unverified.
- AGY Neon was blocked before launch by managed approval review because the brief would share internal QA material with an external model. No Neon run log. The coordinator extracted the five expected reversals locally from the Markdown test cases.

## Improved Navigation live checks

Sign in to QA in the Chrome profile with the QA Runner, read Avatar > About, maximize and record viewport, preserve any existing Runner draft, then import the Improved Navigation workbook in Runner.

| Step | Expected Runner verification |
|---|---|
| 012/3 | From Home, target the visible Manage dropdown. A genuine click advances to the manual fourth step. Exclude the rail Expand fallback from this assertion. |
| 019/3 | From Home with Reports submenu open, target History and verify the History route. |
| 024/3 | From Home, target Projects within Manage > Spaces and verify the Manage Projects route. |
| 025/3 | Open an accessible project and its Devices page manually. Verify the overlay picks the active Devices link for that project and a click keeps the same route. |
| 033/5 | From Settings > Templates, verify the Device Configs target and its click outcome. |

Record the overlay/target geometry, hit location and observed action. The final step can stay displayed for 019/3, 024/3, 025/3 and 033/5. These existing hints contribute zero new P1 observations.

## All Dashboard Non-Interactive P1

Use `Test Cases/All_Dashboard_Non_Interactive_Test_Cases_V3_5.xlsx` for Runner import and its Markdown companion for fixture prerequisites. All five step 5 checks are NOT TESTED live. Step 3 Search and step 4 establishing ascending state require manual handling. Step 5 clicks the one header again and expects the descending indicator and reversal.

| Case step | Header | Fixture search prefix | Expected ascending to descending suffix order |
|---|---|---|---|
| 041/5 | Name | QA-AD-R038-Sort-Name- | A, Z to Z, A |
| 042/5 | Description | QA-AD-R039-Sort-Description- | A, Z to Z, A |
| 043/5 | Layout | QA-AD-R040-Sort-Layout- | A, Z to Z, A |
| 044/5 | Access | QA-AD-R041-Sort-Access- | Z, A to A, Z |
| 045/5 | Tags | QA-AD-R042-Sort-Tags- | A, Z to Z, A |

After sign-in and build verification, continue at Dashboards > All. Check fixture values and exact match counts before observing behavior. Leave dependent behavior NOT TESTED if an existing permitted fixture is absent. Record, restore, and re-read touched Search, filters and sort state. Promote P2 only after five eligible verified observations. AG added zero.
