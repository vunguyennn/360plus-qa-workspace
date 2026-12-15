# QA Runner checkpoint X (2026-12-15)

Continues W. Work focuses on the ADO read blocker and launcher activity monitoring. Live P1 requires verified bug exclusions. Manage Devices requires the designated QA profile or evidence of equivalent scope.

## Agent activity

- [running] Codex 1: AGY launcher: đang kiểm tra lỗi teardown exit 2 bằng launcher giả lập.
- [running] Codex 2: Azure DevOps: đang tra trạng thái bug cho Site Custom Admin và Encryption Key bằng connector chỉ đọc.
- [running] Codex 3: Workplace: đang kiểm tra cách feed kết hợp checkpoint thủ công và marker của launcher.
- [queued] Antigravity Neon: Kiểm tra các tình huống heartbeat và dọn marker.
- [queued] Antigravity Hydrogen: Đối chiếu trạng thái agent từ checkpoint và marker.
- [done] Codex 1: Đã tái hiện exit 2 khi file launcher bị ghi đè trong lúc Bash đang đọc. Hai script hiện tại qua bash -n; ba lượt mock giữ đúng exit code 0, 7, 0 và dọn lock, marker.
- [done] Codex 2: WIQL đọc lúc 17:04:13 ICT tìm 0 bug chưa Closed khớp bộ lọc Site Custom Admin hoặc Encryption Key và header/expand/collapse của Security Role. 18 ticket lịch sử đã xác minh Closed. Còn tra riêng Team/Overview và Manage Devices.
- [done] Codex 3: Đã kiểm tra thứ tự checkpoint và marker mới, hết hạn, bị xóa. Tái hiện Workplace vẫn hiển thị agent chạy sau 15 poll lỗi trong VM; giao diện live hiện phục hồi khi có snapshot done.
- [done] Antigravity Neon: Đã trả ma trận heartbeat, lock và teardown cho các lượt đồng thời, lỗi và marker không ghi được. Launcher exit 0.
- [done] Antigravity Hydrogen: Đã trả bảng ưu tiên checkpoint và marker, gồm marker hết hạn, agent chat và lượt cũ. Launcher exit 0.

## Next

- All five slots showed running during the batch and done after their results were recorded. The AGY markers cleared after exit 0. The current wrapper intentionally treats a non-writable marker as best-effort, and the feed gives any fresh marker precedence over the checkpoint until removal or expiry.
- Site Custom Admin / Encryption Key P1 remains NOT TESTED. The focused ADO gate cleared, then Chrome timed out twice before any QA interaction or measurement. Resume when the local Chrome extension responds and reread Avatar > About.
- Team/Overview and Manage Devices still need scoped ADO exclusions. Manage Devices also needs the designated QA profile or verified equivalence.
- Workplace reconnection behavior remains open. The current interface keeps the last running sprite visible if polling fails repeatedly. Current online feed behavior was verified.
