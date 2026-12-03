# Device Settings — Round 51 clarification

Baseline: Devices_Settings_Test_Cases_Round50_Partial.xlsx. Output: Devices_Settings_Test_Cases_Round51_Clarified.xlsx.

## CLAR-DEVSET-R51-20261203 — Q-R47-01 answered

QA lead clarification, 2026-12-03 (original Vietnamese):

> Đúng, áp dụng cho tất cả loại device và cả 5 entry point, không có ngoại lệ.
> 1. Nút Next/Save có được bật khi các trường bắt buộc khác hợp lệ không? hợp lệ là sao bạn, nếu hợp lệ là nhập value vào thì sẽ đc bật
> 2. Sau Save và reload, Fixed Asset ID đã nhập có phải được giữ nguyên trong danh sách và Device Details không? có chứ

With Require Fixed Asset ID Off, the field is optional; when a value is entered and the other required fields are complete, Next/Save is enabled and the exact entered value persists after Save and reload in the list and Device Details. This applies to all device types and the five known entry points: Manage, Site, Subsite, Team and Project.

Revised 58 cases: TC-DEVSET-933–940, 942, 944–992. IDs and existing execution observations are preserved. Cases 941 and 943 were not changed and retain their prior execution results. Edit cases additionally instruct inspection of the Devices list after reload. No UI tests were run in this revision.

Q-R45-01 (type-specific edit routes, field availability and preparation) and Q-R45-02 (Camera stream routes and safe inputs) remain open. Their Need Verification and setup-pending status remains; confirmed expectations do not prove route availability or completed execution.

The inherited baseline has execution verdicts in 941 and 943. The authoring validator reports 37/39: C27 and C38 flag those existing verdicts. Preserving real execution evidence takes precedence over changing them to Not Run. The validator is structural and does not verify product behavior.
