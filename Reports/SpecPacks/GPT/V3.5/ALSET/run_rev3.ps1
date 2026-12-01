$d = 'F:\Claude\Reports\SpecPacks\GPT\V3.5\ALSET'
$t = 'F:\Claude\knowledge\tools'
& bash "$d\gen_rev3.sh"
& powershell -NoProfile -File "$t\revise_tc_xlsx.ps1" -In "$d\Alerts_Settings_Test_Cases_TC-ALSET_Rev2_Final2.xlsx" -Out "$d\_rev3_mid.xlsx" -Rev "$d\ALSET_Rev3_revisions.txt"
& powershell -NoProfile -File "$t\build_tc_xlsx.ps1" -Src "$d\ALSET_Rev3_cases_src.txt" -Out "$d\_rev3_addon.xlsx"
& powershell -NoProfile -File "$t\merge_tc_xlsx.ps1" -Base "$d\_rev3_mid.xlsx" -Add "$d\_rev3_addon.xlsx" -Out "$d\Alerts_Settings_Test_Cases_TC-ALSET_Rev3.xlsx"
Remove-Item "$d\_rev3_mid.xlsx", "$d\_rev3_addon.xlsx" -ErrorAction SilentlyContinue
& powershell -NoProfile -File "$t\check_tc_xlsx.ps1" -Path "$d\Alerts_Settings_Test_Cases_TC-ALSET_Rev3.xlsx"
