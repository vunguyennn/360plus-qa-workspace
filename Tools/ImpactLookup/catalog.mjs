// Each surface cites a heading and a phrase from the workspace impacted-areas map.
const area = (name, reason, anchor, words, heading) => ({name, reason, anchor, words, heading});

export const topics = [
  {
    name: 'Note Submitted Rule', match: /\bnote[- ]submitted\b/i,
    heading: 'Rules (Project > Rules', suites: /RULES-NOTE-SUBMITTED|\bNSR\b/i,
    areas: [
      area('Project > Rules', 'Luồng cấu hình điều kiện kích hoạt và template của rule.', 'Configured:', /rule|trigger|template/i),
      area('Alert Center và Project Alerts', 'Rule tạo alert mà các danh sách, bộ lọc và màn hình chi tiết sử dụng.', 'Alert Center > Info Alerts', /alert|filter|detail/i),
      area('Home, Activity và Notifications', 'Các màn hình và kênh này có thể hiển thị hoặc gửi alert do rule tạo.', 'Home > Recent Alerts', /home|activity|notification|email|sms|push/i),
      area('Security Roles và Note Templates', 'Quyền Notes và template có thể ảnh hưởng cách cấu hình hoặc xem alert.', 'Security Roles', /role|permission|template|subsite/i)
    ]
  },
  {
    name: 'Operational Log', match: /\boperational log\b/i,
    heading: 'Operational Log (Project', suites: /OPERATIONAL-LOG/i,
    areas: [
      area('Project > Notes > Operational Log', 'Notes list và Log tab hiển thị bản ghi, revision và dữ liệu mới lưu.', 'Notes list', /log|note|save|revision/i),
      area('Collects và Excel/CSV export', 'Operational Log chia sẻ dữ liệu với Collects và luồng xuất file.', 'Excel/CSV export', /collect|export|excel|csv/i),
      area('Note Submitted Rule', 'Lưu Operational Log có liên quan tới việc phát sinh alert khi rule được cấu hình.', 'bug 163359', /trigger|alert|submitted/i)
    ]
  },
  {
    name: 'Naming Convention', match: /\bnaming convention\b|\bunique (?:device|map element) names?\b|\brename device when moved\b/i,
    heading: 'Naming Convention (Settings', suites: /NAMCONV|NAMING.CONVENTION|MANAGE-DEVICES|DEVSET/i,
    areas: [
      area('Settings > General > Naming Convention', 'Cài đặt tên, thứ tự các phần và trạng thái sau Save là nguồn của quy tắc.', 'Surfaces: the panel', /naming|default|setting|sav/i),
      area('Manage > Devices và Move Device', 'Tạo, sửa và Move một thiết bị có thể áp dụng quy tắc tên mặc định hoặc trùng tên.', 'Move Device single', /move|rename|duplicate|device name/i),
      area('Map Elements', 'Tên Map Element có kiểm tra riêng ở các điểm tạo và chỉnh sửa.', 'Map Elements create/edit', /map element|route|boundary|poi/i),
      area('Audit, Reports và Portal Targets', 'Bản đồ ghi nhận audit settings, tên trong report và lựa chọn tên phụ thuộc Portal Targets.', 'Portal Targets', /audit|report|target|fixed asset/i)
    ]
  },
  {
    name: 'Device settings và Move Device', match: /\bfixed asset id\b|\bmove (?:a |the )?device\b|\bmove without archiving\b/i,
    heading: 'Workspace Settings > General > Devices', suites: /DEVSET|MANAGE-DEVICES|NAMCONV|ARCHIVE-DEVICE-LOG/i,
    areas: [
      area('Manage > Devices và Device Details', 'Create/Edit, Save và các cột danh sách dùng dữ liệu Fixed Asset ID và Target.', 'Device Details', /creat|edit|fixed asset|details/i),
      area('Move Device và Naming Convention', 'Setting ảnh hưởng lựa chọn Move và cách tạo tên khi chuyển thiết bị.', 'Move Device dialog', /move|archive|rename|naming/i),
      area('Security Roles > Devices > Move', 'Quyền Move độc lập với Edit và có thể đổi khả năng thao tác theo role.', 'Move independent of Edit', /permission|security role|move/i),
      area('Audit Logs và xuất danh sách thiết bị', 'Bản đồ ghi nhận audit thay đổi settings/device và cột xuất liên quan.', 'Audit Logs Record Management', /audit|record|export|csv|excel/i)
    ]
  },
  {
    name: 'Interactive Dashboards', match: /\binteractive dashboards?\b|\bdashboard (?:widget|editor)\b/i,
    heading: 'Interactive Dashboards (Dashboards)', suites: /INTERACTIVE-DASHBOARDS|\bDASH\b/i,
    areas: [
      area('Dashboard editor và widgets', 'Các widget C&C, Collects, Device Tracker và Alert dùng dữ liệu và trạng thái riêng.', 'widgets (Device Tracker', /widget|command|control|camera|stream|collect|tracker/i),
      area('Shared controls và Scope', 'Shared controls quyết định phạm vi, thời gian và dữ liệu hiển thị trong widget.', 'shared controls', /shared|scope|time|location|view/i),
      area('Security Roles, Favorites và Home', 'Quyền, C&C device scope và các điểm mở lại dashboard cần kiểm khi thay đổi có liên quan.', 'Security Roles', /role|permission|favorite|recent|home/i)
    ]
  },
  {
    name: 'Export Project Data', match: /\bexport project data\b|\bproject data export\b/i,
    heading: 'Export Project Data', suites: /EXPORT-PROJECT-DATA|\bEXPPRJ\b/i,
    areas: [
      area('Projects > Export Project Data', 'Các điểm mở export dùng chung luồng cấu hình và tạo package.', 'Projects list Quick Actions', /entry|configur|package|manifest|csv/i),
      area('Export Template, Date Range và Time Zone', 'Export dùng template và cài đặt Date & Time để xác định khoảng dữ liệu.', 'Date & Time', /date|time|range|template|record/i),
      area('Activity và Security Roles', 'Activity giao file tải xuống, còn role quyết định quyền dùng thao tác export.', 'Activity', /activit|download|security|role|permission/i)
    ]
  },
  {
    name: 'Broadcast Events', match: /\bbroadcast events?\b|\bbroadcast (?:event )?templates?\b/i,
    heading: 'Broadcast Events', suites: /BROADCAST-(?:EVENTS|SETTINGS|RESPONSE)|AUDIT-BROADCAST|\bBTPL\b|\bRECIP\b/i,
    areas: [
      area('Broadcast Events > Create/Edit và Recipients', 'Wizard nhận dữ liệu từ Recipient Lists và template. Thay đổi chọn người nhận có thể ảnh hưởng số đếm và Review.', 'Recipient Lists', /recipient|template|review|select|creat|edit/i),
      area('Event Details, History và trang phản hồi', 'Chi tiết sự kiện và trang phản hồi dùng thông tin sự kiện, người nhận hoặc câu trả lời theo từng trạng thái.', 'History', /response|detail|history|answer|status/i),
      area('Activity, Audit Logs và quyền Broadcast', 'Bản đồ nối sự kiện với Activity, audit Create/Edit/Delete/Response và quyền quản lý.', 'Audit Logs', /activity|audit|permission|security|history/i)
    ]
  },
  {
    name: 'Device Log và Archive', match: /\barchive device logs?\b|\bdevice log\b|\barchive records\b/i,
    heading: 'Device Log and Archive', suites: /ARCHIVE-DEVICE-LOG|MANAGE-DEVICES/i,
    areas: [
      area('Manage > Devices > Log', 'Log tab, Status filter và Archive Records là các điểm kiểm trạng thái sau archive hoặc restore.', 'Status filter', /archive|restore|log tab|status|filter/i),
      area('Security Roles và Audit Logs', 'Quyền Archive và Record Management quyết định khả năng thực hiện và dấu vết thao tác.', 'Security Roles', /role|permission|audit|undo/i),
      area('Reports and Analytics > Logs', 'Reports và exports dùng dữ liệu log, cần xác nhận phạm vi bản ghi archive theo spec.', 'Reports and Analytics', /report|export|log/i)
    ]
  },
  {
    name: 'Routes và Map Elements', match: /\bmap elements?\b|\broute (?:trigger|changes?|draw|edit)\b/i,
    heading: 'Routes and Map Elements', suites: /ROUTE-ENH|MAP-ELEMENT|\bMAP\b/i,
    areas: [
      area('Project > Map Elements và Main Map', 'Routes và Map Elements có điểm cấu hình ở Project và hiển thị trên Map.', 'Project > Map Elements', /route|map|element/i),
      area('Rules và Reports', 'Bản đồ ghi nhận Route trigger và Reports là các bên sử dụng luồng này.', 'Route trigger', /rule|report|trigger/i)
    ]
  },
  {
    name: 'Audit Logs', match: /\baudit logs?\b|\baudit view page\b|\brecord management\b/i,
    heading: 'Audit Logs (Audit View Page', suites: /AUDIT/i,
    areas: [
      area('Audit Logs > All Events và Record Management', 'Các trang audit phân loại và hiển thị record theo thao tác nguồn.', 'All Events and Record Management', /audit|record|activity|event/i),
      area('Portal settings và Security Roles', 'Audit Page Views và quyền có thể quyết định dữ liệu audit hiển thị.', 'Audit Page Views', /role|security|view|portal/i)
    ]
  }
];
