# Kịch bản video — Xác minh build Broadcast Event và xây dựng Test Case

Một clip gồm hai phần theo thứ tự trình chiếu. Hội thoại, dữ liệu và kết quả build trong các tình huống là minh họa. Các dòng *Hình ảnh* và *Nhịp dựng* dành cho người dựng.

# Phần 1 — QA xác minh build Broadcast Event với Codex

## Mở đầu — Từ task của dev đến báo cáo QA

**Lời dẫn**

Đúng 14 giờ, QA nhận được tin nhắn từ dev. “Build mới lên QA rồi. Luồng lên lịch và chuyển trạng thái của Broadcast Event vừa thay đổi. Trước 15 giờ 30, cho mình biết chỗ nào cần sửa tiếp nhé.”

QA mở task và giao cho Codex bộ tài liệu dùng cho lần kiểm tra này. Trong video, mình sẽ theo dõi cùng một task từ lúc QA gửi requirement và Figma, đến lúc Codex dùng knowledge của 360 Plus để tạo bộ test case, điều khiển trình duyệt chạy từng case và trả file report cho QA review.

*Hình ảnh — Mở bằng tin nhắn của dev. Chuyển sang màn hình laptop có task Broadcast Event, frame Figma và cửa sổ Codex. Giữ cùng tên task trên workbook và report để người xem theo dõi xuyên suốt.*

## 01. Requirement Analysis

**Lời dẫn**

QA đưa cho Codex task requirement, acceptance criteria, Figma design, business rules, thông tin build cần kiểm tra và các tài liệu liên quan đến task. Trong ví dụ này, task yêu cầu kiểm tra vòng đời của Broadcast Event, từ lúc lưu bản nháp đến lúc hoàn tất hoặc hủy. Figma cho thấy cột Status trên danh sách, màn hình Details và các nút trong Quick Actions.

Codex đối chiếu task với Spec Pack, business rules và thư viện test case của 360 Plus. Bấm Save as Draft thì event ở trạng thái Draft. Khi xác nhận Schedule for Later với giờ hợp lệ, event chuyển sang Scheduled và chờ gửi. Sau khi được gửi, event chuyển sang Active. Luồng Send Now cũng đi đến Active sau khi gửi. Khi người dùng xác nhận Complete trên một event Active, event chuyển sang Completed. Có thể Cancel event đang Scheduled hoặc Active. Event đã chuyển sang Canceled trước giờ gửi phải giữ nguyên trạng thái khi đến giờ cũ.

*Hình ảnh — Đặt task, Figma và Spec Pack cạnh nhau. Hiện sơ đồ Draft → Scheduled → Active → Completed, thêm đường Send Now đến Active và hai nhánh Cancel từ Scheduled hoặc Active đến Canceled. Chỉ ra cột Status và Quick Actions trên Figma.*

## 02. Requirement Clarification

**Lời dẫn**

Codex đánh dấu những điểm tài liệu chưa nói rõ để QA gửi BA xác nhận. Ví dụ, nếu đồng hồ đang là 14 giờ 00 phút 20 giây và form chỉ hiển thị đến phút, việc chọn đúng 14 giờ phải được xử lý theo phút hiển thị hay theo thời điểm thực?

Trong lượt chạy minh họa, QA để tình huống này ở mục chờ BA. Codex tiếp tục với các kỳ vọng đã rõ: bản nháp vẫn là Draft khi mở lại, event lên lịch thành công vẫn là Scheduled trước giờ gửi, event đã gửi chuyển sang Active và event đã hủy giữ trạng thái Canceled. Bộ 120 case minh họa gồm các case đã có căn cứ để kết luận.

*Hình ảnh — Ghim câu hỏi về đúng phút hiện tại ở mục “Chờ BA”, rồi chuyển sang các quy tắc chuyển trạng thái đã có căn cứ trong Spec Pack.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex đối chiếu requirement với bộ case hiện có theo từng trạng thái. Với Draft, kiểm tra lưu và mở lại. Với Scheduled, kiểm tra trạng thái trước giờ gửi và sau khi gửi thành công. Với Active, kiểm tra Complete và Cancel. Với Completed, đối chiếu trạng thái trên danh sách và mục Event Completed trong History. Với Canceled, kiểm tra History và theo dõi event qua giờ gửi cũ nếu nó đã bị hủy lúc Scheduled.

Có những case cũ dừng ngay khi thấy Canceled xuất hiện. Codex bổ sung một điểm kiểm tra sau giờ gửi cũ, dùng đúng ID để xem event còn ở Canceled và History có phát sinh Event Sent hay không. Kiểm tra ngày giờ và múi giờ vẫn nằm trong bộ case, cùng với kiểm tra trạng thái và các thao tác tương ứng.

*Hình ảnh — Hiện workbook nhóm theo trạng thái. Tô sáng case “Cancel scheduled event” với hai điểm kiểm tra, ngay sau khi hủy và sau giờ gửi cũ.*

## 04. Test Case Generation

**Lời dẫn**

Dựa trên requirement của task và knowledge 360 Plus, Codex tạo bộ test case theo template của QA Team. Mỗi dòng có mã case, độ ưu tiên, điều kiện chạy, dữ liệu, các bước, Expected Result và nguồn của kỳ vọng.

Trong ví dụ này, Codex tạo 120 case, gồm 20 Critical, 30 High, 30 Medium và 40 Low. Một case Critical kiểm tra event đã hủy trước giờ gửi không phát sinh Event Sent. Một case khác đi từ Draft đến Scheduled, Active rồi Completed và đối chiếu cùng ID qua từng bước. Các nhóm còn lại đi qua những tình huống có mức ảnh hưởng thấp dần trong phạm vi task. Cột Priority sẽ quyết định thứ tự Codex đưa từng case vào hàng đợi chạy.

*Hình ảnh — Mở workbook test case. Lần lượt hiện “Critical 20”, “High 30”, “Medium 30”, “Low 40”, rồi hiện tổng “120 test cases”. Phóng vào một dòng có đủ Steps và Expected Result.*

## 05. QA Review & Approval

**Lời dẫn**

Trước khi chạy, QA xem lại phạm vi, mức ưu tiên, dữ liệu và kết quả mong đợi. QA xác nhận môi trường, tài khoản test và múi giờ tham chiếu. QA chốt dữ liệu mẫu cho từng trạng thái, phạm vi thông báo được phép trên môi trường demo và thứ tự chạy từ Critical, rồi đến High, Medium và Low.

Codex dùng chính bộ case vừa được duyệt để bắt đầu. Khi QA xem report sau đó, mỗi mã case sẽ dẫn về đúng dòng trong workbook này.

*Hình ảnh — QA mở workbook, kiểm tra một dòng Critical và xác nhận chạy. Chuyển sang hàng đợi “Critical → High → Medium → Low”, với Critical ở đầu.*

## 06. AI Browser Control

**Lời dẫn**

Codex chọn case Critical đầu tiên trong hàng đợi, mở 360 Plus trên trình duyệt và ghi nhận build cùng múi giờ của tài khoản. Bây giờ nhìn sang cửa sổ trình duyệt. Codex mở Broadcast Events. Trong cảnh này, Codex kiểm tra hai event mẫu cùng dùng mốc gửi 14 giờ 30.

Với event đầu tiên, Codex bấm Save as Draft, tìm lại đúng ID và kiểm tra nhãn Draft. Codex mở lại event, đặt lịch 14 giờ 30, xác nhận trên Review rồi kiểm tra nhãn Scheduled. Cảnh dựng tua đến sau giờ gửi. Khi event đã gửi thành công, Codex thấy Active. Codex mở Details, chọn Complete Broadcast với No Follow-up, rồi kiểm tra nhãn Completed và dòng Event Completed trong History.

Với event thứ hai, Codex dùng Quick Actions để hủy lịch trước 14 giờ 30 và xác nhận nhãn Canceled. Sau giờ gửi cũ, Codex mở lại cùng ID. Expected là event vẫn Canceled và History không có Event Sent sau lần hủy. Trong cảnh minh họa, danh sách lại hiện Active và History có Event Sent sau Event Canceled. Codex đánh dấu Fail và ghi bằng chứng cho cả hai mốc. Sau nhóm Critical, Codex tiếp tục với High, Medium rồi Low.

*Hình ảnh — Chia đôi màn hình. Bên trái là Codex với mã case, mức ưu tiên và bước đang chạy. Bên phải là trình duyệt 360 Plus. Cho thấy Codex bấm Save as Draft, mở lại event để lên lịch, rồi mở Details để Complete Broadcast. Ở case thứ hai, cho thấy thao tác Cancel, nhãn Canceled trước 14:30 và History của đúng event sau 14:30. Nếu dùng giao diện dựng lại, hiện nhãn “Minh họa”.*

*Nhịp dựng — Dùng đồng hồ trên màn hình để báo đoạn tua qua giờ gửi. Giữ cùng ID khi chuyển từ ảnh Canceled sang dòng Event Sent, rồi mới hiện Fail. Sau đó chiếu các mốc 20/120, 50/120, 80/120 và 120/120, mỗi mốc đi cùng tên nhóm vừa chạy xong.*

## 07. Test Results & Evidence

**Lời dẫn**

Khi hết hàng đợi, Codex xuất file Excel Test Execution Report và gửi lại cho QA. Trang tổng hợp của ví dụ này cho thấy đã chạy 120 trên 120 case, với 114 Pass và 6 Fail. QA có thể xem theo từng nhóm: Critical có 18 Pass và 2 Fail, High có 28 Pass và 2 Fail, Medium có 29 Pass và 1 Fail, Low có 39 Pass và 1 Fail.

Trong trang chi tiết, mỗi dòng có mã case, Priority, Expected Result, Actual Result, Status, build và bằng chứng nếu có. Khi một case bị chặn hoặc chưa chạy, report hiển thị trạng thái và lý do ở dòng tương ứng. Ở lần chạy minh họa này, cả 120 case đều có kết quả Pass hoặc Fail.

*Hình ảnh — Hiện file Excel Codex trả về. Mở trang tổng hợp, chuyển sang trang chi tiết rồi lọc Status = Fail. Bấm vào dòng Critical về event đã hủy để mở hai ảnh bằng chứng trước và sau giờ gửi cũ. Gắn nhãn “Dữ liệu minh họa” cạnh số liệu.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

QA lọc sáu dòng Fail và xem các case Critical trước. Với case event đã hủy, QA đối chiếu ID, build, giờ gửi cũ và múi giờ. QA mở History để kiểm tra Event Canceled có trước Event Sent trên cùng event hay không, rồi xác minh lại trên dữ liệu mẫu. Trong ví dụ, QA xác nhận event đã hủy vẫn bị gửi khi đến giờ cũ.

Từ dòng report đó, Codex có thể chuẩn bị bản nháp bug với bước tái hiện, kết quả mong đợi, kết quả thực tế và ảnh. QA kiểm tra bug trùng và quyết định cách xử lý sau khi xác minh.

*Hình ảnh — Từ dòng Fail trong Excel, mở History cạnh requirement. Tô sáng ID, giờ hủy và dòng Event Sent phát sinh sau đó trước khi chuyển sang bản nháp bug.*

## 09. Retest & Regression

**Lời dẫn**

Khi dev đưa build sửa, QA chọn case đã Fail và các case liên quan để chạy lại. Trên build mới, Codex hủy một event mẫu đang Scheduled rồi kiểm tra lại sau giờ gửi cũ. Event phải giữ trạng thái Canceled và History không có Event Sent sau khi hủy. Codex chạy thêm luồng đối chứng: event còn lịch hợp lệ được gửi và chuyển sang Active, sau đó chuyển sang Completed khi Codex xác nhận Complete Broadcast.

QA đối chiếu bằng chứng của hai build và xem kết quả retest ngay trên report. Mỗi dòng ghi rõ build đã chạy để QA biết kết quả đến từ lần nào.

*Hình ảnh — Đặt History trước và sau bản sửa cạnh nhau. Chỉ vào dòng Event Sent trên build lỗi và nhãn Canceled sau giờ gửi cũ trên build đã sửa. Mở các dòng retest và regression trong report.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

QA dùng file report để phản hồi dev. Từ trang tổng hợp, QA thấy bộ 120 case đã chạy qua cả bốn mức ưu tiên. Từ trang chi tiết, QA biết case nào Pass, case nào Fail, dòng nào đã được xác minh và bằng chứng nằm ở đâu.

Sau lượt kiểm tra, QA lưu workbook, report và các xác nhận có liên quan vào knowledge 360 Plus. Lần sau thay đổi luồng lên lịch, gửi, hoàn tất hoặc hủy Broadcast Event, team có thể lấy lại các case, truy về nguồn kỳ vọng và chạy đúng nhóm cần xác minh.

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
