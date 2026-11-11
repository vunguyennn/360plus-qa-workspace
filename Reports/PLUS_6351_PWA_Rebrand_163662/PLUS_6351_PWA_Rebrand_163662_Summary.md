# Task 163662 / PLUS-6351 - PWA re-brand name acceptance

**Recommendation:** INCONCLUSIVE for closure. All Chrome criteria PASS; Edge install and refresh of an already-installed app are NOT TESTED. READY once the user confirms those two or accepts them as out of scope.

- Build: 5.0.0.1115 (Avatar > About, 2026-11-10)
- Workspace: Vu Workspace AFP 123 (https://vuafp.360awareqa.com/), Portal https://portal.360awareqa.com/
- Account: ntranhoang.vu@gmail.com, browser Chrome on Windows 11
- Requirement: Tim Do and Logan Herrera comments - installed app name = Configuration > Branding > Product Name; icon = Custom Favicon
- Related active bugs: none found

## Results (12 cases)
PASS 8, FAIL 0, NEEDS CLARIFICATION 2, NOT TESTED 2

| TC | Scenario | Status |
|---|---|---|
| TC-01 | Manifest name = Product Name | PASS |
| TC-02 | Icon from Favicon, not Splash | PASS |
| TC-03 | 192/512 any and maskable | PASS |
| TC-04 | Change Product Name updates manifest and title | PASS |
| TC-05 | Change Favicon updates all icons | PASS |
| TC-06 | Blank name (server returns 400) | NEEDS CLARIFICATION |
| TC-07 | Installable | PASS |
| TC-08 | Install dialog shows 360° Plus and test icon (user) | PASS |
| TC-09 | Desktop shortcut name and icon (user) | PASS |
| TC-10 | Installed app refreshes after rebrand | NOT TESTED |
| TC-11 | Edge install | NOT TESTED |
| TC-12 | Icon sharpness (128 favicon upscaled to 512) | NEEDS CLARIFICATION |

## Test data
Product Name and Favicon were changed and restored (verified). The PWA installed by the user is still on the PC.

