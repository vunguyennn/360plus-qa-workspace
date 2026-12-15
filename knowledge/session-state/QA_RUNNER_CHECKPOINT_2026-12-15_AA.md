# QA Runner checkpoint AA (2026-12-15)

Continues Z. The user explicitly authorized sending the QA task context to AGY. Both slots received checkpoints Y and Z and separate briefs.

## Agent activity

- [done] Codex 1: Chrome timed out opening the QA tab and again on a fresh browser bootstrap. No new build or live Runner result. Local focused checks passed 8/8. Team Details catalog is reachable from a Team detail route. Start there and return to the list with the run active for Team Test. Site Details starts from a Site detail route.
- [done] Codex 2: Added step advancement and suppression checks for the four Team and three Site Overview source routes. Focused tests passed 9/9, including Team Test. The checks call Runner step matching and do not measure the real overlay or browser event path.
- [done] Codex 3: Workbook case 019 requires a device with location history and does not identify the first row. Removed first-visible row hint. Tests keep 019 and 029 manual and preserve the route-scoped 016 Config hint. Focused tests passed 3/3.
- [done] Antigravity Neon: Runner fixture and 14 proposed offline scenarios for Site Custom Admin. Exit 0.
- [done] Antigravity Hydrogen: Direct header vs. wrapper geometry and state-specific suppression matrix for Encryption Key. Exit 0.

## Resume verification

- TC-ENCKEY-048 step 4 stays manual. Pin the exact title to the Security Roles panel header, count all matches before eligibility filtering, require the literal collapsed state, and test wrong-route, missing, duplicate, hidden, and expanded cases. Verify a real click changes panel state and advances one step.
- For Encryption Key, target the direct child header. In the historical expanded measurement the wrapper center was 62 px lower than the header center. The overlay implementation puts the 30 px arrow outside the target ring with a 6 px gap. Anchor the ring to the header, check the arrow direction and viewport fit, and hit-test the header independently. Cover collapse and expansion only in the states the specific step permits.
- Team Test and the seven Overview source routes still need the real catalog run, overlay measurements, one-step click advancement, suppression, and restoration. Recheck Chrome and read Avatar > About first.
- Manage Devices live: On the appropriate role, use a confirmed device with location history for 019. For 029, verify the eligible disconnected PR500 prerequisite before testing. The viewer case 016 requires its own access verification.

Full extension suite: 365/365 passed. Syntax and scoped diff checks passed.
