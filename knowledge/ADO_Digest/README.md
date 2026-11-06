# ADO digest (chat loc tu F:\360Plus_QA_Knowledge, 2026-10-29)

Nguon: kho tri thuc ADO dong bo hang ngay boi Codex (luc ket noi: Batch 055, 29/10/2026 17:12 Asia/Saigon): 1344 work item, 444 rule ID duy nhat, 90 workflow, 783 ban ghi bug/lich su, 382 gap. KHONG co test nao duoc chay; Closed/Resolved khong chung minh da fix. Tri thuc tham khao: requirement viet tay/AC > comment ADO > hanh vi build; luon doc lai state ADO.

Tao lai: `powershell -NoProfile -ExecutionPolicy Bypass -File F:\Claude\knowledge\tools\build_ado_digest.ps1` (doc kho nguon, ghi de thu muc nay). Tra theo ID: `knowledge\tools\kb_lookup.ps1 <id>`.

| File | Dung de | Cach doc |
|---|---|---|
| Rules_01..09_*.md | Quy tac nghiep vu theo module: `ID (ADO nguon) Dieu kien -> Ket qua mong doi [Han che]` | Mo DUNG module can; grep ID/tu khoa |
| Workflows_Index.md | Ten workflow da duoc tai lieu hoa theo module | Doc khi lap ke hoach test luong |
| Bugs_Index.md (72 KB) | `ADO id | state | phan loai | trieu chung` cho 783 ban ghi | Chi grep (khong doc ca file) |
| Gaps_Index.md (108 KB) | 382 cau hoi chua giai quyet (nguon mau thuan, "Needs clarification") | Chi grep; truoc khi ket luan loi, tim gap lien quan |
| Learned_Summary.md | Tong hop nhung gi da hoc (Claude viet) | Doc dau tien |

Han che da biet: inventory chi theo WIQL tu khoa (GAP-01); metadata 163339 va ID 141480 thieu; mot so van ban nguon mat dau cach ("Createaudits forBroadcast..."), da giu nguyen; state trong kho co the cu (vi du 163229 va 163389 la Closed trong kho, kiem tra lai tren ADO).

## Cap nhat hang ngay (Codex ghi vao kho; agent doc phan moi)
1. `preflight.ps1` (dau phien) goi `tools\kb_sync.ps1 -Check`; neu nguon doi: chay `kb_sync.ps1` -> chay lai `build_ado_digest.ps1`, so voi digest cu va them muc `(UNREVIEWED)` len dau `Changelog.md` (watchlist `knowledge\ado_watchlist.txt`, bug doi state, bug/rule/gap moi, dossier moi).
2. Skill `qa-kb-review`: doc muc moi nhat, cap nhat Open_BA_Questions, Coverage, Defect_Patterns, Learned_Summary ("Update log"), roi `kb_sync.ps1 -MarkReviewed`.
3. Tuy chon (user quyet): Task Scheduler chay `powershell -NoProfile -ExecutionPolicy Bypass -File F:\Claude\knowledge\tools\kb_sync.ps1 -Quiet` hang ngay sau gio Codex chay; script bo qua neu nguon vua duoc ghi < 3 phut. Hook SessionStart cua Claude Code co the chay preflight tu dong (can sua settings.json - hoi user).
4. Kiem tra: `kb_sync.ps1 -Check` (thoat 0 = khong doi, 10 = da doi, 3 = nguon dang duoc ghi).
