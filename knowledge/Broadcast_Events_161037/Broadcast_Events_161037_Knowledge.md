# Broadcast Events shared knowledge

Story: 161037 | Snapshot: 2026-10-23 | Scope: 34 task, 181 bug

Shared reference for GPT Work and Claude Code. The Word and Markdown copies contain the same source snapshot. For text lookup, read this Markdown; for Word formatting, open the adjacent DOCX. Reverify live requirements, bug states, build and environment before testing. Links to source images are references, not reviewed image content. Credentials are redacted.

# Broadcast Events Knowledge

Story 161037   PLUS 5207   360 Reach R5 0

Tài liệu kiến thức dành cho QA về tạo, gửi, theo dõi và quản lý Broadcast Events. Nội dung tập hợp story, toàn bộ task và bug liên kết trên Azure DevOps, phục vụ phân tích yêu cầu và thiết kế regression.

Ngày chụp nội dung 23 tháng 10 năm 2026 theo giờ Việt Nam. Phạm vi áp dụng của story: Plus, Track, Protect, Collect và AFP.

| Phạm vi | Số lượng |
| --- | --- |
| Story gốc | 1 |
| Task | 34 |
| Bug | 181 |
| Work item liên kết duy nhất | 215 |
| Quan hệ trong tab Links | 216 gồm 215 Child và 1 Related trùng ID 163118 |

## Cách sử dụng tài liệu

Dùng phần tổng hợp để nắm flow và tìm module. Khi cần expected result chi tiết, tra task gốc trong phần Nội dung task đầy đủ. Dùng phần bug để xây dựng regression và nhận biết lỗi lịch sử. Trạng thái Azure phản ánh thời điểm chụp nội dung, không đại diện cho kết quả kiểm thử mới.

Nội dung trường mô tả được giữ bằng ngôn ngữ nguồn. Mật khẩu và chuỗi đăng nhập được che. Các ảnh và link thiết kế được liệt kê ở từng work item để mở lại trong nguồn có quyền truy cập; bản Word chứa đầy đủ văn bản mô tả, không sao chép nội dung nhị phân của các attachment hoặc nội dung nằm trong trang Figma và SharePoint bên ngoài.

## Mục lục

Các đề mục được gắn Heading để tra cứu trong Navigation Pane của Word. Có thể cập nhật mục lục bằng Update Field trong Word.

## Tổng hợp flow và quy tắc chính

### Tạo và cấu hình

Tạo event qua Details, Questionnaire khi được chọn, Recipients, Review và Send or Schedule. Template ghi đè giá trị mặc định và dữ liệu đã nhập. Category quyết định Priority mặc định, người dùng có thể đổi Priority. Ít nhất một delivery channel phải bật để điều hướng và gửi. Xem 161040, 161751, 162079.

### Người nhận và estimated reach

Có thể chọn User, AD Group, Security Role, Smartphone, số điện thoại, email và Recipient List. Include all workspace users và smartphones thêm nguồn nhận tương ứng. Estimated Reach đếm duy nhất recipient có ít nhất một kênh khả dụng trong các kênh bật. Delivery processing loại gửi trùng trên mỗi kênh và resolve nguồn động khi gửi, bao gồm khi đến giờ Scheduled. Xem 161040, 161203, 161204, 161752.

### Vòng đời event

Draft cho bản chưa gửi; Scheduled chờ thời điểm gửi; Active nhận delivery updates và response; Completed và Canceled là trạng thái kết thúc. Quick Actions thay đổi theo trạng thái: Edit và Delete cho Draft hoặc Scheduled; Complete cho Active; Cancel cho Scheduled hoặc Active; Send Follow-Up cho Active hoặc Completed. Xem 161039, 161134, 161136.

### Follow up và nhận phản hồi

Follow-up có thể chọn nhóm recipient và yêu cầu nhập lý do. Complete hoặc Cancel có lựa chọn gửi hoặc không gửi follow-up. Activity hiện tại được cập nhật, push mới trỏ vào Activity đó; SMS và Email mới được phát sinh. Response mới nhất của recipient là response hiện tại; thời gian, comment và thống kê cần cập nhật real time khi event Active. Xem 161136, 161203, 161205.

### History và báo cáo

History mặc định mới nhất trước. Có các activity Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, Event Canceled. Complete hoặc Cancel kèm follow-up tạo một entry kết hợp, không thêm Follow-Up Sent riêng. Lý do gắn với activity và được xuất đầy đủ. Routine edits không tạo entry History mới theo task hiện tại. Xem 161602.

### List và filter

List hiển thị cập nhật gần nhất của event. Search theo title; filter Category và Priority bằng chips; các card trạng thái hỗ trợ chọn trạng thái; hỗ trợ export và show hide columns. Xem 161039, 161986 và các bug module List and Filters.

## Những điểm cần đối chiếu giữa các nguồn

Không tự biến mô tả bug thành yêu cầu mới. Khi expected result của bug và task không thống nhất, kiểm tra ngày cập nhật và xác nhận baseline với người phụ trách.

Task 161134 còn ghi Make a Copy mở Info step, trong khi bug 162353 yêu cầu mở Details. Task 162077 có tiêu đề Add Question nhưng mô tả chứa cấu hình wizard rộng hơn; phải đọc kèm các task thay đổi thay vì suy ra phạm vi từ tiêu đề. Task 161203 yêu cầu resolve nguồn động tại thời điểm gửi, còn bảng mô tả một số recipient trong các task có câu tại thời điểm tạo event; đây là điểm cần thống nhất khi kiểm thử Scheduled.

## Danh mục theo module

### Creation and General Behavior

162349  Bug  Closed  Alert Center > Broadcast Events > Favorite > Favorite section displays only the icon instead of the icon and text

162350  Bug  Closed  Broadcast Events > Create/Edit > Details > Info tab should be removed

162380  Bug  Closed  Smartphone field remains enabled when "Include all workspace smartphones" is selected

162394  Bug  Closed  Portal > 360 Reach > Alert Center does not display the Broadcast Events section

162404  Bug  Closed  Broadcast Events > Create/Edit > Details > Review step > Estimated Reach displays 99.19% instead of 100%

162450  Bug  Closed  Broadcast Events > Create/Edit > Save as Draft > Unable to save a Broadcast Event as a draft

162489  Bug  Closed  Broadcast Events > Create/Edit > Step 1 > Back button is enabled

162522  Bug  Closed  Broadcast Event > Create Broadcast Event > Workspace Admin > Unable to create a Broadcast Event

162527  Bug  Closed  Broadcast Event > View Broadcast Event Details > Breadcrumb displays an incorrect name

162528  Bug  Closed  Broadcast Events > Create/Edit > Save as Draft > Save as Draft button remains enabled after clicking

162557  Bug  Closed  Portal > Workspace > 360 Reach Off > 360 Plus > Alert Center > Broadcast Events are displayed

162915  Bug  Closed  Broadcast Event > Workspace Admin > Unable to Create Broadcast Event

161038  Task  Closed  PLUS-5542 Broadcast Events Create/Edit > Details > Mockup

161040  Task  Closed  PLUS-5209 Broadcast Events Create/Edit > Details

161448  Task  Closed  PLUS-5209 Broadcast Events Create/Edit > Details - BE

161751  Task  Closed  PLUS-5840 Broadcast Events Create/Edit > Details Change Request (1)

161763  Task  Closed  PLUS-5840 Broadcast Events Create/Edit > Details Change Request (1) - BE

162079  Task  Closed  PLUS-5900 Broadcast Events Create/Edit > Details > Change Order (1)

### Delivery and Activity

162340  Bug  Closed  Broadcast Events > Activity > Title, Subtitle, Message > Replacement tokens display instead of actual values

162384  Bug  Closed  Activity > Broadcast Event > View Details > Form loads indefinitely

162409  Bug  Closed  Activity > Broadcast Event item > Incorrect icon is displayed

162504  Bug  Closed  Broadcast Event > Activity > Event Details > Message format is inconsistent

162523  Bug  Closed  Broadcast Event > Send Now a Broadcast > Status and Activity item are not updated in real time

162581  Bug  Closed  Dark Mode > Activity > Broadcast Event > Broadcast Event content is not visible

162585  Bug  Closed  Activity > Broadcast Event > PDF File > Downloaded PDF is not hashed when file hashing is enabled

162586  Bug  Closed  Email > Broadcast Event > Additional Information is displayed when no PDF file is available

162591  Bug  Closed  Broadcast Event list > Delivery Channels column should not be sortable

162912  Bug  Closed  Dark Mode > Activity > Broadcast Event Details > Activity Title Header Is Not Visible

163244  Bug  Closed  Broadcast Event > Email > PDF filename does not match the attachment filename when opened

161339  Task  Closed  PLUS-5439 Broadcast Events Send Now / Scheduled / Update > Delivery Processing - BE

161563  Task  Closed  PLUS - XXXX Broadcast Events > Activity mockup

161866  Task  Closed  Broadcast Events > Activity API Support

### History and Exports

162355  Bug  Closed  Broadcast Events > History > Column title displays "Title" instead of "Broadcast Title"

162399  Bug  Closed  Broadcast Events List > Quick Actions > History button displays incorrect text

162423  Bug  Closed  Alert Center > Broadcast Event > Export CSV/Excel > Title column is missing

162424  Bug  Closed  Alert Center > Broadcast Event > Export JSON > CSV file is downloaded instead of JSON

162425  Bug  Closed  Alert Center > Broadcast Event > Export CSV/Excel/JSON > Delivery Channel > Email and SMS values are missing

162444  Bug  Closed  Broadcast Events > Broadcast History > Cancel Broadcast with No Follow-Up > Broadcast information is displayed incorrectly

162446  Bug  Closed  Broadcast Events > History > Draft item > Draft status label is displayed in grey instead of purple

162473  Bug  Closed  Broadcast Events > History > Activity column > Incorrect text is displayed for Completed and Canceled activities

162691  Bug  Closed  Broadcast Event List > Broadcast Event History > Delivery Channels column should not be sortable

162739  Bug  Closed  Broadcast Events > History > Scheduled Event > Missing Event Scheduled activity on first schedule

162757  Bug  Closed  Broadcast Events > History > Recipients > Targeted recipient count is not displayed

162758  Bug  Closed  Broadcast Events > History > Recipients > Delivery Channels > Missing dash when no communication is sent

162763  Bug  Closed  Broadcast Event > Recipients and Event History > Favorites > Incorrect favorite icon is displayed

162769  Bug  Closed  Broadcast Event > History > Secondary Toolbar > Missing Favorites button

162774  Bug  Closed  Broadcast Event > Broadcast Event List > Export CSV, Excel, and JSON > Sent Date does not include time

162799  Bug  Closed  Broadcast Event > Scheduled and Draft Event > View History > Incorrect Recipient List breadcrumb is displayed

162802  Bug  Closed  Broadcast Event > History > Scheduled and Draft Events are incorrectly logged multiple times

162949  Bug  Closed  Broadcast Event > Broadcast History > Export CSV, Excel, JSON > Reason Column Is Missing from Exported Files

162950  Bug  Closed  Broadcast Event > Recipient List > Export CSV, Excel, JSON > Additional Comments Column Is Missing from Exported Files

162959  Bug  Closed  Broadcast Events > History > Draft and Scheduled Items > Subsequent Edits Overlap with the Initial History Entries

162992  Bug  Closed  Broadcast Event > History > Event Sent History Is Not Displayed as the Latest Entry After Changing a Scheduled Event to Send Now

162995  Bug  Closed  Broadcast Event > History > File Hashing Enabled > Export CSV, Excel, JSON > Downloaded Files Are Empty (0 KB)

163052  Bug  Closed  PLUS-6173 Broadcast recipient exports omit the time from Response Time

163054  Bug  Closed  PLUS-6174 Broadcast recipient exports show a location age when no location exists

163055  Bug  Closed  PLUS-6176 Completing or canceling a Broadcast Event without a follow-up does not create a History entry

163056  Bug  Closed  PLUS-6177 Broadcast Event History omits the activity time from the table and exports

163057  Bug  Closed  PLUS-6179 Broadcast Event History exports omit the Activity column

163058  Bug  Closed  PLUS-6180 Broadcast Event History JSON export downloads with a CSV file extension

163060  Bug  Closed  PLUS-6182 Completing a Broadcast Event fails to preserve its final response totals in the list and exports

163301  Bug  Closed  PLUS-6256 Excel export from Broadcast Events list does not download a file

163339  Bug  New  Broadcast Events > Event History > Activity Date and list Sent Date do not update when an event is Completed or Canceled

161602  Task  Closed  PLUS-5773 Broadcast Events > History

161609  Task  Closed  PLUS-5773 Broadcast Events > History - Mockup

161719  Task  Closed  PLUS-5773 Broadcast Events > History - BE

### Lifecycle and Follow Up

162395  Bug  Closed  Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog > Reason text contains multiple asterisks

162401  Bug  Closed  A recipient can still submit a response to a Broadcast Event after the event status has changed to Canceled or Completed.

162418  Bug  Closed  Alert Center > Broadcast Event > Send Follow-Up > Unable to send a follow-up for the second time

162420  Bug  Closed  Activity > Broadcast Event > Send Follow-Up > Event is not updated in real time

162511  Bug  Closed  Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > Response Mode should be read-only

162512  Bug  Closed  Activity > Broadcast Event items before Completed/Canceled > Response fields should be hidden

162533  Bug  Closed  Broadcast Events > Cancel Broadcast Event > Cancel with No Follow-Up > Unable to cancel the Broadcast Event

162554  Bug  Closed  Broadcast Events > Follow-Up a Broadcast Event > Activity > Activity details are blank until page refresh

162635  Bug  Closed  Broadcast Event > Recipients > Completed Broadcast Event > Missing Follow-Up button

162638  Bug  Closed  Broadcast Event > Recipients > Completed Broadcast Event > Missing initial avatar for SMS recipients

162654  Bug  Closed  Broadcast Event > Broadcast Event List > Make a Copy of Follow-Up / Canceled / Completed Broadcast Event > Copy content is not displayed in the latest event

162725  Bug  Closed  Broadcast Event > Recipients > Standard Response > Complete or Cancel a Broadcast Event > Action buttons are not updated in real time

162737  Bug  Closed  Broadcast Event List > Quick Actions > Active Event > Missing Complete button

162765  Bug  Closed  Broadcast Events > Completed Broadcast Event > Recipients > Complete Broadcast and Cancel Broadcast buttons are displayed

162766  Bug  Closed  Broadcast Events > Canceled Broadcast Event > Recipients > Action buttons are displayed

162928  Bug  Closed  Dark Mode > Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > "No Follow-up Message" Text Is Not Visible

163034  Bug  Closed  Broadcast Event List > Sending a Follow-Up Changes a Completed Broadcast Event's Status to Active

163118  Bug  Closed  PLUS-6194 Send Follow-Up disables Response Mode for an active event originally sent with None

163166  Bug  Closed  Broadcast Event List > Sent Date Is Not Displayed After Completing or Canceling a Broadcast Event Without a Follow-Up

163326  Bug  Closed  Broadcast Events > Status changes to Active instead of remaining Completed after sending two follow-up events

163340  Bug  Resolved  Broadcast Events List > Quick Actions > Make a Copy > Delivery channels and Response Mode are not copied from a Completed event

161136  Task  Closed  PLUS-5554 Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog

161137  Task  Closed  PLUS-5593 Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog Mockup

161203  Task  Closed  PLUS-5439 Broadcast Events Send Now / Scheduled / Follow-up > Delivery Processing

161205  Task  Closed  PLUS-5471 Broadcast Events Send Now / Scheduled / Follow-Up > Receipt Processing

161338  Task  Closed  PLUS-5554 Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog - BE

### List and Filters

162338  Bug  Closed  Broadcast Events List > Create Broadcast > Today filter does not display broadcasts

162344  Bug  Closed  Broadcast Events > Filters panel > Filter count does not match the filtered list

162353  Bug  Closed  Broadcast Events List > Quick Actions > Make a Copy > Duplicate event is not opened in the Details step

162405  Bug  Closed  Broadcast Events List > Category column > Incorrect category icon is displayed

162427  Bug  Closed  Alert Center > Broadcast Event > Status column > Tooltip is displayed when hovering over the status badge

162448  Bug  Closed  Broadcast Event List > No Broadcast Events UI > Date filter is missing from the secondary toolbar

162449  Bug  Closed  Broadcast Event List > No Broadcast Events UI > Subtitle text and "New Broadcast Event" button are missing

162494  Bug  Closed  Broadcast Events List > Quick Actions > Incorrect Copy icon is displayed

162556  Bug  Closed  Broadcast Events List > No Data UI > Created Broadcast Event is not displayed

162558  Bug  Closed  Broadcast Events > Create/Edit > Save as Draft > Broadcast List > Category and Priority display values when not selected

162567  Bug  Closed  Broadcast Event List > Delete Broadcast Event > Delete dialog displays an incorrect name

162772  Bug  Closed  Broadcast Event > Broadcast Event List > Date Range > Filter Today > Incorrect date range text is displayed

162943  Bug  Closed  Broadcast Events > List Shows No Data on Initial Load Until Clear Filter Is Clicked

163004  Bug  Closed  Broadcast Event List > Broadcast Events Sent Now Are Not Displayed in the Today Filter for UTC-5 Users

163341  Bug  Resolved  Broadcast Events List > Quick Actions > Make a Copy > List and status cards do not show the new duplicate Draft until the page is reloaded

163342  Bug  Active  Broadcast Events List > Event Details > Quick Actions > Share Live Link buttons are missing for users and smartphones with locations

161039  Task  Closed  PLUS-5208 Broadcast Events List

161134  Task  Closed  PLUS-5213 Broadcast Events List > Quick Actions

161135  Task  Closed  PLUS-5214 Broadcast Events List > Click Row

161337  Task  Closed  PLUS-5208 Broadcast Events List - BE

161986  Task  Closed  PLUS-5875 Broadcast Events List > Change Order (1)

### Questionnaire

162465  Bug  Closed  Broadcast Events > Create/Edit > Questionnaire step > Add Question button remains enabled without a question

162466  Bug  Closed  Broadcast Events > Create/Edit > Questionnaire step > Quick Action > "Quick Action" text is displayed

162467  Bug  Closed  Broadcast Events > Create/Edit > Response Mode None or Standard Response > Skipped Questionnaire stepper is displayed

162487  Bug  Closed  Broadcast Events > Create/Edit > Questionnaire step > Incorrect search placeholder text

162488  Bug  Closed  Broadcast Events > Create/Edit > Questionnaire step > Search does not return matching questions

162491  Bug  Closed  Broadcast Events > Create/Edit > Step 1 > Response Mode Questionnaire > Next button navigates to Recipients instead of Questionnaire

162530  Bug  Closed  Activity > Broadcast Event Questionnaire > Multiple-selection answers are displayed as a dropdown list

162531  Bug  Closed  Activity > Broadcast Event Questionnaire > Long question text is truncated

162532  Bug  Closed  Email > Broadcast Response Screen > Broadcast Event Questionnaire > Unable to scroll when 4 or more questions are displayed

162559  Bug  Closed  Activity > Questionnaire > Required badge is incorrectly sized and aligned, causing inconsistent question layout and excessive text wrapping

162631  Bug  Closed  Broadcast Event List > Send Follow-Up > Questionnaire Response > Question is not displayed in Activity, Email, or SMS

162694  Bug  Closed  Broadcast Event List > Recipients > Questionnaire Mode > Response column > Chip should display "Responded" instead of "Acknowledged"

162696  Bug  Closed  Broadcast Event List > Recipients > Questionnaire Mode > Response filter count is not updated correctly

162733  Bug  Closed  Broadcast Event List > Questionnaire Event > Follow-Up Event > Email, Activity, and SMS Response > Unable to submit response

162787  Bug  Closed  Broadcast Event > Scheduled Event > Questionnaire > Save as Draft button is incorrectly displayed

162831  Bug  Closed  Broadcast Event > Recipients > Questionnaire Mode > Filter Responded > All recipients are displayed instead of responded recipients

162833  Bug  Closed  Broadcast Event > Recipients > Questionnaire Mode > Follow-Up > Answer with Follow-Up Event > Recipient response is not updated in the list

162844  Bug  Closed  Workspace Settings > Broadcast Template / Broadcast Event List > Questionnaire Mode > Edit Question > Previous Question's Answer Is Not Displayed

162846  Bug  Closed  Workspace Settings > Broadcast Template / Broadcast Event List > Questionnaire Mode > Drag and Drop Cannot Move an Item to the End of the Question List

162920  Bug  Closed  Broadcast Events > Questionnaire Mode > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > Recipient List Displays Incorrect Response Options

162945  Bug  Closed  Broadcast Template > Questionnaire > Missing Answer Type Chip for Multi-Select Questions

162958  Bug  Closed  Users in Broadcast Event Management > New/Edit Broadcast > Select Broadcast Template > Recipient and Questionnaire Lists Do Not Load

163165  Bug  Closed  Broadcast Event List > Send Follow-Up > Questionnaire Option Is Displayed for None and Standard Response Modes

162077  Task  Closed  PLUS-5902 Broadcast Events Create/Edit > Add Question

162078  Task  Closed  PLUS-5903 Broadcast Events Create/Edit > Add Question Mockup

162123  Task  Closed  PLUS-5902 Broadcast Events Create/Edit > Add Question - BE

163254  Task  Closed  Activity and Webpage Response > Required Questions > Display Completion Status Indicators

### Recipients and Responses

162343  Bug  Closed  Broadcast Events > Edit Draft Broadcast > Remove and add new recipient > Save Broadcast > Endpoint returns 404 error

162383  Bug  Closed  Broadcast Events List does not update response information after recipient submits a response

162385  Bug  Closed  Broadcast Event Details > Recipient response information is not updated after a response is successfully submitted

162441  Bug  Closed  Broadcast Events > Create/Edit > Details > Recipient step > Security Role > Unable to scroll to view more items

162451  Bug  Closed  Broadcast Events > Create/Edit > Recipient > Smartphone > Review step > Mobile App (Push) count is not counted

162495  Bug  Closed  Broadcast Events > Create/Edit > Step 1 > Response Mode None or Standard Response > Next button navigates to Send or Schedule instead of Recipients

162498  Bug  Closed  Broadcast Events > Create/Edit > Recipients > Security Role > Project/Subsite name is incorrectly displayed

162552  Bug  Closed  Broadcast Events > Response Mode = None > Send or Schedule > Schedule for Later > Broadcast Event remains scheduled after the scheduled time

162553  Bug  Closed  Broadcast Events > Response Mode = None > Send Now > Broadcast Event remains scheduled after clicking Send Now

162566  Bug  Closed  Broadcast Event > SMS Link on Mobile > Response form content is squeezed

162637  Bug  Closed  Broadcast Event > Recipients > Smartphone recipient displays "Unknown Recipient" instead of Device Name

162641  Bug  Closed  Broadcast Event > Activity > Event Details > Submit a Response > Button and confirmation message break the UI

162642  Bug  Closed  Broadcast Event > Recipients > Response Time column > Display actual time in the Response Time

162643  Bug  Closed  Broadcast Event > Recipients > Response Time column > Display "—" when Response is "No Response"

162645  Bug  Closed  Broadcast Event > Recipients > Response Time column > Display actual time in the Response Time

162646  Bug  Closed  Broadcast Event > Recipients > Reported Ago > Reported Ago format is inconsistent

162647  Bug  Closed  Broadcast Event > Recipients > Clear Filters > Recipient list is not restored to the default list

162648  Bug  Closed  Broadcast Event > Recipients > Search > Incorrect search placeholder text

162650  Bug  Closed  Broadcast Event > Recipients > Header Filters > Incorrect "Acknowledged" label and missing "Need Help" icon

162651  Bug  Closed  Broadcast Event > Recipients > User > Quick Actions > Share Live Link > Unable to share user's live link

162653  Bug  Closed  Broadcast Event > Recipients > User > Quick Actions > Share Live Link button is missing for users with location

162665  Bug  Closed  Broadcast Event > Recipient response row is not updated after recipient submits a response

162668  Bug  Closed  Broadcast Event > Recipients > Search > Search does not work after clearing filters

162670  Bug  Closed  Broadcast Event > Additional Comment column is missing from the Recipient Response list

162681  Bug  Closed  Broadcast Event > Recipients > Bulk Select should not be disabled

162722  Bug  Closed  Broadcast Event > Recipients > Search > Search results do not update the All Recipients filter count

162723  Bug  Closed  Broadcast Event > Recipients > Standard Response > Response Acknowledged > Need Help filter count is incorrect

162724  Bug  Closed  Broadcast Event > Recipients > Standard Response > User avatar is not displayed

162742  Bug  Closed  Broadcast Event > Recipients > Standard Response > Device icon and marker are inconsistent with Device List

162778  Bug  Closed  Broadcast Event > Recipients > Recipient added to multiple source delivery channels > Duplicate recipient is displayed

162830  Bug  Closed  Broadcast Event > New/Edit Broadcast > Response Mode = None > Send Now > Event is incorrectly scheduled instead of sent immediately

162839  Bug  Closed  Broadcast Event > Response Mode = None > Activity, SMS, Email > Response Form > Additional Comment field is incorrectly displayed

162923  Bug  Closed  Dark Mode > Activity > Broadcast Event Details > Response Title Is Not Visible

162929  Bug  Closed  Broadcast Events > Recipient List > Response Column > Tooltip Is Incorrectly Displayed on Hover

162944  Bug  Closed  Settings > Customize > Recipient Lists > Step 2 – Missing Recipient Selection Fields

163033  Bug  Closed  SMS & Email Link and Activity > Event Response Webpage > Incorrect Broadcast Event Title Is Displayed

163355  Bug  Resolved  Broadcast Events List > New/Edit Broadcast Event > Recipient Step > Recipient checkbox is not checked when the recipient is added

161204  Task  Closed  PLUS-5457 Broadcast Event > [Broadcast Event Title] > Recipients

161206  Task  Closed  PLUS-5617 Broadcast Event > [Broadcast Event Title] > Recipients Mockup

161340  Task  Closed  PLUS-5471 Broadcast Events Send Now / Scheduled / Update > Receipt Processing - BE

161341  Task  Closed  PLUS-5457 Broadcast Event > [Broadcast Event Title] > Recipients - BE

161752  Task  Closed  PLUS-5841 Broadcast Event > [Broadcast Event Title] > Recipients Change Request (1)

161764  Task  Closed  PLUS-5841 Broadcast Event > [Broadcast Event Title] > Recipients Change Request (1) - BE

### Scheduling

162347  Bug  Closed  Broadcast Events > Create/Edit > Details > Send or Schedule > Schedule for Later > Incorrect Date and Time field labels

162389  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Send Now > Broadcast Event status does not update in real time

162391  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Schedule for Later toggle content is incorrectly aligned

162392  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Date and Time fields are not disabled when Schedule for Later is not selected

162443  Bug  Closed  Broadcast Events > Create/Edit > Details > Send or Schedule > Send button remains enabled after clicking

162453  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Send Now and Schedule for Later icons are not center-aligned

162454  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Time Zone field is blank after reopening a scheduled event

162455  Bug  Closed  Broadcast Events > Create/Edit > Send or Schedule > Schedule Broadcast button remains enabled with an invalid Time Zone

162573  Bug  Closed  Broadcast Events List > Sent Date > Time is missing from the Sent Date field

162583  Bug  Closed  Dark Mode > Broadcast Event > New/Edit Broadcast > Send or Schedule step > Send Now and Schedule for Later options are not visible

162753  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Past dates can be selected

162785  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Date 7 is incorrectly disabled for UTC-5 users

162811  Bug  Closed  Broadcast Events > Create > Details > Send or Schedule > Time Zone does not match Account > Preferences > Date & Time

162825  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Invalid Date and Time text color is incorrect

162865  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Scheduled Time Is Incorrectly Affected by Daylight Saving Time

162869  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Incorrect Time Zone Name Is Displayed

162913  Bug  Closed  Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Clicking the Date Field Does Not Open the Date Picker

### Templates

162337  Bug  Closed  Broadcast Events > Create/Edit > Details > Broadcast Template > "No Template Selected" option is missing

162520  Bug  Closed  Broadcast Events > Create/Edit > Broadcast Template > No Template Selected > Default values are missing

162525  Bug  Closed  Settings > Templates > Broadcast > Duplicate name is not detected when the new template name contains leading spaces

162576  Bug  Closed  Broadcast Events List > Send Follow-Up using another Broadcast Template > Event details are not updated

162579  Bug  Closed  Broadcast Event List > Delete Broadcast Event > Delete dialog > Incorrect "template" text is displayed

162587  Bug  New  Settings > Templates > Broadcast Events > Edit > Recipients > Count column is pushed out of view when recipient name is too long

162590  Bug  Closed  Broadcast Event > Select Template with PDF File > Send Broadcast > Endpoint returns 403 error

162594  Bug  Closed  Broadcast Event List > Send Follow-Up / Cancel / Complete Broadcast Dialog > Changing template incorrectly changes Response Mode

162863  Bug  Closed  Workspace Settings > Template > Broadcast > Copied Template Does Not Include the Original PDF File

162879  Bug  Closed  Workspace Settings > Templates > Broadcast > Edit Template > Template Cannot Be Saved After Replacing Recipients with All Users and All Devices

162882  Bug  Closed  Workspace Settings > Templates > Broadcast > Edit Template > All Workspace Smartphones Recipient Name and Badge Are Inconsistent

162999  Bug  New  Settings > Templates > Broadcast > Inactive Users and Smartphones Are Displayed in Recipients

163190  Bug  Closed  Settings > Broadcast Template > PDF File Is Not Saved When the File Name Contains the ° Character

161992  Task  Closed  Create Mockup for Broadcast Event Email Template

161994  Task  Closed  Create Mockup for Broadcast Event SMS Template

## Story gốc đầy đủ

### 161037 PLUS-5207 R5.0 > 360° Reach > Broadcast Events

Loại User Story   |   Trạng thái Active   |   Module Creation and General Behavior

Mở work item 161037

#### Description

As a user, I can create, send, monitor, and manage Broadcast Events using Recipient Lists and configurable Questionnaires, so that I can communicate with targeted recipients and collect the information needed for operational or administrative activities.

Applicable to: Plus, Track, Protect, Collect and AFP

## Nội dung task đầy đủ

### 161038 PLUS-5542 Broadcast Events Create/Edit > Details > Mockup

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 161038

#### Description Task v2

- Create a Figma mockup of the Broadcast Events > Create/Edit screen  Based on attached (PDF) & linked story for the actual screen.

- Edits to the original

- Ignore styles and fonts used in attached PDF.

- The Broadcast Events & Broadcast Events Templates should be worked together as they are very similar.

Changes to existing mockup.

Broadcast Event Templates

Step 1 - Name, Description

- No changes yet

Step 2 - Details

- Send alert via and Response required need to be together with response below the sending methods.

- PDF Attachment needs to be below the message.

- Subheads for “Content” and “Delivery”.

Step 3 - Remove this step

Step 4 - Recipients

- Move "Include all workspace users” and helper text to Add Recipients section.

- Remove the numbering for “Add Recipients”, “Selected recipient(x)"

- Remove "Add recipients for this broadcast template. All recipients in the list will receive this event when the template is used."

- Remove "All current and future users in this workspace will receive this event."

- Recipient Table

Step 5 - Review

- Remove “Impacted Area"

- Move Mobile App (Push), Email, SMS Text to the right of the Event Details in the same box.

- In Event Details add a back icon to the top right of the section.

- Show 2 versions of Estimated Reach  100% - Similar to what is shown    <100% - Progress is red and button “Unreachable Users” this button will show a version of the user list with the unreachable users.

Work item tham chiếu: 161037, 161009

### 161039 PLUS-5208 Broadcast Events List

Loại Task   |   Trạng thái Closed   |   Module List and Filters

Mở work item 161039

#### Description Task v2

- Ability to view Broadcast Events  latest update  in a consolidated list.

- Ability to open a Broadcast Event detail screen from the list.

- Ability to perform row-level Quick Actions from the Broadcast Events list.

- Ability to sort Broadcast Events.

- Ability to filter Broadcast Events.

- Ability to filter Broadcast Events by status in the header filters.

- Ability to keyword search Broadcast Events.  Search by Title

- Ability to export Broadcast Event list.

- Ability to show or hide columns in the Broadcast Events list.

Access Point:  Main Menu > Alert Center > Broadcast Events

Placement:  1st Submenu

Visibility : Only visible within workspace with 360° Reach enabled.

TOOLBAR

| Label | Component | Description |
| --- | --- | --- |
|  | Breadcrumbs | Displays the breadcrumb path. |
|  |  |  |
| Path:    [Home Icon] > Alert Center > Broadcast Events |  |  |
| < | Button | Decreases the selected range by 1 |
| See Details | Text | Displays the selected date range. Format is   based on the range selected. |
|  |  |  |
| Day : |  |  |
|  |  |  |
| Week : This   Week, Next Week, August 10 - 16 2026 |  |  |
|  |  |  |
| Month : Jul   2026 |  |  |
|  |  |  |
| Year : 2026 |  |  |
|  |  |  |
| All : All   Broadcast Events |  |  |
|  |  |  |
| Default:    Today |  |  |
| > | Button | Increased the selected range by 1 |
| [Export   Icon] | Button | Allows the user to download the list as CSV,   Excel or JSON |
|  |  |  |
| Hover Text:    Export |  |  |
| … | Button | Displays the More Actions Menu |
|  |  |  |
| Menus:    Favorite/Unfavorite, Rate Range |  |  |
| [Leading   Icon] Filter | Button | Action:  Opens the slide   out filter. |

HEADER FILTERS

| Label | Component | Description |
| --- | --- | --- |
| All   Broadcast | Header Filter | Action:  Clears and   unselects any selected status filters so no events are filtered by status. |
|  |  |  |
| [Count] [inventory_2 (gray)] |  |  |
| Draft | Header Filter | Action:  Clears and   unselects  All Broadcasts  if   selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [edit_note (Purple)] |  |  |
| Scheduled | Header Filter | Action:  Clears and   unselects  All Broadcasts  if   selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [schedule (Blue)] |  |  |
| Active | Header Filter | Action:  Clears and   unselects  All Broadcasts  if   selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [play_circle (Green)] |  |  |
| Completed | Header Filter | Action:  Clears and   unselects  All Broadcasts  if   selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [check_circle (Green)] |  |  |
| Canceled | Header Filter | Action:  Clears and   unselects  All Broadcasts  if   selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [cancel (Red)] |  |  |

COLUMNS

| Label | Description |
| --- | --- |
| Title | Latest Broadcast Title associated with the event. For Draft or Scheduled events, displays the currently configured title. After sending, displays the title from the most recently sent original broadcast, follow-up, or final update. |
| Status | Current Broadcast Event lifecycle state. Values: Draft, Scheduled, Active, Completed, Canceled. |
|  |  |
| Definitions: |  |
|  |  |
| All Broadcasts  - Displays all broadcast events |  |
|  |  |
| Draft  –   Broadcast Event has been created but has not been sent or scheduled. |  |
|  |  |
| Scheduled    – Broadcast Event is configured and queued to send at a future date and time. |  |
|  |  |
| Active  –   Broadcast Event has been sent and is actively collecting delivery updates,   acknowledgements, or responses. |  |
|  |  |
| Completed    – Broadcast Event has reached its end state and no longer requires delivery   or response tracking. |  |
|  |  |
| Canceled  –   Broadcast Event was stopped before completion by an authorized user. |  |
|  |  |
| Default :   All Broadcasts |  |
|  |  |
| Status / Material Icon |  |
|  |  |
| All = inventory_2 (gray) |  |
|  |  |
| Draft = edit_note (Purple) |  |
|  |  |
| Scheduled = schedule (Blue) |  |
|  |  |
| Active = play_circle (Green) |  |
|  |  |
| Completed = check_circle   (Green) |  |
| Canceled = cancel (Red) |  |
| [Leading   Icon] Category | Latest Category associated with the event. For Draft or Scheduled events, displays the currently configured category. After sending, displays the category from the most recently sent original broadcast, follow-up, or final update. Values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. |
|  |  |
| Category / Material Icons |  |
| @tim.do@knowmadics.com  I’ll update the remote board with  Category :  Emergency  =  crisis_alert  using  Warn Color ; Urgent Advisory  =  warning  using  Caution Color ; Operational  =  settings  using  Info Color ; Administrative  =  description  using  Unknown/Neutral Color ; Test / Drill  =  work_alert  using  Purple Accent Color . |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
| [Leading   Icon] Priority | Latest Priority associated with the event. For Draft or Scheduled events, displays the currently configured priority. After sending, displays the priority from the most recently sent original broadcast, follow-up, or final update. Values: Critical, High, Normal, Low. |
|  |  |
| Priority / Material Icons |  |
|  |  |
| Critical = flag (red) |  |
| High = flag (orange) |  |
| Normal = flag (gray) |  |
| Low = outlined_flag (gray) |  |
| Recipients | Latest recipient selection associated with the event. For a follow-up sent to a subset, displays the targeted count and total event recipients, such as   17 of 125 . |
| Delivery   Channels | Latest Delivery Channels associated with the event. For Draft or Scheduled events, displays the currently configured channels. After sending, displays the channels used for the most recently sent original broadcast, follow-up, or final update. |
| Response Mode | Indicates how recipients are expected to respond to the Broadcast Event. Values:  None ,  Standard Response , or  Questionnaire . |
| Responded | Latest response rate, calculated using each recipient’s latest response to this update. |
| Need   Help | Latest event-wide number of recipients whose latest response is Need Help. |
| Sent Date | D ate and time of the most recent activity associated with the event, including creation, scheduling, sending, follow-up, completion, or cancellation. |
| Sent By | User who performed the most recent activity. |
| Quick   Actions | Row-level actions. See related task. |

FILTERS

| Label | Component | Description |
| --- | --- | --- |
| Filters | Filter Panel | Action:  Opens from the   Broadcast Events list toolbar. |
| Category | Multi-Select Chips | Selections:  Emergency,   Urgent Advisory, Operational, Administrative, Test / Drill |
| Default:    All |  |  |
| Priority | Multi-Select Chips | Selections:  Critical,   High, Normal, Low |
| Default:    All |  |  |

Ảnh nguồn 1

Work item tham chiếu: 161037, 161337, 163060

### 161040 PLUS-5209 Broadcast Events Create/Edit > Details

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 161040

#### Preview of markdown for control Description Task v2

Ability to disable all delivery channels. When none are enabled, display “Enable at least one delivery channel.” below Send alerts via. Disable Next and Back and prevent step-tab navigation until a channel is enabled. Cancel remains available.

Ability to review enabled delivery channels only: hide disabled delivery channels and their counts. Estimated reach is the percentage of unique selected recipients with at least one channel enabled for the event and usable by that recipient. Count each recipient once.

- Ability to default fields based on a selected template.

- Ability to enter title, subtitle and message with replacement tokens.

- Ability to select the communication channels..

- Ability to attached a PDF that will be sent out with the broadcast as a hyperlink. similar to rules.

- Ability to set if a response is required.

- Ability to Create/Edit Broadcast Event details, including Category, Priority, Delivery Channels, Title, Subtitle, Message, PDF Attachment, and Response mode ( None ,  Standard Response , and  Questionnaire ).

- Ability to search & add recipients by their: Name or AD Group, Security Role, Mobile, Email Address or smartphone.   Ability to add all workspace users.  Ability to add all workspace smartphones.

- Ability to review all configured sections before saving, including Details, Recipients, and Delivery Channels.

- Ability to send or schedule the event for the future.

- Ability to save an event as a draft.

- Ability to select the recipients from a predefined recipients list.

- Ability to configurable Questionnaire Questions. See related task

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| Create Broadcast Event / Edit Broadcast Event | Dialog | Title: Create Broadcast Event or Edit Broadcast Event, depending on whether a new or existing Broadcast Event is being edited. |
| Details | Stepper |  |
| Broadcast Template | Single Select | Selections: List of active broadcast templates. When selected, all fields from the template override default or user-entered values. Placeholder: Select a Template. Default: Default template, if available. |
| Title* | Text w/ Token Insert | Default: [category] Alert. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| Subtitle | Text w/ Token Insert | Default: [category] Alert. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| Message* | Text w/ Token Insert | Default: Attention: This is a [priority] [category] notification from [Workspace Name]. Please review this information and follow any provided instructions. Additional updates will be provided as information becomes available. [Workspace Name]. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| PDF Attachement (optional) | Label |  |
| Upload PDF | Button | Allows the user to select one PDF to send with the alert. Enabled only when a PDF has not been uploaded. |
| Uploaded PDF | Chip | Displays the uploaded PDF with the ability to remove it. |
| Category* | Single Select | Selections: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. Default: None. |
| Priority* | Single Select | Selections: Critical, High, Normal, Low. Default is based on the selected category, but the user can override it. Emergency = Critical; Urgent / Advisory = High; Operational = Normal; Administrative = Low; Test / Drill = Low. |
| Delivery | Subhead | A subhead label above the fields that define how the content is delivered. |
| Send alerts via | Label | Switches: Activity & Push Notifications, Email, SMS. Defaults: All On. |
| Activity & Push Notification | Switch | Default: On. |
| Email | Switch | Default: On. |
| SMS | Switch | Default: On. |
| Response Mode | Single Select | Selections: None, Standard Response, Questionnaire. Default: Standard Response. |
| Questionnaire | Stepper | Visible when Response Mode is Questionnaire. |
| Add Question | Button | Opens the Add Questionnaire Question dialog. |
| Questionnaire Question | Table | Displays question order, question text, answer type, required status, conditional status, and Quick Actions. |
| Order | Column | Displays the question position and provides a drag handle for reordering questions. |
| Question | Column | Displays the question text shown to the recipient. Long questions may be truncated, with full text available on hover or focus. |
| Answer Type | Column | Identifies how the recipient will answer: Short text, Single select, or Multi-select. |
| Required | Column | Indicates whether the recipient must answer the question. Values: Yes or No. |
| Display Rule | Column | Indicates whether the question is always displayed or shown based on a previous answer. Example: Bringing a Guest? = Yes. |
| Quick Actions | Column | Edit opens the Questionnaire Question dialog. Remove removes the question. |
| Recipients | Stepper |  |
| Add recipients | Label |  |
| Search and add users, AD groups, security roles, mobile numbers, or email addresses. | Label |  |
| User or AD Group | Label |  |
| Search by name of AD group | Text w/ Search | Searches for and selects individual users or Active Directory groups. Selected matches are added to the table. Enabled when Include all workspace users is unchecked. |
| Security Role | Label |  |
| Search security roles | Text w/ Search | Searches for and selects security roles. All users assigned to the selected role when the broadcast event is created will be included as recipients. Enabled when Include all workspace users is unchecked. |
| Mobile Number | Label |  |
| +1 555-555-5555 | Text w/ Search | Allows entry of a mobile phone number as a direct SMS recipient. Selected matches are added to the table. |
| Email Address | Label |  |
| user@company.com | Text w/ Search | Allows entry of an email address as a direct email recipient. Selected matches are added to the table. |
| Include all workspace users | Checkbox | When checked, an All Workspace Users row is added to the table. If unchecked, that row is removed. Default: Off. |
| Include all workspace smartphones | Checkbox | When checked, an All Workspace Smartphones row is added to the table. If unchecked, that row is removed. Default: Off. |
| Selected recipients (X) | Label | X is replaced with the number of selected recipients. |
| These recipients will receive the broadcast. | Label |  |
| Remove Selected | Button | Removes selected rows from the table. |
|  | Table |  |
| Checkbox | Column | Selects one or more recipient rows for bulk actions, such as Remove Selected. |
| Name | Column | Displays the recipient name, group name, security role, mobile number, or email address. |
| Type | Column | Identifies the recipient type: User, AD Group, Security Role, Mobile Number, or Email Address. |
| Contact/Identifier | Column | Displays the primary email, phone number, role name, or group identifier. |
| Count | Column | Shows the current number of recipients represented by the row. |
| Quick Actions | Column | Provides row-level actions for managing the recipient entry. Remove removes the row from the table. |
| Review | Stepper |  |
| Please review the details below before sending or scheduling this broadcast. | Label |  |
| Event Details | Section | Displays the broadcast event content and configuration. Fields displayed: Template Name, Title, Subtitle, Message, Category, Priority, Response Required, Response Due, Attachment. |
| Recipients & Delivery Channels | Right side of Event Details section | Total Selected; Mobile App (Push) Recipient Count; Email Recipient Count; SMS Recipient Count. |
| [Back Icon] | Button | Takes the user back to the Details step. Placement: Top/right of the Event Details section. |
| Estimated Reach | Section | Displays the estimated reach of selected recipients. Fields displayed: Estimated Reach and Delivery Channel Availability Summary. |
| [X] | Percentage | Percentage of reachable recipients. Estimated Reach (%) = (Recipients with at least one valid delivery channel / Total selected recipients) × 100. Color: Green when 100%; otherwise amber. |
|  | Progress Bar | Displays the percentage of reachable recipients. Color: Green when 100%; otherwise amber. |
|  | Colored Text Area | Visible when reach is below 100%. Displays: [X] recipients will not receive this broadcast. Click to view those recipients. |
| View Recipients | Button | Opens the user list containing recipients who will not receive the event. Visible when reach is below 100%. |
| Send or Schedule | Stepper |  |
| Send or Schedule — Choose when you want this broadcast to be delivered. | Label |  |
| Delivery Timing | Label |  |
| Send Now — Send this broadcast immediately to all recipients. | Radio Button | Default: Selected. |
| Schedule for Later — Choose a date and time to send this broadcast. | Radio Button | Default: Unselected. |
| Date* | Date | Sets the date, time, and time zone when the broadcast is sent. Default: None. Required when Schedule for Later is selected. |
| Time* | Time | Default: Workplace Settings > General > Date & Time > Timezone, if configured; otherwise none. Required when Schedule for Later is selected. |
| Time Zone* | Single Select | Default: None. Required when Schedule for Later is selected. Selections: All time zones supported by 360º, matching the Time Zone field on Account > Preferences > Date & Time. |
| Labels | Button Area |  |
| Save as Draft | Button | Saves the Broadcast Event as a draft. |
| Cancel | Button | Closes the dialog without saving. |
| Back | Button | Advances to the previous step. Visible when not on the first step. |
| Next | Button | Advances to the next step. Visible when not on the last step. |
| Send Broadcast Now / Schedule Broadcast | Button | Sends the Broadcast Event. Visible on the last step. Label when Send Now is selected: Send Broadcast Now. Label when Schedule for Later is selected: Schedule Broadcast. |

user@company.com

### 161134 PLUS-5213 Broadcast Events List > Quick Actions

Loại Task   |   Trạng thái Closed   |   Module List and Filters

Mở work item 161134

#### Preview of markdown for control Description Task v2

- Ability to  edit a Draft or Scheduled Broadcast Event.

- Ability to  view details for an active Broadcast Event.

- Ability to  cancel a Broadcast Event.

- Ability to  send a follow-up Broadcast Event. See linked task.

- Ability to  delete a Broadcast Event.

- Ability to make a copy of a Broadcast Event.

- Ability to  complete an Active Broadcast Event from Quick Actions with or without sending a follow-up.

Note:  Check the status to determine which quick actions are available.

UI/UX

Components:  Quick Action Menus

MENUS

| [Icon] Label | Description |
| --- | --- |
| [edit] Edit | Opens the Broadcast Event in edit mode, allowing users to modify the event before it is sent.  Visible:  Status = Draft, Scheduled |
| [file_copy] Make a Copy | Makes a copy of the selected broadcast as a  draft .The newly created event is opened to the Info step.  Visible:  Status = Any |
| [info] View Details | Opens the Broadcast Event details (list of recipients and responses)  Visible:  Status = Active, Completed, Canceled |
| [history] History | Opens the history for the selected broadcast event.  https://knowmadics.atlassian.net/browse/PLUS-5773 |
| [check_circle] Complete | Opens the Complete Broadcast dialog, allowing the user to complete the event with or without sending a follow-up.  Visible:  Active only. |
| [cancel] Cancel | Opens Send Follow-Up / Cancel Broadcast Dialog  Visible:  Status = Scheduled, Active |
| [forward_to_inbox] Send Follow-Up | Opens Send Follow-Up / Cancel Broadcast Dialog  Visible:  Status = Active, Completed |
| [delete] Delete | Visible:  Status = Draft, Scheduled |

https://knowmadics.atlassian.net/browse/PLUS-5773

### 161135 PLUS-5214 Broadcast Events List > Click Row

Loại Task   |   Trạng thái Closed   |   Module List and Filters

Mở work item 161135

#### Description Task v2

- Ability to open a Broadcast Event in the appropriate mode based on its status see table below.

| Broadcast Event Status | Row Click Behavior |
| --- | --- |
| Draft | Opens  Edit Broadcast Event . |
| Scheduled | Opens  Edit Broadcast Event . |
| Active | Opens  Broadcast Event Detail s |
| Completed | Opens  Broadcast Event Detail s |
| Canceled | Opens  Broadcast Event Detail s |

Work item tham chiếu: 161037

### 161136 PLUS-5554 Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog

Loại Task   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 161136

#### Description Task v2

- Reason retention and History display: The submitted Follow-Up Reason, Cancel Reason, or Complete Reason is stored with the resulting Broadcast Event History entry. A standalone follow-up stores its reason with Follow-Up Sent. Cancellation and completion store their reasons with Event Canceled and Event Completed, including when the action also sends a follow-up.    Ability to select which recipients the follow-up is sent to.

- Ability to set all the broadcast event fields.  Ability to default the broadcast event fields from either the original broadcast or last follow-up.

- Ability to cancel the broadcast with an optional follow-up when invoked from Cancel (Quick Action, Broadcast Event Toolbar)

- Ability to complete the broadcast with an optional follow-up when invoked from Complete (Quick Action, Broadcast Event Toolbar)

| Label | Component | Details |
| --- | --- | --- |
| See   Details | Dialog Title | Label:  (Follow-up Quick Action): Send Follow-Up |
|  |  |  |
| Label:  (Cancel Quick Action): Cancel Broadcast |  |  |
|  |  |  |
| Label:  (Complete Quick Action): Complete Broadcast |  |  |
| Cancel   Reason* | Text | Requires   the operator to put in a reason on why the event is being follow-up,   cancelled, or completed. |
|  |  |  |
| Label:  (Follow-up Quick Action): Follow-up Reason* |  |  |
|  |  |  |
| Label:  (Cancel Quick Action): Cancel Reason* |  |  |
|  |  |  |
| Label:  (Complete Quick Action): Complete Reason* |  |  |
| Send   Follow-up | Radio Button | Default:  Selected |
|  |  |  |
| Action:  When selected all field below become visible except for the   buttons which are always visible. |  |  |
|  |  |  |
| Visibility:  Only visible when invoked from Cancel or Complete broadcast. |  |  |
| No   Follow-up | Radio Button | Default:    Unselected |
|  |  |  |
| Action:  When selected all field below become invisible except for the   buttons which are always visible. |  |  |
|  |  |  |
| Visibility:  Only visible when invoked from Cancel or Complete broadcast. |  |  |
| Recipients | Single Select | Selections:  All original recipients (count), No Response (count), Need   Help (count), Acknowledged (count). |
|  |  |  |
| Note:  Counts are based on the recipients latest response from the   event. |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
| Default:    Al Original Recipients (count) |  |  |
| Broadcast   Template | Single Select | Selections:  List of active broadcast templates. |
|  |  |  |
| Action:   When a template is selected it defaults all the fields from the template   overriding any default or user entries. |  |  |
|  |  |  |
| Placeholder   Text  (If no default template) :    Select a Template |  |  |
|  |  |  |
| Default:    None |  |  |
| Title* | Text w/ Token Insert | Default:  [category]   Alert |
|  |  |  |
| Tokens: |  |  |
|  |  |  |
| [Workspace   Name] = Knowmadics |  |  |
| [Category]   = Emergency |  |  |
| [Priority]   = Critical |  |  |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value. |  |  |
| Subtitle | Text w/ Token Insert | Default:  [category]   Alert |
|  |  |  |
| Tokens: |  |  |
|  |  |  |
| [Workspace   Name] = Knowmadics |  |  |
| [Category]   = Emergency |  |  |
| [Priority]   = Critical |  |  |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value. |  |  |
| Message* | Text w/ Token Insert | Default: |
|  |  |  |
| Attention: |  |  |
|  |  |  |
| This is   a [priority] [category] notification from [Workspace Name]. |  |  |
|  |  |  |
| Please   review this information and follow any provided instructions. |  |  |
|  |  |  |
| Additional   updates will be provided as information becomes available. |  |  |
|  |  |  |
| [Workspace   Name] |  |  |
|  |  |  |
| Tokens: |  |  |
|  |  |  |
| [Workspace   Name] = Knowmadics |  |  |
| [Category]   = Emergency |  |  |
| [Priority]   = Critical |  |  |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value. |  |  |
| PDF Attachement    (optional) | Label |  |
| Upload PDF | Button | Allows the user to select 1 PDF to send with   the alert. |
|  |  |  |
| Enabled:   Only enabled when a PDF hasn't been uploaded. |  |  |
| Uploaded PDF | Chip | Displays the uploaded PDF w/ ability to   remove other. |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value. |  |  |
| Category* | Single Select | Selections : Emergency,   Urgent Advisory, Operational, Administrative, Test / Drill |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value. |  |  |
| Priority* | Single Select | Selections : Critical,   High, Normal, Low |
|  |  |  |
| Default:    Same as the last sent which can be either the original   broadcast or last follow-up. Note: Selecting a template will override this   value.. |  |  |
| Delivery | Subhead | A subhead label above the fields that make   up how the content is delivered. |
| Send alerts via | Label | Switches:  Activity &   Push Notifications, Email, SMS |
|  |  |  |
| Defaults:  All On |  |  |
| Activity & Push Notification | Switch | Default:  Same as the   last sent which can be either the original broadcast or last follow-up. Note:   Selecting a template will override this value. |
| Email | Switch | Default:  Same as the   last sent which can be either the original broadcast or last follow-up. Note:   Selecting a template will override this value. |
| SMS | Switch | Default:  Same as the   last sent which can be either the original broadcast or last follow-up. Note:   Selecting a template will override this value. |
| Response Mode | Single Select | Determines how recipients respond to the Broadcast Event.  Selections:  None, Standard Response, and Questionnaire.  Default:  Standard Response.  Disabled:  When viewing a non-editable event or creating a follow-up from a  Questionnaire  event; the follow-up must retain the original Questionnaire response mode. |
| Labels | Button Area |  |
| Cancel | Button | Action:  closes the dialog without saving. |
| Send   Now | Button | Action:  Sends the update to the selected recipients when follow-up is   selected. Note:   When is update is sent the original Activity message is updated a new one is not created. New SMS, Email and Push Notifications are created. The newly create push point to the original Activity message which has been updated. |
|  |  |  |
| Action   (Cancel):  Updates the Broadcast Event status to   ‘Cancelled’ |  |  |
|  |  |  |
| Label:  (Standard Follow-up) Send Now |  |  |
|  |  |  |
| Label:  (Cancel Event): Cancel Broadcast |  |  |

Work item tham chiếu: 161037, 161134, 161338, 161137, 163118

### 161137 PLUS-5593 Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog Mockup

Loại Task   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 161137

#### Description Task v2

- Create a mockup for Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog

#161136

#161136

Work item tham chiếu: 161037, 161136

### 161203 PLUS-5439 Broadcast Events Send Now / Scheduled / Follow-up > Delivery Processing

Loại Task   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 161203

#### Description Task v2

- Ability to  send Broadcast Events using the selected delivery methods when  Send Now  is selected.  Activity & Push    Email    SMS

- Ability to  send Scheduled Broadcast Events using the selected delivery methods when the configured delivery date and time is reached.  Activity & Push    Email    SMS

- Ability to  send Broadcast Event follow-ups using the selected delivery methods when:  An Update is sent.    A Cancellation includes a follow-up.    A Completion includes a follow-up.

- Ability to  attempt a selected delivery method only when the recipient has the required delivery information or capability.

- Ability to  continue attempts through other selected delivery methods when one delivery method is unavailable.

- Ability to  prevent duplicate delivery when a recipient is included through multiple recipient sources.  A recipient receives no more than one delivery per selected delivery method for each Broadcast Event or follow-up.

- Ability to  resolve dynamic recipient sources at the time the Broadcast Event is sent.  For Scheduled Broadcast Events, AD Groups, Security Roles, and All Workspace Users are resolved when the configured delivery date and time is reached.    Changes to group membership, Security Role assignments, or Workspace Users made before the Broadcast Event is sent are reflected in the final recipient list.

- Ability to  process Activity & Push follow-ups against the existing Broadcast Event Activity.  Update the existing Broadcast Event Activity with the follow-up.    Send a new Push Notification linked to the existing Broadcast Event Activity.

Reference

See  Row 10 - Broadcast Events  in the QA requirements spreadsheet: https://knowmadics.sharepoint.com/:x:/s/KnowmadicsQualityAssuranceChannel/IQDICXLSU2gtTrJUNxQRZyDPAZjiBj3qxBVmfLjsDrRrz14?e=NT0djo

https://knowmadics.sharepoint.com/:x:/s/KnowmadicsQualityAssuranceChannel/IQDICXLSU2gtTrJUNxQRZyDPAZjiBj3qxBVmfLjsDrRrz14?e=NT0djo

Work item tham chiếu: 161037, 161339, 163059

### 161204 PLUS-5457 Broadcast Event > [Broadcast Event Title] > Recipients

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161204

#### Preview of markdown for control Description Task v2

- Ability to Complete, Send Follow-Up, or Cancel a Broadcast Event.

- Ability to see the recipients that were sent the Broadcast Notification.

- Ability to search for recipients.

- Ability to export the list of recipients.

- Ability to perform Toolbar/Quick Actions for a selected user.    Manage User    Chat    Call    Share Live Link

- Ability to view the Additional Comments associated with each recipient's latest response.

Toolbar / Quick Actions

| Icon | Label / Hover Text | Select | Description |
| --- | --- | --- | --- |
| ic_cmplete | Complete Event | No rows selected | Opens the  Complete Broadcast  dialog, allowing the user to complete the active Broadcast Event with or without sending a follow-up. |
| ic_send | Send Follow-Up | No rows selected | Opens the  Send Follow-Up  dialog, allowing the user to send a follow-up Broadcast Event. |
| ic_cancelled | Cancel Event | No rows selected | Opens the  Cancel Broadcast  dialog, allowing the user to cancel the active Broadcast Event with or without sending a follow-up. |
| ic_download | Export | No rows selected | Exports the recipient list based on the current search and filters, including the full Additional Comments associated with each recipient's latest response.  Formats:  CSV, Excel, JSON. |
|  |  |  |  |
| Person Same as manage users | Manage User | Single Select | Opens the user’s management record in a new tab. Visible:  Selected recipient has a user account. |
| ic_chat Same as action alerts | Chat | Single Select | Opens a chat with the selected user. Visible:  Selected recipient has a user account. |
| is_call Same as action alerts | Call | Single Select | Opens native dialer with the recipients mobile number selected. Same as action alerts Visible:  Selected recipient has a mobile number. |
| Link Same as action alerts | Share Live Link | Single Select | Opens  Share Live Link  for the selected recipient, allowing the user to share the recipient’s known location with a registered or non-registered third party. **Visible:**Selected recipient has a known location. |

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| All Recipients | Header Filter | **Value:**Displays the total number of recipients. **Percentage:**Displays 100%. **Default:**Selected. **Action:**Displays all recipients. |
| Acknowledged / Responded | Header Filter | **Value:**Displays the number of recipients whose latest response is Acknowledged. **Percentage:**Displays the percentage of total recipients whose latest response is Acknowledged. **Default:**Unselected. **Action:**Displays only recipients whose latest response is Acknowledged. Standard Events = Acknowledged Questionnaires = Responded |
| Needs Help | Header Filter | **Value:**Displays the number of recipients whose latest response is Need Help. **Percentage:**Displays the percentage of total recipients whose latest response is Need Help. **Default:**Unselected. **Action:**Displays only recipients whose latest response is Need Help. Visibility: Standard events only |
| No Response | Header Filter | **Value:**Displays the number of recipients who have not responded to the Broadcast Event. **Percentage:**Displays the percentage of total recipients who have not responded. **Default:**Unselected. **Action:**Displays only recipients who have not responded. |
| Search | Search Bar | _Placeholder:_Search by name, email, mobile Action: Displays matching recipients. |
| Export | Toolbar Button | Action:  Export recipient data._Menu:_Display available export formats (CSV, Excel, JSON) |
| Recipients | Data Table | _Behavior:_Display recipient records matching the current filters. |

COLUMNS

| Select Recipient | Checkbox | _Behavior:_Selects an individual recipient and enables applicable recipient-level Toolbar / Quick Actions. |
| --- | --- | --- |
|  | Avatar | _Value:_Displays the recipient's avatar. Displays the recipient's initials when no profile image exists. |
| Name | Label | Value:  Display recipient initials when no profile image exists. |
| Response | Chip | Value:  Display recipient response status Acknowledged (Green), Needs Help (Red), No Response (orange). Standard Events = Acknowledged Questionnaires = Responded |
| Response Time | Label | Value:  Display the date and time of the recipient's latest response. **Default:**Displays —when Response = No Response. |
| Additional Comments | Label | Displays the comment associated with the recipient's latest response immediately after Response Time. Displays  —  when the latest response has no comment. Long comments may be truncated in the table; hovering over the value displays the full comment. |
| Location | Label | Latitude, Longitude Displays the latitude and longitude reported by the smartphone used to submit the recipient's latest Broadcast Event response, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's location. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| Address | Label | Place Name - Street Address Displays the Place Name - Street Address reported by the smartphone used to submit the recipient's latest Broadcast Event response, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's place name - street address. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| Reported Ago | Label | Relative time since the location was last reported. E.g. Same as device list formatting. 1h 15m Displays the relative time since the smartphone used to submit the recipient's latest Broadcast Event response last reported its location, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's reported ago. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| [Question] | Label | Add a separate column for each questionnaire question. Use the full question text as the column title, and display each recipient’s response in the corresponding cell within their row. For multi-select questions, display all selected answers in the same cell as a comma-separated list. Example: Vegetarian, Gluten-free, Nut allergy |
| Mobile | Phone Number | Value:  Display recipient mobile phone number. |
| Email | Email Address | Value:  Display recipient email address. |
| Actions | Icon Button | Action:  Opens the quick actions menu. See  Toolbar / Quick Actions |

Work item tham chiếu: 161037, 161341, 161206, 163052, 163054

### 161205 PLUS-5471 Broadcast Events Send Now / Scheduled / Follow-Up > Receipt Processing

Loại Task   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 161205

#### Description Task v2

- Ability to receive recipient responses to a Broadcast Event.  Acknowledged    Need Help    Optional Comment - Allows the recipient to include an optional text comment with their response.

- Ability to associate each response with the applicable Broadcast Event and recipient.

- Ability to record the date and time the recipient submitted the response.

- Ability to associate the recipient's optional Comment with the applicable Broadcast Event response.

- Ability to display No Response for a recipient until a response is received.

- Ability to allow a recipient to submit more than one response to an Active Broadcast Event.  The recipient's latest response is considered their current response.    The Response Time reflects the date and time of the latest response.    When a Comment is provided with the latest response, the Comment is associated with that response.

- Ability to update Broadcast Event recipient counts and percentages based on each recipient's latest response.  Acknowledged    Need Help    No Response

- Ability to update Broadcast Event response information in real time when a recipient submits or changes a response.  Operators viewing the Broadcast Events List see the updated response counts and percentages without manually refreshing the screen.    Operators viewing Broadcast Event > [Broadcast Event Title] > Recipients see the recipient's updated Response, Response Time, Comment, and applicable response counts and percentages without manually refreshing the screen.    When multiple operators are viewing the same Broadcast Event, each operator receives the updated response information in real time.

- Ability to continue accepting recipient responses while the Broadcast Event is Active.

### 161206 PLUS-5617 Broadcast Event > [Broadcast Event Title] > Recipients Mockup

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161206

#### Description Task v2

Create a Figma mockup for linked task.

https://knowmadics.atlassian.net/browse/PLUS-5457

https://knowmadics.atlassian.net/browse/PLUS-5457

### 161337 PLUS-5208 Broadcast Events List - BE

Loại Task   |   Trạng thái Closed   |   Module List and Filters

Mở work item 161337

#### Description Task v2

- Ability to view Broadcast Events  latest update  in a consolidated list.

- Ability to open a Broadcast Event detail screen from the list.

- Ability to perform row-level Quick Actions from the Broadcast Events list.

- Ability to sort Broadcast Events.

- Ability to filter Broadcast Events.

- Ability to filter Broadcast Events by status in the header filters.

- Ability to keyword search Broadcast Events.  Search by Title

- Ability to export Broadcast Event list.

- Ability to show or hide columns in the Broadcast Events list.

Access Point:  Main Menu > Alert Center > Broadcast Events

Placement:  1st Submenu

Visibility : Only visible within workspace with 360° Reach enabled.

TOOLBAR

| Label | Component | Description |
| --- | --- | --- |
|  | Breadcrumbs | Displays the breadcrumb path. |
|  |  |  |
| Path:  [Home Icon] > Alert Center > Broadcast Events |  |  |
| < | Button | Decreases the selected range by 1 |
| See Details | Text | Displays the selected date range. Format is based on the range selected. |
|  |  |  |
| Day : |  |  |
|  |  |  |
| Week : This Week, Next Week, August 10 - 16 2026 |  |  |
|  |  |  |
| Month : Jul 2026 |  |  |
|  |  |  |
| Year : 2026 |  |  |
|  |  |  |
| All : All Broadcast Events |  |  |
|  |  |  |
| Default:  Today |  |  |
| > | Button | Increased the selected range by 1 |
| [Export Icon] | Button | Allows the user to download the list as CSV, Excel or JSON |
|  |  |  |
| Hover Text:  Export |  |  |
| … | Button | Displays the More Actions Menu |
|  |  |  |
| Menus:  Favorite/Unfavorite, Rate Range |  |  |
| [Leading Icon] Filter | Button | Action:  Opens the slide out filter. |

HEADER FILTERS

| Label | Component | Description |
| --- | --- | --- |
| All Broadcast | Header Filter | Action:  Clears and unselects any selected status filters so no events are filtered by status. |
|  |  |  |
| [Count] [inventory_2 (gray)] |  |  |
| Draft | Header Filter | Action:  Clears and unselects  All Broadcasts  if selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [edit_note (Purple)] |  |  |
| Scheduled | Header Filter | Action:  Clears and unselects  All Broadcasts  if selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [schedule (Blue)] |  |  |
| Active | Header Filter | Action:  Clears and unselects  All Broadcasts  if selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [play_circle (Green)] |  |  |
| Completed | Header Filter | Action:  Clears and unselects  All Broadcasts  if selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [check_circle (Green)] |  |  |
| Canceled | Header Filter | Action:  Clears and unselects  All Broadcasts  if selected. Adds to any other individual status filters selected. |
|  |  |  |
| [Count] [cancel (Red)] |  |  |

COLUMNS

| Label | Description |
| --- | --- |
| Title | Latest Broadcast Title associated with the event. For Draft or Scheduled events, displays the currently configured title. After sending, displays the title from the most recently sent original broadcast, follow-up, or final update. |
| Status | Current Broadcast Event lifecycle state. Values: Draft, Scheduled, Active, Completed, Canceled. |
|  |  |
| Definitions: |  |
|  |  |
| All Broadcasts  - Displays all broadcast events |  |
|  |  |
| Draft  – Broadcast Event has been created but has not been sent or scheduled. |  |
|  |  |
| Scheduled  – Broadcast Event is configured and queued to send at a future date and time. |  |
|  |  |
| Active  – Broadcast Event has been sent and is actively collecting delivery updates, acknowledgements, or responses. |  |
|  |  |
| Completed  – Broadcast Event has reached its end state and no longer requires delivery or response tracking. |  |
|  |  |
| Canceled  – Broadcast Event was stopped before completion by an authorized user. |  |
|  |  |
| Default : All Broadcasts |  |
|  |  |
| Status / Material Icon |  |
|  |  |
| All = inventory_2 (gray) |  |
|  |  |
| Draft = edit_note (Purple) |  |
|  |  |
| Scheduled = schedule (Blue) |  |
|  |  |
| Active = play_circle (Green) |  |
|  |  |
| Completed = check_circle (Green) |  |
| Canceled = cancel (Red) |  |
| [Leading Icon] Category | Latest Category associated with the event. For Draft or Scheduled events, displays the currently configured category. After sending, displays the category from the most recently sent original broadcast, follow-up, or final update. Values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. |
|  |  |
| Category / Material Icons |  |
| @tim.do@knowmadics.com  I’ll update the remote board with  Category :  Emergency  =  crisis_alert  using  Warn Color ; Urgent Advisory  =  warning  using  Caution Color ; Operational  =  settings  using  Info Color ; Administrative  =  description  using  Unknown/Neutral Color ; Test / Drill  =  work_alert  using  Purple Accent Color . |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
| [Leading Icon] Priority | Latest Priority associated with the event. For Draft or Scheduled events, displays the currently configured priority. After sending, displays the priority from the most recently sent original broadcast, follow-up, or final update. Values: Critical, High, Normal, Low. |
|  |  |
| Priority / Material Icons |  |
|  |  |
| Critical = flag (red) |  |
| High = flag (orange) |  |
| Normal = flag (gray) |  |
| Low = outlined_flag (gray) |  |
| Recipients | Latest recipient selection associated with the event. For a follow-up sent to a subset, displays the targeted count and total event recipients, such as   17 of 125 . |
| Delivery Channels | Latest Delivery Channels associated with the event. For Draft or Scheduled events, displays the currently configured channels. After sending, displays the channels used for the most recently sent original broadcast, follow-up, or final update. |
| Response Mode | Indicates how recipients are expected to respond to the Broadcast Event. Values:  None ,  Standard Response , or  Questionnaire . |
| Responded | Latest response rate, calculated using each recipient’s latest response to this update. |
| Need Help | Latest event-wide number of recipients whose latest response is Need Help. |
| Sent Date | D ate and time of the most recent activity associated with the event, including creation, scheduling, sending, follow-up, completion, or cancellation. |
| Sent By | User who performed the most recent activity. |
| Quick Actions | Row-level actions. See related task. |

FILTERS

| Label | Component | Description |
| --- | --- | --- |
| Filters | Filter Panel | Action:  Opens from the Broadcast Events list toolbar. |
| Category | Multi-Select Chips | Selections:  Emergency, Urgent Advisory, Operational, Administrative, Test / Drill |
| Default:  All |  |  |
| Priority | Multi-Select Chips | Selections:  Critical, High, Normal, Low |
| Default:  All |  |  |

Ảnh nguồn 1

### 161338 PLUS-5554 Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog - BE

Loại Task   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 161338

#### Preview of markdown for control Description Task v2

Users can send a follow-up and can cancel or complete an event with or without a follow-up. The dialog title and required reason label reflect the invoked action.

When canceling or completing,  Send Follow-up  is selected by default and  No Follow-up  hides the follow-up fields. For a follow-up, users select recipients using latest-response counts: all original recipients, No Response, Need Help, or Acknowledged.

A Broadcast Template may populate follow-up fields. Title, subtitle, message, PDF, category, priority, and delivery-channel defaults come from the latest original or follow-up unless a template overrides them.

Response Mode is None, Standard Response, or Questionnaire. A follow-up to a Questionnaire retains the original Questionnaire response mode.

Sending a follow-up updates the original Activity message and creates new SMS, Email, and Push notifications. The new Push notification links to the updated original Activity. Cancel and Complete update the event lifecycle status as appropriate.

The submitted Follow-up Reason, Cancel Reason, or Complete Reason is stored with the resulting Broadcast Event History entry. A standalone follow-up stores its reason with  Follow-Up Sent . Cancellation and completion store their reasons with  Event Canceled  and  Event Completed , including when the action also sends a follow-up.

UI specification

| Label | Component | Details |
| --- | --- | --- |
| See Details | Dialog Title | Send Follow-Up, Cancel Broadcast, or Complete Broadcast according to the invoked action. |
| Cancel Reason* | Text | Required reason. Label changes to Follow-up Reason*, Cancel Reason*, or Complete Reason*. The submitted value is stored with the resulting History entry: Follow-Up Sent, Event Canceled, or Event Completed. |
| Send Follow-up | Radio Button | Selected by default. Shows follow-up fields. Visible when invoked from Cancel or Complete. |
| No Follow-up | Radio Button | Unselected by default. Hides follow-up fields. Visible when invoked from Cancel or Complete. |
| Recipients | Single Select | All original recipients, No Response, Need Help, or Acknowledged, each with latest-response counts. Default: All Original Recipients. |
| Broadcast Template | Single Select | Lists active Broadcast Templates. Selecting one overrides defaults and entries. Placeholder: Select a Template. Default: None. |
| Title* | Text w/ Token Insert | Supports Workspace Name, Category, and Priority tokens. Base default:  [category] Alert ; the displayed value defaults to the last original or follow-up title. A selected template overrides it. |
| Subtitle | Text w/ Token Insert | Supports Workspace Name, Category, and Priority tokens. Base default:  [category] Alert ; the displayed value defaults to the last original or follow-up subtitle. A selected template overrides it. |
| Message* | Text w/ Token Insert | Supports Workspace Name, Category, and Priority tokens. Base default:  Attention: This is a [priority] [category] notification from [Workspace Name]. Please review this information and follow any provided instructions. Additional updates will be provided as information becomes available. [Workspace Name]  The displayed value defaults to the last original or follow-up message. A selected template overrides it. |
| PDF Attachment (optional) | Label | Labels the optional attachment. |
| Upload PDF | Button | Selects one PDF. Disabled after a PDF is uploaded. |
| Uploaded PDF | Chip | Displays and removes the PDF. Defaults from the last send unless overridden by a template. |
| Category* | Single Select | Emergency, Urgent Advisory, Operational, Administrative, or Test / Drill. Defaults from the last send unless overridden. |
| Priority* | Single Select | Critical, High, Normal, or Low. Defaults from the last send unless overridden. |
| Delivery | Subhead | Introduces delivery-channel fields. |
| Send alerts via | Label | Activity & Push Notifications, Email, and SMS. |
| Activity & Push Notification | Switch | Defaults from the last send unless overridden. |
| Email | Switch | Defaults from the last send unless overridden. |
| SMS | Switch | Defaults from the last send unless overridden. |
| Response Mode | Single Select | None, Standard Response, or Questionnaire. Disabled for non-editable events and Questionnaire follow-ups, which retain Questionnaire mode. |
| Labels | Button Area | Contains dialog actions. |
| Cancel | Button | Closes without saving. |
| Send Now | Button | Sends the follow-up to selected recipients. For cancellation, updates the status to Canceled and uses the Cancel Broadcast label. |

Work item tham chiếu: 161037, 161136

### 161339 PLUS-5439 Broadcast Events Send Now / Scheduled / Update > Delivery Processing - BE

Loại Task   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 161339

#### Description Task v2

- Ability to  send Broadcast Events using the selected delivery methods when  Send Now  is selected.  Activity & Push    Email    SMS

- Ability to  send Scheduled Broadcast Events using the selected delivery methods when the configured delivery date and time is reached.  Activity & Push    Email    SMS

- Ability to  send Broadcast Event follow-ups using the selected delivery methods when:  An Update is sent.    A Cancellation includes a follow-up.    A Completion includes a follow-up.

- Ability to  attempt a selected delivery method only when the recipient has the required delivery information or capability.

- Ability to  continue attempts through other selected delivery methods when one delivery method is unavailable.

- Ability to  prevent duplicate delivery when a recipient is included through multiple recipient sources.  A recipient receives no more than one delivery per selected delivery method for each Broadcast Event or follow-up.

- Ability to  resolve dynamic recipient sources at the time the Broadcast Event is sent.  For Scheduled Broadcast Events, AD Groups, Security Roles, and All Workspace Users are resolved when the configured delivery date and time is reached.    Changes to group membership, Security Role assignments, or Workspace Users made before the Broadcast Event is sent are reflected in the final recipient list.

- Ability to  process Activity & Push follow-ups against the existing Broadcast Event Activity.  Update the existing Broadcast Event Activity with the follow-up.    Send a new Push Notification linked to the existing Broadcast Event Activity.

Reference

See  Row 10 - Broadcast Events  in the QA requirements spreadsheet: https://knowmadics.sharepoint.com/:x:/s/KnowmadicsQualityAssuranceChannel/IQDICXLSU2gtTrJUNxQRZyDPAZjiBj3qxBVmfLjsDrRrz14?e=NT0djo

https://knowmadics.sharepoint.com/:x:/s/KnowmadicsQualityAssuranceChannel/IQDICXLSU2gtTrJUNxQRZyDPAZjiBj3qxBVmfLjsDrRrz14?e=NT0djo

Work item tham chiếu: 161037, 161203

### 161340 PLUS-5471 Broadcast Events Send Now / Scheduled / Update > Receipt Processing - BE

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161340

#### Description Task v2

- Ability to receive recipient responses to a Broadcast Event.  Acknowledged    Need Help    Optional Comment - Allows the recipient to include an optional text comment with their response.

- Ability to associate each response with the applicable Broadcast Event and recipient.

- Ability to record the date and time the recipient submitted the response.

- Ability to associate the recipient's optional Comment with the applicable Broadcast Event response.

- Ability to display No Response for a recipient until a response is received.

- Ability to allow a recipient to submit more than one response to an Active Broadcast Event.  The recipient's latest response is considered their current response.    The Response Time reflects the date and time of the latest response.    When a Comment is provided with the latest response, the Comment is associated with that response.

- Ability to update Broadcast Event recipient counts and percentages based on each recipient's latest response.  Acknowledged    Need Help    No Response

- Ability to update Broadcast Event response information in real time when a recipient submits or changes a response.  Operators viewing the Broadcast Events List see the updated response counts and percentages without manually refreshing the screen.    Operators viewing Broadcast Event > [Broadcast Event Title] > Recipients see the recipient's updated Response, Response Time, Comment, and applicable response counts and percentages without manually refreshing the screen.    When multiple operators are viewing the same Broadcast Event, each operator receives the updated response information in real time.

- Ability to continue accepting recipient responses while the Broadcast Event is Active.

Work item tham chiếu: 161037, 161205

### 161341 PLUS-5457 Broadcast Event > [Broadcast Event Title] > Recipients - BE

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161341

#### Preview of markdown for control Description Task v2

- Ability to Complete, Send Follow-Up, or Cancel a Broadcast Event.

- Ability to see the recipients that were sent the Broadcast Notification.

- Ability to search for recipients.

- Ability to export the list of recipients.

- Ability to perform Toolbar/Quick Actions for a selected user.    Manage User    Chat    Call    Share Live Link

- Ability to view the Additional Comments associated with each recipient's latest response.

Toolbar / Quick Actions

| Icon | Label / Hover Text | Select | Description |
| --- | --- | --- | --- |
| ic_cmplete | Complete Event | No rows selected | Opens the  Complete Broadcast  dialog, allowing the user to complete the active Broadcast Event with or without sending a follow-up. |
| ic_send | Send Follow-Up | No rows selected | Opens the  Send Follow-Up  dialog, allowing the user to send a follow-up Broadcast Event. |
| ic_cancelled | Cancel Event | No rows selected | Opens the  Cancel Broadcast  dialog, allowing the user to cancel the active Broadcast Event with or without sending a follow-up. |
| ic_download | Export | No rows selected | Exports the recipient list based on the current search and filters, including the full Additional Comments associated with each recipient's latest response.  Formats:  CSV, Excel, JSON. |
|  |  |  |  |
| Person Same as manage users | Manage User | Single Select | Opens the user’s management record in a new tab. Visible:  Selected recipient has a user account. |
| ic_chat Same as action alerts | Chat | Single Select | Opens a chat with the selected user. Visible:  Selected recipient has a user account. |
| is_call Same as action alerts | Call | Single Select | Opens native dialer with the recipients mobile number selected. Same as action alerts Visible:  Selected recipient has a mobile number. |
| Link Same as action alerts | Share Live Link | Single Select | Opens  Share Live Link  for the selected recipient, allowing the user to share the recipient’s known location with a registered or non-registered third party. **Visible:**Selected recipient has a known location. |

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| All Recipients | Header Filter | **Value:**Displays the total number of recipients. **Percentage:**Displays 100%. **Default:**Selected. **Action:**Displays all recipients. |
| Acknowledged / Responded | Header Filter | **Value:**Displays the number of recipients whose latest response is Acknowledged. **Percentage:**Displays the percentage of total recipients whose latest response is Acknowledged. **Default:**Unselected. **Action:**Displays only recipients whose latest response is Acknowledged. Standard Events = Acknowledged Questionnaires = Responded |
| Needs Help | Header Filter | **Value:**Displays the number of recipients whose latest response is Need Help. **Percentage:**Displays the percentage of total recipients whose latest response is Need Help. **Default:**Unselected. **Action:**Displays only recipients whose latest response is Need Help. Visibility: Standard events only |
| No Response | Header Filter | **Value:**Displays the number of recipients who have not responded to the Broadcast Event. **Percentage:**Displays the percentage of total recipients who have not responded. **Default:**Unselected. **Action:**Displays only recipients who have not responded. |
| Search | Search Bar | _Placeholder:_Search by name, email, mobile Action: Displays matching recipients. |
| Export | Toolbar Button | Action:  Export recipient data._Menu:_Display available export formats (CSV, Excel, JSON) |
| Recipients | Data Table | _Behavior:_Display recipient records matching the current filters. |

COLUMNS

| Select Recipient | Checkbox | _Behavior:_Selects an individual recipient and enables applicable recipient-level Toolbar / Quick Actions. |
| --- | --- | --- |
|  | Avatar | _Value:_Displays the recipient's avatar. Displays the recipient's initials when no profile image exists. |
| Name | Label | Value:  Display recipient initials when no profile image exists. |
| Response | Chip | Value:  Display recipient response status Acknowledged (Green), Needs Help (Red), No Response (orange). Standard Events = Acknowledged Questionnaires = Responded |
| Response Time | Label | Value:  Display the date and time of the recipient's latest response. **Default:**Displays —when Response = No Response. |
| Additional Comments | Label | Displays the comment associated with the recipient's latest response immediately after Response Time. Displays  —  when the latest response has no comment. Long comments may be truncated in the table; hovering over the value displays the full comment. |
| Location | Label | Latitude, Longitude Displays the latitude and longitude reported by the smartphone used to submit the recipient's latest Broadcast Event response, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's location. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| Address | Label | Place Name - Street Address Displays the Place Name - Street Address reported by the smartphone used to submit the recipient's latest Broadcast Event response, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's place name - street address. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| Reported Ago | Label | Relative time since the location was last reported. E.g. Same as device list formatting. 1h 15m Displays the relative time since the smartphone used to submit the recipient's latest Broadcast Event response last reported its location, when available. When no responding smartphone location is available and exactly one smartphone or smartwatch has a known location, displays that device's reported ago. When multiple devices have known locations, displays  Multiple . Hovering over the displayed value or  Multiple displays each reporting device with its  Location, Address, and Reported Ago values. **Default:**Displays —when no smartphone or smartwatch has a known location. |
| [Question] | Label | Add a separate column for each questionnaire question. Use the full question text as the column title, and display each recipient’s response in the corresponding cell within their row. For multi-select questions, display all selected answers in the same cell as a comma-separated list. Example: Vegetarian, Gluten-free, Nut allergy |
| Mobile | Phone Number | Value:  Display recipient mobile phone number. |
| Email | Email Address | Value:  Display recipient email address. |
| Actions | Icon Button | Action:  Opens the quick actions menu. See  Toolbar / Quick Actions |

Work item tham chiếu: 161037, 161204

### 161448 PLUS-5209 Broadcast Events Create/Edit > Details - BE

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 161448

#### Preview of markdown for control Description Task v2

Ability to disable all delivery channels. When none are enabled, display “Enable at least one delivery channel.” below Send alerts via. Disable Next and Back and prevent step-tab navigation until a channel is enabled. Cancel remains available.

Ability to review enabled delivery channels only: hide disabled delivery channels and their counts. Estimated reach is the percentage of unique selected recipients with at least one channel enabled for the event and usable by that recipient. Count each recipient once.

- Ability to default fields based on a selected template.

- Ability to enter title, subtitle and message with replacement tokens.

- Ability to select the communication channels..

- Ability to attached a PDF that will be sent out with the broadcast as a hyperlink. similar to rules.

- Ability to set if a response is required.

- Ability to Create/Edit Broadcast Event details, including Category, Priority, Delivery Channels, Title, Subtitle, Message, PDF Attachment, and Response mode ( None ,  Standard Response , and  Questionnaire ).

- Ability to search & add recipients by their: Name or AD Group, Security Role, Mobile, Email Address or smartphone.   Ability to add all workspace users.  Ability to add all workspace smartphones.

- Ability to review all configured sections before saving, including Details, Recipients, and Delivery Channels.

- Ability to send or schedule the event for the future.

- Ability to save an event as a draft.

- Ability to select the recipients from a predefined recipients list.

- Ability to configurable Questionnaire Questions. See related task

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| Create Broadcast Event / Edit Broadcast Event | Dialog | Title: Create Broadcast Event or Edit Broadcast Event, depending on whether a new or existing Broadcast Event is being edited. |
| Details | Stepper |  |
| Broadcast Template | Single Select | Selections: List of active broadcast templates. When selected, all fields from the template override default or user-entered values. Placeholder: Select a Template. Default: Default template, if available. |
| Title* | Text w/ Token Insert | Default: [category] Alert. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| Subtitle | Text w/ Token Insert | Default: [category] Alert. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| Message* | Text w/ Token Insert | Default: Attention: This is a [priority] [category] notification from [Workspace Name]. Please review this information and follow any provided instructions. Additional updates will be provided as information becomes available. [Workspace Name]. Tokens: [Workspace Name] = Knowmadics; [Category] = Emergency; [Priority] = Critical. |
| PDF Attachement (optional) | Label |  |
| Upload PDF | Button | Allows the user to select one PDF to send with the alert. Enabled only when a PDF has not been uploaded. |
| Uploaded PDF | Chip | Displays the uploaded PDF with the ability to remove it. |
| Category* | Single Select | Selections: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. Default: None. |
| Priority* | Single Select | Selections: Critical, High, Normal, Low. Default is based on the selected category, but the user can override it. Emergency = Critical; Urgent / Advisory = High; Operational = Normal; Administrative = Low; Test / Drill = Low. |
| Delivery | Subhead | A subhead label above the fields that define how the content is delivered. |
| Send alerts via | Label | Switches: Activity & Push Notifications, Email, SMS. Defaults: All On. |
| Activity & Push Notification | Switch | Default: On. |
| Email | Switch | Default: On. |
| SMS | Switch | Default: On. |
| Response Mode | Single Select | Selections: None, Standard Response, Questionnaire. Default: Standard Response. |
| Questionnaire | Stepper | Visible when Response Mode is Questionnaire. |
| Add Question | Button | Opens the Add Questionnaire Question dialog. |
| Questionnaire Question | Table | Displays question order, question text, answer type, required status, conditional status, and Quick Actions. |
| Order | Column | Displays the question position and provides a drag handle for reordering questions. |
| Question | Column | Displays the question text shown to the recipient. Long questions may be truncated, with full text available on hover or focus. |
| Answer Type | Column | Identifies how the recipient will answer: Short text, Single select, or Multi-select. |
| Required | Column | Indicates whether the recipient must answer the question. Values: Yes or No. |
| Display Rule | Column | Indicates whether the question is always displayed or shown based on a previous answer. Example: Bringing a Guest? = Yes. |
| Quick Actions | Column | Edit opens the Questionnaire Question dialog. Remove removes the question. |
| Recipients | Stepper |  |
| Add recipients | Label |  |
| Search and add users, AD groups, security roles, mobile numbers, or email addresses. | Label |  |
| User or AD Group | Label |  |
| Search by name of AD group | Text w/ Search | Searches for and selects individual users or Active Directory groups. Selected matches are added to the table. Enabled when Include all workspace users is unchecked. |
| Security Role | Label |  |
| Search security roles | Text w/ Search | Searches for and selects security roles. All users assigned to the selected role when the broadcast event is created will be included as recipients. Enabled when Include all workspace users is unchecked. |
| Mobile Number | Label |  |
| +1 555-555-5555 | Text w/ Search | Allows entry of a mobile phone number as a direct SMS recipient. Selected matches are added to the table. |
| Email Address | Label |  |
| user@company.com | Text w/ Search | Allows entry of an email address as a direct email recipient. Selected matches are added to the table. |
| Include all workspace users | Checkbox | When checked, an All Workspace Users row is added to the table. If unchecked, that row is removed. Default: Off. |
| Include all workspace smartphones | Checkbox | When checked, an All Workspace Smartphones row is added to the table. If unchecked, that row is removed. Default: Off. |
| Selected recipients (X) | Label | X is replaced with the number of selected recipients. |
| These recipients will receive the broadcast. | Label |  |
| Remove Selected | Button | Removes selected rows from the table. |
|  | Table |  |
| Checkbox | Column | Selects one or more recipient rows for bulk actions, such as Remove Selected. |
| Name | Column | Displays the recipient name, group name, security role, mobile number, or email address. |
| Type | Column | Identifies the recipient type: User, AD Group, Security Role, Mobile Number, or Email Address. |
| Contact/Identifier | Column | Displays the primary email, phone number, role name, or group identifier. |
| Count | Column | Shows the current number of recipients represented by the row. |
| Quick Actions | Column | Provides row-level actions for managing the recipient entry. Remove removes the row from the table. |
| Review | Stepper |  |
| Please review the details below before sending or scheduling this broadcast. | Label |  |
| Event Details | Section | Displays the broadcast event content and configuration. Fields displayed: Template Name, Title, Subtitle, Message, Category, Priority, Response Required, Response Due, Attachment. |
| Recipients & Delivery Channels | Right side of Event Details section | Total Selected; Mobile App (Push) Recipient Count; Email Recipient Count; SMS Recipient Count. |
| [Back Icon] | Button | Takes the user back to the Details step. Placement: Top/right of the Event Details section. |
| Estimated Reach | Section | Displays the estimated reach of selected recipients. Fields displayed: Estimated Reach and Delivery Channel Availability Summary. |
| [X] | Percentage | Percentage of reachable recipients. Estimated Reach (%) = (Recipients with at least one valid delivery channel / Total selected recipients) × 100. Color: Green when 100%; otherwise amber. |
|  | Progress Bar | Displays the percentage of reachable recipients. Color: Green when 100%; otherwise amber. |
|  | Colored Text Area | Visible when reach is below 100%. Displays: [X] recipients will not receive this broadcast. Click to view those recipients. |
| View Recipients | Button | Opens the user list containing recipients who will not receive the event. Visible when reach is below 100%. |
| Send or Schedule | Stepper |  |
| Send or Schedule — Choose when you want this broadcast to be delivered. | Label |  |
| Delivery Timing | Label |  |
| Send Now — Send this broadcast immediately to all recipients. | Radio Button | Default: Selected. |
| Schedule for Later — Choose a date and time to send this broadcast. | Radio Button | Default: Unselected. |
| Date* | Date | Sets the date, time, and time zone when the broadcast is sent. Default: None. Required when Schedule for Later is selected. |
| Time* | Time | Default: Workplace Settings > General > Date & Time > Timezone, if configured; otherwise none. Required when Schedule for Later is selected. |
| Time Zone* | Single Select | Default: None. Required when Schedule for Later is selected. Selections: All time zones supported by 360º, matching the Time Zone field on Account > Preferences > Date & Time. |
| Labels | Button Area |  |
| Save as Draft | Button | Saves the Broadcast Event as a draft. |
| Cancel | Button | Closes the dialog without saving. |
| Back | Button | Advances to the previous step. Visible when not on the first step. |
| Next | Button | Advances to the next step. Visible when not on the last step. |
| Send Broadcast Now / Schedule Broadcast | Button | Sends the Broadcast Event. Visible on the last step. Label when Send Now is selected: Send Broadcast Now. Label when Schedule for Later is selected: Schedule Broadcast. |

user@company.com

Work item tham chiếu: 161037, 161040

### 161563 PLUS - XXXX Broadcast Events > Activity mockup

Loại Task   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 161563

#### Description Task v2

- Ability to see details about the event.

- Ability for the broadcast event to present the latest updates, cancellation or when completed.

- Ability for user’s to respond when the broadcast event requires a response.  Including an optional comment.

UI/UX

| Label | Component | Details |
| --- | --- | --- |
| See Details | Page Title | Label:   (Response Required): Respond to Broadcast. |
|  |  |  |
| Label:   (No Response Required): Broadcast Event. |  |  |
|  |  |  |
| Label:   (Update): Updated Broadcast. |  |  |
|  |  |  |
| Label:   (Canceled): Canceled Broadcast. |  |  |
|  |  |  |
| Label:   (Completed): Completed Broadcast. |  |  |
| [Icon] | Icon | Icon   — Display a Material Design icon based on the Broadcast Event   Category : |
|  |  |  |
| Category :   Emergency   = crisis_alert using   Warn Color ; |  |  |
|  |  |  |
| Urgent Advisory   = notification_important using   Caution Color ; |  |  |
|  |  |  |
| Operational   = settings using   Info Color ; |  |  |
|  |  |  |
| Administrative   = asignmentusing   Unknown/Neutral Color ; |  |  |
|  |  |  |
| Test / Drill   = work_alert using   Purple Accent Color . |  |  |
| Title | Label | Value:   Display the title from the latest Broadcast Event message/update. |
| Subtitle | Label | Value:   Display the subtitle from the latest Broadcast Event message/update. |
| Message | Label | Value:   Display the message from the latest Broadcast Event message/update. |
| Category | Label | Value:   Display the Broadcast Event Category: Emergency, Urgent Advisory, Operational, Administrative, or Test / Drill. |
| Priority | Label |  |
| Response Required | Label | Label:   Response Required. |
|  |  |  |
| Visibility:   Only shown when a response is required. |  |  |
| Additional Info | Label | Visibility:   Only shown when the Broadcast Event includes an attached PDF. |
|  | PDF | Action:   Opens the attached PDF for viewing. |
|  |  |  |
| Visibility:   Only shown when the Broadcast Event includes an attached PDF. |  |  |
| Select a Response | Label | Visibility:   Only shown when a response is required and the Broadcast Event is eligible for a response. |
| [Icon] Acknowledge Message | Radio Button | Icon:   Check using Success color. |
|  |  |  |
| Outlined Box Color:   Success. |  |  |
|  |  |  |
| Subtext:   I have received and understand this message. |  |  |
|  |  |  |
| Default:   None |  |  |
| [Icon] Need Help | Radio Button | Icon:   Exclamation using Warn color. |
|  |  |  |
| Outlined Box Color:   Warn. |  |  |
|  |  |  |
| Subtext:   I need assistance or have a safety concern. |  |  |
|  |  |  |
| Default:   None |  |  |
| Additional Comments (optional) | Label |  |
|  | Text Edit | Placeholder:   Enter comments… |
|  |  |  |
| Required:   No |  |  |
| Labels | Button Area |  |
| Submit Response | Button | Action:   Submits the selected response and optional comment for the Broadcast Event.   Enabled:   Only when a response has been selected. |

Rough Mockup: Refer to the requirements when there is a conflict.

Ảnh nguồn 1

### 161602 PLUS-5773 Broadcast Events > History

Loại Task   |   Trạng thái Closed   |   Module History and Exports

Mở work item 161602

#### Preview of markdown for control Description Task v2

As a user I can view the history of a Broadcast Event, so that I can review the original broadcast, draft creation, initial scheduling, follow-ups, and how the event reached its current status.

Requirements

- Ability to open the selected Broadcast Event’s History page from the  View History  row-level Quick Action in the current browser tab.

- Ability to return to the Broadcast Events List using the breadcrumb or browser Back action.

- Ability to view the Broadcast Event’s history in a consolidated list.

- Ability to display history entries newest first by default.

- Ability to export the Broadcast Event History list.

- Ability to create a  Draft Saved  History entry when the event is saved as a draft for the first time.

- Ability to create an  Event Scheduled  History entry when the event is scheduled for delivery for the first time.

- Ability to exclude routine edits, including changes to a scheduled delivery date or time, from Broadcast Event History. Detailed create and edit operations remain available through the Broadcast Event record-management audit log.

- Ability to create one History entry when completing or canceling an event includes a follow-up. The entry is  Event Completed  or  Event Canceled , and no separate  Follow-Up Sent  entry is created.  Follow-Up Sent  is recorded only when a follow-up is sent without completing or canceling the event.

| Column | Description |
| --- | --- |
| Activity | Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, or Event Canceled. |
| Broadcast Title | Broadcast title associated with the history entry. |
| Status | Broadcast Event status immediately after the activity occurred. Values: Draft, Scheduled, Active, Completed, Canceled. |
| Category | Category associated with the history entry. Values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. |
| Priority | Priority associated with the history entry. Values: Critical, High, Normal, Low. |
| Recipients | Recipients affected by the activity. For a targeted follow-up, displays the targeted count and total event recipients, such as  17 of 125 . |
| Response Rate | Event-wide response rate when the activity occurred. |
| Need Help | Event-wide number of recipients whose latest response was Need Help when the activity occurred. |
| Delivery Channels | Channels used for the associated communication. Displays a dash when the activity did not send a communication. |
| Response Mode | Response mode used for the associated communication: None, Standard Response, or Questionnaire. Displays  —  when the activity did not send a communication. |
| Performed By | User who performed the activity. Displays System when the activity occurred automatically. |
| Reason | Displays the reason submitted for Follow-Up Sent, Event Completed, or Event Canceled. Displays  —  for activities without a reason. Long reasons may be truncated in the table; hovering over the value displays the full reason. |

Reason display and export: History includes a Reason column. Follow-Up Sent displays the Follow-Up Reason, Event Completed displays the Complete Reason, and Event Canceled displays the Cancel Reason. A completion or cancellation that includes a follow-up uses the single combined entry and displays the Complete Reason or Cancel Reason. Activities without a submitted reason display  — . Long reasons may be truncated in the table, with the full reason shown on hover. History exports include the full reason.

Work item tham chiếu: 161037, 161719, 163055, 163056, 163057, 163058

### 161609 PLUS-5773 Broadcast Events > History - Mockup

Loại Task   |   Trạng thái Closed   |   Module History and Exports

Mở work item 161609

#### Preview of markdown for control Description Task v2

As a user I can view the history of a Broadcast Event, so that I can review the original broadcast, draft creation, initial scheduling, follow-ups, and how the event reached its current status.

Requirements

- Ability to open the selected Broadcast Event’s History page from the  View History  row-level Quick Action in the current browser tab.

- Ability to return to the Broadcast Events List using the breadcrumb or browser Back action.

- Ability to view the Broadcast Event’s history in a consolidated list.

- Ability to display history entries newest first by default.

- Ability to export the Broadcast Event History list.

- Ability to create a  Draft Saved  History entry when the event is saved as a draft for the first time.

- Ability to create an  Event Scheduled  History entry when the event is scheduled for delivery for the first time.

- Ability to exclude routine edits, including changes to a scheduled delivery date or time, from Broadcast Event History. Detailed create and edit operations remain available through the Broadcast Event record-management audit log.

- Ability to create one History entry when completing or canceling an event includes a follow-up. The entry is  Event Completed  or  Event Canceled , and no separate  Follow-Up Sent  entry is created.  Follow-Up Sent  is recorded only when a follow-up is sent without completing or canceling the event.

| Column | Description |
| --- | --- |
| Activity | Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, or Event Canceled. |
| Broadcast Title | Broadcast title associated with the history entry. |
| Status | Broadcast Event status immediately after the activity occurred. Values: Draft, Scheduled, Active, Completed, Canceled. |
| Category | Category associated with the history entry. Values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. |
| Priority | Priority associated with the history entry. Values: Critical, High, Normal, Low. |
| Recipients | Recipients affected by the activity. For a targeted follow-up, displays the targeted count and total event recipients, such as  17 of 125 . |
| Response Rate | Event-wide response rate when the activity occurred. |
| Need Help | Event-wide number of recipients whose latest response was Need Help when the activity occurred. |
| Delivery Channels | Channels used for the associated communication. Displays a dash when the activity did not send a communication. |
| Response Mode | Response mode used for the associated communication: None, Standard Response, or Questionnaire. Displays  —  when the activity did not send a communication. |
| Activity Date | Date and time the activity occurred. |
| Performed By | User who performed the activity. Displays System when the activity occurred automatically. |

Work item tham chiếu: 161037, 161602

### 161719 PLUS-5773 Broadcast Events > History - BE

Loại Task   |   Trạng thái Closed   |   Module History and Exports

Mở work item 161719

#### Preview of markdown for control Description Task v2

As a user I can view the history of a Broadcast Event, so that I can review the original broadcast, draft creation, initial scheduling, follow-ups, and how the event reached its current status.

Requirements

- Ability to open the selected Broadcast Event’s History page from the  View History  row-level Quick Action in the current browser tab.

- Ability to return to the Broadcast Events List using the breadcrumb or browser Back action.

- Ability to view the Broadcast Event’s history in a consolidated list.

- Ability to display history entries newest first by default.

- Ability to export the Broadcast Event History list.

- Ability to create a  Draft Saved  History entry when the event is saved as a draft for the first time.

- Ability to create an  Event Scheduled  History entry when the event is scheduled for delivery for the first time.

- Ability to exclude routine edits, including changes to a scheduled delivery date or time, from Broadcast Event History. Detailed create and edit operations remain available through the Broadcast Event record-management audit log.

- Ability to create one History entry when completing or canceling an event includes a follow-up. The entry is  Event Completed  or  Event Canceled , and no separate  Follow-Up Sent  entry is created.  Follow-Up Sent  is recorded only when a follow-up is sent without completing or canceling the event.

| Column | Description |
| --- | --- |
| Activity | Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, or Event Canceled. |
| Broadcast Title | Broadcast title associated with the history entry. |
| Status | Broadcast Event status immediately after the activity occurred. Values: Draft, Scheduled, Active, Completed, Canceled. |
| Category | Category associated with the history entry. Values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. |
| Priority | Priority associated with the history entry. Values: Critical, High, Normal, Low. |
| Recipients | Recipients affected by the activity. For a targeted follow-up, displays the targeted count and total event recipients, such as  17 of 125 . |
| Response Rate | Event-wide response rate when the activity occurred. |
| Need Help | Event-wide number of recipients whose latest response was Need Help when the activity occurred. |
| Delivery Channels | Channels used for the associated communication. Displays a dash when the activity did not send a communication. |
| Response Mode | Response mode used for the associated communication: None, Standard Response, or Questionnaire. Displays  —  when the activity did not send a communication. |
| Activity Date | Date and time the activity occurred. |
| Performed By | User who performed the activity. Displays System when the activity occurred automatically. |
| Reason | Displays the reason submitted for Follow-Up Sent, Event Completed, or Event Canceled. Displays  —  for activities without a reason. Long reasons may be truncated in the table; hovering over the value displays the full reason. |

Reason display and export: History includes a Reason column. Follow-Up Sent displays the Follow-Up Reason, Event Completed displays the Complete Reason, and Event Canceled displays the Cancel Reason. A completion or cancellation that includes a follow-up uses the single combined entry and displays the Complete Reason or Cancel Reason. Activities without a submitted reason display  — . Long reasons may be truncated in the table, with the full reason shown on hover. History exports include the full reason.

Work item tham chiếu: 161037, 161602

### 161751 PLUS-5840 Broadcast Events Create/Edit > Details Change Request (1)

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 161751

#### Description Task v2

- Ability to add a smartphone device as a recipient.

- Ability to include these smartphone devices in the Mobile App (Push) count on the review step.

UI/UX

| Recipients | Stepper |  |
| --- | --- | --- |
| Smartphone | Label | Placement : Search security roles |
| Search Smartphones | Text w/ Search | Search for and select smartphones to   include as recipients when a broadcast event is created from this template. |
|  |  |  |
| When a match is selected it’s added to   the table. |  |  |
|  |  |  |
| Enabled: When 'Include all workspace   users' is unchecked |  |  |

Work item tham chiếu: 161037, 161763

### 161752 PLUS-5841 Broadcast Event > [Broadcast Event Title] > Recipients Change Request (1)

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161752

#### Description Task v2

COLUMNS

| Name | Label | Displays based on the type of recipient. |
| --- | --- | --- |
|  |  |  |
| 360°   User:  User’s Name. |  |  |
|  |  |  |
| Email:  Email Address |  |  |
|  |  |  |
| Mobile   Number:  Mobile Number |  |  |
|  |  |  |
| Device : Device Name |  |  |

### 161763 PLUS-5840 Broadcast Events Create/Edit > Details Change Request (1) - BE

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 161763

#### Description Task v2

- Ability to add a smartphone device as a recipient.

- Ability to include these smartphone devices in the Mobile App (Push) count on the review step.

UI/UX

| Recipients | Stepper |  |
| --- | --- | --- |
| Smartphone | Label | Placement : Search security roles |
| Search Smartphones | Text w/ Search | Search for and select smartphones to   include as recipients when a broadcast event is created from this template. |
|  |  |  |
| When a match is selected it’s added to   the table. |  |  |
|  |  |  |
| Enabled: When 'Include all workspace   users' is unchecked |  |  |

Work item tham chiếu: 161037, 161751

### 161764 PLUS-5841 Broadcast Event > [Broadcast Event Title] > Recipients Change Request (1) - BE

Loại Task   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 161764

#### Description Task v2

COLUMNS

| Name | Label | Displays based on the type of recipient. |
| --- | --- | --- |
|  |  |  |
| 360°   User:  User’s Name. |  |  |
|  |  |  |
| Email:  Email Address |  |  |
|  |  |  |
| Mobile   Number:  Mobile Number |  |  |
|  |  |  |
| Device : Device Name |  |  |

### 161866 Broadcast Events > Activity API Support

Loại Task   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 161866

#### Description Task v2

- Ability to  update the User Token endpoint to return: Alert records.   Broadcast Events.

- Ability to  update the Device Token endpoint to return: Broadcast Events only.

Reference:   # #161753

#

Work item tham chiếu: 161037, 161753

### 161986 PLUS-5875 Broadcast Events List > Change Order (1)

Loại Task   |   Trạng thái Closed   |   Module List and Filters

Mở work item 161986

#### Description Task v2

Change for when the Broadcast Event List is visible.

From

Visibility : Only visible within workspace with 360° Reach enabled.

To

Visibility:  Visible only to users in workspaces with 360° Reach enabled who are either workspace administrators or designated under  Workspace Settings > Security Policies > Broadcast Events Management  as users authorized to manage broadcast events.

Note:  Currently Alert Center > Broadcast Events are not being shown to workspace admins in workspace with 360° Reach enabled.

### 161992 Create Mockup for Broadcast Event Email Template

Loại Task   |   Trạng thái Closed   |   Module Templates

Mở work item 161992

#### Description Task v2

Create the email template used when a Broadcast Event is sent to recipients.

The email template should dynamically display content based on the Broadcast Event configuration, including:

- Title  – determined by the Broadcast Event Title.

- Subtitle  – determined by the Broadcast Event Subtitle.

- Message  – determined by the Broadcast Event Message.

- Category styling  – determined by the Broadcast Event Category: Emergency → Warn Urgent Advisory → Warn Operational → Amber Administrative → Info Test / Drill → Info

- Category icon : Emergency →  emergency   Urgent Advisory →  warning   Operational →  engineering   Administrative →  description   Test / Drill →  fact_check

- If  Response is Required , include a  link to the Broadcast Event Response Page  where the recipient can submit their response.

Please refer to the attached spreadsheet for additional details.

Work item tham chiếu: 161037

### 161994 Create Mockup for Broadcast Event SMS Template

Loại Task   |   Trạng thái Closed   |   Module Templates

Mở work item 161994

#### Description Task v2

Create the email template used when a Broadcast Event is sent to recipients.

The email template should dynamically display content based on the Broadcast Event configuration, including:

- Title   – determined by the Broadcast Event Title.

- Subtitle   – determined by the Broadcast Event Subtitle.

- Message   – determined by the Broadcast Event Message.

- If   Response is Required , include a   link to the Broadcast Event Response Page   where the recipient can submit their response.

### 162077 PLUS-5902 Broadcast Events Create/Edit > Add Question

Loại Task   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162077

#### Preview of markdown for control Description Task v2

- Ability to default fields based on a selected template.

- Ability to enter title, subtitle and message with replacement tokens.

- Ability to select the communication channels..

- Ability to attached a PDF that will be sent out with the broadcast as a hyperlink. similar to rules.

- Ability to set if a response is required.

- Ability to Create/Edit Broadcast Event details, including Category, Priority, Delivery Channels, Title, Subtitle, Message, PDF Attachment, and Response mode ( None ,  Standard Response , and  Questionnaire ).

- Ability to search & add recipients by their: Name or AD Group, Security Role, Mobile, Email Address or smartphone.    Ability to add all workspace users.    Ability to add all workspace smartphones.

- Ability to review all configured sections before saving, including Details, Recipients, and Delivery Channels.

- Ability to send or schedule the event for the future.

- Ability to save an event as a draft.

- Ability to select the recipients from a predefined recipients list.

- Ability to configurable Questionnaire Questions. See related task

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| Create Broadcast Event / Edit Broadcast Event | Dialog | Title:  **‘**Create Broadcast Event’, ‘Edit Broadcast Event’ depending if creating a new or editing a Broadcast Event. |
| Details | Stepper |  |
| Broadcast Template | Single Select | Selections:  List of active broadcast templates. Action: When a template is selected it defaults all the fields from the template overriding any default or user entries. Placeholder Text  (If no default template) :  Select a Template Default:  Default template if there is one. |
| Title * | Text w/ Token Insert | Default:  [category] Alert Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| Subtitle | Text w/ Token Insert | Default:  [category] Alert Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| Message * | Text w/ Token Insert | Default: Attention: This is a [priority] [category] notification from [Workspace Name]. Please review this information and follow any provided instructions. Additional updates will be provided as information becomes available. [Workspace Name] Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| PDF Attachement  (optional) | Label |  |
| Upload PDF | Button | Allows the user to select 1 PDF to send with the alert. Enabled: Only enabled when a PDF hasn't been uploaded. |
| Uploaded PDF | Chip | Displays the uploaded PDF w/ ability to remove other. |
| Category * | Single Select | Selections : Emergency, Urgent Advisory, Operational, Administrative, Test / Drill Default:  None |
| Priority * | Single Select | Selections : Critical, High, Normal, Low Default:  Based on the selected Type from above, but user can override. Emergency = Critical  Urgent / Advisory = High Operational = Normal Administrative = Low Test / Drill = Low |
| Delivery | Subhead | A subhead label above the fields that make up how the content is delivered. |
| Send alerts via | Label | Switches:  Activity & Push Notifications, Email, SMS Defaults:  All On |
| Activity & Push Notification | Switch | Default:  On |
| Email | Switch | Default:  On |
| SMS | Switch | Default:  On |
| Response Mode | Single Select | Selections:  None, Standard Response, Questionnaire.  Default:  Standard Response. |
| Questionnaire | Stepper | Visibility:  When Response Mode is Questionnaire |
| Add Question | Button | Opens the Add Questionnaire Question dialog. |
| Questionnaire Question | Table | Displays the question order, question text, answer type, required status, conditional status, and Quick Actions. |
| Order | Column | Displays the question’s position and provides a drag handle for reordering questions. |
| Question | Column | Displays the question text shown to the recipient. Long questions may be truncated with the full text available on hover or focus. |
| Answer Type | Column | Identifies how the recipient will answer the question: Short text, Single select, or Multi-select. |
| Required | Column | Indicates whether the recipient must answer the question. Values: Yes or No. |
| Display Rule | Column | Indicates whether the question is always displayed or shown based on a previous answer. Example: Bringing a Guest? = Yes. |
| Quick Actions | Column | Edit : Opens the Questionnaire Question dialog so the user can modify the question, answer type, required setting, answer options, or display rule. Remove : Removes the question. |
| Recipients | Stepper |  |
| Add recipients | Label |  |
| Recipient List | Multi Select | Ability to select one or more  Recipient Lists  to populate the default recipients for the Broadcast Event. Note:  The user can manually add additional recipients to the Broadcast Event without modifying the selected Recipient Lists. |
| Search and add users, AD groups, security roles, mobile numbers, or email addresses. | Label |  |
| User or AD Group | Label |  |
| Search by name of AD group | Text w/ Search | Search for and select individual users or Active Directory groups to include as recipients when a broadcast event is created from this template. When a match is selected it’s added to the table. Enabled: When 'Include all workspace users' is unchecked |
| Security Role | Label |  |
| Search security roles | Text w/ Search | Search for and select security roles. All users assigned to the selected role at the time the broadcast event is created will be included as recipients. When a match is selected it’s added to the table. Enabled: When 'Include all workspace users' is unchecked |
| Mobile Number | Label |  |
| +1 555-555-5555 | Text w/ Search | Enter a mobile phone number to include as a direct SMS recipient when a broadcast event is created from this template. When a match is selected it’s added to the table. |
| Email Address | Label |  |
| user@company.com | Text w/ Search | Enter an email address to include as a direct email recipient when a broadcast event is created from this template. When a match is selected it’s added to the table. |
| Include all workspace users | Checkbox | When checked “All Workspace Users' row is added to the table. If unchecked that row is remove. Default: Off |
| Include all workspace smartphones | Checkbox | When checked “All Workspace Smartphones' row is added to the table. If unchecked that row is remove. Default: Off |
| Selected recipients (X) | Label | X is replaced with the number of selected recipients. |
| These recipients will receive the broadcast. | Label |  |
| Remove Selected | Button | Removes any selected row from the table when pressed. |
|  | Table |  |
| Checkbox | Column | Selects one or more recipient rows for bulk actions, such as Remove Selected. |
| Name | Column | Displays the recipient name, group name, security role, mobile number, or email address. |
| Type | Column | Identifies the recipient type: User, AD Group, Security Role, Mobile Number, or Email Address. |
| Contact/Identifier | Column | Displays the primary email, phone number, role name, or group identifier. |
| Count | Column | Shows the current number of recipients represented by the row. |
| Quick Actions | Column | Provides row-level actions for managing the recipient entry. ACTIONS Remove - Removes the row from the table |
| Review | Stepper |  |
| Please review the details below before sending or scheduling this broadcast. | Label |  |
| Event Details | Section | Displays the broadcast event template content and configuration that will be applied when the template is used to create a broadcast event. Fields Displayed *   Template Name      *   Title      *   Subtitle      *   Message      *   Category      *   Priority      *   Response Required      *   Response Due      *   Attachment |
| Recipients & Delivery Channels | Right side of above section | *   Total Selected      *   Mobile App (Push) Recipient Count      *   Email Recipient Count      *   SMS Recipient Count |
| [Back Icon] | Button | Ability to take the user back to Details Step Placement: Top / Right of Event Detail Section |
| Estimated Reach | Section | Displays the estimate reach of the selected recipients. Fields Displayed *   Estimated Reach      *   Delivery Channel Availability Summary |
| [X] | Percentage | Percentage of reachable recipients. Estimated Reach (%) = ( Recipients with at least one valid delivery channel ÷ Total selected recipients ) × 100 Color:  Green when 100% otherwise amber |
|  | Progress Bar | Percentage of reachable recipients as a progress bar. Color:  Green when 100% otherwise amber |
|  | Colored Text Area | Visibility: When <100%[X] recipients will not receive this broadcast. Click to view those recipients. Visibility:  When <100% |
| View Recipients | Button | Action: Opens the user list with the recipients who will not receive the event. Visibility:  When <100% |
| Send or Schedule | Stepper |  |
| Send or Schedule Choose when you want this broadcast to be delivered. | Label |  |
| Delivery Timing | Label |  |
| Send Now Send this broadcast immediately to all recipients. | Radio Button | Default:  Selected |
| Schedule for Later Choose a date and time to send this broadcast. | Radio Button | Default:  Unselected |
| Date * | Date | Sets the date, time and time zone when the broadcast is sent.<br> Default:  None Required:  When schedule for later is selected. |
| Time * | Time | Default:  Workplace Settings > General > Date & Time > Timezone if one is set otherwise none. Required:  When schedule for later is selected. |
| Time Zone * | Single Select | Default:  None Required:  When schedule for later is selected. Selections:  All the time zones that 360º supports *   Same list as the  Time Zone  field located on the  Date & Time  panel of the  Account > Preferences  screen |
| Labels | Button Area |  |
| Save as Draft | Button | Action:  Saves the Broadcast Event as a draft. |
| Cancel | Button | Action:  closes the dialog without saving. |
| Back | Button | Action:  Advances to the previous step Visibility:  Visible when not on the first step |
| Next | Button | Action:  Advances to the next step Visibility:  Visible when not on the last step |
| Send Broadcast Now / Schedule Broadcast | Button | Action:  Sends the Broadcast Event Visibility:  Visible when on the last step Label (Send Now is selected):  Send Broadcast Now Label (Schedule for Later is selected):  Schedule Broadcast |

user@company.com

Work item tham chiếu: 161037, 162123, 162078

### 162078 PLUS-5903 Broadcast Events Create/Edit > Add Question Mockup

Loại Task   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162078

#### Description Task v2

- Create a mockup for  https://knowmadics.atlassian.net/browse/PLUS-5902  ( https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162077 )

https://knowmadics.atlassian.net/browse/PLUS-5902

https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162077

Work item tham chiếu: 162077, 161037

### 162079 PLUS-5900 Broadcast Events Create/Edit > Details > Change Order (1)

Loại Task   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162079

#### Description Task v2

Change Log — Recipient Lists and Questionnaires

The Broadcast Event creation workflow is being expanded to support reusable Recipient Lists and generic Questionnaires.

Changes:

- Replace   Response Required   with   Response Mode .  Add Response Mode options:   None ,   Standard Response , and   Questionnaire .

- Add configurable Questionnaire Questions.  Support Short text, Single select, and Multi-select question types.    Support required questions and basic conditional questions.

- Add Recipient Lists as a recipient source.  Allow Recipient Lists to be combined with users, devices, AD Groups, Security Roles, mobile numbers, and email addresses.

- Update the Review step to display Response Mode

The original task description has been updated to incorporate these changes.

Work item tham chiếu: 161037

### 162123 PLUS-5902 Broadcast Events Create/Edit > Add Question - BE

Loại Task   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162123

#### Preview of markdown for control Description Task v2

- Ability to default fields based on a selected template.

- Ability to enter title, subtitle and message with replacement tokens.

- Ability to select the communication channels..

- Ability to attached a PDF that will be sent out with the broadcast as a hyperlink. similar to rules.

- Ability to set if a response is required.

- Ability to Create/Edit Broadcast Event details, including Category, Priority, Delivery Channels, Title, Subtitle, Message, PDF Attachment, and Response mode ( None ,  Standard Response , and  Questionnaire ).

- Ability to search & add recipients by their: Name or AD Group, Security Role, Mobile, Email Address or smartphone.    Ability to add all workspace users.    Ability to add all workspace smartphones.

- Ability to review all configured sections before saving, including Details, Recipients, and Delivery Channels.

- Ability to send or schedule the event for the future.

- Ability to save an event as a draft.

- Ability to select the recipients from a predefined recipients list.

- Ability to configurable Questionnaire Questions. See related task

UI/UX

| Label | Component | Description |
| --- | --- | --- |
| Create Broadcast Event / Edit Broadcast Event | Dialog | Title:  **‘**Create Broadcast Event’, ‘Edit Broadcast Event’ depending if creating a new or editing a Broadcast Event. |
| Details | Stepper |  |
| Broadcast Template | Single Select | Selections:  List of active broadcast templates. Action: When a template is selected it defaults all the fields from the template overriding any default or user entries. Placeholder Text  (If no default template) :  Select a Template Default:  Default template if there is one. |
| Title * | Text w/ Token Insert | Default:  [category] Alert Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| Subtitle | Text w/ Token Insert | Default:  [category] Alert Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| Message * | Text w/ Token Insert | Default: Attention: This is a [priority] [category] notification from [Workspace Name]. Please review this information and follow any provided instructions. Additional updates will be provided as information becomes available. [Workspace Name] Tokens: [Workspace Name] = Knowmadics   [Category] = Emergency   [Priority] = Critical |
| PDF Attachement  (optional) | Label |  |
| Upload PDF | Button | Allows the user to select 1 PDF to send with the alert. Enabled: Only enabled when a PDF hasn't been uploaded. |
| Uploaded PDF | Chip | Displays the uploaded PDF w/ ability to remove other. |
| Category * | Single Select | Selections : Emergency, Urgent Advisory, Operational, Administrative, Test / Drill Default:  None |
| Priority * | Single Select | Selections : Critical, High, Normal, Low Default:  Based on the selected Type from above, but user can override. Emergency = Critical  Urgent / Advisory = High Operational = Normal Administrative = Low Test / Drill = Low |
| Delivery | Subhead | A subhead label above the fields that make up how the content is delivered. |
| Send alerts via | Label | Switches:  Activity & Push Notifications, Email, SMS Defaults:  All On |
| Activity & Push Notification | Switch | Default:  On |
| Email | Switch | Default:  On |
| SMS | Switch | Default:  On |
| Response Mode | Single Select | Selections:  None, Standard Response, Questionnaire.  Default:  Standard Response. |
| Questionnaire | Stepper | Visibility:  When Response Mode is Questionnaire |
| Add Question | Button | Opens the Add Questionnaire Question dialog. |
| Questionnaire Question | Table | Displays the question order, question text, answer type, required status, conditional status, and Quick Actions. |
| Order | Column | Displays the question’s position and provides a drag handle for reordering questions. |
| Question | Column | Displays the question text shown to the recipient. Long questions may be truncated with the full text available on hover or focus. |
| Answer Type | Column | Identifies how the recipient will answer the question: Short text, Single select, or Multi-select. |
| Required | Column | Indicates whether the recipient must answer the question. Values: Yes or No. |
| Display Rule | Column | Indicates whether the question is always displayed or shown based on a previous answer. Example: Bringing a Guest? = Yes. |
| Quick Actions | Column | Edit : Opens the Questionnaire Question dialog so the user can modify the question, answer type, required setting, answer options, or display rule. Remove : Removes the question. |
| Recipients | Stepper |  |
| Add recipients | Label |  |
| Recipient List | Multi Select | Ability to select one or more  Recipient Lists  to populate the default recipients for the Broadcast Event. Note:  The user can manually add additional recipients to the Broadcast Event without modifying the selected Recipient Lists. |
| Search and add users, AD groups, security roles, mobile numbers, or email addresses. | Label |  |
| User or AD Group | Label |  |
| Search by name of AD group | Text w/ Search | Search for and select individual users or Active Directory groups to include as recipients when a broadcast event is created from this template. When a match is selected it’s added to the table. Enabled: When 'Include all workspace users' is unchecked |
| Security Role | Label |  |
| Search security roles | Text w/ Search | Search for and select security roles. All users assigned to the selected role at the time the broadcast event is created will be included as recipients. When a match is selected it’s added to the table. Enabled: When 'Include all workspace users' is unchecked |
| Mobile Number | Label |  |
| +1 555-555-5555 | Text w/ Search | Enter a mobile phone number to include as a direct SMS recipient when a broadcast event is created from this template. When a match is selected it’s added to the table. |
| Email Address | Label |  |
| user@company.com | Text w/ Search | Enter an email address to include as a direct email recipient when a broadcast event is created from this template. When a match is selected it’s added to the table. |
| Include all workspace users | Checkbox | When checked “All Workspace Users' row is added to the table. If unchecked that row is remove. Default: Off |
| Include all workspace smartphones | Checkbox | When checked “All Workspace Smartphones' row is added to the table. If unchecked that row is remove. Default: Off |
| Selected recipients (X) | Label | X is replaced with the number of selected recipients. |
| These recipients will receive the broadcast. | Label |  |
| Remove Selected | Button | Removes any selected row from the table when pressed. |
|  | Table |  |
| Checkbox | Column | Selects one or more recipient rows for bulk actions, such as Remove Selected. |
| Name | Column | Displays the recipient name, group name, security role, mobile number, or email address. |
| Type | Column | Identifies the recipient type: User, AD Group, Security Role, Mobile Number, or Email Address. |
| Contact/Identifier | Column | Displays the primary email, phone number, role name, or group identifier. |
| Count | Column | Shows the current number of recipients represented by the row. |
| Quick Actions | Column | Provides row-level actions for managing the recipient entry. ACTIONS Remove - Removes the row from the table |
| Review | Stepper |  |
| Please review the details below before sending or scheduling this broadcast. | Label |  |
| Event Details | Section | Displays the broadcast event template content and configuration that will be applied when the template is used to create a broadcast event. Fields Displayed *   Template Name      *   Title      *   Subtitle      *   Message      *   Category      *   Priority      *   Response Required      *   Response Due      *   Attachment |
| Recipients & Delivery Channels | Right side of above section | *   Total Selected      *   Mobile App (Push) Recipient Count      *   Email Recipient Count      *   SMS Recipient Count |
| [Back Icon] | Button | Ability to take the user back to Details Step Placement: Top / Right of Event Detail Section |
| Estimated Reach | Section | Displays the estimate reach of the selected recipients. Fields Displayed *   Estimated Reach      *   Delivery Channel Availability Summary |
| [X] | Percentage | Percentage of reachable recipients. Estimated Reach (%) = ( Recipients with at least one valid delivery channel ÷ Total selected recipients ) × 100 Color:  Green when 100% otherwise amber |
|  | Progress Bar | Percentage of reachable recipients as a progress bar. Color:  Green when 100% otherwise amber |
|  | Colored Text Area | Visibility: When <100%[X] recipients will not receive this broadcast. Click to view those recipients. Visibility:  When <100% |
| View Recipients | Button | Action: Opens the user list with the recipients who will not receive the event. Visibility:  When <100% |
| Send or Schedule | Stepper |  |
| Send or Schedule Choose when you want this broadcast to be delivered. | Label |  |
| Delivery Timing | Label |  |
| Send Now Send this broadcast immediately to all recipients. | Radio Button | Default:  Selected |
| Schedule for Later Choose a date and time to send this broadcast. | Radio Button | Default:  Unselected |
| Date * | Date | Sets the date, time and time zone when the broadcast is sent.<br> Default:  None Required:  When schedule for later is selected. |
| Time * | Time | Default:  Workplace Settings > General > Date & Time > Timezone if one is set otherwise none. Required:  When schedule for later is selected. |
| Time Zone * | Single Select | Default:  None Required:  When schedule for later is selected. Selections:  All the time zones that 360º supports *   Same list as the  Time Zone  field located on the  Date & Time  panel of the  Account > Preferences  screen |
| Labels | Button Area |  |
| Save as Draft | Button | Action:  Saves the Broadcast Event as a draft. |
| Cancel | Button | Action:  closes the dialog without saving. |
| Back | Button | Action:  Advances to the previous step Visibility:  Visible when not on the first step |
| Next | Button | Action:  Advances to the next step Visibility:  Visible when not on the last step |
| Send Broadcast Now / Schedule Broadcast | Button | Action:  Sends the Broadcast Event Visibility:  Visible when on the last step Label (Send Now is selected):  Send Broadcast Now Label (Schedule for Later is selected):  Schedule Broadcast |

user@company.com

Work item tham chiếu: 161037, 162077

### 163254 Activity and Webpage Response > Required Questions > Display Completion Status Indicators

Loại Task   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 163254

#### Description Task v2

Description

Ability to display clear completion indicators for required questions based on their answer status.

UI/UX Requirements

- Unanswered:  Display red  “Required”  text when a required question has not been answered.

- Answered:  Display green  “✓ Required”  text when a valid answer has been provided.

- Accessibility:  Use both text and a checkmark to indicate completion without relying on color alone.

Acceptance Criteria

- Unanswered required questions display red  “Required”  without a checkmark.

- Required questions with a valid answer display green  “✓ Required” .

- Clearing an answer or changing it to an invalid value restores the red  “Required”  indicator.

- Completion status is visually distinguishable without relying solely on color.

- Indicators update immediately when the answer status changes.

Ảnh nguồn 1

## Nội dung bug đầy đủ

### 162349 Alert Center > Broadcast Events > Favorite > Favorite section displays only the icon instead of the icon and text

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162349

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Events .

- Add  Broadcast Events  to  Favorites .

- Open the  Favorites  section.

- Observe the Broadcast Events favorite item.

❌  Actual Result: The  Favorites  section displays only the  Broadcast Events  icon without the corresponding text.

✅  Expected Result: The  Favorites  section should display both the  Broadcast Events  icon and text.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162350 Broadcast Events > Create/Edit > Details > Info tab should be removed

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162350

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Details  section.

- Observe the available tabs.

❌  Actual Result: The  Info  tab is displayed.

✅  Expected Result: The  Info  tab should be removed from the  Details  section.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162380 Smartphone field remains enabled when "Include all workspace smartphones" is selected

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162380

#### Repro Steps

On  Create Broadcast Event > Recipients , the  Smartphone  field remains enabled when  Include all workspace smartphones  is selected.  According to the requirement, the Smartphone field should only be enabled when  Include all workspace smartphones  is unchecked.

Steps to Reproduce:

- Create a Broadcast Event.

- Navigate to the  Recipients  step.

- Select  Include all workspace smartphones .

- Observe the  Smartphone  field.

- Attempt to search for and select an individual smartphone.

Actual Result: The  Smartphone  field remains enabled and allows the user to search for/select an individual smartphone.

Expected Result: The  Smartphone  field should be disabled when  Include all workspace smartphones  is selected.

Ảnh nguồn 1

### 162394 Portal > 360 Reach > Alert Center does not display the Broadcast Events section

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162394

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/insights-and-kpis

https://portal.360awareqa.com/workspaces/workspace/17114/configuration

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Portal .

- Turn on  360 Reach .

- Navigate to  Alert Center .

- Observe the available sections.

❌  Actual Result: The  Broadcast Events  section is not displayed in  Alert Center .

✅  Expected Result: The  Broadcast Events  section should be displayed in  Alert Center  when  360 Reach  is enabled.

https://vublankv32.360awareqa.com/aware/alerts-center/insights-and-kpis

https://portal.360awareqa.com/workspaces/workspace/17114/configuration

Ảnh nguồn 3

### 162404 Broadcast Events > Create/Edit > Details > Review step > Estimated Reach displays 99.19% instead of 100%

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162404

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Details > Review  step.

- Ensure every recipient is eligible to receive the Broadcast Event.

- Observe the  Estimated Reach  value.

❌  Actual Result: The  Estimated Reach  is displayed as  99.19%  even though every recipient will receive the Broadcast Event.

✅  Expected Result: The  Estimated Reach  should be displayed as  100%  when every recipient will receive the Broadcast Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162450 Broadcast Events > Create/Edit > Save as Draft > Unable to save a Broadcast Event as a draft

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162450

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Enter the required information.

- Select  Save as Draft .

- Observe the result.

❌  Actual Result: The Broadcast Event cannot be saved as a draft.

✅  Expected Result: The Broadcast Event should be successfully saved with  Draft  status.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162489 Broadcast Events > Create/Edit > Step 1 > Back button is enabled

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162489

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Step 1 .

- Observe the  Back  button.

❌  Actual Result: The  Back  button is enabled on  Step 1 .

✅  Expected Result: The  Back  button should be disabled on  Step 1 .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162520, 162488, 162491

### 162522 Broadcast Event > Create Broadcast Event > Workspace Admin > Unable to create a Broadcast Event

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162522

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a  Workspace Admin .

- Navigate to  Broadcast Event .

- Select  Create Broadcast Event .

- Enter the required information.

- Attempt to create the Broadcast Event.

- Observe the result.

❌  Actual Result: The  Workspace Admin  is unable to create a Broadcast Event.

✅  Expected Result: The  Workspace Admin  should be able to create a Broadcast Event successfully.

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162527 Broadcast Event > View Broadcast Event Details > Breadcrumb displays an incorrect name

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162527

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Click to view  Broadcast Event Details .

- Observe the breadcrumb.

❌  Actual Result: The breadcrumb displays a random name instead of the Broadcast Event title.

✅  Expected Result: The breadcrumb should display the  Broadcast Event title .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162528 Broadcast Events > Create/Edit > Save as Draft > Save as Draft button remains enabled after clicking

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162528

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > Create/Edit .

- Enter the required information.

- Click  Save as Draft .

- Click  Save as Draft  again.

- Observe the button state.

❌  Actual Result: The  Save as Draft  button remains enabled and can be clicked multiple times.

✅  Expected Result: The  Save as Draft  button should be disabled after the first click to prevent multiple submissions.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162558, 162450

### 162557 Portal > Workspace > 360 Reach Off > 360 Plus > Alert Center > Broadcast Events are displayed

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162557

#### Repro Steps

https://portal.360awareqa.com/workspaces/workspace/17117/configuration

https://vublankv33.360awareqa.com/aware/users/user/2747/overview

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Portal > Workspace .

- Ensure  360 Reach  is turned off.

- Select  360 Plus .

- Navigate to  Alert Center .

- Observe the available options.

❌  Actual Result: Broadcast Events  are displayed in  Alert Center  when  360 Reach  is turned off.

✅  Expected Result: Broadcast Events  should be hidden from  Alert Center  when  360 Reach  is turned off.

https://portal.360awareqa.com/workspaces/workspace/17117/configuration

https://vublankv33.360awareqa.com/aware/users/user/2747/overview

Ảnh nguồn 3

Work item tham chiếu: 161037

### 162915 Broadcast Event > Workspace Admin > Unable to Create Broadcast Event

Loại Bug   |   Trạng thái Closed   |   Module Creation and General Behavior

Mở work item 162915

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a  Workspace Admin .

- Navigate to  Broadcast Event .

- Attempt to create a new Broadcast Event.

- Observe the result.

❌  Actual Result: The Workspace Admin is unable to create a Broadcast Event.

✅  Expected Result: The Workspace Admin should be able to create a Broadcast Event successfully.

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162340 Broadcast Events > Activity > Title, Subtitle, Message > Replacement tokens display instead of actual values

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162340

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or open a Broadcast Event that uses replacement tokens in the  Title ,  Subtitle , or  Message .

- Trigger the Broadcast Event.

- Navigate to  Activity .

- Observe the  Title ,  Subtitle , and  Message  fields.

❌  Actual Result: The replacement tokens  [Category]  and  [Priority], etc.  are displayed instead of their actual values.

✅  Expected Result: The replacement tokens should be replaced with and display their corresponding actual values.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162384 Activity > Broadcast Event > View Details > Form loads indefinitely

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162384

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity .

- Locate a  Broadcast Event .

- Click  View Details .

- Observe the form loading behavior.

❌  Actual Result: The form continues loading indefinitely and does not display the Broadcast Event details.

✅  Expected Result: The form should load successfully and display the Broadcast Event details.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162409 Activity > Broadcast Event item > Incorrect icon is displayed

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162409

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity .

- Locate a  Broadcast Event  item.

- Observe the icon displayed for the Broadcast Event.

❌  Actual Result: The Broadcast Event icon does not match the broadcast category.

✅  Expected Result: The icon should be displayed based on the corresponding Broadcast Event category icon.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162504 Broadcast Event > Activity > Event Details > Message format is inconsistent

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162504

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/16681/rules

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity >  Broadcast Event .

- Open an event to view  Event Details .

- Observe the message displayed in the event details.

❌  Actual Result: The message format in  Event Details  is different from the message format in the  Broadcast Event .

✅  Expected Result: The message in  Event Details  should follow the same format as the message in the  Broadcast Event .

https://qaweb360plus.360awareqa.com/aware/projects/project/16681/rules

Ảnh nguồn 2

### 162523 Broadcast Event > Send Now a Broadcast > Status and Activity item are not updated in real time

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162523

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Create or open a Broadcast Event.

- Select  Send Now  to send the Broadcast Event.

- Observe the Broadcast Event status and corresponding Activity item without refreshing the page.

❌  Actual Result: The Broadcast Event  status  and corresponding  Activity item  are not updated in real time.

✅  Expected Result: The Broadcast Event  status  and corresponding  Activity item  should be updated in real time without requiring a page refresh.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162581 Dark Mode > Activity > Broadcast Event > Broadcast Event content is not visible

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162581

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/info-alerts

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  Dark Mode .

- Navigate to  Activity .

- Open a  Broadcast Event .

- Observe the Broadcast Event content.

❌  Actual Result: The Broadcast Event content is not visible in  Dark Mode .

✅  Expected Result: The Broadcast Event content should be clearly visible in  Dark Mode .

https://qaweb360plus.360awareqa.com/aware/alerts-center/info-alerts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162583

### 162585 Activity > Broadcast Event > PDF File > Downloaded PDF is not hashed when file hashing is enabled

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162585

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  File Hashing  for the workspace.

- Navigate to  Activity .

- Open a  Broadcast Event .

- Open or download the associated  PDF file .

- Observe the Activity records.

❌  Actual Result: The downloaded PDF file is not hashed in  Activity  when  File Hashing  is enabled for the workspace.

✅  Expected Result: The downloaded PDF file should be hashed and the hashing activity should be recorded in  Activity  when  File Hashing  is enabled for the workspace.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize

Ảnh nguồn 2

### 162586 Email > Broadcast Event > Additional Information is displayed when no PDF file is available

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162586

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Create and send a Broadcast Event without a PDF file.

- Open the Broadcast Event notification from the email.

- Observe the email content.

❌  Actual Result: The  Additional Information  section is displayed even though the Broadcast Event does not have a PDF file.

✅  Expected Result: The  Additional Information  section should be hidden when the Broadcast Event does not have a PDF file.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162591 Broadcast Event list > Delivery Channels column should not be sortable

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162591

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event  list.

- Locate the  Delivery Channels  column.

- Observe the column header.

❌  Actual Result: The  Delivery Channels  column has sorting functionality.

✅  Expected Result: The  Delivery Channels  column should not have sorting functionality.

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

#### Discussion hiển thị

Vu Nguyen

Copied with all links from #162590

Work item tham chiếu: 161037, 162590, 162691, 162594

### 162912 Dark Mode > Activity > Broadcast Event Details > Activity Title Header Is Not Visible

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 162912

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/454/list

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  Dark Mode .

- Navigate to  Activity .

- Open a  Broadcast Event  to view its details.

- Observe the Activity title header.

❌  Actual Result: The Activity title header is not visible in Dark Mode.

✅  Expected Result: The Activity title header should be clearly visible in Dark Mode.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/454/list

Ảnh nguồn 2

### 163244 Broadcast Event > Email > PDF filename does not match the attachment filename when opened

Loại Bug   |   Trạng thái Closed   |   Module Delivery and Activity

Mở work item 163244

#### Repro Steps

https://qaweb360plus.360awareqa.com/V2/web/bluebird/Content/AttachmentFiles/14650_2607_broadcasteventschedule_3c2312a4-c567-4dc4-a68c-494f35781760.pdf

🧭  Steps to Reproduce:

- Create and send a Broadcast Event with a PDF file attached.

- Open the email received for the Broadcast Event.

- Click the PDF attachment to open it.

- Compare the filename displayed when the PDF is opened with the filename shown in the email.

❌  Actual Result: The PDF filename displayed when the file is opened does not match the filename shown in the email.

✅  Expected Result: The PDF filename displayed when the file is opened should match the filename shown in the email.

https://qaweb360plus.360awareqa.com/V2/web/bluebird/Content/AttachmentFiles/14650_2607_broadcasteventschedule_3c2312a4-c567-4dc4-a68c-494f35781760.pdf

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162355 Broadcast Events > History > Column title displays "Title" instead of "Broadcast Title"

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162355

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/86/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > History .

- Observe the column titles in the History list.

- Locate the  Title  column.

❌  Actual Result: The column title is displayed as  "Title" .

✅  Expected Result: The column title should be changed from  "Title"  to  "Broadcast Title" .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/86/history

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162399 Broadcast Events List > Quick Actions > History button displays incorrect text

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162399

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Select a Broadcast Event.

- Open  Quick Actions .

- Observe the  History  button.

❌  Actual Result: The button text is displayed as  "View History" .

✅  Expected Result: The button text should be changed to  "History"  instead of  "View History" .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162423 Alert Center > Broadcast Event > Export CSV/Excel > Title column is missing

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162423

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Event .

- Export the Broadcast Event list as  CSV, JSON  or  Excel .

- Open the exported file.

- Observe the columns in the exported data.

❌  Actual Result: The  Title  column is missing from the exported CSV, JSON and Excel files.

✅  Expected Result: The  Title  column should be included in both the exported CSV, JSON and Excel files.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162424 Alert Center > Broadcast Event > Export JSON > CSV file is downloaded instead of JSON

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162424

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Event .

- Select  Export JSON .

- Observe the downloaded file.

❌  Actual Result: The system downloads a  CSV  file instead of a  JSON  file.

✅  Expected Result: The system should download the Broadcast Event data as a  JSON  file.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

### 162425 Alert Center > Broadcast Event > Export CSV/Excel/JSON > Delivery Channel > Email and SMS values are missing

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162425

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Event .

- Export the Broadcast Event list as  CSV ,  Excel , or  JSON .

- Open the exported file.

- Locate the  Delivery Channel  column/field.

- Observe the values for Broadcast Events sent via  Email  or  SMS .

❌  Actual Result: The  Email  and  SMS  values are missing from the  Delivery Channel  column/field in the exported CSV, Excel, and JSON files.

✅  Expected Result: The  Delivery Channel  column/field should display the corresponding  Email  and  SMS  values in the exported CSV, Excel, and JSON files.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162423

### 162444 Broadcast Events > Broadcast History > Cancel Broadcast with No Follow-Up > Broadcast information is displayed incorrectly

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162444

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open  Broadcast History  for a Broadcast Event.

- Cancel the Broadcast Event without sending a Follow-Up.

- Observe the  Title ,  Status ,  Category , and  Priority  information in the history.

❌  Actual Result: The  Title ,  Status ,  Category , and  Priority  are displayed incorrectly and do not match the format and values shown in other activity history records.

✅  Expected Result: The  Title ,  Status ,  Category , and  Priority  should be displayed correctly and match the corresponding information format used in other activity history records.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162443

### 162446 Broadcast Events > History > Draft item > Draft status label is displayed in grey instead of purple

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162446

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/119/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > History .

- Locate a Broadcast Event with  Draft  status.

- Observe the  Draft  status label.

❌  Actual Result: The  Draft  status label is displayed in grey.

✅  Expected Result: The  Draft  status label should be displayed in purple.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/119/history

Ảnh nguồn 2

### 162473 Broadcast Events > History > Activity column > Incorrect text is displayed for Completed and Canceled activities

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162473

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/118/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > History .

- Locate an activity with  Completed  status.

- Locate an activity with  Canceled  status.

- Observe the text displayed in the  Activity  column.

❌  Actual Result: The Activity column displays  "Completed"  and  "Canceled" .

✅  Expected Result: The Activity column should display  "Event Completed"  and  "Event Canceled"  instead.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/118/history

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162691 Broadcast Event List > Broadcast Event History > Delivery Channels column should not be sortable

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162691

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event List .

- Open the  Broadcast Event History .

- Locate the  Delivery Channels  column.

- Click the  Delivery Channels  column header.

❌  Actual Result: The  Delivery Channels  column has sorting functionality.

✅  Expected Result: The  Delivery Channels  column should not be sortable.

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162739 Broadcast Events > History > Scheduled Event > Missing Event Scheduled activity on first schedule

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162739

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create a new Broadcast Event.

- Schedule the event for the first time.

- Open the event's  History .

- Observe the activity history.

❌  Actual Result: The  Event Scheduled  activity is not displayed in the History when the event is scheduled for the first time.

✅  Expected Result: The  Event Scheduled  activity should be displayed in the History when the event is scheduled for the first time.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/history

Ảnh nguồn 2

### 162757 Broadcast Events > History > Recipients > Targeted recipient count is not displayed

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162757

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/367/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event and navigate to  History .

- Open the  Recipients  section.

- Observe the recipient count.

❌  Actual Result: The targeted recipient count and total event recipient count are not displayed in the expected format.

✅  Expected Result: The  Recipients  section should display the targeted recipient count and total event recipient count in the format  “17 of 125” , where 17 represents the targeted recipients and 125 represents the total event recipients.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/367/history

Ảnh nguồn 2

Work item tham chiếu: 161037, 162758

### 162758 Broadcast Events > History > Recipients > Delivery Channels > Missing dash when no communication is sent

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162758

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/367/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event and navigate to  History .

- Open the  Recipients  section.

- Locate an activity where no communication was sent.

- Observe the  Delivery Channels  column.

❌  Actual Result: The  Delivery Channels  column does not display a dash when the activity did not send a communication.

✅  Expected Result: The  Delivery Channels  column should display a dash ( — ) when the activity did not send a communication.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/367/history

Ảnh nguồn 2

### 162763 Broadcast Event > Recipients and Event History > Favorites > Incorrect favorite icon is displayed

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162763

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to  Recipients .

- Open the  Favorites  section.

- Observe the favorite icon displayed.

- Navigate to  Event History .

- Open the  Favorites  section and observe the favorite icon.

❌  Actual Result: The favorite icon displayed in  Recipients  and  Event History  is incorrect.

✅  Expected Result: The correct favorite icon should be displayed in both  Recipients  and  Event History .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/list

Ảnh nguồn 2

### 162769 Broadcast Event > History > Secondary Toolbar > Missing Favorites button

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162769

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/376/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to  History .

- Observe the  Secondary Toolbar .

❌  Actual Result: The  Favorites  button is not displayed in the Secondary Toolbar.

✅  Expected Result: The  Favorites  button should be displayed in the Secondary Toolbar.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/376/history

Ảnh nguồn 2

### 162774 Broadcast Event > Broadcast Event List > Export CSV, Excel, and JSON > Sent Date does not include time

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162774

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Broadcast Event List .

- Export the Broadcast Event list as  CSV ,  Excel , and  JSON .

- Open each exported file.

- Locate the  Sent Date  column.

- Observe the displayed date and time.

❌  Actual Result: The  Sent Date  column displays only the date and does not include the time.

✅  Expected Result: The  Sent Date  column should include both the date and time in  HH:MM  format.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162799 Broadcast Event > Scheduled and Draft Event > View History > Incorrect Recipient List breadcrumb is displayed

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162799

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a  Scheduled  or  Draft  event.

- Click  View History .

- Observe the breadcrumbs on the History page.

❌  Actual Result: The  Recipient List  breadcrumb is displayed for  Scheduled  and  Draft  events.

✅  Expected Result: The  Recipient List  breadcrumb should not be displayed for  Scheduled  and  Draft  events.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162802 Broadcast Event > History > Scheduled and Draft Events are incorrectly logged multiple times

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162802

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Create a  Broadcast Event .

- Save the event as a  Draft  or schedule the event.

- Navigate to  Broadcast Event > History .

- Observe the history logs.

- Make changes to the event and save it again.

- Return to  History  and observe the logs.

❌  Actual Result: The  Scheduled  and  Draft  events are incorrectly logged multiple times in  History .

✅  Expected Result: The  Scheduled  and  Draft  events should only be logged when the corresponding status is initially created and should not be logged multiple times.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Ảnh nguồn 3

### 162949 Broadcast Event > Broadcast History > Export CSV, Excel, JSON > Reason Column Is Missing from Exported Files

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162949

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Broadcast History .

- Export the Broadcast History in  CSV ,  Excel , and  JSON  formats.

- Open each exported file.

- Observe the available columns or fields.

❌  Actual Result: The  Reason  column is missing from the exported CSV, Excel, and JSON files.

✅  Expected Result: The  Reason  column should be included in the exported CSV, Excel, and JSON files.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/history

Ảnh nguồn 2

Work item tham chiếu: 161037, 162950

### 162950 Broadcast Event > Recipient List > Export CSV, Excel, JSON > Additional Comments Column Is Missing from Exported Files

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162950

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipient List .

- Export the recipient list in  CSV ,  Excel , and  JSON  formats.

- Open each exported file.

- Observe the available columns or fields.

❌  Actual Result: The  Additional Comments  column is missing from the exported CSV, Excel, and JSON files.

✅  Expected Result: The  Additional Comments  column should be included in the exported CSV, Excel, and JSON files.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/list

Ảnh nguồn 2

### 162959 Broadcast Events > History > Draft and Scheduled Items > Subsequent Edits Overlap with the Initial History Entries

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162959

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create a Broadcast Event and save it as a  Draft  or schedule it.

- Navigate to  History  and observe the initial Draft or Scheduled history entry.

- Edit the Draft or Scheduled Broadcast Event and save the changes.

- Return to  History  and observe the history entries.

❌  Actual Result: Information from subsequent edits overlaps with the initial Draft or Scheduled history entry.

✅  Expected Result: Subsequent edits to Draft and Scheduled Broadcast Events should not overlap with the initial history entries.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/history

### 162992 Broadcast Event > History > Event Sent History Is Not Displayed as the Latest Entry After Changing a Scheduled Event to Send Now

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162992

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/509/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Create a Broadcast Event and schedule it for a future date and time.

- Edit the scheduled Broadcast Event and change the sending option to  Send Now .

- Submit the changes.

- Navigate to  View History  and observe the history entries.

❌  Actual Result: The  Event Sent  history entry is not displayed as the latest entry and appears before the  Event Scheduled  entry.

✅  Expected Result: The  Event Sent  history entry should be displayed as the latest entry in  History , after the  Event Scheduled  entry.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/509/history

Ảnh nguồn 2

### 162995 Broadcast Event > History > File Hashing Enabled > Export CSV, Excel, JSON > Downloaded Files Are Empty (0 KB)

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 162995

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/509/history

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > History .

- Enable  File Hashing .

- Export the history in  CSV ,  Excel , and  JSON  formats.

- Observe the downloaded files on the device.

❌  Actual Result: The browser downloads empty files with a size of  0 KB  for CSV, Excel, and JSON exports when File Hashing is enabled.

✅  Expected Result: The browser should download valid CSV, Excel, and JSON files containing the exported history data when File Hashing is enabled.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/509/history

Ảnh nguồn 2

Work item tham chiếu: 161037, 162992

### 163052 PLUS-6173 Broadcast recipient exports omit the time from Response Time

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163052

#### Repro Steps

Tested task:   PLUS-5457 (  #161204  )

Environment:  https://corcoran.360awareqa.com/ — Edge

Precondition:  A recipient has submitted a broadcast response.

Steps to reproduce

- Open “QA PLUS-5457 Questionnaire 2026-10-15.”

- Note the recipient’s Response Time, including hours and minutes.

- Export the recipients as CSV, Excel, and JSON.

- Inspect Response Time in each file.

Expected:  Exports retain the latest response’s date and time.

Actual:  All three formats contain only  10/15/2026  , omitting the time shown in the table.

PLUS-5457

#161204

### 163054 PLUS-6174 Broadcast recipient exports show a location age when no location exists

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163054

#### Repro Steps

Tested task:   PLUS-5457    #161204

Environment:  https://corcoran.360awareqa.com/ — Edge

Precondition:  The recipient has responded but has no known smartphone or smartwatch location.

Steps to reproduce

- Open “QA PLUS-5457 Questionnaire 2026-10-15.”

- Confirm Location, Address, and Reported Ago display  — .

- Export the recipients as CSV, Excel, and JSON.

- Inspect Reported Ago.

Expected:  Exports indicate that no location-report age is available.

Actual:  All three formats contain an age such as  0m  or  1m , while Location and Address are empty.

PLUS-5457

#161204

### 163055 PLUS-6176 Completing or canceling a Broadcast Event without a follow-up does not create a History entry

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163055

#### Repro Steps

Tested task:   PLUS-5773 — Broadcast Events > History   #161602

Environment

- Workspace: https://corcoran.360awareqa.com/

- Browser: Microsoft Edge

- Account: ChatGPT_ChuckCorcoran@knowmadics.com

Description

Completing or canceling an active Broadcast Event with  No Follow-up  changes the event’s lifecycle status but does not record the action in Broadcast Event History. The submitted Complete Reason or Cancel Reason is consequently absent from History.

Preconditions

- An active Broadcast Event exists.

- The tester has permission to complete or cancel the event and view its History.

- Use separate active events to test completion and cancellation.

Steps to reproduce — Completion

- Open an active Broadcast Event.

- Select  Complete Broadcast .

- Select  No Follow-up .

- Enter a Complete Reason.

- Submit  Complete Broadcast .

- Confirm the event’s status changes to  Completed .

- Open the event’s  History .

Steps to reproduce — Cancellation

- Open another active Broadcast Event.

- Select  Cancel Broadcast .

- Select  No Follow-up .

- Enter a Cancel Reason.

- Submit  Cancel Broadcast .

- Confirm the event’s status changes to  Canceled .

- Open the event’s  History .

Expected result

Completion creates one  Event Completed  entry with:

- Status  Completed .

- The submitted Complete Reason.

- The activity date and time and the user who performed the action.

- —  for Delivery Channels and Response Mode because no communication was sent.

Cancellation creates one  Event Canceled  entry with:

- Status  Canceled .

- The submitted Cancel Reason.

- The activity date and time and the user who performed the action.

- —  for Delivery Channels and Response Mode because no communication was sent.

Existing History entries remain available, and the new entry appears first by default. Neither action creates a  Follow-Up Sent  entry.

Actual result

- Completion changes the event’s status to  Completed , but History contains only the earlier  Follow-Up Sent  and  Event Sent  entries.

- Cancellation changes the event’s status to  Canceled , but History contains only  Event Sent .

- The corresponding final lifecycle entries and their submitted reasons are missing.

Impact

Users cannot determine from Broadcast Event History when or why an event was completed or canceled without a follow-up, or who performed the action.

Test evidence

Completion:

- Event:  QA PLUS-5457 Follow-up 2026-10-15

- Submitted Complete Reason:  QA PLUS-5457 completed acceptance-test event.

- Event History

Cancellation:

- Event:  QA PLUS-5457 Questionnaire 2026-10-15

- Submitted Cancel Reason:  QA PLUS-5457 cancellation test completed.

- Event History

Additional verification

Completion and cancellation with  Send Follow-up  were tested separately. Both correctly created one final lifecycle entry with the submitted reason and no additional  Follow-Up Sent  entry.

PLUS-5773 — Broadcast Events > History

#161602

Event History

Event History

Work item tham chiếu: 161037, 161602

### 163056 PLUS-6177 Broadcast Event History omits the activity time from the table and exports

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163056

#### Repro Steps

Tested task:   PLUS-5773 — Broadcast Events > History

Environment

- Workspace: https://corcoran.360awareqa.com/

- Browser: Microsoft Edge

- Account: ChatGPT_ChuckCorcoran@knowmadics.com

Description

Broadcast Event History displays only the date in the Activity Date column. CSV, Excel, and JSON exports also omit the time, preventing users from determining when an activity occurred within that day.

Preconditions

A Broadcast Event has recorded lifecycle activities, such as Draft Saved, Event Scheduled, Event Sent, or Event Canceled.

Steps to reproduce

- Open  Alert Center > Broadcast Events .

- Open a populated event’s row-level Quick Actions menu.

- Select  History .

- Inspect the  Activity Date  column.

- Export the History list as  CSV ,  Excel , and  JSON .

- Inspect Activity Date in each downloaded file.

Expected result

Activity Date displays and exports both the date and time the activity occurred, using the application’s applicable date/time formatting.

Actual result

- The History table displays only a date, such as  10/15/2026 .

- CSV, Excel, and JSON exports contain a date-only value such as  10/15/2026  .

- The time is missing in all tested formats.

Impact

Users cannot determine the exact time of an activity or distinguish the timing of multiple lifecycle actions recorded on the same day.

Test evidence

- Scheduled test event History

- Canceled test event History

- Confirmed in CSV, Excel, and JSON exports from these test events.

PLUS-5773 — Broadcast Events > History

Scheduled test event History

Canceled test event History

Work item tham chiếu: 161037, 161602

### 163057 PLUS-6179 Broadcast Event History exports omit the Activity column

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163057

#### Repro Steps

Tested task:   PLUS-5773 — Broadcast Events > History

Environment

- Workspace: https://corcoran.360awareqa.com/

- Browser: Microsoft Edge

- Account: ChatGPT_ChuckCorcoran@knowmadics.com

Description

The Broadcast Event History table identifies each entry’s Activity, but CSV, Excel, and JSON exports omit this field.

Preconditions

A Broadcast Event has multiple History entries with different activities, such as Draft Saved, Event Scheduled, Event Sent, or Event Canceled.

Steps to reproduce

- Open  Alert Center > Broadcast Events .

- Open the event’s row-level Quick Actions menu and select  History .

- Confirm the table displays the  Activity  column and activity values.

- Export the History list as  CSV .

- Repeat using  Excel  and  JSON .

- Inspect the exported columns or JSON properties.

Expected result

Each exported entry includes an  Activity  field containing its lifecycle activity, matching the History table.

Actual result

All three export formats omit Activity. The exported fields begin with Title, Status, Category, and Priority.

Impact

Users cannot directly identify which lifecycle action each exported record represents. Status alone does not distinguish activities such as Event Sent and Follow-Up Sent, which can both have Active status.

Test evidence

- Scheduled test event History

- Canceled test event History

- Activity was absent from the CSV headers, Excel headers, and JSON properties in the downloaded exports.

PLUS-5773 — Broadcast Events > History

Scheduled test event History

Canceled test event History

### 163058 PLUS-6180 Broadcast Event History JSON export downloads with a CSV file extension

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163058

#### Repro Steps

Tested task:   PLUS-5773 — Broadcast Events > History   #161602

Environment

- Workspace: https://corcoran.360awareqa.com/

- Browser: Microsoft Edge

- Account: ChatGPT_ChuckCorcoran@knowmadics.com

Description

Selecting JSON from the Broadcast Event History Export menu downloads JSON content in a file named with a  .csv  extension.

Preconditions

A Broadcast Event has at least one History entry.

Steps to reproduce

- Open  Alert Center > Broadcast Events .

- Open an event’s row-level Quick Actions menu and select  History .

- Open  Export .

- Select  JSON .

- Inspect the downloaded filename.

- Open the file in a text editor and inspect its contents.

Expected result

The download contains valid JSON and uses a  .json  extension, such as  broadcast-events-history.json .

Actual result

The file contains JSON but downloads as  broadcast-events-history.csv . Repeated downloads use names such as  broadcast-events-history (4).csv .

Impact

Applications identify the file as CSV based on its extension, which can cause incorrect opening or import behavior and require users to rename it manually.

Test evidence

- Test event History

- JSON was confirmed as the selected export option.

- The resulting  .csv  file contained a JSON array of history records.

- Reproduced with more than one test event.

PLUS-5773 — Broadcast Events > History

#161602

Test event History

### 163060 PLUS-6182 Completing a Broadcast Event fails to preserve its final response totals in the list and exports

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163060

#### Repro Steps

Related task:   PLUS-5208   #161039

Workspace:  https://corcoran.360awareqa.com/ Browser/account:  Edge; ChatGPT_ChuckCorcoran@knowmadics.com

Preconditions and test data

Broadcast  QA PLUS-5471 Receipt Processing 2026-10-15  has one recipient, ChatGPT. That recipient’s latest response is  Need Help , submitted at  10:45 a.m.  The event was subsequently completed without a follow-up.

Steps to reproduce

- Open Alert Center > Broadcast Events.

- Search for  QA PLUS-5471 .

- Observe Recipients, Responded, and Need Help in the completed event’s row.

- Open the event’s details.

- Compare the recipient response and totals with the consolidated list.

- Return to the list and export the filtered event as CSV, Excel, or JSON.

Expected

Completing the event should preserve its final response totals. The Broadcast Events list and exports must continue showing each recipient’s latest response. For this test:

- Recipients:  1 of 1 responded

- Responded:  100%

- Need Help:  1

Actual

After completion without a follow-up, the list and all three exports show:

- Recipients:  0 of 1 responded

- Responded:  0

- Need Help:  0

The event details correctly retain  Need Help: 1 (100%) , the recipient’s response, submission time, and comment.

Impact

Operators reviewing the consolidated list or exports receive incorrect final response and assistance totals.

Evidence

Reproduced October 15, 2026. The filtered list and saved recipient details show conflicting totals for the same event.

PLUS-5208

#161039

Work item tham chiếu: 161037, 161039

### 163301 PLUS-6256 Excel export from Broadcast Events list does not download a file

Loại Bug   |   Trạng thái Closed   |   Module History and Exports

Mở work item 163301

#### Repro Steps

Environment

Workspace:  https://360reach.360awareqa.com/aware/alerts-center/broadcast-events/list Browser: Microsoft Edge Version: 5.0.0.895

Preconditions The list is set to Today and displays two broadcasts: Severe weather advisory and Company holiday party — RSVP 4.

Steps to reproduce

- Open the Broadcast Events list.

- Select Export.

- Select Excel.

- Check the browser downloads.

Expected result An Excel workbook downloads with the current list data. The Broadcast Events List requirement specifies that the list can be downloaded as CSV, Excel, or JSON.

Actual result No new Excel file appeared after selecting Excel. I repeated the selection twice with the same result.

Evidence and scope CSV and JSON exports downloaded and contained both visible broadcasts. Older .xlsx exports dated October 19 were already present, but no new workbook was created during this check. This check covered the Today view with two rows; other date ranges and filters were not tested.

https://360reach.360awareqa.com/aware/alerts-center/broadcast-events/list

### 163339 Broadcast Events > Event History > Activity Date and list Sent Date do not update when an event is Completed or Canceled

Loại Bug   |   Trạng thái New   |   Module History and Exports

Mở work item 163339

#### Repro Steps

Steps to Reproduce

- Open https://qaweb360plus.360awareqa.com/ and go to Alert Center > Broadcast Events.

- Create an Operational broadcast to one email recipient and click Send Broadcast Now (event AI_QA_TEST_BCFULL_B_QUEST sent at 3:57 AM).

- Wait about 4 minutes. Open the event, click Cancel Broadcast, choose No Follow-up, enter a reason and confirm (done at about 4:02 AM, header clock 4:01:31 before confirming).

- Open the event's View History and scroll right to the Activity Date column.

- Return to the Broadcast Events list and read the Sent Date column.

- Repeat with a second event: send a follow-up at 3:51 AM, wait, then Complete Broadcast with No Follow-up (done at about 3:53 AM).

Actual Result

The "Event Canceled" row shows Activity Date 2026-10-22 3:57 AM, the same as the "Event Sent" row (3:57 AM), although the cancel was done at about 4:02 AM. For the second event the "Event Completed" row shows 3:51 AM (the time of the follow-up) although it was completed at about 3:53 AM. The list Sent Date also stays on the earlier activity (a cancelled scheduled event still shows its scheduled date).

Expected Result

Per the Broadcast Event requirements (PLUS-5773 History): Activity Date is the date and time the activity occurred, so Event Canceled / Event Completed show their own time. Per PLUS-5208 (list): Sent Date is the date and time of the most recent activity, including completion or cancellation.

Environment

- QA URL: https://qaweb360plus.360awareqa.com/

- Test Account: ntranhoang.vu@gmail.com (default QA account; session display name "Vu Nguyen Testing User 23")

- Build Version: 5.0.0.920 (Avatar > About, read 2026-10-22)

- Browser: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36

- Viewport: 1568 x 687

Evidence

Evidence 1: Event History of the completed event, Event Completed shows 3:51 AM (same as Follow-Up Sent)

Evidence 2: Event History of the cancelled event, Event Canceled and Event Sent both show 3:57 AM

Evidence 3: Event just after it was completed, header clock 3:53:44 AM

Evidence 4: Event before it was cancelled, header clock 4:01:31 AM

Ảnh nguồn 1

Ảnh nguồn 2

Ảnh nguồn 3

Ảnh nguồn 4

### 162395 Broadcast Events > Send Follow-Up / Cancel / Complete Broadcast Dialog > Reason text contains multiple asterisks

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162395

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/95/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event.

- Open the  Send Follow-Up ,  Cancel , or  Complete Broadcast  dialog.

- Observe the  Reason  field label.

❌  Actual Result: The  Reason  text contains multiple asterisks.

✅  Expected Result: The  Reason  text should contain only one asterisk to indicate that the field is required.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/95/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162401 A recipient can still submit a response to a Broadcast Event after the event status has changed to Canceled or Completed.

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162401

#### Repro Steps

- Create and send a Broadcast Event with  Response Mode = Standard Response .

- Open the Broadcast Event as a recipient.

- From the operator side, change the Broadcast Event status to  Canceled  or  Completed .

- Return to the recipient response page.

- Select a response and click  Submit Response .

Actual Result: The recipient is still able to submit a response after the Broadcast Event has been Canceled or Completed.

Expected Result: Recipients should not be allowed to submit a response when the Broadcast Event status is  Canceled  or  Completed . The response controls and/or  Submit Response  action should no longer allow submission once the event is no longer Active.

Ảnh nguồn 1

Work item tham chiếu: 161037

### 162418 Alert Center > Broadcast Event > Send Follow-Up > Unable to send a follow-up for the second time

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162418

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Event .

- Open a Broadcast Event.

- Send a  Follow-Up .

- Attempt to send another  Follow-Up  for the same Broadcast Event.

- Observe the result.

❌  Actual Result: The second  Follow-Up  cannot be sent successfully.

✅  Expected Result: Users should be able to send a second  Follow-Up  successfully for the same Broadcast Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162420 Activity > Broadcast Event > Send Follow-Up > Event is not updated in real time

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162420

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity > Broadcast Event .

- Open a Broadcast Event.

- Send a  Follow-Up .

- Observe the Broadcast Event item in the Activity list.

❌  Actual Result: The Broadcast Event item is not updated in real time after sending a Follow-Up.

✅  Expected Result: The Broadcast Event item should be updated in real time via SignalR after a Follow-Up is sent.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

### 162511 Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > Response Mode should be read-only

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162511

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event and select  Send Follow-Up .

- Open the  Follow-Up / Complete Broadcast  dialog.

- Observe the  Response Mode  field.

❌  Actual Result: The  Response Mode  field can be modified.

✅  Expected Result: The  Response Mode  field should be  read-only  and should not allow users to modify the existing value.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162512 Activity > Broadcast Event items before Completed/Canceled > Response fields should be hidden

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162512

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity .

- Locate a  Broadcast Event  item that has not reached  Completed  or  Canceled  status.

- Observe the response fields displayed for the Broadcast Event.

❌  Actual Result: Response fields are displayed for Broadcast Event items before they reach  Completed  or  Canceled  status.

✅  Expected Result: All response fields should be hidden until the Broadcast Event reaches  Completed  or  Canceled  status.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162533 Broadcast Events > Cancel Broadcast Event > Cancel with No Follow-Up > Unable to cancel the Broadcast Event

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162533

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event that can be canceled.

- Select  Cancel Broadcast Event .

- Select  Cancel with No Follow-Up .

- Confirm the cancellation.

- Observe the result.

❌  Actual Result: The Broadcast Event cannot be canceled when  Cancel with No Follow-Up  is selected.

✅  Expected Result: The Broadcast Event should be canceled successfully when  Cancel with No Follow-Up  is selected.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162488

### 162554 Broadcast Events > Follow-Up a Broadcast Event > Activity > Activity details are blank until page refresh

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162554

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Send a  Follow-Up  for an existing Broadcast Event.

- Navigate to  Activity .

- Click the Follow-Up activity item to view its details.

- Observe the activity details.

- Refresh the page and observe the details again.

❌  Actual Result: The activity details are blank when the Follow-Up activity item is opened. The Follow-Up details are displayed only after refreshing the page.

✅  Expected Result: The Follow-Up details should be displayed immediately when the activity item is opened, without requiring a page refresh.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162553

### 162635 Broadcast Event > Recipients > Completed Broadcast Event > Missing Follow-Up button

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162635

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a  Completed  Broadcast Event.

- Navigate to the  Recipients  section.

- Observe the available action buttons.

❌  Actual Result: The  Follow-Up  button is not displayed for the completed Broadcast Event.

✅  Expected Result: The  Follow-Up  button should be displayed for a completed Broadcast Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162638 Broadcast Event > Recipients > Completed Broadcast Event > Missing initial avatar for SMS recipients

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162638

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a  Completed  Broadcast Event.

- Navigate to the  Recipients  section.

- Locate an  SMS  recipient.

- Observe the recipient avatar.

❌  Actual Result: The initial avatar is not displayed for the SMS recipient.

✅  Expected Result: The initial avatar should be displayed for the SMS recipient.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162654 Broadcast Event > Broadcast Event List > Make a Copy of Follow-Up / Canceled / Completed Broadcast Event > Copy content is not displayed in the latest event

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162654

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event List .

- Select a  Follow-Up ,  Canceled , or  Completed  Broadcast Event.

- Use the  Make a Copy  action.

- Create the new Broadcast Event from the copied event.

- Observe the latest event in the Broadcast Event List.

- Open the copied event and review its content.

❌  Actual Result: The copied content is not displayed correctly in the latest Broadcast Event.

✅  Expected Result: The latest Broadcast Event should display the copied content correctly after using  Make a Copy .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162725 Broadcast Event > Recipients > Standard Response > Complete or Cancel a Broadcast Event > Action buttons are not updated in real time

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162725

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipients .

- Open an active Broadcast Event using  Standard Response .

- Complete the Broadcast Event.

- Observe the action buttons without refreshing the page.

- Repeat the steps and cancel the Broadcast Event.

- Observe the action buttons without refreshing the page.

❌  Actual Result: The action buttons are not hidden or updated in real time after the Broadcast Event status changes. The user must refresh the page to see the correct buttons based on the event status.

- After completing the Broadcast Event,  Complete Broadcast  and  Cancel Broadcast  buttons remain displayed until the page is refreshed.

- After canceling the Broadcast Event, the action buttons remain displayed until the page is refreshed.

✅  Expected Result: The action buttons should be updated in real time based on the Broadcast Event status without requiring a page refresh.

- After completing the Broadcast Event,  Complete Broadcast  and  Cancel Broadcast  buttons should be hidden.

- After canceling the Broadcast Event, all action buttons should be hidden.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

### 162737 Broadcast Event List > Quick Actions > Active Event > Missing Complete button

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162737

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Locate an  Active Event .

- Open the  Quick Actions  menu for the event.

- Observe the available action buttons.

❌  Actual Result: The  Complete  button is not displayed in the Quick Actions menu for an Active Event.

✅  Expected Result: The  Complete  button should be displayed in the Quick Actions menu for an Active Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162765 Broadcast Events > Completed Broadcast Event > Recipients > Complete Broadcast and Cancel Broadcast buttons are displayed

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162765

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/374/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a  Completed  Broadcast Event.

- Navigate to the  Recipients  section.

- Observe the available action buttons.

❌  Actual Result: The  Complete Broadcast  and  Cancel Broadcast  buttons are displayed for a Broadcast Event with  Completed  status.

✅  Expected Result: The  Complete Broadcast  and  Cancel Broadcast  buttons should not be displayed for a Broadcast Event with  Completed  status.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/374/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162766, 162758

### 162766 Broadcast Events > Canceled Broadcast Event > Recipients > Action buttons are displayed

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162766

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/375/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a  Canceled  Broadcast Event.

- Navigate to the  Recipients  section.

- Observe the available action buttons.

❌  Actual Result: The  Complete Broadcast ,  Send Follow-Up , and  Cancel Broadcast  buttons are displayed for a Broadcast Event with  Canceled  status.

✅  Expected Result: The  Complete Broadcast ,  Send Follow-Up , and  Cancel Broadcast  buttons should not be displayed for a Broadcast Event with  Canceled  status.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/375/list

Ảnh nguồn 2

### 162928 Dark Mode > Broadcast Events > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > "No Follow-up Message" Text Is Not Visible

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 162928

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/455/list

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  Dark Mode .

- Navigate to  Broadcast Events .

- Open the  Send Follow-Up ,  Follow-Up , or  Complete Broadcast  dialog.

- Observe the  No Follow-up Message  text.

❌  Actual Result: The  No Follow-up Message  text is not visible in Dark Mode.

✅  Expected Result: The  No Follow-up Message  text should be clearly visible in Dark Mode.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/455/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162920

### 163034 Broadcast Event List > Sending a Follow-Up Changes a Completed Broadcast Event's Status to Active

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 163034

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Select a Broadcast Event with the  Completed  status.

- Send a follow-up for the completed Broadcast Event.

- Observe the Broadcast Event's status.

❌  Actual Result: The Broadcast Event's status changes from  Completed  to  Active  after sending a follow-up.

✅  Expected Result: The Broadcast Event's status should remain  Completed  after sending a follow-up.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037, 163033

### 163118 PLUS-6194 Send Follow-Up disables Response Mode for an active event originally sent with None

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 163118

#### Repro Steps

Type:  Bug-Task Level

Parent:   PLUS-5207 — Broadcast Events     #161037

Assignee:  Tim Do Priority:  P3

Found in Version:  5.0.0.823

Browser:  Microsoft Edge Account:  Chuck K Corcoran ( chuck.corcoran@knowmadics.com )

Workspace:  https://360reach.360awareqa.com

Affected event:   Severe weather advisory — Washington, DC

Failed criterion

PLUS-5554  allows operators to set follow-up fields, including Response Mode. The field should be disabled when viewing a non-editable event or creating a follow-up from a Questionnaire event.

Preconditions

- An active Broadcast Event was sent with Response Mode set to None.

- The operator has permission to send follow-ups.

- Event 645 provides the observed example, with 21 original recipients.

Steps to reproduce

- Open the active event.

- Select Send Follow-Up.

- Enter a follow-up reason and message requesting a welfare update.

- Attempt to change Response Mode from None to Standard Response.

Actual result

Response Mode is disabled and remains None. Other follow-up content fields are editable, and Send Now becomes available after entering the required content.

Expected result

Response Mode is editable when composing a follow-up to an event originally sent with None. The operator can select Standard Response to collect acknowledgements or requests for help. Questionnaire follow-ups retain their required restriction.

Impact

Operators cannot change an informational event into a response-required follow-up to check recipients’ welfare.

Evidence and verification

Observed directly in the Send Follow-Up dialog for event 645: “Response Mode” is disabled with value “None.” The follow-up remains unsent. Version 5.0.0.823 was read from About during this session.

QA result:  Fail.

PLUS-5207 — Broadcast Events

#161037

Severe weather advisory — Washington, DC

PLUS-5554

### 163166 Broadcast Event List > Sent Date Is Not Displayed After Completing or Canceling a Broadcast Event Without a Follow-Up

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 163166

#### Repro Steps

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Create and send a Broadcast Event without a follow-up.

- Complete or cancel the Broadcast Event.

- Observe the  Sent Date  in the Broadcast Event List.

❌  Actual Result: The  Sent Date  value is not displayed in the Broadcast Event List after the Broadcast Event is completed or canceled.

✅  Expected Result: The  Sent Date  value should be displayed correctly in the Broadcast Event List after the Broadcast Event is completed or canceled.

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 163165

### 163326 Broadcast Events > Status changes to Active instead of remaining Completed after sending two follow-up events

Loại Bug   |   Trạng thái Closed   |   Module Lifecycle and Follow Up

Mở work item 163326

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Complete a Broadcast Event.

- Send a follow-up event for the completed Broadcast Event.

- Send a second follow-up event.

- Observe the Broadcast Event status.

❌  Actual Result: The Broadcast Event status changes to  Active  after sending two follow-up events.

✅  Expected Result: The Broadcast Event status should remain  Completed  after sending follow-up events.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037, 163115

### 163340 Broadcast Events List > Quick Actions > Make a Copy > Delivery channels and Response Mode are not copied from a Completed event

Loại Bug   |   Trạng thái Resolved   |   Module Lifecycle and Follow Up

Mở work item 163340

#### Repro Steps

Steps to Reproduce

- Open https://qaweb360plus.360awareqa.com/ and go to Alert Center > Broadcast Events.

- Find a Completed event with Standard Response and Activity & Push, Email and SMS on (AI_QA_TEST_BCFULL_A_FOLLOWUP1).

- Open its Quick Actions menu and click Make a Copy.

- Look at the Delivery section and Response Mode on the Details step.

- Close the dialog, reload the list and look at the stored Draft copy.

Actual Result

The copy opens with Activity & Push Notification, Email and SMS all switched Off and Response Mode = None. The stored Draft copy has 0 recipients, Delivery Channels "-" and Response Mode None, while the source event has all three channels and Standard Response. Title, subtitle, message, category and priority are copied.

Expected Result

Per PLUS-5213 (Quick Actions), Make a Copy makes a copy of the selected broadcast as a draft, so the copy keeps the source delivery channels and response mode. If recipients are intentionally not copied, that needs BA confirmation.

Environment

- QA URL: https://qaweb360plus.360awareqa.com/

- Test Account: ntranhoang.vu@gmail.com (default QA account; session display name "Vu Nguyen Testing User 23")

- Build Version: 5.0.0.920 (Avatar > About, read 2026-10-22)

- Browser: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36

- Viewport: 1568 x 687

Evidence

Evidence 1: Make a Copy dialog with all channels Off and Response Mode None

Evidence 2: list showing the source event (Standard Response, three channels) and the Draft copy (no channels, None)

Ảnh nguồn 1

Ảnh nguồn 2

Work item tham chiếu: 161037, 163115

### 162338 Broadcast Events List > Create Broadcast > Today filter does not display broadcasts

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162338

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Create a new  Broadcast .

- Apply the  Today  filter.

- Observe the broadcast list.

❌  Actual Result: No broadcasts are displayed when the  Today  filter is applied.

✅  Expected Result: The broadcast created today should be displayed when the  Today  filter is applied.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162344 Broadcast Events > Filters panel > Filter count does not match the filtered list

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162344

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open the  Filters  panel.

- Apply a filter.

- Observe the filtered list and the filter header count.

❌  Actual Result: The list displays the correct results based on the selected filter criteria, but the filter header count does not match the number of filtered items.

✅  Expected Result: The filter header count should match the number of items displayed in the filtered list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162343, 163115

### 162353 Broadcast Events List > Quick Actions > Make a Copy > Duplicate event is not opened in the Details step

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162353

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Select an existing Broadcast Event.

- Open  Quick Actions .

- Click  Make a Copy .

- Observe the system behavior after the copy is created.

❌  Actual Result: The system doesn't create a duplicate Broadcast Event and does not open the copied event in the  Details  step.

✅  Expected Result: The system should create a duplicate Broadcast Event and open the copied event in the  Details  step.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037

### 162405 Broadcast Events List > Category column > Incorrect category icon is displayed

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162405

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Locate the  Category  column.

- Observe the category icon displayed for a Broadcast Event.

❌  Actual Result: The current category icon is displayed.

✅  Expected Result: The category icon should be changed to the updated design.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162427 Alert Center > Broadcast Event > Status column > Tooltip is displayed when hovering over the status badge

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162427

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Event .

- Locate the  Status  column.

- Hover over a status badge.

- Observe the tooltip.

❌  Actual Result: A tooltip is displayed when hovering over the status badge.

✅  Expected Result: No tooltip should be displayed when hovering over the status badge.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162448 Broadcast Event List > No Broadcast Events UI > Date filter is missing from the secondary toolbar

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162448

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Ensure there are no Broadcast Events available.

- Observe the secondary toolbar.

❌  Actual Result: The  Date  filter is missing from the secondary toolbar.

✅  Expected Result: The  Date  filter should be displayed on the secondary toolbar even when there are no Broadcast Events.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162449

### 162449 Broadcast Event List > No Broadcast Events UI > Subtitle text and "New Broadcast Event" button are missing

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162449

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Ensure there are no Broadcast Events available.

- Observe the No Broadcast Events UI.

❌  Actual Result: The subtitle text  "Get started by creating a new broadcast events."  and  "New Broadcast Event"  button are missing.

✅  Expected Result: The subtitle text  "Get started by creating a new broadcast events."  and  "New Broadcast Event"  button should be displayed in the No Broadcast Events UI.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162494 Broadcast Events List > Quick Actions > Incorrect Copy icon is displayed

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162494

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Locate a Broadcast Event.

- Open the  Quick Actions  menu.

- Observe the  Copy  icon.

❌  Actual Result: The  Copy  icon is not displayed as the  file_copy  Material icon.

✅  Expected Result: The  Copy  icon should use the  file_copy  Material icon.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162556 Broadcast Events List > No Data UI > Created Broadcast Event is not displayed

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162556

#### Repro Steps

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Events List  when there are no existing Broadcast Events.

- Observe the  No Data UI .

- Click  Create First Broadcast Event .

- Create and save a Broadcast Event.

- Return to the  Broadcast Events List .

- Observe the list.

❌  Actual Result: The newly created Broadcast Event is not displayed in the list.

✅  Expected Result: The newly created Broadcast Event should be displayed in the  Broadcast Events List .

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162558 Broadcast Events > Create/Edit > Save as Draft > Broadcast List > Category and Priority display values when not selected

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162558

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > Create/Edit .

- Leave  Category  or  Priority  blank .

- Click  Save as Draft .

- Return to the  Broadcast Events List .

- Observe the  Category  and  Priority  columns.

❌  Actual Result: The  Category  and  Priority  columns display values even though no values were selected when the Broadcast Event was saved as a Draft.

✅  Expected Result: The  Category  and  Priority  columns should be blank when no values have been selected for the Draft Broadcast Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162567 Broadcast Event List > Delete Broadcast Event > Delete dialog displays an incorrect name

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162567

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Select a Broadcast Event.

- Click  Delete .

- Observe the Delete confirmation dialog.

❌  Actual Result: The Delete dialog displays a random name instead of the Broadcast Event title.

✅  Expected Result: The Delete dialog should display the  Broadcast Event title .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162772 Broadcast Event > Broadcast Event List > Date Range > Filter Today > Incorrect date range text is displayed

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162772

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Broadcast Event List .

- Open the  Date Range  filter.

- Select a random date range.

- Click  Filter Today .

- Observe the displayed date range text.

❌  Actual Result: The date range text is displayed as  “Today - Oct 16”  instead of  “Today” .

✅  Expected Result: The date range text should be displayed as  “Today”  when the  Filter Today  option is selected.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162943 Broadcast Events > List Shows No Data on Initial Load Until Clear Filter Is Clicked

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 162943

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

Steps to Reproduce:

- Navigate to  Alert Center > Broadcast Events .

- Observe the Broadcast Events list on initial load.

- Click  Clear Filter .

- Observe the list again.

Actual Result: The Broadcast Events list shows no data on initial load. After clicking Clear Filter, the broadcast events appear.

Expected Result: The Broadcast Events list should display data matching the default filters on initial load without requiring the user to click Clear Filter.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Ảnh nguồn 3

Work item tham chiếu: 161037

### 163004 Broadcast Event List > Broadcast Events Sent Now Are Not Displayed in the Today Filter for UTC-5 Users

Loại Bug   |   Trạng thái Closed   |   Module List and Filters

Mở work item 163004

#### Repro Steps

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a user configured to use the UTC-5 time zone.

- Navigate to  Broadcast Event List .

- Create and send a Broadcast Event immediately using  Send Now .

- Select the  Today  filter.

- Observe the broadcast event list.

❌  Actual Result: The newly sent Broadcast Event is not displayed in the  Today  filter.

✅  Expected Result: The newly sent Broadcast Event should be displayed in the  Today  filter based on the user's UTC-5 time zone.

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 163341 Broadcast Events List > Quick Actions > Make a Copy > List and status cards do not show the new duplicate Draft until the page is reloaded

Loại Bug   |   Trạng thái Resolved   |   Module List and Filters

Mở work item 163341

#### Repro Steps

Steps to Reproduce

- Open https://qaweb360plus.360awareqa.com/ and go to Alert Center > Broadcast Events (range Today). Note the status cards (here 9 events, Draft 1).

- Open the Quick Actions menu of any event and click Make a Copy.

- Close the dialog with Cancel.

- Look at the list and the status cards without reloading.

- Reload the page.

Actual Result

Without a reload the list still shows 9 events and the Draft card still shows 1, although a duplicate Draft has been stored. After the reload the new Draft (same title as the source, 0 recipients, Response Mode None) appears and the card shows Draft 2. The list export already contains the stored copy. The other extra event after the reload was created by another tester.

Expected Result

The duplicate event is created by Make a Copy (see closed bug 162353), so the list and the Draft card should refresh and show it without a manual reload.

Environment

- QA URL: https://qaweb360plus.360awareqa.com/

- Test Account: ntranhoang.vu@gmail.com (default QA account; session display name "Vu Nguyen Testing User 23")

- Build Version: 5.0.0.920 (Avatar > About, read 2026-10-22)

- Browser: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36

- Viewport: 1568 x 687

Evidence

Evidence 1: list right after Make a Copy and Cancel, 9 events and Draft 1

Evidence 2: list after reloading, the Draft copy is present and the Draft card shows 2

Ảnh nguồn 1

Ảnh nguồn 2

Work item tham chiếu: 161037, 163342, 163115

### 163342 Broadcast Events List > Event Details > Quick Actions > Share Live Link buttons are missing for users and smartphones with locations

Loại Bug   |   Trạng thái Active   |   Module List and Filters

Mở work item 163342

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/2235/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Open the details of a Broadcast Event that includes a user and a smartphone with location data.

- Navigate to  Quick Actions .

- Observe the available action buttons.

❌  Actual Result: The  Share Live Link  buttons are missing from Quick Actions for users and smartphones with location data.

✅  Expected Result: The  Share Live Link  buttons should be displayed in Quick Actions for users and smartphones with location data.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/2235/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 163355, 163341, 163115

### 162465 Broadcast Events > Create/Edit > Questionnaire step > Add Question button remains enabled without a question

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162465

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Questionnaire  step.

- Leave the question field empty.

- Observe the  Add Question  button.

❌  Actual Result: The  Add Question  button remains enabled when no question has been entered.

✅  Expected Result: The  Add Question  button should be disabled until a question is entered.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162457

### 162466 Broadcast Events > Create/Edit > Questionnaire step > Quick Action > "Quick Action" text is displayed

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162466

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Questionnaire  step.

- Locate the  Quick Action  control.

- Observe the text displayed.

❌  Actual Result: The  "Quick Action"  text is displayed.

✅  Expected Result: The  "Quick Action"  text should be removed, and only the Quick Action control should be displayed.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162467 Broadcast Events > Create/Edit > Response Mode None or Standard Response > Skipped Questionnaire stepper is displayed

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162467

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Select  None  or  Standard Response  as the  Response Mode .

- Observe the stepper.

❌  Actual Result: The  Skipped Questionnaire  stepper is displayed when  Response Mode  is set to  None  or  Standard Response .

✅  Expected Result: The  Skipped Questionnaire  stepper should not be displayed when  Response Mode  is set to  None  or  Standard Response .

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162487 Broadcast Events > Create/Edit > Questionnaire step > Incorrect search placeholder text

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162487

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Questionnaire  step.

- Observe the search field.

❌  Actual Result: The search field displays the placeholder text  "Search by name or description" .

✅  Expected Result: The search field placeholder text should be changed to  "Search by Question" .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162488, 162454

### 162488 Broadcast Events > Create/Edit > Questionnaire step > Search does not return matching questions

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162488

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Questionnaire  step.

- Enter a keyword that matches an existing question in the search field.

- Observe the search results.

❌  Actual Result: The search does not return the matching question.

✅  Expected Result: The search should return questions that match the entered search keyword.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162533, 162487, 162489

### 162491 Broadcast Events > Create/Edit > Step 1 > Response Mode Questionnaire > Next button navigates to Recipients instead of Questionnaire

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162491

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- On  Step 1 , select  Questionnaire  as the  Response Mode .

- Click  Next .

- Observe the stepper navigation.

❌  Actual Result: Clicking  Next  navigates to the  Recipients  step.

✅  Expected Result: Clicking  Next  should navigate to the  Questionnaire  stepper.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162530 Activity > Broadcast Event Questionnaire > Multiple-selection answers are displayed as a dropdown list

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162530

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity .

- Open a  Broadcast Event  with a Questionnaire.

- Locate a question that allows multiple selections.

- Observe how the available answers are displayed.

❌  Actual Result: The multiple-selection answers are displayed in a  dropdown list .

✅  Expected Result: Each available answer should be displayed as a  checkbox , allowing users to select multiple values.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162531

### 162531 Activity > Broadcast Event Questionnaire > Long question text is truncated

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162531

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Activity .

- Open a  Broadcast Event  with a Questionnaire.

- Locate a question with a long text.

- Observe how the question is displayed.

❌  Actual Result: A long question is displayed on a single line and truncated with  "..." .

✅  Expected Result: The full question text should be displayed with line breaks instead of being truncated with  "..." .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162532 Email > Broadcast Response Screen > Broadcast Event Questionnaire > Unable to scroll when 4 or more questions are displayed

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162532

#### Repro Steps

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=203&token=36bf626b-00f5-4abc-9b4a-4a11b657f942&type=email

[QA login redacted]

🧭  Steps to Reproduce:

- Open the  Broadcast Response Screen  from an email.

- Navigate to the  Broadcast Event Questionnaire .

- Open a questionnaire containing  4 or more questions .

- Attempt to scroll down to view the remaining questions.

❌  Actual Result: The questionnaire cannot be scrolled down when  4 or more questions  are displayed, preventing users from viewing the remaining questions.

✅  Expected Result: The  Broadcast Event Questionnaire  should be scrollable so users can view and respond to all questions.

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=203&token=36bf626b-00f5-4abc-9b4a-4a11b657f942&type=email

Ảnh nguồn 2

Work item tham chiếu: 161037, 162531

### 162559 Activity > Questionnaire > Required badge is incorrectly sized and aligned, causing inconsistent question layout and excessive text wrapping

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162559

#### Repro Steps

Description:

The  Required  badge is displayed with inconsistent sizing and alignment across Questionnaire questions in Activity. For some questions, the badge expands vertically and takes up excessive space, causing the question text to wrap unnecessarily.

Expected Result:

The  Required  badge should use a consistent compact size and alignment for all Questionnaire questions and should not cause unnecessary text wrapping or layout distortion.

Ảnh nguồn 1

### 162631 Broadcast Event List > Send Follow-Up > Questionnaire Response > Question is not displayed in Activity, Email, or SMS

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162631

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Select a Broadcast Event with a  Questionnaire  response.

- Select  Send Follow-Up .

- Send the Follow-Up.

- Observe the Follow-Up in  Activity ,  Email , and  SMS .

❌  Actual Result: The questionnaire question to be answered is not displayed in  Activity ,  Email , or  SMS .

✅  Expected Result: The questionnaire question to be answered should be displayed in  Activity ,  Email , and  SMS .

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162594

### 162694 Broadcast Event List > Recipients > Questionnaire Mode > Response column > Chip should display "Responded" instead of "Acknowledged"

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162694

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event List .

- Open a Broadcast Event with  Questionnaire  response mode.

- Navigate to the  Recipients  section.

- Locate the  Response  column.

- Observe the response status chip.

❌  Actual Result: The response status chip is displayed as  "Acknowledged" .

✅  Expected Result: The response status chip should be displayed as  "Responded" .

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162691, 162696

### 162696 Broadcast Event List > Recipients > Questionnaire Mode > Response filter count is not updated correctly

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162696

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event List .

- Open a Broadcast Event with  Questionnaire  response mode.

- Navigate to the  Recipients  section.

- Have a recipient submit a response.

- Observe the counts in the  No Response  and  Responded  filter headers.

❌  Actual Result: After the recipient submits a response, the  No Response  filter still displays a count of  1 , while the  Responded  filter does not display the updated count.

✅  Expected Result: After the recipient submits a response, the  No Response  count should decrease accordingly, and the  Responded  filter should display a count of  1 .

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162733, 162694

### 162733 Broadcast Event List > Questionnaire Event > Follow-Up Event > Email, Activity, and SMS Response > Unable to submit response

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162733

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Open a  Questionnaire Event .

- Create or open a  Follow-Up Event .

- Access the response through  Email ,  Activity , or  SMS .

- Submit a response.

- Observe the response submission.

❌  Actual Result: The response submission fails for  Email ,  Activity , and  SMS  responses.

✅  Expected Result: The response should be submitted successfully through  Email ,  Activity , and  SMS .

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162787 Broadcast Event > Scheduled Event > Questionnaire > Save as Draft button is incorrectly displayed

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162787

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Create a  Broadcast Event  and schedule it successfully.

- Open the scheduled Broadcast Event.

- Navigate to the  Questionnaire  step.

- Observe the available action buttons.

❌  Actual Result: The  Save as Draft  button is displayed for a Broadcast Event that has already been scheduled.

✅  Expected Result: The  Save as Draft  button should not be displayed once the Broadcast Event has been scheduled.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162799

### 162831 Broadcast Event > Recipients > Questionnaire Mode > Filter Responded > All recipients are displayed instead of responded recipients

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162831

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipients .

- Open a Broadcast Event configured with  Questionnaire Mode .

- Select the  Filter Responded  filter header.

- Observe the recipient list.

❌  Actual Result: The recipient list displays all recipients instead of only users who have responded to the questionnaire.

✅  Expected Result: The recipient list should display only users who have responded to the questionnaire when  Filter Responded  is selected.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162825, 162833, 162839

### 162833 Broadcast Event > Recipients > Questionnaire Mode > Follow-Up > Answer with Follow-Up Event > Recipient response is not updated in the list

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162833

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/414/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipients .

- Open a Broadcast Event configured with  Questionnaire Mode .

- Send a  Follow-Up Event .

- Submit a response using  Answer with Follow-Up Event .

- Return to the recipient list and observe the response.

❌  Actual Result: The recipient's response is not updated in the recipient list after submitting an answer through the Follow-Up Event.

✅  Expected Result: The recipient's response should be updated in the recipient list after submitting an answer through the Follow-Up Event.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/414/list

### 162844 Workspace Settings > Broadcast Template / Broadcast Event List > Questionnaire Mode > Edit Question > Previous Question's Answer Is Not Displayed

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162844

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Workspace Settings > Broadcast Template  or  Broadcast Event List .

- Open a Broadcast Template or Broadcast Event configured with  Questionnaire Mode .

- Navigate to the questionnaire and edit a question.

- Observe the answer associated with the previous question.

❌  Actual Result: The answer to the previous question is not displayed when editing a question.

✅  Expected Result: The answer to the previous question should be displayed when editing a question.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162846

### 162846 Workspace Settings > Broadcast Template / Broadcast Event List > Questionnaire Mode > Drag and Drop Cannot Move an Item to the End of the Question List

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162846

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Workspace Settings > Broadcast Template  or  Broadcast Event List .

- Open a Broadcast Template or Broadcast Event configured with  Questionnaire Mode .

- Locate Question 1 in the question list.

- Drag Question 1 toward Question 10.

- Observe the position where the question can be dropped.

❌  Actual Result: Question 1 can only be dragged to approximately Question 5 and cannot be moved to the end of the question list.

✅  Expected Result: Question 1 should be draggable to any valid position in the question list, including Question 10.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Work item tham chiếu: 161037, 162844

### 162920 Broadcast Events > Questionnaire Mode > Send Follow-Up / Follow-Up / Complete Broadcast Dialog > Recipient List Displays Incorrect Response Options

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162920

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/455/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event configured with  Questionnaire Mode .

- Open the  Send Follow-Up ,  Follow-Up , or  Complete Broadcast  dialog.

- Observe the response options in the recipient list.

❌  Actual Result: The recipient list displays  Need Help ,  Acknowledged ,  Responded , and  No Response  options.

✅  Expected Result: The recipient list should display only  Responded  and  No Response  options. The  Need Help  and  Acknowledged  options should not be displayed.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/455/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162929, 162928

### 162945 Broadcast Template > Questionnaire > Missing Answer Type Chip for Multi-Select Questions

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162945

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

Steps to Reproduce:

- Navigate to  Settings > Templates > Broadcasts .

- Create or edit a Broadcast Template.

- Go to  Step 3 – Questionnaire .

- Add a question with  Multi-Select  as the Answer Type.

Actual Result: The Multi-Select answer type is displayed as plain text without a chip.

Expected Result: The Multi-Select answer type should be displayed inside a styled chip, consistent with other answer types (Short Text, Single Selection).

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162958 Users in Broadcast Event Management > New/Edit Broadcast > Select Broadcast Template > Recipient and Questionnaire Lists Do Not Load

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 162958

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a user with access to  Broadcast Event Management .

- Navigate to  Broadcast Event Management > New/Edit Broadcast .

- Select an existing  Broadcast Template  that contains recipients and questionnaire questions.

- Observe the recipient and questionnaire lists.

❌  Actual Result: The recipient list and questionnaire list from the selected Broadcast Template do not load.

✅  Expected Result: The recipient list and questionnaire list should load correctly from the selected Broadcast Template.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037

### 163165 Broadcast Event List > Send Follow-Up > Questionnaire Option Is Displayed for None and Standard Response Modes

Loại Bug   |   Trạng thái Closed   |   Module Questionnaire

Mở work item 163165

#### Repro Steps

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Select a Broadcast Event with the response mode set to  None  or  Standard Response .

- Select  Send Follow-Up .

- Observe the available options.

❌  Actual Result: The  Questionnaire  option is displayed when sending a follow-up for a Broadcast Event with the response mode set to  None  or  Standard Response .

✅  Expected Result: The  Questionnaire  option should not be displayed when sending a follow-up for a Broadcast Event with the response mode set to  None  or  Standard Response .

https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162343 Broadcast Events > Edit Draft Broadcast > Remove and add new recipient > Save Broadcast > Endpoint returns 404 error

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162343

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open an existing  Draft Broadcast  for editing.

- Remove an existing recipient.

- Add a new recipient.

- Click  Save Broadcast .

- Observe the network request.

❌  Actual Result: The endpoint returns a  404  error when saving the Broadcast after removing and adding a recipient.

✅  Expected Result: The endpoint should return a successful response, and the updated Broadcast should be saved

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162340, 162344

### 162383 Broadcast Events List does not update response information after recipient submits a response

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162383

#### Repro Steps

After a recipient submits a response to an Active Broadcast Event, the response information on the  Broadcast Events List  is not updated to reflect the latest recipient response.

Steps to Reproduce:

- Create and send a Broadcast Event with  Response Mode = Standard Response .

- Verify the event is displayed on the  Broadcast Events List .

- Have a recipient submit  Acknowledge Message  or  Need Help .

- Observe the event on the  Broadcast Events List .

Actual Result: The response information on the Broadcast Events List remains unchanged after the recipient submits a response.

Expected Result: The Broadcast Events List should update based on the recipient’s latest response:

- Responded  should be recalculated.

- Need Help  should be updated when applicable.

Ảnh nguồn 1

Work item tham chiếu: 161037

### 162385 Broadcast Event Details > Recipient response information is not updated after a response is successfully submitted

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162385

#### Repro Steps

After a recipient successfully submits a response to an Active Broadcast Event, the response information on  Broadcast Event Details > Recipients  remains unchanged.

Steps to Reproduce:

- Create and send a Broadcast Event with  Response Mode = Standard Response .

- Open  Broadcast Event Details > Recipients .

- Verify recipient  Chau Vo  currently has  No Response .

- Submit a response for the Broadcast Event as recipient  Chau Vo .

- Verify that the response is submitted successfully.

- Observe  Broadcast Event Details > Recipients .

Actual Result: The recipient list still displays:

- All Recipients:   1

- Acknowledged:   0

- Need Help:   0

- No Response:   1

- Chau Vo > Response:   No Response

- Response Time:  blank

Expected Result: The Recipient List should reflect the recipient's latest submitted response:

- Chau Vo > Response  should display the latest response ( Acknowledged  or  Needs Help ).

- Response Time  should display the date and time of the latest response.

- The corresponding  Acknowledged  or  Need Help  count should update from  0  to  1 .

- No Response  should update from  1  to  0 .

- The header counts should be recalculated based on the recipient's latest response.

Work item tham chiếu: 161037

### 162441 Broadcast Events > Create/Edit > Details > Recipient step > Security Role > Unable to scroll to view more items

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162441

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Details > Recipient  step.

- Select  Security Role  as the recipient type.

- Search for a Security Role with multiple results.

- Try to scroll through the search results.

❌  Actual Result: The Security Role list cannot be scrolled to view additional items.

✅  Expected Result: The Security Role list should be scrollable so users can view and select additional items.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162443

### 162451 Broadcast Events > Create/Edit > Recipient > Smartphone > Review step > Mobile App (Push) count is not counted

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162451

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Add a  Smartphone  recipient.

- Navigate to the  Review  step.

- Observe the  Mobile App (Push)  recipient count.

❌  Actual Result: The  Mobile App (Push)  count is not counted.

✅  Expected Result: The  Mobile App (Push)  count should be correctly calculated and displayed based on the selected Smartphone recipients.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162450, 162453, 162454

### 162495 Broadcast Events > Create/Edit > Step 1 > Response Mode None or Standard Response > Next button navigates to Send or Schedule instead of Recipients

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162495

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- On  Step 1 , select  None  or  Standard Response  as the  Response Mode .

- Click  Next .

- Observe the stepper navigation.

❌  Actual Result: Clicking  Next  navigates directly to the  Send or Schedule  step instead of the  Recipients  step.

✅  Expected Result: Clicking  Next  should navigate to the  Recipients  step.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162498 Broadcast Events > Create/Edit > Recipients > Security Role > Project/Subsite name is incorrectly displayed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162498

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > Create/Edit .

- Go to the  Recipients  step.

- Select  Security Role  as the recipient type.

- Observe the Security Role list.

❌  Actual Result: The  Project/Subsite  name is displayed in front of the Security Role name.

✅  Expected Result: The Security Role list should display the roles without the  Project/Subsite  name, following the same format as  Rules > Security Role .

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162497

### 162552 Broadcast Events > Response Mode = None > Send or Schedule > Schedule for Later > Broadcast Event remains scheduled after the scheduled time

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162552

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > Create/Edit .

- Set  Response Mode  to  None .

- Navigate to  Send or Schedule .

- Select  Schedule for Later .

- Set a future  Date and Time  and schedule the Broadcast Event.

- Wait until the scheduled Date and Time has passed.

- Observe the Broadcast Event status.

❌  Actual Result: The scheduled Date and Time has passed, but the Broadcast Event remains in  Scheduled  status and is not sent.

✅  Expected Result: Once the scheduled Date and Time is reached, the Broadcast Event should be sent automatically and its status should be updated accordingly.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162553 Broadcast Events > Response Mode = None > Send Now > Broadcast Event remains scheduled after clicking Send Now

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162553

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events > Create/Edit .

- Set  Response Mode  to  None .

- Navigate to  Send or Schedule .

- Select  Send Now .

- Observe the Broadcast Event status.

❌  Actual Result: The Broadcast Event remains in  Scheduled  status after clicking  Send Now .

✅  Expected Result: The Broadcast Event should be sent successfully and its status should be updated accordingly after clicking  Send Now .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162566 Broadcast Event > SMS Link on Mobile > Response form content is squeezed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162566

#### Repro Steps

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=285&token=d81f0613-e7e7-46df-b2e7-4114768a0254&type=email

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create and send a Broadcast Event with an SMS response link.

- Open the SMS link on a mobile device.

- Observe the response form layout.

❌  Actual Result: The response form content is squeezed and does not display properly within the mobile screen.

✅  Expected Result: The response form should display the full content properly without squeezing or compressing the content on mobile devices.

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=285&token=d81f0613-e7e7-46df-b2e7-4114768a0254&type=email

Ảnh nguồn 2

### 162637 Broadcast Event > Recipients > Smartphone recipient displays "Unknown Recipient" instead of Device Name

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162637

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event with a  Smartphone  recipient.

- Navigate to the  Recipients  section.

- Observe the recipient name in the list.

❌  Actual Result: The recipient is displayed as  "Unknown Recipient"  instead of the  Device Name .

✅  Expected Result: The  Device Name  should be displayed for the Smartphone recipient instead of  "Unknown Recipient" .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162635

### 162641 Broadcast Event > Activity > Event Details > Submit a Response > Button and confirmation message break the UI

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162641

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open  Activity  and select a Broadcast Event.

- Open the  Event Details .

- Submit a response.

- Observe the  Submit  button and the confirmation message.

❌  Actual Result: The  Submit  button and confirmation message are misaligned and break the UI after submitting a response.

✅  Expected Result: The  Submit  button and confirmation message should be displayed correctly without breaking the UI.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162642 Broadcast Event > Recipients > Response Time column > Display actual time in the Response Time

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162642

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event with recipients.

- Navigate to the  Recipients  section.

- Locate a recipient who has submitted a response.

- Observe the  Response Time  column.

- Compare the displayed format with the  Sent Date  in the Broadcast Event list.

❌  Actual Result: The  Response Time  does not display the actual time in the same format as the  Sent Date  in the Broadcast Event list.

✅  Expected Result: The  Response Time  should display the actual date and time using the same format as the  Sent Date  in the Broadcast Event list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162643 Broadcast Event > Recipients > Response Time column > Display "—" when Response is "No Response"

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162643

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event with recipients.

- Navigate to the  Recipients  section.

- Locate a recipient whose  Response  is  No Response .

- Observe the  Response Time  column.

❌  Actual Result: The  Response Time  column does not display  "—"  when the recipient's  Response  is  No Response .

✅  Expected Result: The  Response Time  column should display  "—"  when the recipient's  Response  is  No Response .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162646, 162642

### 162645 Broadcast Event > Recipients > Response Time column > Display actual time in the Response Time

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162645

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/296/list [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event with recipients.

- Navigate to the  Recipients  section.

- Locate a recipient who has submitted a response.

- Observe the  Response Time  column.

- Compare the displayed format with the  Sent Date  in the Broadcast Event list.

❌  Actual Result: The  Response Time  does not display the actual time in the same format as the  Sent Date  in the Broadcast Event list.

✅  Expected Result: The  Response Time  should display the actual date and time using the same format as the  Sent Date  in the Broadcast Event list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/296/list

Ảnh nguồn 2

### 162646 Broadcast Event > Recipients > Reported Ago > Reported Ago format is inconsistent

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162646

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event.

- Navigate to the  Recipients  section.

- Observe the  Reported Ago  column.

- Compare the format with the  Reported Ago  column in  Devices .

❌  Actual Result: The  Reported Ago  format in Broadcast Event Recipients is different from the format used in the  Devices  Reported Ago column.

✅  Expected Result: The  Reported Ago  column should use the same format as the  Reported Ago  column in  Devices .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162647 Broadcast Event > Recipients > Clear Filters > Recipient list is not restored to the default list

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162647

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Search for a value that does not match any recipient in the list.

- Click  Clear Filters .

- Observe the recipient list.

❌  Actual Result: The recipient list does not display the default list after clicking  Clear Filters .

✅  Expected Result: The recipient list should display the default list after clicking  Clear Filters .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162646, 162648, 162668

### 162648 Broadcast Event > Recipients > Search > Incorrect search placeholder text

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162648

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Locate the  Search  field.

- Observe the placeholder text.

❌  Actual Result: The Search field displays  "Search recipients"  as the placeholder text.

✅  Expected Result: The Search field should display  "Search by name, email, mobile"  as the placeholder text.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162647

### 162650 Broadcast Event > Recipients > Header Filters > Incorrect "Acknowledged" label and missing "Need Help" icon

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162650

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Observe the  Header Filters .

- Check the  Acknowledged  and  Need Help  filters.

❌  Actual Result:

- The  Acknowledged  header filter is displayed as  "Acknowledged"  in Questionaire Mode .

- The  Need Help  header filter is missing its icon in Standard Response Mode.

✅  Expected Result:

- The  Acknowledged  header filter should be displayed as  "Acknowledged / Responded  in Questionaire Mode " .

- The  Need Help  header filter should display the appropriate icon  Standard Response Mode .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Ảnh nguồn 3

### 162651 Broadcast Event > Recipients > User > Quick Actions > Share Live Link > Unable to share user's live link

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162651

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Locate a  User  recipient who has a location.

- Open the  Quick Actions  menu.

- Click  Share Live Link .

- Observe the result.

❌  Actual Result: The user's live link cannot be shared.

✅  Expected Result: The user's live link should be shared successfully after clicking  Share Live Link .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

### 162653 Broadcast Event > Recipients > User > Quick Actions > Share Live Link button is missing for users with location

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162653

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Locate a  User  recipient who has a location.

- Open the  Quick Actions  menu.

- Observe the available actions.

❌  Actual Result: The  Share Live Link  button is missing from the Quick Actions for the user with a location.

✅  Expected Result: The  Share Live Link  button should be displayed in the Quick Actions for a user who has a location.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

### 162665 Broadcast Event > Recipient response row is not updated after recipient submits a response

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162665

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/alerts-center/broadcast-events/318/list

[QA login redacted]

Steps to Reproduce

- Create and send a Broadcast Event to a recipient.

- Verify the Broadcast Event becomes  Active .

- As the recipient, open the Broadcast Event and submit a response, for example  Acknowledged .

- Return to the Broadcast Event recipient list/details.

- Review the recipient’s  Response  and  Response Time  fields.

Actual Result The summary cards update correctly, for example:

- Acknowledged = 1

However, the recipient row still displays:

- Response = No Response

- Response Time = —

Expected Result After the recipient submits a response, the recipient row should update to display the recipient’s latest response, such as  Acknowledged , together with the corresponding  Response Time .

https://anna360v21103.360awareqa.com/aware/alerts-center/broadcast-events/318/list

Ảnh nguồn 2

### 162668 Broadcast Event > Recipients > Search > Search does not work after clearing filters

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162668

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list   [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Search for a value that does not match any recipient in the list.

- Click  Clear Filters .

- Enter a valid recipient value in the search field.

- Observe the search results.

❌  Actual Result: The search does not work after clicking  Clear Filters .

✅  Expected Result: The search should work normally and display the matching recipient after clicking  Clear Filters .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162681, 162647, 162722

### 162670 Broadcast Event > Additional Comment column is missing from the Recipient Response list

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162670

#### Repro Steps

Actual Result:

The Broadcast Event recipient response list does not display the  Additional Comment  column.

Expected Result: The recipient response list should include an  Additional Comment  column and display the recipient's submitted additional comment when available.

Ảnh nguồn 1

### 162681 Broadcast Event > Recipients > Bulk Select should not be disabled

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162681

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/327/list [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Observe the  Bulk Select  option.

❌  Actual Result: The  Bulk Select  option is disabled.

✅  Expected Result: The  Bulk Select  option should be enabled and available for selecting multiple recipients.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/327/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162668

### 162722 Broadcast Event > Recipients > Search > Search results do not update the All Recipients filter count

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162722

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/335/list [QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Search for a value that returns matching recipients.

- Observe the search results and the  All Recipients  filter header count.

❌  Actual Result: The total number of search result pages does not affect the count displayed in the  All Recipients  filter header.

✅  Expected Result: The  All Recipients  filter header count should be updated based on the total number of recipients returned by the search.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/335/list

Ảnh nguồn 2

### 162723 Broadcast Event > Recipients > Standard Response > Response Acknowledged > Need Help filter count is incorrect

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162723

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Use  Standard Response  mode.

- Have a recipient submit an  Acknowledged  response.

- Observe the  Need Help  filter header count.

❌  Actual Result: The  Need Help  filter header still displays a count of  1  after the recipient's response is  Acknowledged .

✅  Expected Result: The  Need Help  filter header should display a count of  0 , while the  Acknowledged  filter should display a count of  1 .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

Ảnh nguồn 2

### 162724 Broadcast Event > Recipients > Standard Response > User avatar is not displayed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162724

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Open a Broadcast Event and navigate to the  Recipients  section.

- Use  Standard Response  mode.

- Locate a user who has an avatar.

- Observe the user's avatar in the recipient list.

❌  Actual Result: The user's avatar is not displayed in the recipient list.

✅  Expected Result: The user's avatar should be displayed in the recipient list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162725, 162742, 162723

### 162742 Broadcast Event > Recipients > Standard Response > Device icon and marker are inconsistent with Device List

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162742

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipients .

- Open a Broadcast Event using  Standard Response .

- Locate a device recipient.

- Observe the device icon and map marker.

- Navigate to the  Device List .

- Locate the same device and compare the icon and marker.

❌  Actual Result: The device icon and map marker displayed in  Broadcast Event > Recipients  are different from those displayed in the  Device List .

✅  Expected Result: The device icon and map marker should match the corresponding device icon and marker displayed in the  Device List .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162724, 162763

### 162778 Broadcast Event > Recipients > Recipient added to multiple source delivery channels > Duplicate recipient is displayed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162778

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/385/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > Recipients .

- Add the same recipient to multiple source delivery channels.

- Observe the recipient list.

❌  Actual Result: The same recipient is displayed multiple times in the recipient list when added to multiple source delivery channels.

✅  Expected Result: The recipient list should display only one unique entry for each recipient, even when the recipient is added to multiple source delivery channels.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/385/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162830 Broadcast Event > New/Edit Broadcast > Response Mode = None > Send Now > Event is incorrectly scheduled instead of sent immediately

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162830

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > New/Edit Broadcast .

- Set  Response Mode  to  None .

- Select  Send Now .

- Submit the Broadcast Event.

- Observe the event status and whether the event is sent to recipients.

❌  Actual Result: The Broadcast Event is not sent to recipients and is always scheduled instead.

✅  Expected Result: The Broadcast Event should be sent to recipients immediately when  Send Now  is selected, even when  Response Mode  is set to  None .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037

### 162839 Broadcast Event > Response Mode = None > Activity, SMS, Email > Response Form > Additional Comment field is incorrectly displayed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162839

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Set  Response Mode  to  None .

- Send the Broadcast Event through  Activity ,  SMS , or  Email .

- Open the response form.

- Observe the  Additional Comment  field.

❌  Actual Result: The  Additional Comment  field is displayed in the response form when  Response Mode  is set to  None .

✅  Expected Result: The  Additional Comment  field should not be displayed in the response form when  Response Mode  is set to  None .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162923 Dark Mode > Activity > Broadcast Event Details > Response Title Is Not Visible

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162923

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/454/list

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  Dark Mode .

- Navigate to  Activity .

- Open  Broadcast Event Details .

- Select a response.

- Observe the response title.

❌  Actual Result: The response title is not visible in Dark Mode.

✅  Expected Result: The response title should be clearly visible in Dark Mode.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/454/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162912

### 162929 Broadcast Events > Recipient List > Response Column > Tooltip Is Incorrectly Displayed on Hover

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162929

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/466/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Open a Broadcast Event and navigate to the  Recipient List .

- Locate a recipient's  Response  badge.

- Hover over the response badge.

❌  Actual Result: A tooltip is displayed when hovering over the response badge.

✅  Expected Result: The tooltip should not be displayed when hovering over the response badge.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/466/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162920

### 162944 Settings > Customize > Recipient Lists > Step 2 – Missing Recipient Selection Fields

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 162944

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize-recipient-lists

[QA login redacted]

Steps to Reproduce:

- Navigate to  Settings > Customize > Recipient Lists .

- Click  New Recipient List (+) .

- Complete Step 1 (Info) and proceed to Step 2 (Recipients).

Actual Result: Recipient selection fields for Users, AD Groups, Security Roles, Smartphones/Devices, Mobile Numbers, and Email Addresses are missing.

Expected Result: Step 2 should display all supported recipient selection fields, allowing users to search for and add recipients.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize-recipient-lists

Ảnh nguồn 2

Ảnh nguồn 3

### 163033 SMS & Email Link and Activity > Event Response Webpage > Incorrect Broadcast Event Title Is Displayed

Loại Bug   |   Trạng thái Closed   |   Module Recipients and Responses

Mở work item 163033

#### Repro Steps

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=767&token=fe6a4cc6-25ef-42a9-bdef-68d9b8edeb2a&type=email

[QA login redacted]

🧭  Steps to Reproduce:

- Create a Broadcast Event with one of the following statuses:   Response Required     No Response Required     Update     Canceled     Completed

- Open the Broadcast Event link from the SMS, email and Activity.

- Observe the title displayed on the Event Response webpage.

❌  Actual Result: The Event Response webpage  and Activity   does not display the correct title for the Broadcast Event.

✅  Expected Result: The Event Response webpage and Activity should display the correct title based on the Broadcast Event status:

- Response Required:  Respond to Broadcast

- No Response Required:  Broadcast Event

- Update:  Updated Broadcast

- Canceled:  Canceled Broadcast

- Completed:  Completed Broadcast

https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=767&token=fe6a4cc6-25ef-42a9-bdef-68d9b8edeb2a&type=email

Ảnh nguồn 2

Work item tham chiếu: 161037, 163034, 161699

### 163355 Broadcast Events List > New/Edit Broadcast Event > Recipient Step > Recipient checkbox is not checked when the recipient is added

Loại Bug   |   Trạng thái Resolved   |   Module Recipients and Responses

Mở work item 163355

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/2235/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Create a new Broadcast Event or edit an existing one.

- Go to the  Recipient  step.

- Locate a recipient in the  Recipient List .

- Click the checkbox next to the recipient.

- Observe the checkbox state and the recipient list.

- Click the recipient row instead of the checkbox and observe the behavior.

❌  Actual Result: Clicking the recipient's checkbox adds the recipient to the recipient list, but the checkbox remains unchecked. Clicking the recipient row instead of the checkbox works as expected.

✅  Expected Result: The recipient's checkbox should be checked when the recipient is added to the recipient list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/2235/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 163342

### 162347 Broadcast Events > Create/Edit > Details > Send or Schedule > Schedule for Later > Incorrect Date and Time field labels

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162347

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Details > Send or Schedule .

- Select  Schedule for Later .

- Observe the labels for the Date and Time fields.

❌  Actual Result: The Date and Time fields are labeled  "Date Time Date"  and  "Date Time Time" .

✅  Expected Result: The Date and Time fields should be labeled  "Date"  and  "Time" , respectively.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162389 Broadcast Events > Create/Edit > Send or Schedule > Send Now > Broadcast Event status does not update in real time

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162389

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Send or Schedule .

- Select  Send Now .

- Send the Broadcast Event.

- Observe the Broadcast Event status in the list without refreshing the page.

❌  Actual Result: The Broadcast Event status remains  Scheduled  until the user manually refreshes the page.

✅  Expected Result: The Broadcast Event status should update in real time through the following flow:  Scheduled → Sending → Active , without requiring the user to refresh the page.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037, 162391

### 162391 Broadcast Events > Create/Edit > Send or Schedule > Schedule for Later toggle content is incorrectly aligned

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162391

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Send or Schedule .

- Observe the  Schedule for Later  toggle and its content.

❌  Actual Result: The content of the  Schedule for Later  toggle is not aligned to the left.

✅  Expected Result: The content of the  Schedule for Later  toggle should be aligned to the left.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162392, 162389

### 162392 Broadcast Events > Create/Edit > Send or Schedule > Date and Time fields are not disabled when Schedule for Later is not selected

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162392

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Send or Schedule .

- Do not select  Schedule for Later .

- Observe the  Date  and  Time  fields.

❌  Actual Result: The  Date  and  Time  fields remain enabled when  Schedule for Later  is not selected.

✅  Expected Result: The  Date  and  Time  fields should be disabled when  Schedule for Later  is not selected.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162443 Broadcast Events > Create/Edit > Details > Send or Schedule > Send button remains enabled after clicking

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162443

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Details > Send or Schedule .

- Click  Send .

- Observe the  Send  button while the request is being processed.

- Attempt to click the  Send  button multiple times.

❌  Actual Result: The  Send  button remains enabled after it is clicked, allowing users to click it multiple times.

✅  Expected Result: The  Send  button should be disabled immediately after being clicked to prevent multiple submissions while the request is being processed.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162444, 162441, 162450

### 162453 Broadcast Events > Create/Edit > Send or Schedule > Send Now and Schedule for Later icons are not center-aligned

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162453

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to  Send or Schedule .

- Observe the icons for  Send Now  and  Schedule for Later .

- Compare the alignment with the Figma design.

❌  Actual Result: The icons for  Send Now  and  Schedule for Later  are not center-aligned with the corresponding content.

✅  Expected Result: The icons for  Send Now  and  Schedule for Later  should be center-aligned with the corresponding content, matching the Figma design.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162451

### 162454 Broadcast Events > Create/Edit > Send or Schedule > Time Zone field is blank after reopening a scheduled event

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162454

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Go to the  Send or Schedule  step.

- Select  Schedule for Later .

- Select  UTC+7  in the  Time Zone  field.

- Schedule the Broadcast Event.

- Reopen the scheduled Broadcast Event.

- Observe the  Time Zone  field.

❌  Actual Result: The  Time Zone  field is blank instead of displaying  UTC+7 .

✅  Expected Result: The  Time Zone  field should display the previously selected  UTC+7  value when the scheduled Broadcast Event is reopened.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162487, 162451, 162455

### 162455 Broadcast Events > Create/Edit > Send or Schedule > Schedule Broadcast button remains enabled with an invalid Time Zone

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162455

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Navigate to the  Send or Schedule  step.

- Enter random text into the  Time Zone  field without selecting a valid Time Zone.

- Observe the  Schedule Broadcast  button.

❌  Actual Result: The  Schedule Broadcast  button remains enabled when the  Time Zone  field does not contain a valid Time Zone.

✅  Expected Result: The  Schedule Broadcast  button should be disabled when the  Time Zone  field does not contain a valid Time Zone.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162454

### 162573 Broadcast Events List > Sent Date > Time is missing from the Sent Date field

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162573

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Locate a Broadcast Event that has been sent.

- Observe the  Sent Date  field.

❌  Actual Result: The  Sent Date  field displays only the date without the time.

✅  Expected Result: The  Sent Date  field should display both the  date and time .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162583 Dark Mode > Broadcast Event > New/Edit Broadcast > Send or Schedule step > Send Now and Schedule for Later options are not visible

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162583

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/info-alerts

[QA login redacted]

🧭  Steps to Reproduce:

- Enable  Dark Mode .

- Navigate to  Broadcast Event > New/Edit Broadcast .

- Navigate to the  Send or Schedule  step.

- Observe the  Send Now  and  Schedule for Later  options.

❌  Actual Result: The  Send Now  and  Schedule for Later  options are not visible in  Dark Mode .

✅  Expected Result: The  Send Now  and  Schedule for Later  options should be clearly visible in  Dark Mode .

https://qaweb360plus.360awareqa.com/aware/alerts-center/info-alerts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162581

### 162753 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Past dates can be selected

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162753

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Proceed to the  Send or Schedule  step.

- Select  Schedule for Later .

- Open the  Date  picker.

- Observe the dates in the past.

- Try to select a date in the past.

❌  Actual Result: Dates in the past are available for selection in the date picker.

✅  Expected Result: Dates in the past should be grayed out and disabled in the date picker so they cannot be selected. The scheduled  Date and Time  should not allow a time in the past.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162785, 162825

### 162785 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Date 7 is incorrectly disabled for UTC-5 users

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162785

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a user configured with the  UTC-5  time zone.

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Select  Send or Schedule > Schedule for Later .

- Navigate to the date selection for scheduling.

- Observe the date options when the current date is  7 October .

❌  Actual Result: The  7 October  date option is grayed out and cannot be selected, even though it is still the current date for the user in the  UTC-5  time zone.

✅  Expected Result: The  7 October  date option should remain available for selection because it is still the current date for the user in the  UTC-5  time zone.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162753

### 162811 Broadcast Events > Create > Details > Send or Schedule > Time Zone does not match Account > Preferences > Date & Time

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162811

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Account > Preferences > Date & Time .

- Note the configured  Time Zone .

- Navigate to  Broadcast Events > Create > Details > Send or Schedule .

- Observe the displayed  Time Zone .

❌  Actual Result: The  Time Zone  displayed under  Send or Schedule  does not match the  Time Zone  configured in  Account > Preferences > Date & Time .

✅  Expected Result: The  Time Zone  under  Send or Schedule  should match the  Time Zone  configured in  Account > Preferences > Date & Time .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037

### 162825 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Schedule for Later > Invalid Date and Time text color is incorrect

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162825

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Select  Send or Schedule > Schedule for Later .

- Select an invalid date and time.

- Observe the text color of the invalid date and time.

- Deselect the invalid date and time, if applicable, and observe the text color again.

❌  Actual Result: The text color of the invalid date and time does not correctly reflect its selection state.

✅  Expected Result: The invalid date and time should be displayed in red when selected and should return to black when deselected.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162865 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Scheduled Time Is Incorrectly Affected by Daylight Saving Time

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162865

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a user configured with the  UTC-5  time zone.

- Ensure  Adjust for Daylight Saving Time  is disabled.

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Select  Send or Schedule > Schedule for Later .

- Set a scheduled date and time.

- Observe the scheduled time.

❌  Actual Result: The scheduled time is affected by Daylight Saving Time even when  Adjust for Daylight Saving Time  is disabled.

✅  Expected Result: The scheduled time should not be affected by Daylight Saving Time when  Adjust for Daylight Saving Time  is disabled.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162913, 162869

### 162869 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Incorrect Time Zone Name Is Displayed

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162869

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Log in as a user configured with the  (UTC+07:00) Bangkok, Hanoi, Jakarta  time zone.

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Open  Send or Schedule .

- Observe the displayed time zone name.

❌  Actual Result: The time zone name displayed under  Send or Schedule  is incorrect for a user configured with  (UTC+07:00) Bangkok, Hanoi, Jakarta .

✅  Expected Result: The correct time zone name,  (UTC+07:00) Bangkok, Hanoi, Jakarta , should be displayed under  Send or Schedule .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162913 Broadcast Event > New/Edit Broadcast Event > Send or Schedule > Clicking the Date Field Does Not Open the Date Picker

Loại Bug   |   Trạng thái Closed   |   Module Scheduling

Mở work item 162913

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event > New/Edit Broadcast Event .

- Open  Send or Schedule > Schedule for Later .

- Click the  Date  field without clicking the calendar icon.

- Observe whether the date picker opens.

❌  Actual Result: The date picker does not open when clicking the Date field. Users must click the calendar icon to open it.

✅  Expected Result: The date picker should open when users click anywhere within the Date field, without requiring them to click the calendar icon.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162865

### 162337 Broadcast Events > Create/Edit > Details > Broadcast Template > "No Template Selected" option is missing

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162337

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a  Broadcast Event .

- Navigate to  Details > Broadcast Template .

- Open the  Broadcast Template  dropdown.

- Observe the available options.

❌  Actual Result: The  "No Template Selected"  option is not available in the  Broadcast Template  list.

✅  Expected Result: A  "No Template Selected"  option should be added to the  Broadcast Template  list.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162520 Broadcast Events > Create/Edit > Broadcast Template > No Template Selected > Default values are missing

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162520

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events .

- Create or edit a Broadcast Event.

- Select a Broadcast Template.

- Select another template.

- Select  No Template Selected .

- Observe the  Title ,  Subtitle ,  Message , and  Delivery Options  fields.

❌  Actual Result: The default values for  Title ,  Subtitle ,  Message , and  Delivery Options  are missing after selecting  No Template Selected .

✅  Expected Result: The default values for  Title ,  Subtitle ,  Message , and  Delivery Options  should be displayed after selecting  No Template Selected .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162525 Settings > Templates > Broadcast > Duplicate name is not detected when the new template name contains leading spaces

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162525

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

Steps to Reproduce:

- Go to  Settings > Templates > Broadcast .

- Create a Broadcast Template with an existing name, for example " test add ques"

- Enter the same name with leading spaces, for example "     test add ques"

- Click  Next/Save .

Actual Result: The duplicate name is not detected because of the leading spaces.

Expected Result: Leading/trailing spaces should be trimmed before duplicate validation, and the duplicate-name message should be displayed.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

### 162576 Broadcast Events List > Send Follow-Up using another Broadcast Template > Event details are not updated

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162576

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Events List .

- Select an existing Broadcast Event.

- Send a  Follow-Up  using another Broadcast Template.

- Return to the  Broadcast Events List .

- Observe the  Title ,  Category ,  Priority , and  Delivery Channels  columns.

❌  Actual Result: The  Title ,  Category ,  Priority , and  Delivery Channels  do not update in the Broadcast Events List after sending the Follow-Up using another Broadcast Template.

✅  Expected Result: The  Title ,  Category ,  Priority , and  Delivery Channels  should be updated to reflect the values from the selected Broadcast Template.

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Work item tham chiếu: 161037, 162573

### 162579 Broadcast Event List > Delete Broadcast Event > Delete dialog > Incorrect "template" text is displayed

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162579

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event List .

- Select a Broadcast Event.

- Click  Delete .

- Observe the Delete confirmation dialog.

❌  Actual Result: The Delete dialog displays the text  "template" .

✅  Expected Result: The Delete dialog should display  "event"  instead of  "template" .

https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

### 162587 Settings > Templates > Broadcast Events > Edit > Recipients > Count column is pushed out of view when recipient name is too long

Loại Bug   |   Trạng thái New   |   Module Templates

Mở work item 162587

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Settings > Templates > Broadcast Events .

- Edit an existing Broadcast Event template.

- Navigate to the  Recipients  step.

- Add a recipient with a long name.

- Observe the  Count  column.

❌  Actual Result: When the recipient name is too long, the  Count  column is pushed out of view, requiring the user to scroll horizontally to see it.

✅  Expected Result: The  Count  column should remain visible without requiring horizontal scrolling, even when a recipient name is too long.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

Work item tham chiếu: 161037, 162549, 162655, 162588

### 162590 Broadcast Event > Select Template with PDF File > Send Broadcast > Endpoint returns 403 error

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162590

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Broadcast Event .

- Create or edit a Broadcast Event.

- Select a  Template  that contains a PDF file.

- Complete the required information.

- Click  Send Broadcast .

- Observe the network request.

❌  Actual Result: The Broadcast Event cannot be sent, and the endpoint returns a  403 Forbidden  error.

✅  Expected Result: The Broadcast Event should be sent successfully when using a template that contains a PDF file, without returning a  403 Forbidden  error.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

### 162594 Broadcast Event List > Send Follow-Up / Cancel / Complete Broadcast Dialog > Changing template incorrectly changes Response Mode

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162594

#### Repro Steps

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to the  Broadcast Event List .

- Select a Broadcast Event and open the  Send Follow-Up  dialog.

- Observe the current  Response Mode .

- Select another Broadcast Template.

- Observe the  Response Mode .

❌  Actual Result: The  Response Mode  changes to the Response Mode configured in the newly selected template.

✅  Expected Result: The  Response Mode  should remain unchanged when selecting another Broadcast Template.

https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list

Ảnh nguồn 2

Work item tham chiếu: 161037, 162591, 162631

### 162863 Workspace Settings > Template > Broadcast > Copied Template Does Not Include the Original PDF File

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162863

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Workspace Settings > Template > Broadcast .

- Locate a template that contains a PDF file.

- Copy the template.

- Open the copied template.

- Observe the attached PDF file.

❌  Actual Result: The copied template does not include the PDF file from the original template.

✅  Expected Result: The copied template should include the PDF file from the original template.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

Work item tham chiếu: 161037

### 162879 Workspace Settings > Templates > Broadcast > Edit Template > Template Cannot Be Saved After Replacing Recipients with All Users and All Devices

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162879

#### Repro Steps

https://vublankv32.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Workspace Settings > Templates > Broadcast .

- Open an existing template for editing.

- Remove the existing recipients.

- Replace them with  All Users  and  All Devices .

- Click  Save .

- Observe the save result.

❌  Actual Result: The template cannot be saved with the updated recipient selections.

✅  Expected Result: The template should be saved successfully with  All Users  and  All Devices  as the selected recipients.

https://vublankv32.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

### 162882 Workspace Settings > Templates > Broadcast > Edit Template > All Workspace Smartphones Recipient Name and Badge Are Inconsistent

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 162882

#### Repro Steps

https://vublankv32.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Workspace Settings > Templates > Broadcast .

- Open an existing template for editing.

- Add  All Workspace Smartphones  as a recipient.

- Observe the recipient name and badge.

❌  Actual Result: The recipient name is displayed as  All Devices , but the badge is displayed as  All Devices .

✅  Expected Result: The recipient name and badge should both be displayed as  All Workspace Smartphones .

https://vublankv32.360awareqa.com/aware/workspace-settings/templates/broadcasts

Ảnh nguồn 2

### 162999 Settings > Templates > Broadcast > Inactive Users and Smartphones Are Displayed in Recipients

Loại Bug   |   Trạng thái New   |   Module Templates

Mở work item 162999

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Settings > Templates > Broadcast .

- Add a user and a smartphone to the  Recipients  list.

- Save the template.

- Deactivate the user and smartphone.

- Reopen the template and observe the  Recipients  list.

❌  Actual Result: The inactive user and smartphone are still displayed in the  Recipients  list.

✅  Expected Result: Inactive users and smartphones should not be displayed in the  Recipients  list.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates

Ảnh nguồn 2

### 163190 Settings > Broadcast Template > PDF File Is Not Saved When the File Name Contains the ° Character

Loại Bug   |   Trạng thái Closed   |   Module Templates

Mở work item 163190

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Settings > Broadcast Template .

- Upload a PDF file with the  °  character in its file name.

- Save the template.

- Reopen the saved template.

- Observe the uploaded PDF file.

❌  Actual Result: The uploaded PDF file is not saved in the template when its file name contains the  °  character.

✅  Expected Result: The uploaded PDF file should be saved in the template and remain available when the template is reopened, even if its file name contains the  °  character.

https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts

## Danh mục trạng thái tại thời điểm thu thập

| Loại | Trạng thái | Số lượng |
| --- | --- | --- |
| Bug | Active | 1 |
| Bug | Closed | 174 |
| Bug | New | 3 |
| Bug | Resolved | 3 |
| Task | Closed | 34 |

## Source link destinations

- https://360reach.360awareqa.com/aware/alerts-center/broadcast-events/645/list
- https://360reach.360awareqa.com/aware/alerts-center/broadcast-events/list
- https://anna360v21103.360awareqa.com/aware/alerts-center/broadcast-events/318/list
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/005cc0e7-61bc-4641-9f92-494df9b3be17?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0202585c-0dd3-4b8d-892b-cbae34a7e106?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/05b623b5-bb4e-48a9-8b03-58d1718aa06b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/05cd1927-87eb-4893-8840-c91d3acc813c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0a49e681-69b5-40fd-96f9-a8fc289cfc56?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0aedbd96-ff22-41b2-bf77-399e90e4f5ff?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0b966c14-de80-4494-870f-57f2e3fd5c81?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0d75c2e1-a6ee-4b08-9ec6-cf97bad1c6fc?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0de29cd5-2521-4977-aaa4-f6b00c0480f2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0e5b6883-f4fc-4385-9442-32870b217f75?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0f63a236-ae57-4cd7-a872-e3358f7697cc?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/14844b97-7683-4a8c-8870-e4e9086fefa6?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/18805ad4-3b7c-4e2b-b13c-754de61a7dab?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/195e32e0-f292-447b-a8d3-bfa73d07e100?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/197a5dd2-34ef-48bd-b107-2c35ebae32fa?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/19ec7eb7-9959-4836-84de-587333205412?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/1b3b77a0-4210-4e90-bacf-c8d8a482d231?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2117a7cf-dcfb-446f-bf23-9d1562bbf510?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/21968a5b-2201-4156-a219-1cd1407b5fc8?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/21c4a441-25b6-4d75-8114-f2dcfee5c191?fileName=BUG-F6-copy-dialog-channels-off.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/239aa639-0849-4fce-a9c7-8b566f22064d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/23b98ba8-25a6-4090-9319-b22bd9f9805e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/255c53b4-7c9a-4f61-9392-30f780db45ac?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/275ddc8c-954f-4064-a6e5-4cba31702e30?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2897332b-e6a5-43f4-bec8-c79adafa4a2d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2a4ce413-1d26-4591-838d-b9c9ed9e33e9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2ada5cb9-7829-4930-b0cb-2cbec09e0486?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2dcbbd06-3ef7-4b6e-a2da-d02208687e36?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2f577a5d-1e20-48e3-a3fe-3ee8404371df?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3016a915-b66f-4516-91ab-1c8bdfb54c86?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3089493c-be26-4466-b111-b95437427ea8?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/30f4dea4-9824-460c-b3f5-3037780631f0?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3c5a935c-61c5-4da0-a621-6bf50e8d5e9d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3d3d7f61-c64d-4b81-9bf8-64255ab97505?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3f57c116-a6d8-4c51-abe3-10f43d885cc9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4032f00f-70dd-4374-a27a-4501dc76ae4b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/415dc100-6213-4c8d-bb63-c840860f92d5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/42192690-134c-4ae2-affd-6821b0ab223f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4454a285-6f28-4644-9ba0-0d601f8f30ae?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/446b1912-e449-4ea0-a609-28d27599100c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/44745e3d-214b-439a-8eac-7029c0812faf?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/44bc5194-c549-42fd-8677-9c73a41ae2f7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/460418e0-f729-402b-8ae0-99fd99ac47e9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/486bc247-6a1d-4dda-93d1-69f3b8994cff?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4bfdabb7-7682-44c7-bd3b-d26591697c9b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4c9a8481-735d-41c5-9540-277c7bc97b46?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4e0a133b-0dc7-4341-9a62-feac908067ca?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4e1582f6-4455-413d-88e6-d676a89b1e98?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/4fb69728-a326-4a57-afc2-256d53d7e895?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/51309f68-ff7a-42b3-aee8-a3f504d23b92?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/51df1993-2b5f-4356-88f6-b18ba87435cf?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5391f08f-179e-4ecc-9fe6-31677962b00c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/53cd568d-1cad-4cd4-bc5d-ca9bb0df5d37?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/54a5fb32-46d5-43d3-b8b7-20913e054f11?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/56e3a835-7848-40b9-b0b4-44d9cf9bbc3d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/57f77eb8-701f-40ea-b868-85feeab02bf8?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5841ca32-d41a-4bea-89b3-021171fdfe19?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/58650102-6fcb-4e7e-9829-a90b91bebf2e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5b45d9f6-a58f-4f7b-94d1-6a9f436bd38d?fileName=Recording%202026-10-23%20100943.gif
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5c34b47f-58a1-4e3c-843a-68eb74216f06?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/62682b4c-2e15-49f5-b09f-fae0a23b2c3e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/648f8d3a-3c28-45a8-9ce5-1b9fd0bf0500?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/661c5946-6a7b-4094-ace3-1e8d3267dd1c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/66a88845-1cc4-4f51-ba93-56364e701004?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6a39f99a-032d-483d-ac06-10084e74ed72?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6d946806-e5c1-44c7-b627-f400eb4080db?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6da61954-1f19-4950-a46a-e23acc819dfc?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/73fdcbd8-2134-4dd9-ad48-a1d2191c6e72?fileName=Q-details-responded.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7435d739-e864-445a-be30-8393f3c53533?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/74e24378-c6a4-4404-b418-62d9544cb502?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/74ffc459-6b40-4f32-bd3d-8361da8c9b43?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/77767fc0-7903-43df-be52-7d16c09aacff?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/77eddccb-2bcd-4802-bba8-23d5182f0664?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/78a1a0cc-ff89-496f-a617-a00bd2124af8?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7a91d3bb-0b24-4db1-8e6d-0fb3862d9d04?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7c350dee-2576-45fa-8814-80049019e285?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7d31d6cb-d5c6-46d0-afd5-b4d13401ac85?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7ff80edd-443b-4957-8244-f9e6974d6bc9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/80635326-2d15-4261-bc6f-8f6c40e90cd2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/80eeeec1-5656-48c4-b3b7-c76e2718fd63?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/82929b5a-50e0-426c-a5b7-4660b5498d4e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/84aa7136-96fe-4b04-8a08-8466110f6770?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/8535b3be-980c-405a-acbb-3791de9cd192?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/86c4c70f-4ff1-4d5a-a333-e741a7f47895?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/8c4af863-887d-4941-9cdc-b0a1a0ded0c9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/8f07ade9-3d0b-4560-a216-1eb07d7223c6?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/90233d42-5710-4c00-b19c-9763088422bf?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/94fd3e9a-09b9-4a36-aa5d-a2b6150a375f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/97b9eb77-3a9a-438c-9c60-a7e246794b53?fileName=BUG-F5-history-event-B-activity-date.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9894d852-a14c-47ad-a416-55a9ce9cb61b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/99386441-ac2f-43c8-93fa-2cd2b9b9157d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9a3bd0bc-41d9-4b3c-bd22-d959945ff44e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9c0bf2c1-c11f-4fd2-a88d-6d0a8e7e2f67?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9c6ecb2d-52dd-448d-9869-dbfb0e66a45e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9cbfe0a3-0fe8-4c21-be78-1e662e6faabd?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9ceca994-2f70-467e-9988-f94d5e067667?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9dcbb9df-fb86-49a6-8c52-fdf6de0a91da?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9f066538-ba87-4dc3-8a4c-ba3ee7e2f9c6?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9f6ccb86-4133-43db-84d5-a28df7a889f2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a0dfddaf-00ca-425a-96d2-ac503a385f2b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a3a5cc38-b3ed-45e6-950f-351baf9bf364?fileName=BUG-F7-list-after-reload-copy-present.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a43fdc6d-2cae-4b34-817d-3e53be93199c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a51fa5c6-b0ef-433f-a7ed-3b5b81d9b67d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a60c191f-a3df-44bb-b4b5-e93c30a74c12?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a6dfafe5-f719-4fc6-80e2-2352fe8562cb?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a74facc6-ed39-446b-ab5a-dd8c2c88221c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a7d9c754-aa52-4fe2-b89e-a90bc6596b00?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a97e0e0b-9f8e-4e94-930f-12c501539b64?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ac351858-0a7b-4698-9e79-58f277d8f1a5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/acce38a5-c181-45a7-9db6-642ad89b93ae?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b1c7f490-0a20-4bb7-956f-fd9c08dfd832?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b5fc0d5b-9f40-4cc8-be41-7d973e591330?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b684c754-f031-4fdf-9b8d-3720956ab6bc?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b6a393d8-f500-405f-b0e3-2e61e6332952?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b845f874-6958-45c8-a591-489a43b271c7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b9997b64-9fe8-4b0b-9b0d-133736db8143?fileName=CM-completed-toolbar.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/bd86f70e-e1cc-4690-a546-5ab4a6e8eb83?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c181285e-472e-4eaf-bb5c-ae64a6ad2542?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c22679f1-6bdc-44e4-9265-69659b719247?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c35436de-4378-4a76-a652-c983424cd07e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c380ddd3-7b33-4ffe-9ba0-44183583ff41?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c39df579-4fb3-45a2-bcbe-f6f18e331629?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c49dcc53-b716-40f3-96e4-dbf8fad8f89b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c4ee2755-adf7-47a8-8e35-da6af54bfbb7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c9b95c7f-036e-49d8-ae50-83e0dcf430aa?fileName=BUG-F7-list-stale-after-copy.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ca504445-075b-4727-829c-ce26ac0c06fe?fileName=Recording%202026-09-30%20095600.gif
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/cc387078-0b3f-48a3-be69-944c6815ee45?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ce0356e4-1759-4809-9989-510e912ace4e?fileName=Recording%202026-09-30%20093902.gif
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/cf1f644e-f7c4-42c0-a479-70a8efad5c9f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d08e678f-4fcc-4e22-b162-5ee72d69f077?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d0ce06af-4c88-4c16-9c27-23f068161911?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d11a8994-c8e9-4ee9-bc3e-026c5021bf68?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d1fb9c44-e6b0-48cd-ad07-5db94491af11?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d200ccbc-2add-4357-8254-09c166aa058d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d32ee2aa-2ade-4efe-bd62-a41674419d80?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d3a99835-ba79-45d6-9198-823ec82d7f8c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d8e7eaaf-d567-46b8-afcb-cd1defbceb36?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d9698fee-1801-475c-a473-314bbf25c837?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d9868158-ca56-4d0c-9549-d474b8457917?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/dc8e5910-daed-4ea8-8080-33baca821073?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/dd9e9374-c471-4ddb-ba9c-c2252dfed598?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/df4a42c3-2fca-47aa-87eb-d43f6882d3ac?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e03b75ce-08cd-405e-9653-c73006781b34?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e18e47c1-5208-4557-8f92-9ab134406769?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e32631cb-fce8-4a8f-bcab-05056e2f66a9?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e32baf9b-4617-42ec-8a86-5fc49b585728?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e66bad72-233e-4a8a-b425-80142fee93fe?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e7ae441c-787e-4872-92a0-e74a01264d6f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ecf2d90c-e5c2-4231-909e-f3d6c22ed5bb?fileName=BUG-F6-list-source-vs-copy.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ee7a995e-5178-46c9-82f8-6b49e5faaca7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/eecfdf5a-f33d-4e59-b691-39ae033a4c80?fileName=BUG-F5-history-event-A-activity-date.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ef02a851-0b02-40cd-958c-409af7cbac8b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ef358e2c-e75f-45c5-835e-16a706c332b2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/efcf7645-bad0-42ae-a04d-03fb71d219b4?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f1028ce3-4651-48cb-8a0b-96d5c866851f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f102d821-5323-4b28-a6ec-156ee45c2d9e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f5299439-4a6d-4a69-8812-8148a6d7f8b5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f7112ac9-fbee-42de-886f-a3ef4062e690?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f9e0cdaa-df94-4c17-b7e0-6b6b61c8e75a?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/faa142ec-fb03-4470-936a-5e52fa4a7b2c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/fb3a05d0-d25d-40e0-acf1-ad5c639c9576?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/fce30b0e-202a-4cf2-8c5d-58dc83ea1539?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/fd7ea034-0688-43c5-a432-d8d2726642cf?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/fe3d77fb-daa9-4af1-95c5-e172277a0854?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ffcf278b-33d4-4044-b2f4-900be3d6642a?fileName=image.png
- https://appvity.visualstudio.com/360%20Aware%20Mobile%20Project/_workitems/edit/161753/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161037
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161037/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161038
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161039
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161039/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161040
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161134
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161135
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161136
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161136/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161137
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161203
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161204
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161204/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161205
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161206
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161337
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161338
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161339
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161340
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161341
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161448
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161563
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161602
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161602/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161609
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161719
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161751
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161752
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161763
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161764
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161866
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161986
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161992
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161994
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162077
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162078
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162079
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162123
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162337
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162338
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162340
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162343
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162344
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162347
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162349
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162350
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162353
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162355
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162380
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162383
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162384
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162385
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162389
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162391
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162392
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162394
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162395
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162399
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162401
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162404
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162405
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162409
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162418
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162420
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162423
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162424
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162425
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162427
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162441
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162443
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162444
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162446
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162448
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162449
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162450
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162451
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162453
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162454
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162455
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162465
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162466
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162467
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162473
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162487
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162488
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162489
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162491
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162494
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162495
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162498
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162504
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162511
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162512
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162520
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162522
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162523
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162525
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162527
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162528
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162530
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162531
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162532
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162533
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162552
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162553
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162554
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162556
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162557
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162558
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162559
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162566
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162567
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162573
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162576
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162579
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162581
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162583
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162585
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162586
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162587
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162590
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162591
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162594
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162631
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162635
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162637
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162638
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162641
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162642
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162643
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162645
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162646
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162647
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162648
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162650
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162651
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162653
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162654
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162665
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162668
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162670
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162681
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162691
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162694
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162696
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162722
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162723
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162724
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162725
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162733
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162737
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162739
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162742
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162753
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162757
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162758
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162763
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162765
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162766
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162769
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162772
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162774
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162778
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162785
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162787
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162799
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162802
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162811
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162825
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162830
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162831
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162833
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162839
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162844
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162846
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162863
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162865
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162869
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162879
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162882
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162912
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162913
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162915
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162920
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162923
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162928
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162929
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162943
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162944
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162945
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162949
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162950
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162958
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162959
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162992
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162995
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162999
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163004
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163033
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163034
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163052
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163054
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163055
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163056
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163057
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163058
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163060
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163118
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163165
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163166
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163190
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163244
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163254
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163301
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163326
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163339
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163340
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163341
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163342
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163355
- https://corcoran.360awareqa.com/aware/alerts-center/broadcast-events/563/history
- https://corcoran.360awareqa.com/aware/alerts-center/broadcast-events/564/history
- https://corcoran.360awareqa.com/aware/alerts-center/broadcast-events/566/history
- https://corcoran.360awareqa.com/aware/alerts-center/broadcast-events/567/history
- https://knowmadics.atlassian.net/browse/PLUS-5207
- https://knowmadics.atlassian.net/browse/PLUS-5208
- https://knowmadics.atlassian.net/browse/PLUS-5457
- https://knowmadics.atlassian.net/browse/PLUS-5554
- https://knowmadics.atlassian.net/browse/PLUS-5773
- https://knowmadics.atlassian.net/browse/PLUS-5902
- https://knowmadics.sharepoint.com/:x:/s/KnowmadicsQualityAssuranceChannel/IQDICXLSU2gtTrJUNxQRZyDPAZjiBj3qxBVmfLjsDrRrz14?e=NT0djo
- https://portal.360awareqa.com/workspaces/workspace/17114/configuration
- https://portal.360awareqa.com/workspaces/workspace/17117/configuration
- https://qaweb360plus.360awareqa.com/V2/web/bluebird/Content/AttachmentFiles/14650_2607_broadcasteventschedule_3c2312a4-c567-4dc4-a68c-494f35781760.pdf
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/118/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/119/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/2235/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/275/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/296/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/327/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/335/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/336/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/353/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/367/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/374/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/375/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/376/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/385/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/414/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/454/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/455/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/466/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/482/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/509/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/86/history
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/95/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/broadcast-events/list
- https://qaweb360plus.360awareqa.com/aware/alerts-center/info-alerts
- https://qaweb360plus.360awareqa.com/aware/projects/project/16681/rules
- https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize
- https://qaweb360plus.360awareqa.com/aware/workspace-settings/customize-recipient-lists
- https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates
- https://qaweb360plus.360awareqa.com/aware/workspace-settings/templates/broadcasts
- https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=203&token=36bf626b-00f5-4abc-9b4a-4a11b657f942&type=email
- https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=285&token=d81f0613-e7e7-46df-b2e7-4114768a0254&type=email
- https://qaweb360plus.360awareqa.com/broadcast-event-response?scheduleId=767&token=fe6a4cc6-25ef-42a9-bdef-68d9b8edeb2a&type=email
- https://vublankv32.360awareqa.com/aware/alerts-center/broadcast-events/list
- https://vublankv32.360awareqa.com/aware/alerts-center/insights-and-kpis
- https://vublankv32.360awareqa.com/aware/workspace-settings/templates/broadcasts
- https://vublankv33.360awareqa.com/aware/alerts-center/broadcast-events/list
- https://vublankv33.360awareqa.com/aware/users/user/2747/overview
- mailto:user@company.com

## Knowledge delta 2026-11-20 (build 1199, Category / Priority / Response Mode, OBSERVED, not BA-approved)
SOURCE: UI probe of 9 Drafts (AI_QA_TEST_BECP_D01..D09), no send. Test cases: BROADCAST-EVENTS-AUTO sheet "Category Priority Response Mode" (IDs 197-240).
- CONFIRMS: Category defaults Priority (Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low); Response Mode options None, Standard Response, Questionnaire, default Standard Response; Category options Emergency, Urgent Advisory, Operational, Administrative, Test / Drill.
- NEW: Draft keeps an overridden Priority (Emergency/Low, Operational/Critical, Administrative/High, Urgent Advisory/Normal) in the list and after reopening (checked on D07).
- NEW: a Questionnaire Draft saves with no questions (OQ-16).
- NEW: the New Broadcast Event dialog renders the Send or Schedule radios (sendNow, scheduleForLater) in the DOM from the first step.
- Not yet observed (cases written, OQ-17..21): Priority after changing Category with an override, questions lost on mode switch, None-mode cards and follow-up options, Priority/Category sort order, minimum schedule lead time. No Send/Schedule was executed.

## Knowledge delta 2026-11-20 (build 1199, list controls, OBSERVED read-only, not BA-approved)
SOURCE: browser probe of Alert Center > Broadcast Events list; cases 241-275 (sheet "List Range Search Filter Paging").
- NEW: Filter panel has Category and Priority chips only; applies instantly; indicators "N filter(s) applied", Filters (N), per-group Clear, Clear All (also clears search and card).
- NEW: header cards recount for chips + search + range; clicking a card filters rows without changing the other counts; second click returns to All Broadcast.
- NEW: header click sorts one column, toggles asc/desc; no header filter menu.
- DIFFERS (refines OQ-20): Priority sorts Critical, High, Low, Normal (alphabetical, Low before Normal; OQ-24); Category alphabetical.
- NEW: paging options 5/10/25/50/100/250, page size persists across range change, chip change returns to page 1; custom Date Range (More Actions) is picker-only, label "Nov 16 - Nov 20 2026", prev/next arrows disabled, preset not selected (OQ-25).

## Knowledge delta 2026-11-20 (build 1199, open-question probe round, OBSERVED unless marked QA lead)
SOURCE: read-only browser probe (wizards cancelled, nothing saved or sent) + QA lead answers in chat. Cases 241-279, OQ-16..25.
- NEW (QA lead): default Items per page is 10 (options 5/10/25/50/100/250; the probed account showed a remembered 250); after a custom Date Range the Previous/Next arrows are disabled and no preset is selected, intended; every column except Delivery Channels sorts.
- NEW: changing Category resets an overridden Priority to the new Category default (OQ-17, wizard only).
- NEW: Response Mode None then back to Questionnaire keeps the question in the wizard, no confirmation; Questionnaire step keeps Next disabled until one question exists, Save as Draft stays enabled.
- NEW: None-mode event: Details show the same four cards, follow-up options All original/No Response/Need Help/Acknowledged (OQ-19, intent unknown).
- NEW: Schedule for Later: past dates disabled; a past time shows "Scheduled date and time must be in the future" and disables Schedule Broadcast; the current minute and later are accepted; Schedule Broadcast disabled until date and time are set. Send on time not tested.
- DIFFERS: earlier open question OQ-01 (BA-01) said a past schedule was accepted and sent at once; on build 1199 the wizard blocks a past time. Old statement kept: SUPERSEDED 2026-11-20 by this observation (UI validation only; API not probed).
- NEW: Date Range filters on the Sent Date column (Draft = created date), end day included; the picker cannot make a reversed range; typing in the date field is ignored.
- NEW: Clear All also resets the range to Today, clears search and card; Details then browser back resets range, chips, search and card but keeps the sort; reload resets the range to Today and keeps the sort; search is case-insensitive and matches inside the title; special characters (100% a&b) give the empty state, no error.
- Still open: OQ-24 (Priority order Critical, High, Low, Normal intended?), OQ-16 (Draft without questions), OQ-19 intent, send-on-time for a scheduled event.

## Knowledge delta 2026-11-20 (QA lead answers, APPROVED-BY-QA-LEAD)
- Response Mode None only informs the recipients (no response link or button). CONFIRMS the cases for the email; DIFFERS from the observed Details/Follow-Up on 1199, which show response cards and response-based options for a None event (defect candidate, OQ-19 kept open).
- Sorting is A-Z / Z-A on the displayed text; Priority ascending Critical, High, Low, Normal is intended (OQ-24 closed, supersedes the 2026-11-20 doubt).
- Test cases: 285 in total; sheet "Send or Schedule" now has real scheduled sends for None, Standard Response and Questionnaire, a Time Zone case, a real Send Now for None and a History/Sent Date case (IDs 280-285).

## Knowledge delta 2026-11-20 (sort per column, build 1199, OBSERVED + QA lead A-Z rule)
- Per column (range All): Title A-Z, case ignored, blank titles first; Status Active, Canceled, Completed, Draft, Scheduled; Recipients text order ("0" first, "9 of 9" last descending); Response Mode blank, None, Questionnaire, Standard Response; Responded and Need Help 0 to 4 (single digits only); Sent Date oldest first by date and time; Sent By A-Z on displayed text. Delivery Channels not sortable.
- Not probed: two-digit Recipients/Responded/Need Help ordering, sorting after hiding the column. Sort survives chips, search, range, Clear All, reload and Details back.
- Cases 286-304 (sort per column and sort combined with chip, search, card, range, paging, new record).

## Knowledge delta 2026-11-20 (round-trip cases 305-324)
- NEW: cases compare all fields after Save as Draft, Send Now and Schedule (Draft text/PDF/channels/questions/recipients, sent event in list/Details/History/email/response page, reopened Scheduled event and Review counts). Open: template selection after Draft save, Draft saved from the Send or Schedule step, Sent Date of a Scheduled row (NEEDS CLARIFICATION, not probed).
- DIFFERS: old note "range and sort persist after reload" (case OQ-09) is SUPERSEDED 2026-11-20: after reload the range is Today, the sort stays (build 1199).

## Knowledge delta 2026-11-20 (full-suite build, History, Recipient, list dialogs; OBSERVED build 1199)
- NEW Quick Actions per status: Draft Edit, Make a Copy, History, Delete; Scheduled Edit, Make a Copy, History, Cancel, Delete; Active Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up.
- NEW History: 13 columns (Activity, Broadcast Title, Status, Category, Priority, Recipients, Response Rate, Need Help, Delivery Channels, Response Mode, Activity Date, Performed By, Reason); Activity and Delivery Channels not sortable; search matches the title only; no filter panel; default 10 per page; newest first; More Actions only Favorite; export CSV/Excel/JSON; opening and cancelling the editor adds no entry.
- NEW Recipient (Details): no filter panel (More Actions: Favorite, View History); search matches name, email and mobile (partial, case ignored) but not the Response text; all data columns sortable; Show/Hide lists Avatar to Email; 10 per page; recipient Quick Actions: mobile number Call, smartphone Share Live Link, user Manage User + Chat (+ Share Live Link with a smartphone), email-only none.
- NEW Complete/Cancel dialogs: Reason, Send Follow-up / No Follow-up, Recipients, Template, Title, Subtitle, Message, PDF, Category, Priority, channels, Response Mode; primary button disabled until a reason is entered.
- Workbook: single file, 438 cases after the dedupe merge (Response page suite merged in); ID map in Reports\SpecPacks\Broadcast_Events_ID_Map_20261120.tsv. Open: OQ-26..32, OQ-R5..R9.

## Knowledge delta 2026-11-20 (response page and email, real sends, OBSERVED build 1199)
- NEW: response page layout, controls and states (see Spec Pack update 2026-11-20 (c) and Reports\Broadcast_Response_Page_Probe_20261120.md); form stays editable after submit; re-response replaces the previous one.
- NEW: email layout and button Respond to Broadcast; scheduled send on time; Scheduled row Sent Date = scheduled time.
- DIFFERS (QA lead vs build): None mode should have no link; the email has the button (OQ-R5). Complete/Cancel pages keep their title (OQ-33). Old OQ-01 past schedule accepted is SUPERSEDED (blocked).
- Candidate defects (not filed): email shows Additional Info (PDF) without a PDF (OQ-35); child of a hidden parent question stays visible (OQ-34); None-mode email button (OQ-R5).

## Correction 2026-11-20 (QA lead)
- Response Mode None: the email and link exist; the recipient cannot respond (information page, no controls). This CONFIRMS the observation; the DIFFERS and defect-candidate lines above for None are withdrawn (OQ-R5 closed).
- The email always shows the line Additional Info (PDF); the file is linked only when a PDF is attached. Not a defect (OQ-35 closed).

## Knowledge delta 2026-11-20 (third probe round, OBSERVED build 1199)
- NEW History: Scheduled row Recipients 0 and Activity Date = scheduled time; Completed/Canceled rows keep the previous activity time (bug 163339); Response Rate plain numbers; email-only events show only the Email icon; Questionnaire rows Need Help 0 (OQ-40).
- NEW Recipient Details variants (Standard/None vs Questionnaire): cards, chips, question columns, Show/Hide list, question columns not sortable, search covers the Multi Select answer only (OQ-36, OQ-37, OQ-38).
- NEW response page: PDF button downloads the file; Tab order; disabled Submit skipped. Layout at phone width, export file contents and other-recipient tokens: NOT TESTED (limits listed in the probe note).
- Bug filed: ADO 163996 (child of a hidden question stays visible and blocks Submit).

## Correction 2026-11-20 (QA lead answers)
- OQ-19: a None event shows the response cards, the response columns and the Follow-Up options on Details (matches the build; not a defect).
- OQ-36: the Recipient search does not search answers (re-checked: all answer texts give 0 results; the single match in the first probe was a stale list). OQ-37: question columns are not sortable (intended).
- OQ-33 still open: page title after Complete or Cancel (observed: the old title stays; the earlier requirement text says Completed Broadcast / Canceled Broadcast).

## Correction 2026-11-20 (QA lead: titles in Activity, export flow)
- OQ-33 closed: the state titles (Respond to Broadcast, Broadcast Event, Updated, Canceled, Completed Broadcast) are the headings of the Activity panel items; the response page keeps its own title after Complete or Cancel. My earlier DIFFERS note is withdrawn (the older case text mixed the two surfaces).
- NEW export flow (OBSERVED 1199): Export > CSV creates a Download available item in the Activity panel (name <timestamp>_<user>_Broadcast Event History); clicking it downloads an encrypted zip with Broadcast Event History.csv and manifest.xml. Content NOT TESTED (password). This explains why the export click seemed to produce no file.
- Activity panel items for other testers' events show the headings Respond to Broadcast and Broadcast Event; Updated, Completed and Canceled items were not generated (email recipient only).

## Knowledge delta 2026-11-20 (spec review: Activity and History, tasks 161563, 161602, 161719)
- The Activity mockup (task 161563) defines the Activity item details: page title by state, Category icon, Title/Subtitle/Message, Category, Priority, Response Required, Additional Info with PDF, Select a Response with Acknowledge Message and Need Help, Additional Comments (placeholder Enter comments...), Submit Response; a follow-up updates the existing Activity item and sends a new push linked to it (tasks 161866, 161563). Activity sheet rewritten from this spec (22 cases).
- History spec (task 161602): Response Rate and Need Help are event-wide values when the activity occurred; Delivery Channels and Response Mode show a dash when no communication was sent; Performed By shows System for automatic activities; Activity Date is the time the activity occurred; Draft Saved and Event Scheduled are created only the first time; a Complete or Cancel with a follow-up is one entry.
- DIFFERS candidates observed on 1199 (not filed): Event Sent row Response Rate changes with later responses (OQ-02/27); Draft Saved and Event Scheduled rows show configured channel icons and Response Mode (OQ-41); the automatic scheduled Event Sent row shows the user instead of System (OQ-42); Event Scheduled Activity Date shows the scheduled delivery time (OQ-39); Complete/Cancel times: bug 163339.

## Spec traceability pass 2026-11-21 (History 161602, Recipient 161204, List 161039, Delivery 161203, bug 163033)
- Expected results rewritten from the task text, observation kept separately as "build differs". Added: Complete/Cancel with follow-up = one entry (no Follow-Up Sent), Draft Saved and Event Scheduled only the first time, schedule date/time edits create no entry, History opens in the current tab and Back returns, Reason column rules, Status after each activity (History); toolbar hover texts, header filter defaults, recipient toolbar swap on selection, avatar initials (Recipient); delivery attempted only with the required info and continuing through other methods (Delivery).
- OQ-33 CLOSED by the QA lead 2026-11-21: the Event Response webpage shows Completed Broadcast and Canceled Broadcast too (bug 163033); build 1199 keeps the old title (regression candidate, not filed).
- Build differs from spec (not filed): Sent Date and Activity Date of Scheduled (OQ-39), Response Rate snapshot (OQ-02), Delivery Channels/Response Mode dashes (OQ-41), Performed By System (OQ-42), Need Help on Questionnaire (OQ-40), Responded unit (OQ-44).

### Knowledge delta 2026-11-21 - test case spec review batch 1

- CONFIRMS: Tasks 161040 and 162077 specify that Questionnaire Quick Actions Edit opens the question dialog and Remove removes the question; the task names the editable fields. Source: task 161040 and task 162077 above. Build: not applicable (documentation review).
- CONFIRMS: Task 161136 disables Response Mode when creating a follow-up from a Questionnaire event, which must retain Questionnaire. This does not establish that Standard Response is always read-only. Source: task 161136 above. Build: not applicable (documentation review).
- Test-case changes: corrected existing cases old IDs 445, 454 and 459; no UI probe and no product behavior observation.

### Knowledge delta 2026-11-21 - test case spec review batch 2

- CONFIRMS: Task 161040 hides disabled delivery channels and their counts on Review and defines reach using unique recipients with a usable enabled channel. Source: task 161040 above. Build: not applicable; specification review.
- CONFIRMS: Task 161136 defaults Follow-Up recipients to All original recipients and Broadcast Template to None; the listed content, PDF, category, priority and channels default from the last sent communication. Source: task 161136 above. Build: not applicable; specification review.
- DIFFERS: Task 161134 says Make a Copy opens Info, while bug 162353 says Details. Both sources remain recorded; OQ-05 requests a decision and the case does not choose an opening step. Build: not applicable; source conflict.
- Clarification gaps OQ-16 through OQ-18 and OQ-45 through OQ-53 remain open; observations on build 1199 remain observations, not approved Expected Results. Source: tasks 161040, 161136 and 162077; probe 2026-11-20.
- Authoring batch: 25 existing cases revised and 8 cases appended, preserving existing IDs. Sorting on displayed text follows the QA lead decision of 2026-11-20. No UI test or probe.

### Knowledge delta 2026-11-21 - open question linkage

- CONFIRMS: Task 161204 specifies recipient actions for single selection; the multiple-selection state needs clarification. Source: task 161204 above. Build: not applicable; specification review.
- DIFFERS: Questionnaire Need Help has competing task and earlier bug expectations, and build 1199 displayed 0. OQ-40 remains open; the observation is not an approved target. Source: task 161039, bug 162945, probe 2026-11-20.
- NEW: OQ-54 through OQ-60 link pre-existing unresolved case assertions to explicit questions. No test or probe was performed.

### Knowledge delta 2026-11-21 - macro and dependent-case review

- CONFIRMS: Task 161040 requires disabled channels and their counts to be hidden in Review; Total Selected and enabled channel counts remain visible. Source: task 161040 above. Build: not applicable; documentation review.
- CONFIRMS: Task 161136 restricts a Questionnaire follow-up to Questionnaire, while task 161040 requires a Category and specifies category-priority defaults. Source: tasks 161040 and 161136 above. Build: not applicable.
- NEW: Test-case authoring review moved Category and Priority choices from shared macro F into dependent case steps and removed an Activity macro instruction to send to the QA account. The Activity cases require an appropriate existing authorized item; no item was created or tested. Source: QA lead instruction 2026-11-21 and case source file.
- OQ-61 and OQ-62 record unapproved real-time follow-up/response behavior and the time input format. Existing OQs remain open. Observations on 1199 remain observations.

### Knowledge delta 2026-11-21 - option matrix authoring

- CONFIRMS: Task 161040 lists five Categories, four Priorities, category-based defaults and the ability to override Priority; task 161134 provides Make a Copy for all statuses; task 161136 supports Category and Priority for Follow-Up. Source: tasks 161040, 161134 and 161136 above. Build: not applicable; source review.
- NEW: Added 23 coverage cases: five Scheduled combinations, nine Follow-Up combinations and nine Make a Copy combinations. The nine Follow-Up cases and five Scheduled cases that reach their send time represent up to 14 planned notifications; execution is not authorized by this authoring task, and must satisfy the approved-recipient and Review conditions. Source: case source file, QA lead instruction 2026-11-21.
- No product behavior was observed or tested, and open questions remain open.

### Knowledge delta 2026-11-21 - follow-up and source correction

- CONFIRMS: Bug 162920 specifies Responded and No Response as the response-based Questionnaire follow-up options and excludes Need Help and Acknowledged. Source: bug 162920 above. Build: not applicable; source review.
- CONFIRMS: Task 161136 requires a reason for each action and specifies the fields for Complete and Cancel. It does not independently specify that entering a reason always enables the primary button. Source: task 161136 above. Build: not applicable.
- DIFFERS / CORRECTION: The earlier Knowledge delta statement on OQ-40 saying an earlier bug supports an empty Need Help value, and the case citation to bug 162945 for that assertion, are SUPERSEDED 2026-11-21: bug 162945 concerns the Multi-select answer type chip, not the Need Help value. OQ-40 remains open; the build 1199 observation of 0 is not an approved target. Source: task 161039 and bug 162945 above.
- NEW: OQ-63 records the unspecified primary-button state for blank Title or Message. No UI test or probe was performed.

### Knowledge delta 2026-11-21 - access and follow-up mode review

- CONFIRMS: Task 161039 and bug 162557 require the Broadcast Events menu to be hidden when workspace 360 Reach is off. The supplied task text does not specify direct URL behavior. Source: task 161039 and bug 162557 above. Build: not applicable.
- CONFIRMS: Bug 163118 permits editing Response Mode from None to Standard Response for a follow-up; bug 163165 excludes Questionnaire for original None or Standard Response events. Remaining combinations stay open in OQ-08. Source: bugs 163118 and 163165 above. Build: not applicable.
- NEW: OQ-64 records the direct access and Broadcast Event Management membership gaps; no permission was changed and no UI test or probe was performed.

### Knowledge delta 2026-11-21 - wizard and schedule source review

- DIFFERS: Task 161040 specifies the Time Zone default as None; bug 162811 expects the field to match Account Preferences. OQ-65 retains the source conflict without choosing a default. Source: task 161040 and bug 162811 above. Build: not applicable.
- CONFIRMS: Bug 162753 prohibits past date and time; it does not establish a current-minute lead-time rule. OQ-21 remains open; the build 1199 observation is recorded separately. Source: bug 162753 above, probe 2026-11-20.
- NEW: OQ-66 and OQ-67 identify unspecified required-field UI validation and token insertion/Review rendering. Two scheduling cases no longer assert an unsourced two-minute email latency. Source: task 161040 and case source file. No test or probe was performed.

### Knowledge delta 2026-11-21 - authoring safety and dependent steps

- CONFIRMS: The QA lead permits future sends only to vunguyen@appvity.com with Email on, Push and SMS off, and Review Total 1; this authoring task authorizes no send. Source: QA lead instruction in this conversation, 2026-11-21. Build: not applicable.
- NEW: Revised 23 case steps and the response-page send setup to enforce the approved recipient, enabled channel and Review check. SMS/Push and the case where dynamic membership can change after Review are marked blocked under the present authorization. Source: test case source review. No data was created and no test, probe or send was performed.

### Knowledge delta 2026-11-21 - wizard and follow-up coverage gaps

- CONFIRMS: Tasks 161040 and 162077 define the Include all workspace users and smartphones table rows, their removal when unchecked, the Review fields and the Event Details back icon. Source: tasks 161040 and 162077 above. Build: not applicable.
- CONFIRMS: Task 161136 defines template override and one-PDF behavior; bug 162594 preserves Response Mode when selecting a follow-up template. Source: task 161136 and bug 162594 above. Build: not applicable.
- NEW: Added seven source-traced test cases and corrected two History fixtures to the one approved email recipient. Updated the workbook summary to include response page and Activity coverage. No UI test, probe, send or data creation was performed.

### Knowledge delta 2026-11-21 - template and timing inventory

- CONFIRMS: Task 161040 specifies active Broadcast Templates, Send Now as the initial timing selection, timing-dependent action labels, and Time Zone choices matching Account Preferences. Source: task 161040 above. Build: not applicable.
- NEW: Four test cases cover these requirements; OQ-65 remains open for the conflicting Time Zone default. No product test, probe or send was performed.

### Knowledge delta 2026-11-21 - Questionnaire source and first-step Back

- CONFIRMS: Bug 162487 specifies the Questionnaire search placeholder Search by Question; bug 162488 specifies matching-question search. Bug 162846 specifies dragging to any valid position including the end. Source: bugs 162487, 162488 and 162846 above. Build: not applicable.
- DIFFERS: Task 161040 says Back is hidden on the first step, whereas bug 162489 says it is disabled. OQ-68 records the conflict without selecting either outcome. Source: task 161040 and bug 162489 above. Build: not applicable.
- NEW: Corrected four existing cases and appended a dedicated search-placeholder case. No UI test or probe was performed.

### Knowledge delta 2026-11-21 - expected results versus observations

- CONFIRMS: Task 161203 requires scheduled delivery at the configured time but specifies no email arrival SLA; the QA lead confirmed the None-mode email and link exist and cannot be used to respond. Source: task 161203 and QA lead decision 2026-11-20. Build: not applicable.
- CONFIRMS: Bug 162769 requires a Favorites button on the History secondary toolbar; bug 162763 calls for the correct icon but its text does not identify that icon. OQ-69 remains open for the icon. Source: bugs 162763 and 162769 above.
- NEW: Four Expected Results were separated from build 1199 observations and one History toolbar case was appended. OQ-30 and OQ-32 remain open. No UI test or probe was performed.

### Knowledge delta 2026-11-21 - round-trip case review

- CONFIRMS: Tasks 161040 and 162077 describe the saved event configuration, recipients, Questionnaire fields and review data; task 161134 permits editing Scheduled events and bug 162454 specifies retaining the selected Time Zone. Source: tasks 161040, 162077 and 161134; bug 162454 above. Build: not applicable.
- NEW: Four existing Draft and Scheduled round-trip cases now identify the fields to compare and use named, to-be-prepared fixtures; one missing Questionnaire navigation step was added. No event was created, sent or tested.

### Knowledge delta 2026-11-21 - line trace and option coverage

- CONFIRMS: Tasks 161040 and 162077 define the creation wizard controls, recipient count and table, Estimated Reach, date selection and Questionnaire Required values. Source: tasks 161040 and 162077 above. Build: not applicable.
- DIFFERS: Task 161136 states both all delivery channels on and last-sent values as follow-up channel defaults. OQ-72 remains open. The earlier statement in Knowledge delta 2026-11-21 - test case spec review batch 2 that the channel switches default from the last sent communication is SUPERSEDED for channel defaults by this source conflict; last-sent content fields remain as specified. Source: task 161136 above.
- NEW: OQ-70 records the Time field default described as a time zone; OQ-71 records the unspecified interaction of Category and Priority filter groups and card counts. Seven filter combinations and twelve wizard cases were appended. The traceability report has 269 source lines with preliminary links; those links are not a completed semantic audit. Source: tasks 161039, 161040, 161136 and 162077; Reports/SpecPacks/Broadcast_Events_Spec_Traceability_20261121.md. No UI test, probe, data creation or send was performed.

### Knowledge delta 2026-11-21 - line trace review and remaining OQs

- CONFIRMS: Task 161134 specifies the Quick Actions Edit and View Details entry points; task 161136 specifies Quick Actions and Details toolbar entry points for Cancel and Complete. Source: tasks 161134 and 161136 above. Build: not applicable.
- DIFFERS: Task 161136 says selecting a follow-up template overrides all fields; bug 162594 says Response Mode remains unchanged. OQ-73 remains open. The prior unqualified case assertion has been replaced by this source conflict; bug 162594 itself remains recorded. Source: task 161136 and bug 162594 above.
- NEW: The traceability report now contains 269 source lines: 185 reviewed against cited Expected Results, 81 linked to cases containing an OQ, and three structural lines. The earlier description of all links as preliminary is SUPERSEDED for the 185 reviewed lines; an OQ-linked line can contain both resolved and unresolved details. Twelve cases were appended and six existing cases revised. SMS/Push coverage requires an existing authorized fixture and is not tested under the current Email-only authorization. Source: Reports/SpecPacks/Broadcast_Events_Spec_Traceability_20261121.md. No UI test, probe, data creation or send was performed.

### Knowledge delta 2026-11-21 - Wizard Details probe on build 1199

- SOURCE: fresh New Broadcast Event wizard in 360 Plus QA, 2026-11-21, build 5.0.0.1199, no template selected; QA lead explicitly approved current site behavior as Expected. Details: Reports/SpecPacks/Broadcast_Events_SpecPack.md update (e). No record saved and no notification sent.
- NEW: Priority is blank and enabled before Category selection (OQ-45); blank Title or Message disables Next with no inline validation text visible after focus moves (OQ-66 partly answered).
- CONFIRMS: Back is hidden on the first Details step (OQ-68); all channels off shows the helper and disables Next, restoring Email removes the channel-related block; Emergency / Low changed to Operational resets Priority to Normal in the wizard (OQ-17 wizard part).
- DIFFERS: Build 1199 marks Subtitle required and disables Next when blank. The earlier interpretation of task 161040 that Subtitle is optional is SUPERSEDED 2026-11-21 as the approved Expected by the QA lead current-site decision; the source task remains recorded above. Saving a Draft with blank Subtitle was not probed.
- DIFFERS: First-step Back is hidden, whereas bug 162489 describes it as disabled. Task 161040 and the current-site approval support the hidden Expected; the bug text is retained.

## Knowledge delta 2026-11-21 - Questionnaire authoring (build 1199)
QA lead approved current site behavior as Expected. Details and limits are in SpecPack update (f). No notification sent. OQ-07, OQ-16, OQ-52 and OQ-53 answered for observed UI; OQ-18 and OQ-51 remain partial. Own zero-recipient Draft AI_QA_TEST_CDX_WIZQ_20261121_9F28 is retained and recorded in Test_Data_Ledger.

## Knowledge delta 2026-11-21 - Schedule authoring (build 1199)
QA lead approved current site behavior as Expected. OQ-48 answered for Draft date/time/zone persistence; OQ-62, OQ-65 and OQ-70 partially answered with scope and remaining gaps in SpecPack update (g). Own Draft retained; no notifications sent or schedules submitted.

## Knowledge delta 2026-11-21 - Wizard template and mode persistence
Build 1199 probe: OQ-47 and OQ-18 answered for observed template-based Draft; details and limits in SpecPack update (h). QA lead approved current site as Expected. No notification sent.

## Knowledge delta 2026-11-21 - Schedule boundary and account zone
OQ-21 answered for current-minute validation on build 1199; OQ-65 partially answered by reading matching Account Preferences. See SpecPack update (i). QA lead approved current site as Expected; no notification sent.

## Knowledge delta 2026-11-21 - Wizard Category and tokens
Build 1199 probe answers OQ-67 for the three observed fields and partially answers OQ-66 for blank Category. Details and scope in SpecPack update (j). QA lead approved current site as Expected; no notification sent.

## Knowledge delta 2026-11-21 - Wizard Title persistence
OQ-46 partially answered for a 301-character Title containing CJK and literal markup on build 1199; see SpecPack update (k) for scope. QA lead approved current site as Expected. Draft retained; no notification sent.

## Knowledge delta 2026-11-21 - Answer option controls
OQ-51 remains partial: no reorder control visible in observed Single Selection Edit Question on build 1199. Details in SpecPack update (l); no notification sent.

## Knowledge delta 2026-11-21 - Follow-Up dialog
Build 1199 probes answered OQ-08, OQ-17 and OQ-63; OQ-50 and OQ-73 remain partial. See SpecPack update (m). QA lead approved current site as Expected. Dialogs canceled; no notification sent.

## Knowledge delta 2026-11-21 - Response baseline after Follow-Up
OQ-03 answered for one Standard Response email recipient on build 1199; current-site behavior approved as Expected by QA lead. List Responded reset while Details retained Acknowledged. SpecPack update (n) records the two authorized emails, recipient and safety checks.

## Knowledge delta 2026-11-21 - Make a Copy from Active
OQ-05 answered for observed Active source; OQ-04 partially answered for Title and one Email Address recipient on build 1199. See SpecPack update (o); QA lead approved site as Expected. Draft copy retained; no notification sent by copy.

## Knowledge delta 2026-11-21 - Complete and Cancel channel validation
OQ-50 answered for Send Follow-Up, Complete and Cancel on build 1199; see SpecPack updates (m) and (p). No lifecycle action submitted and no notification sent in this probe.

## Knowledge delta 2026-11-21 - Combined list filters
OQ-71 answered for observed filter combinations on build 1199; see SpecPack update (q). Header counts matched after data loaded. Filters restored; no notification sent.

## Knowledge delta 2026-11-21 - User or AD Group search
OQ-30 answered for observed empty, no-match and selected-user search behavior on build 1199; see SpecPack update (r). Unsaved QA-user selection canceled; no notification sent.

## Knowledge delta 2026-11-21 - Recipient response search
OQ-29 partially answered on build 1199: Response text Acknowledged is not matched, while email finds the recipient. Dash search remains unverified; see SpecPack update (s). No notification sent in this probe.

## Knowledge delta 2026-11-21 - Follow-Up defaults and long reason
OQ-72 partially answered for an Email-only last original and Follow-Up; OQ-49 partially answered for a 500-character CJK/markup example and Complete History persistence on build 1199. See SpecPack update (t). Event 2786 Completed with No Follow-up; no new notification.

## Knowledge delta 2026-11-21 - Time input hint
OQ-62 answered for observed input formatting, incomplete-input hint and keyboard clearing on build 1199; see SpecPack updates (g) and (u). No schedule submitted.

## Knowledge delta 2026-11-21 - Questionnaire Follow-Up template mode
OQ-73 partially answered with Questionnaire source and independently verified None-mode template on build 1199; mode stayed Questionnaire. See SpecPack update (v). No notification sent.

## Knowledge delta 2026-11-21 - Copy Questionnaire Draft
OQ-04 partially answered for a Draft Questionnaire source with one Email Address; copy retained Title and recipient, questions and displayed rule, but cleared Date and Time and selected Send Now. See SpecPack update (w). Copy retained; no notification sent.

## Knowledge delta 2026-11-21 - History search fields
OQ-26 answered for observed Title, Activity, Reason and Performed By queries on build 1199; see SpecPack update (x). No notification sent.

## Knowledge delta 2026-11-21 - Recipient Details filters
OQ-28 answered for observed Recipient Details cards, search and action menu on build 1199; distinguish surrounding list-level Filter. See SpecPack update (y). No notification sent.

## Knowledge delta 2026-11-21 - Recipient minimum columns
OQ-56 answered for Standard Response Recipient Show/Hide Columns on build 1199; see SpecPack update (z). Canceled without applying changes; no notification sent.

## Knowledge delta 2026-11-21 - Recipient column persistence
OQ-38 partially answered for same-user reload of hidden Mobile on build 1199; Mobile restored. Export content unverified; see SpecPack update (aa). No notification sent.

## Knowledge delta 2026-11-21 - Completed and Canceled UI actions
OQ-13 answered for observed list and Details UI on build 1199; see SpecPack update (ab). No lifecycle action submitted or notification sent in this probe.

## Knowledge delta 2026-11-21 - Questionnaire Need Help display
OQ-40 answered for observed one-response Questionnaire fixture on build 1199; list and two History rows showed Need Help 0. See SpecPack update (ac); no notification sent.

## Knowledge delta 2026-11-21 - Custom date ranges
OQ-54 answered for single-day, earlier-end and future-range UI on build 1199; see SpecPack update (ad). Today restored; no event scheduled or notification sent.

## Knowledge delta 2026-11-21 - Scheduled edits
OQ-10 partially answered for Title, Subtitle, Short Text question, scheduled time and History on build 1199; OQ-11 partially answered for Scheduled row Delete visibility. See SpecPack update (ae). Temporary schedule canceled with No Follow-up; no notification sent.

## Knowledge delta 2026-11-21 - Email recipient location fields
OQ-12 and OQ-R7 partially answered for one Email Address recipient on build 1199: Location, Address and Reported Ago dashes, Mobile blank. See SpecPack update (af); other device and permission variants remain unverified.

## Knowledge delta 2026-11-21 - Recipient export delivery
OQ-38 remains partial: the CSV export from update (aa) arrived via Activity as an encrypted ZIP; contents unverified without entering a password. See SpecPack update (ag).

## Knowledge delta 2026-11-21 - Activity header
OQ-58 partially answered for header tooltips, Unpin and Pin to Side on build 1199; Mark All as Read action not invoked. Pinned state restored; see SpecPack update (ah).

## Knowledge delta 2026-11-21 - Approval of prior build 1199 observations
OQ-20, OQ-22, OQ-R1, OQ-R4 and OQ-R9 marked answered from dated build 1199 observations with QA lead current-site approval; see SpecPack update (ai). No new notification sent.

## Knowledge delta 2026-11-21 - Hidden sorted list column
OQ-55 partially answered for Broadcast Title ascending on build 1199; see SpecPack update (aj). Columns and prior sort restored; no notification sent.

## Knowledge delta 2026-11-21 - List persistence
OQ-09 partially answered for observed account sort and Week reload behavior on build 1199; see SpecPack update (ak). Fresh-account default and cross-user variants remain open.

## Knowledge delta 2026-11-21 - Account time zone and fresh wizard
OQ-65 answered for two Account Preferences time zones on build 1199 with QA lead authorization and user-performed sign-ins; fresh wizard matched each. OQ-70 remains partial for other workplace configurations. See SpecPack update (al). Account preference restored; no notification sent.

## Knowledge delta 2026-11-21 - Follow-Up template and response modes
OQ-73 answered for observed None, Standard and Questionnaire sources on build 1199; selected templates did not override Follow-Up Response Mode. See SpecPack updates (m), (v) and (am). No notification sent.

## Knowledge delta 2026-11-22 (Asia/Saigon) - Response comment examples
OQ-R6 partially answered for whitespace, Vietnamese, emoji, literal markup and acceptance of a 1000 UTF-16-code-unit example on build 1199. Full long stored value and maximum remain unverified; see SpecPack update for scope. Existing QA event retained; no new notification sent.

## Knowledge delta 2026-11-22 (Asia/Saigon) - Questionnaire reload
- QA lead approved current site behavior as Expected. On build 1199, an existing Questionnaire response was confirmed saved in Details; reloading its link did not prefill the previous answers and Submit Response was disabled. Conditional fields were hidden while their parent was blank (OQ-R8; tasks 161699 and 162077).
- Observed on 1199: the page remained on Submitting for over 15 seconds even though Details showed Responded and saved answers. This observation is separate from Expected. Existing hidden-parent bug 163996 was not re-probed. No notification was sent.

## Knowledge delta 2026-11-22 - Draft delete confirmation
- CONFIRMS build 5.0.0.1199: Draft Quick Actions > Delete shows Confirm, “Delete selected broadcast event” and the selected title. Cancel leaves the Draft in the list. SOURCE: OQ-11 probe 2026-11-22; QA lead approved current observed behavior. Scheduled confirmation and Details availability remain unverified. No event was deleted. See Broadcast_Events_SpecPack.md update 2026-11-22.

## Knowledge delta 2026-11-22 - Priority clear attempt
- NEW, SOURCE OQ-66 probe on build 5.0.0.1199, 2026-11-22: in a fresh wizard, Test / Drill set Priority Low. The menu showed four named values without a blank option; selecting Low again or pressing Backspace retained Low. QA lead approved observed current behavior as Expected. A supported route to Category selected with Priority blank and the associated validation remain unverified; case 149 setup is pending. See Broadcast_Events_SpecPack.md update 2026-11-22. No record was saved or notification sent.

## Knowledge delta 2026-11-22 - Recipient dash search
- NEW, SOURCE OQ-29 probe build 5.0.0.1199, 2026-11-22: on the observed email-only recipient, ASCII hyphen search finished with no results while the full email control returned one row; empty displayed fields showed em dashes. An em-dash query continued loading over 15 seconds and remains unverified. QA lead approved observed current behavior as Expected. See Broadcast_Events_SpecPack.md update 2026-11-22. No record changed or notification sent.

## Knowledge delta 2026-11-22 - Multi-Select option controls
- NEW, SOURCE OQ-51 probe build 5.0.0.1199, 2026-11-22: Edit Question for an unsaved Multi-Select question with two options showed editable fields, Remove and Add option, without a visible reorder control. Other mechanisms remain unverified. QA lead approved observed current behavior as Expected. See Broadcast_Events_SpecPack.md update 2026-11-22. No event saved or notification sent.

## Knowledge delta 2026-11-22 - Hidden Category descending
- NEW, SOURCE OQ-55 probe build 5.0.0.1199, 2026-11-22: hiding Category while sorted descending retained the observed order of nine Drafts; showing Category again retained the descending indicator. QA lead approved observed current behavior as Expected. Other sort columns and directions remain unverified. See Broadcast_Events_SpecPack.md update 2026-11-22. Prior columns and sort restored; no notification sent.

## Knowledge delta 2026-11-22 - Follow-Up token menus
- NEW, SOURCE Follow-Up probe build 5.0.0.1199, 2026-11-22: Title, Subtitle and Message each offered Workspace Name, Category and Priority; one token per field was inserted in an unsent dialog on a Completed event. QA lead approved observed current behavior as Expected for the token case. The same dialog showed three channels off and disabled Response Mode None; lifecycle/channel context is unverified, so no general default is inferred and OQ-72 remains partial. See Broadcast_Events_SpecPack.md update 2026-11-22. No notification sent.

## Knowledge delta 2026-11-22 - Responded fixture review
- CONFIRMS, SOURCE OQ-44 read-only list review build 5.0.0.1199, 2026-11-22: among 78 AI_QA_TEST_ events, the nine nonzero Responded examples all showed 1 for one of one recipients; the displayed unit remains ambiguous. No event changed or notification sent. See Broadcast_Events_SpecPack.md update 2026-11-22.

## Knowledge delta 2026-11-22 - Favorites icon source
- NEW, SOURCE ADO bug 162763 attachment reviewed 2026-11-22, VERIFIED-ADO Closed: the reported incorrect Recipients Favorites example is bookmark-shaped. Neither the bug text nor the attachment identifies the approved replacement for Recipients or History; OQ-69 remains open. No build behavior was inferred. See Broadcast_Events_SpecPack.md update 2026-11-22.

## Knowledge delta 2026-11-22 - Completed Follow-Up channels
- DIFFERS, SOURCE task 161136, 2026-11-20 response probe and 2026-11-22 History/UI review, build 1199: after an Email-only Follow-Up and Complete with No Follow-up, the Completed event Follow-Up dialog showed all three switches off on two openings; task 161136 specifies last-sent defaults. History shows Email on Follow-Up Sent. Needs clarification OQ-72; no general default or new defect asserted. The earlier note that preceding lifecycle/channel context was unverified is SUPERSEDED by this source review.
- NEW, SOURCE OQ-60 fixture search build 1199, 2026-11-22: 78 AI_QA_TEST_ list rows displayed counts 0 or 1; bug 163972 is New (VERIFIED-ADO 2026-11-22), so a suitable multiple-recipient fixture was not established from list counts. OQ-60 remains unprobed. See Broadcast_Events_SpecPack.md update 2026-11-22. No event modified or notification sent.

## Knowledge delta 2026-11-22 - Details menu and Draft row click
- NEW, SOURCE OQ-11 second probe on build 5.0.0.1199, 2026-11-22 (OBSERVED, read-only): Draft row click opens the Edit wizard (no Details page, no Delete); the Details More menu of a Completed event shows Favorite and View History only. Scheduled Delete confirmation and Details of Scheduled/Active/Canceled events remain NOT PROBED (no own Scheduled fixture). Link: Reports\SpecPacks\Broadcast_Events_SpecPack.md update 2026-11-22 (OQ-11 Details/row-click). CONFIRMS 0 / NEW 1 / DIFFERS 0.

## Knowledge delta 2026-11-22 (b) - Multi-recipient fixtures and observed Expected
- NEW (OBSERVED, QA lead 2026-11-22 approves observed behavior, build 5.0.0.1199): Responded in the list is a count of responding recipients (8-recipient event: Responded 4 = Acknowledged 1 + Need Help 3); selecting 2 recipients shows no Call or Share Live Link (1 selected shows both); Location and Address show Multiple with a device tooltip for a multi-device user; multi-recipient fixtures exist on pages 2-3 of the all-range list (search AI_QA_TEST_ alone misses them).
- DIFFERS from task text, recorded and accepted by QA lead: Responded unit (task 161039 says rate), Sent Date of Scheduled (scheduled time vs scheduling action), Priority required (no blank Priority reachable). Whitespace-only comment CONFIRMS earlier probe. Counts: CONFIRMS 1 / NEW 3 / DIFFERS 3. Link: SpecPack update 2026-11-22 (b).

## Knowledge delta 2026-11-22 (c) - Scheduled fixture and Activity click
- NEW (OBSERVED, QA lead approves observed behavior, build 5.0.0.1199): Scheduled row click opens Edit (no Save as Draft); Scheduled Delete uses the same Confirm; Make a Copy of a Scheduled event gives an identical Draft; editing Category/Priority/Response Mode of a Scheduled event keeps the schedule, History keeps one row with mixed Category/Priority (original) and Response Mode (edited); saved Message keeps earlier resolved wording; clicking an Activity Respond to Broadcast item opens an in-panel detail and clears the dot (badge 4 to 3).
- CONFIRMS: Draft Delete Confirm, Sent Date of a Scheduled row = scheduled time (OQ-39). DIFFERS: none new. Counts: CONFIRMS 2 / NEW 5 / DIFFERS 0. Link: SpecPack update 2026-11-22 (c).
