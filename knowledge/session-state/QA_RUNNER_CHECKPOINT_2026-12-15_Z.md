# QA Runner checkpoint Z (2026-12-15)

Continues Y. Direct UI probes go straight to QA.

## Agent activity

- [done] Codex 1: Site Custom Admin. QA build 5.1.0.1312, viewport 1707 × 748, DPR 1.125. On Security Roles, one exact descendant title across ten headers. Collapsed header bounds 344, 282.31, 1329.78, 48 px. Center hit the header and user clicks changed aria-expanded false → true → false. Existing focused tests passed 2/2.
- [done] Codex 2: Team Test, Team Overview, and Site Overview. Focused local tests passed 7/7.
- [done] Codex 3: Manage Devices inventory, role scope, and hints. Focused mock tests passed 2/2.
- [blocked] Antigravity Neon: Site Custom Admin verification matrix.
- [blocked] Antigravity Hydrogen: Encryption Key verification matrix.

Both AGY launches were blocked. Git Bash failed to initialize in the sandbox. Automatic approval review denied both escalated launches because their internal checkpoint context would go to external models.

## Next actions

- TC-ENCKEY-048 step 4 remains manual. The installed Runner intentionally has no hint. Actual arrow geometry, click advancement, and suppression are NOT TESTED. Before merging a candidate, confirm the exact visible title under the Security Roles parent, a unique target across visible and hidden matches, literal collapsed state, and one Runner step advance on a hit within the header.
- Encryption Key: Y measured a 62 px difference between the open wrapper center and header center. Verify the actual Runner arrow and hit target on the direct header.
- Team Test: The focused tests cover visible and hidden duplicates and recovery. Prior live measurements used an alternate team. Run the actual catalog case with a unique existing Team Test. If absent, verify suppression and record positive-click coverage as NOT TESTED.
- Team/Site Overview: Run from Team Devices, Projects, AD Groups, and Members and from Site Devices, AD Groups, and Members. Measure the ring and arrow, verify the click advances one step to Overview, and restore the starting route and search state.
- Manage Devices: The helper profile previously stopped at consent HTTP 504. Establish equivalent permissions if using an alternate profile. Case 016 requires viewer. Cases 019 and 029 require Workspace Admin Test. Confirm the expected row for 019 because the hint resolves the first visible name cell. Keep 029 manual without a uniquely identified tracker.
