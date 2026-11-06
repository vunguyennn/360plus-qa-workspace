# 360 Reach và Broadcast Events

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [360 Reach](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/360reach.html)
- [Alert Center](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-alert-center.html)

## Điều kiện và flow

Reach cần được licensed cho environment và enabled cho workspace trong System Admin Portal. Workspace Admin hoặc user được chỉ định qua Broadcast Event Management mới quản lý Broadcast. Không có menu chưa đủ chứng minh regression.

Chuẩn bị Recipient Lists trong Settings > Customize và Broadcast Templates trong Settings > Templates > Broadcasts. Tạo event ở Alert Center > Broadcast Events, review phạm vi/kênh, Save Draft hoặc Send/Schedule, theo dõi phản hồi và Follow-Up/Complete/Cancel.

## Các quy tắc guide bổ sung

- Recipient List có tên duy nhất trong workspace, có active/deactivated state và không xóa khi đang dùng.
- AD Groups và Security Roles là nguồn động; resolve membership khi gửi, kể cả Scheduled.
- Include all workspace users làm User/AD Group và Security Role search unavailable; Include all smartphones làm smartphone search unavailable.
- Template mặc định chỉ có một; default/template và dữ liệu nhập cần đối chiếu ở Review.
- Delivery có Activity and Push, Email, SMS; mặc định đều bật theo guide. Tắt hết hiện validation và chặn điều hướng bước cho đến khi bật kênh; Cancel vẫn dùng được.
- Response modes None, Standard Response, Questionnaire. Questionnaire có Short text, Single select, Multi-select; required mặc định off; Display Rule dùng câu hỏi trước đó đủ điều kiện, không bắt buộc câu liền trước và không áp cho câu đầu.

## Đọc kèm nguồn chi tiết

`F:\Claude\knowledge\Broadcast_Events_161037\Broadcast_Events_161037_Knowledge.md` chứa đầy đủ task/bug của story 161037. Dùng task hiện hành để quyết định expected result; guide để navigation và flow. `Broadcast_Event_UI_Notes.md` và fixture catalog cung cấp ngữ cảnh hỗ trợ.

Không dùng knowledge làm quyền gửi. Chỉ gửi đến recipient và channel được người dùng cho phép, dùng prefix AI_QA_TEST_, ghi ID event để tránh resend hoặc sửa fixture lịch sử ngoài phạm vi.
