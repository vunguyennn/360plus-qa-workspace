# QA Assessment Plan

Đề và rubric đề xuất; chưa tổ chức kiểm tra. Kiến thức được chấm theo source snapshot, không khẳng định live behavior. Beginner kiểm tra terminology/navigation; Intermediate kiểm tra dependencies; Advanced kiểm tra source conflict, isolation và regression. Điểm đề xuất: mỗi bài lý thuyết 2 điểm, mỗi bài thực hành 4 điểm; ngưỡng đề xuất 80%, bắt buộc không lẫn checklist với current AC và không coi bài chưa chạy là Pass. Đây là chuẩn đào tạo đề xuất, không phải rule sản phẩm.

## Q-001 — BEGINNER — Multiple-choice

**Question:** Muốn kết luận expected behavior hiện hành nên ưu tiên A: checklist cũ, B: current approved AC, C: bug cũ?

**Answer key / explanation:** B. AC hiện hành đã được duyệt; checklist và bug không tự thành baseline.

**Reference:** [10_Source_Precedence_and_QA_Loading.md](10_Source_Precedence_and_QA_Loading.md), mục/cụm Source Precedence. **Difficulty:** Dễ. Không cần live QA.

## Q-002 — BEGINNER — True/False

**Question:** Viewer ở Workspace có tự đồng nghĩa System Viewer của Portal không?

**Answer key / explanation:** False. Đây là context/role khác nhau; cần role-action matrix riêng.

**Reference:** [02_Security_and_Spaces.md](02_Security_and_Spaces.md), mục/cụm Permissions. **Difficulty:** Dễ. Không cần live QA.

## Q-003 — BEGINNER — Navigation

**Question:** Route quản lý device được Markdown xác nhận là gì?

**Answer key / explanation:** Manage > Devices. Chưa xác nhận route live của build hiện tại.

**Reference:** [08_Devices_and_Integrations.md](08_Devices_and_Integrations.md), mục/cụm Navigation. **Difficulty:** Dễ. Không cần live QA.

## Q-004 — BEGINNER — Permission restriction

**Question:** Có nút bị ẩn, có thể kết luận regression ngay không?

**Answer key / explanation:** Chưa. Cần quyền/Space/license/config và current AC; guide không đủ bằng chứng bug live.

**Reference:** [02_Security_and_Spaces.md](02_Security_and_Spaces.md), mục/cụm Permissions. **Difficulty:** Dễ. Không cần live QA.

## Q-005 — INTERMEDIATE — Multiple-choice

**Question:** Locations của Interactive History là A: geographic area, B: số record gần nhất mỗi device?

**Answer key / explanation:** B. Không phải geographic filter; giữ scope/time context.

**Reference:** [04_Interactive_Dashboards.md](04_Interactive_Dashboards.md), mục/cụm Locations. **Difficulty:** Trung bình. Không cần live QA.

## Q-006 — INTERMEDIATE — True/False

**Question:** Pan/zoom Collects Split tự áp geographic filter?

**Answer key / explanation:** False. Phải dùng Search This Area theo guide snapshot.

**Reference:** [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md), mục/cụm Search This Area. **Difficulty:** Trung bình. Không cần live QA.

## Q-007 — INTERMEDIATE — Navigation

**Question:** Route cấu hình Time Format workspace là gì?

**Answer key / explanation:** Settings > General > Date & Time; khác toolbar clock preference.

**Reference:** [03_Settings_DateTime_and_Dependencies.md](03_Settings_DateTime_and_Dependencies.md), mục/cụm Date & Time. **Difficulty:** Trung bình. Không cần live QA.

## Q-008 — INTERMEDIATE — Expected behavior

**Question:** Đổi toolbar Use a 24-hour clock có làm workspace Time Format đổi theo không?

**Answer key / explanation:** Không theo guide; hai thiết lập độc lập. Phải xác nhận build/AC nếu observed khác.

**Reference:** [01_Navigation_and_Common_UI.md](01_Navigation_and_Common_UI.md), mục/cụm Clock. **Difficulty:** Trung bình. Không cần live QA.

## Q-009 — INTERMEDIATE — Scenario-based

**Question:** Hai History widgets hiển thị khác nhau sau đổi control. Dữ kiện nào cần thu trước khi báo bug?

**Answer key / explanation:** Ghi Interactive/legacy, Scope/Time/Locations, quyền, device/record và Saved View; đối chiếu widget compatibility rồi current AC.

**Reference:** [04_Interactive_Dashboards.md](04_Interactive_Dashboards.md), mục/cụm Dependencies. **Difficulty:** Trung bình. Không cần live QA.

## Q-010 — ADVANCED — Multiple-choice

**Question:** Sync Rate D3 có limits 10–1440 và note 0. Chọn A: tự bỏ note, B: coi 0 hợp lệ, C: ghi conflict và hỏi owner?

**Answer key / explanation:** C. Nguồn có mâu thuẫn; chưa được chọn requirement thay owner.

**Reference:** [KNOWLEDGE_GAPS.md](KNOWLEDGE_GAPS.md), mục/cụm GAP-003. **Difficulty:** Khó. Không cần live QA.

## Q-011 — ADVANCED — True/False

**Question:** UI Save chứng minh physical device áp dụng config?

**Answer key / explanation:** False. Web persistence không chứng minh sent/ACK/device-applied.

**Reference:** [08_Devices_and_Integrations.md](08_Devices_and_Integrations.md), mục/cụm Workflow. **Difficulty:** Khó. Không cần live QA.

## Q-012 — ADVANCED — Navigation

**Question:** Route Broadcast Events được nguồn summary ghi thế nào?

**Answer key / explanation:** Alert Center > Broadcast Events; phải kiểm tra license/enable/management permission.

**Reference:** [09_Reach_Broadcast.md](09_Reach_Broadcast.md), mục/cụm Navigation. **Difficulty:** Khó. Không cần live QA.

## Q-013 — ADVANCED — Permission restriction

**Question:** Portal System Viewer có được restart Services theo checklist không?

**Answer key / explanation:** Không theo checklist lịch sử Services!D2: System Viewer view only; current applicability vẫn cần AC.

**Reference:** [11_Portal_Administration.md](11_Portal_Administration.md), mục/cụm Services. **Difficulty:** Khó. Không cần live QA.

## Q-014 — ADVANCED — Potential bug analysis

**Question:** Release note December 2026 được capture October 2026 có chứng minh bug đã fixed trên QA build không?

**Answer key / explanation:** Không. Cần deployment/build evidence và current bug status.

**Reference:** [KNOWLEDGE_GAPS.md](KNOWLEDGE_GAPS.md), mục/cụm GAP-011. **Difficulty:** Khó. Không cần live QA.

## PRACTICAL-BEGINNER-find-missing-coverage — Find missing coverage

**Task:** Chọn một row Excel trong module và nêu 2 scenario còn thiếu.

**Answer key / rubric:** Đáp án mở: scenario phải bám feature/source, không khẳng định requirement mới. Nêu role/config/fixture và câu hỏi clarification.

**Reference:** [01_Navigation_and_Common_UI.md](01_Navigation_and_Common_UI.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** BEGINNER.

## PRACTICAL-BEGINNER-write-test-scenarios — Write test scenarios

**Task:** Viết 3 scenario positive/negative/boundary có source locator.

**Answer key / rubric:** Đáp án mở: đủ preconditions, steps, expected nguồn, data fixture và evidence dự kiến. Nếu boundary chưa có nguồn, expected phải NEEDS_CLARIFICATION.

**Reference:** [01_Navigation_and_Common_UI.md](01_Navigation_and_Common_UI.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** BEGINNER.

## PRACTICAL-BEGINNER-analyze-potential-bugs — Analyze potential bugs

**Task:** Phân tích một observed result giả định khác expected trong checklist.

**Answer key / rubric:** Đáp án mở: chưa kết luận bug khi thiếu current AC/build; tách permission/config/version/test data, rồi đề xuất evidence và reproduction trong phạm vi được giao.

**Reference:** [01_Navigation_and_Common_UI.md](01_Navigation_and_Common_UI.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** BEGINNER.

## PRACTICAL-INTERMEDIATE-find-missing-coverage — Find missing coverage

**Task:** Chọn một row Excel trong module và nêu 2 scenario còn thiếu.

**Answer key / rubric:** Đáp án mở: scenario phải bám feature/source, không khẳng định requirement mới. Nêu role/config/fixture và câu hỏi clarification.

**Reference:** [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** INTERMEDIATE.

## PRACTICAL-INTERMEDIATE-write-test-scenarios — Write test scenarios

**Task:** Viết 3 scenario positive/negative/boundary có source locator.

**Answer key / rubric:** Đáp án mở: đủ preconditions, steps, expected nguồn, data fixture và evidence dự kiến. Nếu boundary chưa có nguồn, expected phải NEEDS_CLARIFICATION.

**Reference:** [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** INTERMEDIATE.

## PRACTICAL-INTERMEDIATE-analyze-potential-bugs — Analyze potential bugs

**Task:** Phân tích một observed result giả định khác expected trong checklist.

**Answer key / rubric:** Đáp án mở: chưa kết luận bug khi thiếu current AC/build; tách permission/config/version/test data, rồi đề xuất evidence và reproduction trong phạm vi được giao.

**Reference:** [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** INTERMEDIATE.

## PRACTICAL-ADVANCED-find-missing-coverage — Find missing coverage

**Task:** Chọn một row Excel trong module và nêu 2 scenario còn thiếu.

**Answer key / rubric:** Đáp án mở: scenario phải bám feature/source, không khẳng định requirement mới. Nêu role/config/fixture và câu hỏi clarification.

**Reference:** [09_Reach_Broadcast.md](09_Reach_Broadcast.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** ADVANCED.

## PRACTICAL-ADVANCED-write-test-scenarios — Write test scenarios

**Task:** Viết 3 scenario positive/negative/boundary có source locator.

**Answer key / rubric:** Đáp án mở: đủ preconditions, steps, expected nguồn, data fixture và evidence dự kiến. Nếu boundary chưa có nguồn, expected phải NEEDS_CLARIFICATION.

**Reference:** [09_Reach_Broadcast.md](09_Reach_Broadcast.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** ADVANCED.

## PRACTICAL-ADVANCED-analyze-potential-bugs — Analyze potential bugs

**Task:** Phân tích một observed result giả định khác expected trong checklist.

**Answer key / rubric:** Đáp án mở: chưa kết luận bug khi thiếu current AC/build; tách permission/config/version/test data, rồi đề xuất evidence và reproduction trong phạm vi được giao.

**Reference:** [09_Reach_Broadcast.md](09_Reach_Broadcast.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md).

**Prerequisites:** hoàn thành cấp trước hoặc bài liên quan; đọc cell C/D/G; offline đủ để thiết kế. Live execution chỉ khi có QA environment/account/role/fixture và task riêng. Chưa thực hiện. **Difficulty:** ADVANCED.
