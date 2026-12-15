# QA Runner checkpoint Y (2026-12-15)

Continues X. Direct UI probes now go directly to QA without ADO preflight. The formal test, retest, and bug filing requirements still apply.

## Agent activity

- [running] Codex 1: QA probe: đang xác minh tab QA và đo hai header nếu Chrome cho phép.
- [running] Codex 2: Rule probe: đang rà các workflow còn yêu cầu tra ADO trước probe.
- [running] Codex 3: Workplace: đang sửa và xác minh cách hiển thị khi mất kết nối feed.
- [queued] Antigravity Neon: Lập bảng phạm vi áp dụng rule probe.
- [queued] Antigravity Hydrogen: Lập checklist đối chiếu rule giữa các bản hướng dẫn.
- [done] Codex 2: Đã rà workflow Runner, resume và Spec Pack. Xác định hướng dẫn resume cần giới hạn kiểm bug state; Spec Pack có thể quan sát UI trong lúc thu thập baseline ADO.
- [done] Antigravity Neon: Đã trả bảng phân biệt probe, formal test, retest và yêu cầu hỗn hợp. Launcher exit 0.
- [done] Antigravity Hydrogen: Đã trả checklist đối chiếu Runner P1, probe riêng, Spec Pack, retest và checkpoint cũ. Launcher exit 0.
- [done] Codex 3: Workplace ẩn desk và nhân vật, dừng hoạt ảnh khi feed mất kết nối và khôi phục từ snapshot hợp lệ. Test hồi quy tập trung 1/1.
- [done] Codex 1: Đã probe hai header trên QA build 5.1.0.1312, viewport 1707×748. Site Custom Admin có 1 nhãn chính xác trong 10 header, mở rồi đóng lại thành công. Encryption Key lệch tâm wrapper 62 px khi mở, trùng tâm khi đóng. Đã khôi phục route và trạng thái ban đầu.

## Live observations

- QA build 5.1.0.1312 from Avatar > About. Viewport 1707×748. The alternate signed-in Chrome tab matched the expected workspace, username and functional access. Profile did not display the role label.
- Site Custom Admin: One exact visible label at `mat-panel-title span` within 10 scoped headers. Accessible button name is `Site Custom Admin Enabled`. Actual clicks changed aria-expanded false → true → false. Restored header and parent bounds were (344, 282.31, 1329.78, 48) px.
- Encryption Key: One direct child header under `[data-testid="workspace-settings-general-encryption-key-panel"]`. Collapsed wrapper and header both measured (344, 416.89, 1329.78, 68) px. Expanded at (344, 414.22), header height 68.89 px and wrapper height 192.89 px. The wrapper center was 62 px lower and outside the header. The header center hit the header. Clean open panel had no visible Save/Cancel. Restored collapsed panel, scroll and original Manage Devices route.
- No ADO preflight, persisted setting changes, or Runner arrow assertions in these observations. Team/Overview, Manage Devices helper scope and any hint changes remain open.

## Next

Use the exact descendant label for a Site Custom Admin P2 candidate. Confirm actual Runner arrow placement, click advancement, and suppression before merging any production hint.
