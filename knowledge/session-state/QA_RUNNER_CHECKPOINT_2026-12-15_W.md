# QA Runner checkpoint W (2026-12-15)

Continues V. The coordinator confirmed QA Avatar > About 5.1.0.1312 on the local signed-in Manage Devices tab and closed About. The designated Runner QA tab was held by another browser session. Manage Devices helper profile equivalence is still unverified.

## Agent activity

- [done] Codex 1: Site Custom Admin: đã xác định TC-ENCKEY-048 bước 4 ở cả hai inventory, selector và điều kiện đếm trùng. Còn đo header và xác minh aria-expanded trên QA.
- [done] Codex 2: Encryption Key: đã đối chiếu hai inventory và lập danh sách bước ưu tiên cùng các ID ADO cần tra. Còn xác minh bug và probe live.
- [done] Codex 3: Team Test: đã thêm hồi quy cho hàng trùng tên hiển thị và ẩn. Test tập trung 5/5 và toàn bộ extension 361/361, không lỗi hoặc bỏ qua. Còn đo mũi tên Team Test và Overview trên QA.
- [done] Antigravity Neon: Đã trả ma trận 14 tình huống cho Site Custom Admin. Launcher báo exit 2 do lỗi cú pháp shell sau khi có kết quả. Còn xác minh selector live.
- [done] Antigravity Hydrogen: Đã trả ma trận 6 tình huống cho Team Test, gồm hàng trùng ẩn và hàng trùng mới sau khi render lại. Launcher báo exit 2 do lỗi cú pháp shell sau khi có kết quả.

## Batch results

- Codex 1, Site Custom Admin: Both inventories use TC-ENCKEY-048 step 4. On Security Roles, measure exact DOM and visible matches within the security-role headers, literal aria-expanded, header and parent bounds, and restore collapsed state. The current matcher checks collapsed state before counting candidates and accepts missing aria-expanded. Start the existing Runner case from General because the picker does not expose ENCKEY on Security Roles.
- Codex 2, combined worklist: Prioritize TC-ENCKEY-048 steps 1–4 and 6, TC-ENCKEY-002 steps 1–3, and the clean panel observation for TC-ENCKEY-042. Follow with Device Forward Templates (022), Manage Devices (029), and Device Forward Reports (039). No key values, fixture creation or settings saves in this probe.
- Codex 3, Team Test: Added a regression for visible and hidden exact duplicates that verifies both arrow suppression and no click advancement. It also verifies recovery when the duplicates are removed. Focused tests 5/5. Full extension suite 361/361, zero failed or skipped.
- AGY Neon and Hydrogen delivered offline fixture matrices for the Site Custom Admin header and Team Test uniqueness. Both logs contain complete text responses. The shared wrapper returned exit 2 with a shell quoting error after output. Neon’s proposed count must be interpreted after the matcher’s collapsed-state filter.

## Next

1. Live P1 is blocked pending ADO exclusions. The signed-in browser work-item search returned an access error for Site Custom Admin. The connector has not returned bug states.
2. Measure the exact Site Custom Admin header and Encryption Key header/wrapper geometry on the confirmed QA build. Reuse observations across both inventories only when route, control and state agree. Site/Team Overview and Team Test arrow placement still need live measurements.
3. Resume Manage Devices P1 when the designated profile is available or its workspace and role are confirmed equivalent.

No live case verdict or production hint change in W.
