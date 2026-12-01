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
