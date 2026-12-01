# TC-PHONE Round 2 - Open Questions (added cases 037-055)

Baseline workbook: `Reports\SpecPacks\GPT\V3.5\PHONE\TC_PHONE_Test_Cases_Build_5_0_0_1246.xlsx` (36 cases, unchanged except the TC-PHONE-028 Note label).
New workbook: `Reports\SpecPacks\GPT\V3.5\PHONE\TC_PHONE_Test_Cases_Build_5_0_0_1246_Round2.xlsx` (55 cases). Source: `Reports\SpecPacks\PHONE_Claude\PHONE_cases_src.txt`.

Q-001..Q-011 are unchanged (see the QA lead's list). New or re-used in Round 2:

| Q | Question | Affected cases | State |
|---|---|---|---|
| Q-010 | Import Users with a number without a country code: apply Country Code Default, report an error, or keep +number? | TC-PHONE-050 (new; was "Not covered - S12") | OPEN (observed +900000003) |
| Q-011 | A +1 number saved under Canada reopens as United States: intended? Effect on SMS validation by country? | TC-PHONE-021 | OPEN (unchanged) |
| Q-012 | For dial codes shared by several countries other than +1 (+44, +61, +590), must a saved country be kept after reload? | TC-PHONE-046, 047, 048 | ANSWERED-OBS (probe 2026-12-01: Jersey, Christmas Island and Saint Martin were kept after reload; BA to confirm it is intended) |

Cases 037-045, 049, 051-055 are definite (Basis Observed in source, pack anchors B16-B28, S18, P24-P35); case 050 carries NEEDS CLARIFICATION; 046-048 were resolved by the probe of 2026-12-01.

## Round 3 additions (cases 056-075)

Workbook: `Reports\SpecPacks\GPT\V3.5\PHONE\TC_PHONE_Test_Cases_Build_5_0_0_1246_Round3.xlsx` (75 cases). Source: `PHONE_cases_src_r3.txt`.

| Q | Question | Affected cases | State |
|---|---|---|---|
| Q-013 | User Profile: changing only the Mobile country code disables Save, and the code is lost when saved with another change; Device Details saves a code-only change. Which behavior is intended? | TC-PHONE-058, 070 | OPEN |
| Q-014 | The warning "Invalid mobile number" appears for +44 7911123456 (User) and +44 2025550177 (Device) while Save stays enabled. What is the validation rule per country? (SMS pack) | TC-PHONE-061 | OPEN |
| Q-015 | Users search with "+1 2025550199" (space between code and number) shows "No results found" while "+12025550199" matches. Should the search ignore the space? | TC-PHONE-066 | OPEN |

Definite cases (Basis Observed in source): 056, 057, 059, 060, 062-065, 067-075. Cases 058, 061, 066 carry NEEDS CLARIFICATION.

## Round 4 additions (cases 076-084)

Workbook: `Reports\SpecPacks\GPT\V3.5\PHONE\TC_PHONE_Test_Cases_Build_5_0_0_1246_Round4.xlsx` (84 cases). Source: `PHONE_cases_src_r4.txt`. No new open question; all 9 new cases are definite (Basis Observed in source, pack anchors B41-B45, P52-P58). TC-PHONE-022 received a Note line with the observation that a created Tracker always has a Setup phone (the number is required at creation) and keeps it when the default changes (B41, B43).

## Round 5 additions (cases 085-090)

Workbook: `Reports\SpecPacks\GPT\V3.5\PHONE\TC_PHONE_Test_Cases_Build_5_0_0_1246_Round5.xlsx` (90 cases). Source: `PHONE_cases_src_r5.txt`. No new open question; all 6 new cases are definite (Basis Observed in source, pack anchors B46-B48, P59-P66). Round 5 also records that the second bundle scan (1391 chunks, queue empty) found no phone surface beyond the pack list, and that the SMS panel validation is "Warning" on QA (the cause of the "Invalid mobile number" warning, Q-014 stays open for the per-country rule).
