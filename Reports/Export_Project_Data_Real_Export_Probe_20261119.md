# Export Project Data: real export probe, 2026-11-19 (build 5.0.0.1172)

Story 160235, suite TC-EPD (`Reports\SpecPacks\EPD_Claude\`). Authorized by the QA lead in chat ("làm bước 1 và bước 2 luôn": export one small package, then the bug-to-case map). Environment https://qaweb360plus.360awareqa.com/, signed-in QA account, no recipient, nothing sent.

## What was done
- Project "00 Vu Route 2" (id 20086): 2 Notes (AI_QA_TEST_NSR_NoteA, NoteB), 1 Info alert, no Action alert, no rules.
- Run 1: sections Alerts + Notes + Project Details, CSV, no Reference Template. Preview showed a Warning; Export clicked. Package downloaded from Activity: `2026_11_18T22_16_02_<signed-in user name>_Project.zip`, 2.6 KB, source Activity feed of the QA workspace. Moved to a scratch folder, extracted, read, deleted afterwards.
- Run 2 (repeat to confirm the delivery behaviour): Project Details only, CSV, from the Overview page. Preview showed "Ready to export / No issues detected."; the package stayed in Activity and was NOT downloaded.
- Read-only: Settings > Customize > Exports & Downloads (toggle "Hash & Password Protect files on export and download" is Off). Nothing changed.

## Results
| Check | Result | Evidence |
|---|---|---|
| Entry icon on Notes and Overview pages | PASS | icon "Export Project Singular Feg Data" present |
| Modal Configure/Formats/Preview, sections list, counter "3 of 11" | PASS | as in probe 2A |
| Delivery with hash setting Off (TC-EPD-060) | FAIL (candidate regression of Closed bug 161747) | twice: blue "Processing Download", green "Download available in activity feed", Activity item "Download available"; no browser download |
| ZIP name pattern (TC-EPD-098) | observed | local time in the name, exportedAtUtc in UTC |
| Package structure (TC-EPD-099) | PASS vs observed | manifest.json, manifest.xml, Alerts/InfoAlerts, Alerts/ActionAlerts, Notes, Project; 4 CSV |
| manifest.json keys (TC-EPD-100) and counts (TC-EPD-101) | PASS | counts 1, 0, 2, 1 equal CSV rows; security flags false match the setting Off |
| manifest.xml (TC-EPD-102) | observed | Metadata with CreatedDate 11182026, 5 SourceFileName, HashingEnabled False, PasswordProtected False |
| CSV encoding (TC-EPD-103) | observed | UTF-8 BOM, all fields quoted |
| Project Details.csv, Notes.csv, Info Alert List.csv, Action Alert List.csv (TC-EPD-104 to 107) | PASS vs observed | custom names in the Project Details header; alert date with UTC offset; Action list header only |
| Date cells without leading space (TC-EPD-108) | NEEDS CLARIFICATION (Q-016) | " 2026-11-04", " 2026-11-18" |
| Preview Ready for Project Details only (TC-EPD-109) | PASS | banner text |
| Preview Warning with one alert type empty (TC-EPD-110) | NEEDS CLARIFICATION (Q-017) | Warning names Alerts although Info Alert List has 1 row |
| Hash-On shape, password protection, large export, other sections (Devices, Files, Collects, Targets, Warrants, Members, Map Elements, Reports) | NOT TESTED | needs the setting On, a larger project or role/workspace setup |

## Findings
1. Candidate regression of 161747: with the hash and password setting Off, Export Project Data still uses the Activity flow (both runs). Settings_Dependency_Map and R17 expect a direct download. Not filed; a failed Closed fix is reported on the original bug only if the QA lead asks (rule azure-devops-bugs).
2. R21 lowercase folder names differ from the build (Title Case): Q-018. Seven existing cases (066, 073, 076 edited; the others annotated) assume lowercase.
3. Leading space in date cells (Q-016), Preview Warning wording (Q-017).
4. Spec Pack Q3 answered for Hash Off: manifest keys and the ZIP name pattern.

## Data touched
No records created in this run. Package 1 downloaded and deleted; package 2 remains in Activity (not downloaded). Build 5.0.0.1172 unchanged during the run. The exported CSV contain the QA user's email in alert recipients and Note B text: not copied into any file here.
