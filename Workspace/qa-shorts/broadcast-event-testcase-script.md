# Kịch bản video — Xác minh build Broadcast Event và xây dựng Test Case

Một clip gồm hai phần theo thứ tự trình chiếu. Hội thoại, dữ liệu và kết quả build trong các tình huống là minh họa. Các dòng *Hình ảnh* và *Nhịp dựng* dành cho người dựng.

# Phần 1 — QA xác minh build Broadcast Event với Codex

## Mở đầu — Từ task của dev đến báo cáo QA

**Lời dẫn**

Đúng 14 giờ, QA nhận được tin nhắn từ dev. “Build mới lên QA rồi. Phần Schedule for Later của Broadcast Event thay đổi. Trước 15 giờ 30, cho mình biết chỗ nào cần sửa tiếp nhé.”

QA mở task và giao cho Codex bộ tài liệu dùng cho lần kiểm tra này. Trong video, mình sẽ theo dõi cùng một task từ lúc QA gửi requirement và Figma, đến lúc Codex dùng knowledge của 360 Plus để tạo bộ test case, điều khiển trình duyệt chạy từng case và trả file report cho QA review.

*Hình ảnh — Mở bằng tin nhắn của dev. Chuyển sang màn hình laptop có task Broadcast Event, frame Figma và cửa sổ Codex. Giữ cùng tên task trên workbook và report để người xem theo dõi xuyên suốt.*

## 01. Requirement Analysis

**Lời dẫn**

QA đưa cho Codex task requirement, acceptance criteria, Figma design, business rules, thông tin build cần kiểm tra và các tài liệu liên quan đến task. Trong ví dụ này, requirement nói thời điểm lên lịch phải nằm trong tương lai. Figma cho thấy trường ngày giờ và vị trí hiển thị thông báo xác thực.

Codex dùng bộ tài liệu đó cùng knowledge 360 Plus đã có, gồm luồng Broadcast Event, quy tắc múi giờ trong User Profile, hành vi của Save as Draft và thư viện test case. Nhờ vậy, khi đọc một thay đổi ở Schedule for Later, Codex biết cần xem cả bước nhập ngày giờ, bước Review và luồng lưu nháp sử dụng cùng form.

*Hình ảnh — Đặt task và Figma ở bên trái, knowledge 360 Plus ở bên phải. Tô sáng cùng một trường trên requirement, frame Figma và ghi chú về múi giờ.*

## 02. Requirement Clarification

**Lời dẫn**

Codex đánh dấu những điểm tài liệu chưa nói rõ để QA gửi BA xác nhận. Ví dụ, nếu đồng hồ đang là 14 giờ 00 phút 20 giây và form chỉ hiển thị đến phút, việc chọn đúng 14 giờ phải được xử lý theo phút hiển thị hay theo thời điểm thực?

Trong lượt chạy minh họa, QA để tình huống này ở mục chờ BA. Hai giá trị 13 giờ 30 và 14 giờ 30 vẫn dùng được để kiểm tra hai phía của mốc 14 giờ, theo múi giờ của tài khoản. Bộ 120 case trong lượt chạy gồm các case đã có kỳ vọng đủ rõ.

*Hình ảnh — Ghim câu hỏi về đúng phút hiện tại ở mục “Chờ BA”. Trên form minh họa, đặt 13:30 và 14:30 cạnh mốc 14:00.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex đối chiếu requirement với bộ case hiện có. Ngoài tình huống chặn giờ đã qua, Codex kiểm tra coverage cho giờ hợp lệ trong tương lai, múi giờ, hành vi lưu và mở lại bản nháp, cùng các điểm liên quan trong luồng Review của Broadcast Event.

Có những case cũ chỉ kiểm kết quả ở cuối luồng. Với task này, QA cần nhìn thấy thông báo xuất hiện ngay tại trường ngày giờ. Codex bổ sung điểm kiểm tra đó và ưu tiên các case theo mức ảnh hưởng của lỗi đối với người dùng.

*Hình ảnh — Hiện workbook với các nhóm coverage. Phóng vào dòng “Hiển thị lỗi ngay tại trường ngày giờ” và nguồn requirement tương ứng.*

## 04. Test Case Generation

**Lời dẫn**

Dựa trên requirement của task và knowledge 360 Plus, Codex tạo bộ test case theo template của QA Team. Mỗi dòng có mã case, độ ưu tiên, điều kiện chạy, dữ liệu, các bước, Expected Result và nguồn của kỳ vọng.

Trong ví dụ này, Codex tạo 120 case, gồm 20 Critical, 30 High, 30 Medium và 40 Low. Một case Critical kiểm tra thông báo khi nhập giờ đã qua. Các nhóm còn lại đi qua những tình huống có mức ảnh hưởng thấp dần trong phạm vi task. Cột Priority sẽ quyết định thứ tự Codex đưa từng case vào hàng đợi chạy.

*Hình ảnh — Mở workbook test case. Lần lượt hiện “Critical 20”, “High 30”, “Medium 30”, “Low 40”, rồi hiện tổng “120 test cases”. Phóng vào một dòng có đủ Steps và Expected Result.*

## 05. QA Review & Approval

**Lời dẫn**

Trước khi chạy, QA xem lại phạm vi, mức ưu tiên, dữ liệu và kết quả mong đợi. QA xác nhận môi trường, tài khoản test và múi giờ tham chiếu. QA chốt điểm dừng cho case kiểm tra giờ trên form và duyệt thứ tự chạy từ Critical, rồi đến High, Medium và Low.

Codex dùng chính bộ case vừa được duyệt để bắt đầu. Khi QA xem report sau đó, mỗi mã case sẽ dẫn về đúng dòng trong workbook này.

*Hình ảnh — QA mở workbook, kiểm tra một dòng Critical và xác nhận chạy. Chuyển sang hàng đợi “Critical → High → Medium → Low”, với Critical ở đầu.*

## 06. AI Browser Control

**Lời dẫn**

Codex chọn case Critical đầu tiên trong hàng đợi, mở 360 Plus trên trình duyệt và ghi nhận build cùng múi giờ của tài khoản. Bây giờ nhìn sang cửa sổ trình duyệt. Codex mở Broadcast Events, vào event mẫu và chọn Schedule for Later.

Đồng hồ của tài khoản đang là 14 giờ. Theo case, Codex nhập 13 giờ 30, rồi nhìn ngay bên dưới trường giờ gửi. Expected Result là thông báo “Scheduled date and time must be in the future”. Trong cảnh minh họa, trường vẫn giữ 13 giờ 30 và vùng báo lỗi trống. Codex ghi Actual Result, đánh dấu Fail và chụp ảnh ở đúng bước nhập.

Codex làm tiếp các case Critical, rồi lần lượt chuyển qua High, Medium và Low. Với case giờ tương lai, Codex nhập 14 giờ 30 và quan sát kết quả xác thực trên form. Với case lưu nháp, Codex để trống ngày giờ, bấm Save as Draft rồi tìm và mở lại đúng event để kiểm tra trạng thái Draft.

*Hình ảnh — Quay hoặc dựng màn hình chia đôi. Bên trái là Codex với mã case, mức Critical và bước đang chạy. Bên phải là cửa sổ trình duyệt 360 Plus. Cho thấy con trỏ mở Broadcast Events, bấm Schedule for Later, nhập 13:30 và dừng ở vùng báo lỗi. Giữ trên màn hình cả trường ngày giờ lẫn kết quả Codex ghi nhận. Nếu dùng giao diện dựng lại, hiện nhãn “Minh họa”.*

*Nhịp dựng — Dành khoảng hai giây cho vùng báo lỗi trước khi hiện Fail. Chiếu nhanh thao tác mở lại Draft và thanh tiến độ lần lượt qua các mốc 20/120, 50/120, 80/120 và 120/120. Mỗi mốc đi cùng tên nhóm vừa chạy xong.*

## 07. Test Results & Evidence

**Lời dẫn**

Khi hết hàng đợi, Codex xuất file Excel Test Execution Report và gửi lại cho QA. Trang tổng hợp của ví dụ này cho thấy đã chạy 120 trên 120 case, với 114 Pass và 6 Fail. QA có thể xem theo từng nhóm: Critical có 18 Pass và 2 Fail, High có 28 Pass và 2 Fail, Medium có 29 Pass và 1 Fail, Low có 39 Pass và 1 Fail.

Trong trang chi tiết, mỗi dòng có mã case, Priority, Expected Result, Actual Result, Status, build và bằng chứng nếu có. Khi một case bị chặn hoặc chưa chạy, report hiển thị trạng thái và lý do ở dòng tương ứng. Ở lần chạy minh họa này, cả 120 case đều có kết quả Pass hoặc Fail.

*Hình ảnh — Hiện file Excel Codex trả về. Mở trang tổng hợp, chuyển sang trang chi tiết rồi lọc Status = Fail. Bấm vào dòng Critical về giờ đã qua để mở ảnh bằng chứng. Gắn nhãn “Dữ liệu minh họa” cạnh số liệu.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

QA lọc sáu dòng Fail và xem các case Critical trước. Với case giờ đã qua, QA mở ảnh, đối chiếu Expected và Actual với requirement, kiểm tra build, giờ tham chiếu và múi giờ, rồi chạy lại đúng bước nhập. Trong ví dụ, QA xác nhận vùng báo lỗi vẫn trống.

Từ dòng report đó, Codex có thể chuẩn bị bản nháp bug với bước tái hiện, kết quả mong đợi, kết quả thực tế và ảnh. QA kiểm tra bug trùng và quyết định cách xử lý sau khi xác minh.

*Hình ảnh — Từ dòng Fail trong file Excel, mở ảnh bằng chứng cạnh requirement. Hiện thao tác QA review dòng báo cáo trước khi chuyển sang bản nháp bug.*

## 09. Retest & Regression

**Lời dẫn**

Khi dev đưa build sửa, QA chọn case đã Fail và các case liên quan để chạy lại. Codex mở build mới, dùng một giờ đã qua so với thời điểm retest và kiểm tra thông báo tại đúng vị trí. Sau đó, Codex xác minh thêm giờ hợp lệ trong tương lai và khả năng mở lại bản nháp chưa có giờ gửi.

QA đối chiếu bằng chứng của hai build và xem kết quả retest ngay trên report. Mỗi dòng ghi rõ build đã chạy để QA biết kết quả đến từ lần nào.

*Hình ảnh — Đặt vùng báo lỗi trên Build A và Build B cạnh nhau. Mở các dòng retest và regression trong report.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

QA dùng file report để phản hồi dev. Từ trang tổng hợp, QA thấy bộ 120 case đã chạy qua cả bốn mức ưu tiên. Từ trang chi tiết, QA biết case nào Pass, case nào Fail, dòng nào đã được xác minh và bằng chứng nằm ở đâu.

Sau lượt kiểm tra, QA lưu workbook, report và các xác nhận có liên quan vào knowledge 360 Plus. Lần sau thay đổi Schedule for Later, team có thể lấy lại các case, truy về nguồn kỳ vọng và chạy đúng nhóm cần xác minh.

*Hình ảnh — Hiện đường đi từ task và Figma đến workbook 120 case, cửa sổ trình duyệt và file Excel QA review. Dừng ở một mã case xuất hiện xuyên suốt các màn hình.*

## Khép lại phần 1 — Từ kết quả build đến chất lượng test case

**Lời dẫn**

Quay lại tin nhắn lúc 14 giờ. QA có thể gửi dev đúng kết quả đã xác minh, cùng ảnh tại bước cần sửa. Codex chạy được bộ case này vì mỗi dòng đã ghi rõ thao tác, kết quả mong đợi và căn cứ để so sánh. Vậy lúc mới viết case, nếu tài liệu chưa nói rõ hành vi cần kiểm tra thì sao?

# Phần 2 — Xây dựng test case Broadcast Event với AI

## Mở đầu — Bấm Copy rồi, bản sao đã được tạo chưa?

**Lời dẫn**

Mình vẫn ở Broadcast Event. Lần này, requirement ghi người dùng có thể “Copy a Broadcast”. Trên giao diện, thao tác này nằm trong Quick Actions và có tên Make a Copy. Bạn chọn một Broadcast Event mẫu có tiêu đề “Diễn tập ca sáng” và bấm nút đó. Theo bạn, hệ thống đã tạo một bản Draft mới ngay lúc bấm, hay mới mở form để người dùng kiểm tra thông tin rồi lưu?

Requirement trong ví dụ chỉ nêu tên thao tác. Cả hai cách xử lý đều có thể đưa người dùng đến form chỉnh sửa, nên nhìn thấy form mở lên vẫn chưa đủ để biết một bản ghi mới đã được tạo hay chưa. Khoảng trống nằm ngay sau cú bấm Make a Copy. QA cần biết lúc đó dữ liệu đã thay đổi thế nào để viết kết quả mong đợi.

Khi một yêu cầu thay đổi, QA cần biết case nào còn dùng được, case nào cần cập nhật và tình huống nào chưa có ai kiểm tra. Mình sẽ theo dõi câu hỏi về thời điểm tạo bản sao để xem AI giúp QA biến một dòng requirement thành test case như thế nào.

*Hình ảnh — Phóng vào cột Expected Result trong báo cáo phần 1. Chuyển sang danh sách Broadcast Events trên laptop, mở Quick Actions và làm nổi bật Make a Copy. Dừng một nhịp ở câu hỏi “Bản Draft đã được tạo chưa?”.*

## Đối chiếu Spec Pack với bộ case hiện có

Để bắt đầu, QA tạo một Project trong ChatGPT và gắn quy chuẩn viết test case của team. Sau đó, QA đưa vào Spec Pack của Broadcast Event cùng các test case hiện có về Quick Actions, sao chép event và lưu bản nháp.

AI đối chiếu hai nguồn để đề xuất case nên giữ, case cần cập nhật và case còn thiếu. Với mỗi kết quả mong đợi, AI ghi rõ yêu cầu hoặc quy tắc làm căn cứ.

Trong workbook minh họa, case cũ chỉ kiểm rằng chọn Make a Copy thì form chỉnh sửa mở ra. AI đánh dấu phần còn thiếu. Ngay sau thao tác, danh sách có thêm một Draft chưa? Bản đó có ID riêng không? AI giữ điểm kiểm tra mở form trong bản nháp test case và đánh dấu hành vi tạo bản ghi là mục chờ BA xác nhận.

*Hình ảnh — Hiện requirement “Copy a Broadcast” cạnh workbook. Tô sáng kiểm tra “Form chỉnh sửa mở” và ô Expected Result còn trống ở bước kiểm tra bản ghi mới.*

## Làm rõ kỳ vọng với BA

AI có thể soạn trước các bước. Chọn một Broadcast Event mẫu, ghi nhận ID của event gốc, mở Quick Actions rồi bấm Make a Copy. Dừng trước Save as Draft để quan sát ngay tác động của thao tác sao chép.

Đến phần kết quả mong đợi, AI đối chiếu các quy tắc liên quan. Ghi nhận từ một lần chạy trước có thể giúp QA biết cần kiểm tra ở đâu. Câu trả lời về hành vi mong đợi vẫn cần dựa trên yêu cầu đã được xác nhận.

QA gửi một câu hỏi đủ cụ thể để BA trả lời. “Ngay sau khi người dùng bấm Make a Copy một lần và chưa bấm Save as Draft, hệ thống đã tạo bản sao có ID riêng chưa? Nếu đã tạo, bản sao phải có trạng thái gì và form nào phải mở?”

Giả sử BA xác nhận trong tình huống minh họa này rằng bấm Make a Copy sẽ tạo ngay một event mới ở trạng thái Draft, rồi mở form Details của bản sao để người dùng chỉnh sửa. Bản gốc vẫn giữ nguyên. QA lưu câu trả lời cùng nguồn xác nhận. Những câu hỏi khác, như trường nào được sao chép, có thể được ghi riêng nếu tài liệu cũng chưa mô tả đủ.

*Hình ảnh — Hiện câu hỏi gửi BA, rồi minh họa timeline “Bấm Make a Copy → Bản sao có ID riêng ở trạng thái Draft → Mở Details”. Gắn nhãn “Xác nhận minh họa” cho câu trả lời.*

## Hoàn thiện test case và bàn giao

QA cập nhật Expected Result theo câu trả lời của BA. Ngay sau một lần bấm Make a Copy, form Details của bản sao mở ra. Trước khi bấm Save as Draft, QA kiểm tra danh sách Broadcast Events ở tab khác và tìm đúng một bản Draft mới có ID khác ID gốc. Có thể tải lại danh sách ở tab kiểm tra để xác nhận bản ghi đã được lưu. Hai điểm kiểm tra cho biết cả giao diện đã mở đúng form và thao tác đã tạo bản ghi thật.

Khi chuẩn bị case, QA ghi ID và trạng thái của event gốc, đồng thời đối chiếu danh sách trước và sau thao tác. Người chạy dựa vào ID để phân biệt hai bản ghi, kể cả khi tiêu đề trùng nhau. Bằng chứng ở bước này thể hiện bản Draft mới và cho thấy người chạy chưa thực hiện bước lưu.

QA lưu kèm nguồn xác nhận của BA và viết thêm một case kiểm tra bản gốc sau khi tạo bản sao. Người chạy mở lại event bằng ID gốc, đối chiếu tiêu đề và trạng thái với giá trị đã ghi trước khi sao chép. Case này giúp team phát hiện tình huống tạo được Draft mới nhưng vô tình làm thay đổi bản ghi gốc.

QA ghi hai kỳ vọng thành hai case riêng. Case đầu kiểm thời điểm tạo và trạng thái bản sao. Case sau kiểm dữ liệu của bản gốc. Mỗi case bắt đầu từ event mẫu đã chuẩn bị, để kết quả của lần sao chép trước không làm nhiễu lần chạy tiếp theo.

Trước khi bàn giao cho team automation, QA kiểm tra lại dữ liệu đầu vào, các bước và kết quả mong đợi. Người nhận cần biết bấm Make a Copy ở event nào, dừng ở đâu và dùng ID nào để đối chiếu bản sao với bản gốc.

Giả sử form mở đúng nhưng QA chỉ tìm được bản Draft sau khi bấm Save as Draft. Báo cáo cần ghi chính xác chỗ lệch. Expected là bản Draft đã tồn tại ngay sau Make a Copy. Actual là bản Draft chỉ xuất hiện sau bước lưu. Ảnh trước và sau bước lưu giúp người review xác minh thời điểm bản ghi được tạo.

AI giúp QA soạn nhanh hơn và chỉ ra chỗ còn thiếu. BA xác nhận hành vi mong đợi, còn QA biến câu trả lời đó thành một test case có thể chạy và kiểm chứng.

*Hình ảnh — Đặt hai cửa sổ web cạnh nhau. Một cửa sổ đang mở form Details của bản sao trước bước lưu. Cửa sổ kia cho thấy ID gốc và ID Draft mới. Sau đó hiện hai dòng test case và nguồn kỳ vọng tương ứng.*

## Lời kết — Từ yêu cầu đến bằng chứng

**Lời dẫn**

Trong phần đầu, QA đọc báo cáo để xác minh hành vi lên lịch của Broadcast Event trên một build mới. Sang phần hai, QA làm rõ điều gì phải xảy ra ngay sau Make a Copy và viết test case cho hành vi đó. Khi yêu cầu thay đổi ở release sau, team có thể mở lại workbook, xem nguồn của từng kỳ vọng và chọn đúng case để chạy lại.

*Hình ảnh — Hiện cạnh nhau báo cáo Schedule for Later và workbook test case Make a Copy. Làm nổi bật đường đi “Yêu cầu → Expected Result → Actual Result → Kết luận QA”.*
