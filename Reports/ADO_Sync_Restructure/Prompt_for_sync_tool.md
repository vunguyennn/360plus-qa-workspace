## Lần đầu (dựng danh sách toàn bộ ID, không tải chi tiết)
Using the azure-devops MCP server (read-only), build F:\360Plus_QA_Knowledge\Sync_State\project_inventory.jsonl as described in README_Resume.md section FULL COVERAGE (ids and metadata only, no details or comments). Report the total count by work item type and by created year.

## Mỗi lần chạy (đổi N nếu muốn nhanh hơn, ví dụ 50 hoặc 100)
Run the next ADO sync batch with the azure-devops MCP server (read-only), batch size 25. Follow F:\360Plus_QA_Knowledge\Sync_State\README_Resume.md only (do not open other resume, history or spec files). Update in place, write no full copies. If the MCP server does not start or asks for sign-in, stop and tell me. At the end report: ids fetched, batch size, processed / total inventory, estimated runs left, total store size.
