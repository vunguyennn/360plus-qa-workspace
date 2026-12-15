# QA Runner checkpoint AE (2026-12-15)

Continues AD. Three in-session Codex helpers used the documented fallback for the external CLI package-identity fault. Both AGY tasks used the original agy-run.sh launcher on copies of AD.

## Results

- [done] Codex 1: Improved Navigation 012/3, 019/3, 024/3, 025/3 and 033/5 are NOT TESTED. The profile with Runner showed the QA sign-in page, and the signed-in dedicated QA profile had no Runner or catalog. Closed the two created tabs. No fresh test build or QA data changes.
- [done] Codex 2: Alert Center and Media Player focused tests passed 11/11. Stale No entries in Alert Center 016/1, 023/3 and 029/1 already have hints. Four Media Player header variants already target the direct header. Fewer than five eligible unhinted steps. Alert Center 001/4 is a conditional P1: observe the Alert step in New Rule on an eligible QA project and Cancel without entering prerequisites or saving.
- [done] Codex 3: Encryption Key focused tests passed 5/5. Only the ENCKEY workbook is registered and it has no Guided Steps sheet, so no packaged overrides. ENCKEY-002/3 and ENCKEY-015/7 still use the wrapper. The direct header is a candidate awaiting live overlay checks. ENCKEY-048/4 and /6 remain manual.
- [done] AGY Neon: Improved Navigation live checklist. Exit 0. F:/Claude_agy_work/runner-ae-neon/run.log.
- [done] AGY Hydrogen: eligibility rubric for the next P1 workbook. Exit 0. The five Improved Navigation checks validate existing hints and must not count as new P2 candidates. F:/Claude_agy_work/runner-ae-hydrogen/run.log.

## Resume

Sign in to QA in the extension-enabled Chrome profile, then import Test Cases/Improved_Navigation_Automation_Test_Cases.xlsx from the Runner popup. Improved Navigation is not bundled in the catalog. Record fresh About build and verify the five actual overlay/click cases preserved in AD. No P2 dispatched and no production change in AE.
