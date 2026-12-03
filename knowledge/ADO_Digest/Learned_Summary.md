# Tong hop nhung gi Claude da hoc tu F:\360Plus_QA_Knowledge (2026-10-29)

Do tin cay: doc cau truc, Master Index, report thuc thi, cac module Broadcast/Security, bug audit; thong ke tu script. Khong test lai bang UI (ngoai nhung muc ghi "da test").

## 1. Kho nay la gi
Tri thuc trich tu ADO bang agent (Codex), 55 batch tu 28 den 29/10/2026 (dong bo moi ngay). 1344 dossier luc 17:12 (118 Story, 438 Task, 783 Bug, 5 Feature; luc doc dau la 881 o batch 036, kho tang them moi ngay), 444 rule ID duy nhat (Master Index ghi 466, cach dem khac), 90 workflow trong digest, 382 gap. Moi rule co ID, dieu kien, ket qua mong doi, han che, nguon ADO. "Not documented" = nguon khong noi; "Needs clarification" = nguon mau thuan. Cho den nay kho khong chua ket qua test UI.

## 2. Nhung dieu cu the ve Broadcast / Reach (da doi chieu voi session)
- Reach can CA license moi truong (Portal > Global Settings > Licensing) VA workspace add-on bat (161508, 161507). License het han: an Broadcast Events (162963); su kien da len lich van co the gui sau khi het han la bug da bao (163398).
- List: tim theo Title, trang thai Draft/Scheduled/Active/Completed/Canceled, mac dinh Today + All; Title/Category/Priority/Channels phan anh ban cap nhat da gui moi nhat; Sent Date va Sent By la cua hoat dong gan nhat; cot Need Help rong (khong phai 0) voi Questionnaire (161039).
- Tao event: bat buoc Title, Message, Category, Priority; Subtitle va 1 PDF tuy chon; tat ca kenh tat thi "Enable at least one delivery channel." va khoa Next/Back (161040, 161448 xac nhan). Template ghi de gia tri (161040). Template Questionnaire/Standard/None, cau hoi Short text/Single/Multi, required, display rule (161010/161244). Xung dot nguon: Subtitle bat buoc o template nhung tuy chon o event.
- Activity API: User token tra Alerts va Broadcast Events, Device token chi Broadcast Events (161866); route/schema/phan quyen chua co hop dong.
- 162344 (dem Completed o header khac so dong khi loc) Closed nhung o build 920 van tai hien (kho ghi nhan); da comment vao bug goc.
- Live Link, phan giai nguoi nhan dong luc luc gui, trung lap theo tung phuong thuc, "latest response" la nhung quy tac nguon neu ra.

## 3. Audit log Broadcast (phat hien quan trong nhat)
- Ngay 28/10 team tao 163466 (Username "mobile" thay vi email), 163467 (SMS: so dien thoai; copy tu 163466), 163468 (Questionnaire: Additional Information phai la `[Question] - [Answer] - [Comment]`), 163501 (Edit: Category/Priority phai la chu, khong phai categoryId/priorityId; Resolved). Cung cum: 163229 (response audit), 163389 (Create thieu title), 163230 (Edit thieu truong that), 163231 (Make a Copy 2 Create), 163198, 163042, 163200: da Closed (Verified) theo ADO ngay 28/10.
- Y nghia: phan "Username = mobile" va "comment thieu" toi tung thay tren build 942 trung voi 163466/163467/163468; bug 163388 toi tao khong con truy cap duoc (ADO tra 404) con 163389 da Closed (Verified). Bai hoc: tim trung phai chay LAI ngay truoc khi tao va sau nua (state doi nhanh); xem CS-016.
- Spec ve Username: email -> email tra loi, SMS -> so tra loi. Cac truong anonymous actor/session/format khac "chua dac ta" (Batch 034). Nghia la Session ID "N/A - Email link submission" tu file mau cua user la nguon USER-PROVIDED, chua co trong ADO.

## 4. Mau loi lap lai (758 ban ghi, dem theo tu khoa, trung lap)
tren 758 ban ghi o lan doc dau (nay 783): Dashboard/widget 186, Map/device/collect 122, Broadcast/Reach 74, Date/time/timezone 55, Filter/dem/badge 53, Template 58, Export/header 63, Icon/label/tooltip 51, Activity/push/SMS/email 36, Permissions 32, Responsive 23, Audit 22, List khong refresh 19, i18n 7. Chi tiet va cach quet: `knowledge\Defect_Patterns.md`.

## 5. Dieu toi se lam khac tu gio
1. Truoc khi ket luan "loi", tra rule trong `Rules_08` va gap trong `Gaps_Index.md` (grep ID/keyword).
2. Truoc khi tao bug: tim trung ngay luc tao (ADO + Bugs_Index) va kiem lai state cac bug cung cum (audit: 163466/7/8, 163501).
3. Dung lich su bug de chon vung regression (Risk_Based_Regression_Broadcast.md), khong chi test theo story.
4. Coi kho la tham khao, khong dung lam bang chung PASS/FAIL; cite ADO ID.
5. Khi phat hien build/state doi: doc lai ADO truoc khi viet bao cao.

## Update log
- 2026-10-29: tao digest tu batch 055; them co che dong bo tang dan (kb_sync.ps1, Changelog, watchlist, skill qa-kb-review). Phat hien: nguon tang tu batch 036 len 055 trong luc doc; audit bugs 163466/7/8, 163501 ton tai; 163229 va 163389 Closed; 163388 khong truy cap duoc (CS-016). Bo sung doc rule tu markdown de khong bo sot khi batch moi chi ghi md.
- 2026-11-03 (batch 134, delta): totals rules 703 (+108), bug records 2239 (+443), gaps 735 (+67), dossiers 3225. Watchlist: all Broadcast/audit/export items Closed (163229, 163326, 163389, 163466-8, 163501, 163230, 163231, 162344, 163340, 163341, 163355, 163174) except 163339 New (re-read live; was TF401232 on 10-30). State changes outside Broadcast: 163499, 163502, 163521, 163522 Closed; 163523 (Operational Log creator column) Active -> Resolved: retest when the build has it. New Active bugs seen: 163534, 163537, 163538 (dashboard), 163540, 163563-5, 163576, 163578.
  Changed by us: ado_watchlist.txt (163543 was glued to the previous line and not tracked), Broadcast_Event_UI_Notes (163229/163326 now Closed per digest, retest), Open_BA_Questions BA-49. No live ADO read this time (browser tools were not available): live re-read of the watchlist is still due.

- 2026-11-08 (batch 161, delta; also closes the unreviewed batch 136 entry): totals rules 547 (+99 vs the 136 baseline, per-sync delta +512 new/changed), bug records 2724 (+474), gaps 817 (+80), dossiers 3859 (+618 new/updated); inventory 91,728 items. Watchlist: 0 state changes in this sync; 163339 still New, 163164 Resolved, 163543 (our apostrophe bug) New and now in the digest, PTT bugs 162298/162299/162302/162352 Resolved, 163530 and 162345 Active.
  New rule families seen: B006-EXPORT (Export Project Data wizard, 11 sections, ZIP + manifest.json), B002-REPORT (report_* discovery/run/retrieve, workspace Time Format on exports), B005-EXPORT, plus B075/B104-B113 modules. Source = Codex-synced digest only; no live ADO read this session (ADO MCP not available to Claude), so state claims are "as of digest".
  Changed by us: nothing in Coverage/Open_BA_Questions yet; follow-up before testing Export Project Data or Reports: kb_lookup the B006-EXPORT / B002-REPORT rules and add BA-nn only for gaps that affect planned tests.

- 2026-11-08 (batch 163, delta): first batch under the new README (newest ChangedDate, date-windowed query, metadata compare, no id filler): 25 items = 11 new + 14 refreshed; store 3,920 unique items (raw 169.64 MB). Totals rules 571 (+24), bug records 2755 (+31), gaps 823 (+6), dossiers 3895. One state change: 163474 (Ask ATLAS MCP, now Active). Batch 162 (run before the README fix) still contributed old-id filler dossiers 162036-162065.
  New Active bugs in modules we test: 163678 (Broadcast > Event Details > Event History > Unable to Export Data), 163657 (Activity Panel > Respond to Broadcast Detail stuck loading). Both added to ado_watchlist.txt; check them before any Broadcast History export or Activity retest and before filing similar candidates (duplicate search must still use live ADO). Digest quirk: kb_sync marks some blank states in the changelog; kb_lookup shows the real state.

- 2026-11-10 (batches 171-253; closes the unreviewed 170, 228 x2 and 253 entries): Claude took over the Codex sync (Chrome read-only REST): normal batches 229-231 (68 newest changed items; nothing else changed in 180 days) and BACKFILL 232-253 (550 items, ChangedDate down to late Apr 2026). Totals: rules 1515, bug records 4909, gaps 838, dossiers 6811. Watchlist: no state change (all Closed except 163339 New).
  Fixed build_ado_digest.ps1: rules from jsonl ("04_X") and markdown ("04_X.md") were split into two groups and the later overwrote Rules_04_X.md; the digest had 659 rules instead of 1515.
  Seen: many Route edit bugs (163706/732/733/734 Closed, 163739 Active) and DST/offset bugs (163697 Active, 163757 New export fixed UTC-6). Changed by us: Defect_Patterns (new Route edit row, Date/time ids), ado_watchlist (+163697, 163757, 163739). Gap X-GAP-184 (Stops report sort order) left in Gaps_Index (no planned test). Secrets: login/password pairs found in many ADO tickets; redacted in the source store.

- 2026-11-10 22:00 (batch 253, redaction-only sync): 1444 dossiers changed only by secret redaction in the source store (18,426 values in 3,628 files; login pairs, password values, link tokens). No content delta; reviewed.

- 2026-11-10 late (batches 254-309, full-tier BACKFILL complete): every item changed since 2024-11-10 is now in the store (12,236 processed / 91,802 inventory; the rest is metadata-only). Totals: rules 1515, bug records 8822 (+3913), gaps 838, dossiers 12236. Of the 3913 backfilled bugs only 65 are still New/Active (Maps and Collects 33, Other 15, Reports 5, Alerts 3, Devices 3, Dashboards 3, Security 2, Broadcast 1 = 143625); the rest are Closed/Resolved history (useful for Defect_Patterns sweeps, not requirements). No rules extracted for backfill. Changed by us: nothing in Coverage/Open_BA_Questions (no planned test affected); duplicate searches before filing now cover 8822 bug records in Bugs_Index.

- 2026-11-10 late (batches 310-319, BACKFILL of the older tier on request): 1000 legacy items changed 2024-09..2024-11 (838 Bug, 123 Task, 39 Story); bug records 9660 (+838). Reference history only; no rules. Reviewed.

- 2026-11-11 (batches 320-329, BACKFILL on request): 1000 more legacy items changed 2024-08..2024-09 (873 Bug, 122 Task, 5 Story); bug records 10533. Reference history only; no rules. Reviewed. Backfill handed to Codex via F:ðPlus_QA_Knowledge\Sync_State\Handoff_Backfill_310-329.md.

- 2026-11-13 (batches 368 and 382, closes the two UNREVIEWED entries): legacy backfill by Codex, 2826 more historical bug records (ids 103xxx-134xxx; Devices/Integrations, Maps, Other, Alerts/Rules, Interactive Dashboards, Reach, Roles, Reports). Totals bug records 16326, rules 1515, gaps 838, dossiers 21226. No rule or gap delta; Affected notes: none; no watchlist item changed state. 11 watchlist IDs (162298, 162299, 162302, 162352, 163164, 163530, 162345, 163543, 163678, 163657, 163474) are not in the digest, so their state must come from live ADO before use. Our notes changed: none. Reviewed.
- 2026-11-13 live check (11 watchlist IDs missing from the digest, read-only workitemsbatch): Resolved 162298, 162299, 162302, 162352 (PTT settings); Active 162345 (PTT new user), 163474 (Ask ATLAS MCP), 163657 (Activity Panel Respond detail loading); New 163543 (Create recipients); Closed 163164, 163530, 163678 (Event History export now Closed, retest on current build before relying on it). 163388 (cited in BA-05) does not exist or is unreadable. Updated: ado_watchlist (3 states).

- 2026-11-17 (batch 531, closes the UNREVIEWED entry): legacy backfill by Codex, 29,994 more dossiers (ids 100..134xxx, oldest tier), bug records 32,329 (+16,003; Other Features, Maps and Collects, Devices/Integrations, Navigation, Roles, Reports, Alerts, Dashboards; mostly Closed). Rules 1515 and gaps 838 unchanged, no bug changed state, watchlist 0 changed. The 57 "affected notes" are false positives: small numbers cited in notes (rule numbers such as 920/972, build numbers 1156/1158, counts) match ids of newly ingested ancient dossiers. Items_Index rebuilt: 51,420 items. Reference history only; no note edited. Not re-checked live: watchlist ids 163808, 163838, 163818 (still not in digest).

- 2026-11-30 review of batch 551: 3,600 historical dossiers changed; rules, bug records and gaps unchanged; watchlist has no changes and 14 IDs absent from the digest.
  SOURCE_CATALOG match 126622 is an article length, not an ADO reference; no module note change. The historical test case is not a requirement or runtime verification.
  No live ADO states checked; re-read relevant items before acting. Reviewed.

- 2026-12-03 review of batch 568 (Codex ran batches 552-568 on 2026-12-03, Claude ran kb_sync -Force): dossiers 55,274 (+399 new/changed), bug records 32,525 (+196), rules 1515 and gaps 838 unchanged. 57 "state changes" are mostly blank -> New (first state recorded), not real moves; real moves: 163697, 163739, 163609 Active -> Closed, 163544/163588/163619 Resolved -> Closed.
  Watchlist: 163543 New, 163657 New (Investigation Complete), 163474 New (Ask ATLAS MCP, changed 2026-12-03); Closed (Verified) 163697, 163739, 163808, 163838, 163818. Closed is not proof of a fix: re-read live ADO before retest or filing.
  Open_BA_Questions BA-28, BA-40, BA-41, BA-45 cite closed stories/tasks (163391, 163392, 162331, 162049); closing does not answer them, so they stay OPEN. No module note edited.
  Items_Index.tsv rebuilt (was 55,020 rows, ids up to 163757); the 21,226 count in rule ado-old-ticket-lookup and skill qa-ado-old-ticket-lookup was stale and now says about 55,000. Reviewed.
