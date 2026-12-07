# NAMCONV B10 reconciliation — 2026-12-07

**Disposition: PARTIAL — NOT RELEASED.** This is a local evidence/design reconciliation, not execution or a complete semantic review of every case. Source: [Spec Pack](../Naming_Convention_SpecPack.md), [Open Questions](NAMCONV_Open_Questions.md), [B09 workbook](Naming_Convention_Test_Cases_NAMCONV_B09_Partial.xlsx), [batch summary](../../../knowledge/session-state/NAMCONV_SUMMARY_20261207.md), and the dated P anchors in those sources. Evidence is historical (builds 1240–1251); no current UI, ADO, exports or product data were checked. QA-lead derivations under CLAR-041 are design expectations, not observations of every entry/type or case execution.

B10 copy is byte-identical to B09: SHA-256 `1F8BEB3879E036EF11178696898B57EC2B35430C5FA02F706DD2FEC9FE3EF510`. B09 structural validator: 39/39; 1,577 cases, 101 groups per B09 verified log; all execution Not Run. No workbook edits: this reconciliation found dependencies and mapping inconsistencies, but no sufficiently sourced small correction requiring a cell change. A byte-identical copy inherits the same package and structural result. Native Excel readability/clipping has not been verified.

## Question reconciliation

Case IDs below are TC-NAMCONV numbers. **Listed** means the Open Questions table; **referenced** means literal Q-ID found in a B09 case cell, including safety/branch notes, and does not alone prove that every assertion is blocked. Differences require case-by-case disposition; neither list is presumed complete.

### Q-013 — Câu báo trùng tên không thống nhất: New Tracker "Device Name is already in use.", New Camera và Move "The Device Name is already in use.", Route "The Name is already in use."; Device Details và New POI chỉ tô đỏ, không có câu (B23, B24, B29, B30). Chuẩn là gì?

- **Status/evidence:** OPEN; BA/Dev decision pending.
- **Affected cases:** listed (1): 062; referenced in B09 (14): 034–037, 040, 052–055, 062, 089–092.
- **Decision/action owner:** BA / Product + Dev: approve wording and placement.

### Q-018 — Sửa tên map element sang tên đang dùng khi Unique Map On: server trả 400 nhưng UI không báo và hiện như đã lưu (B47). Expected: chặn phía client và báo câu như Route ("The Name is already in use.")

- **Status/evidence:** KEPT-REQ; B47 observed, bug 164128 recorded. Manage P-20261204-18 and Project/Subsite P-20261205-07/12 observed same-type Geofence duplicate edits returning the original name after reload, with no visible error; network cause and intended feedback remain unverified.
- **Affected cases:** listed (1): 057; referenced in B09 (157): 057–060, 382, 386, 390, 394, 446, 450, 454, 458, 514, 558, 562, 566, 570, 574, 578, 582, 586, 590, 594, 598, 602, 606, 610, 614, 618, 622, 626, 630, 634, 638, 642, 646, 650, 654, 658, 662, 666, 670, 674, 678, 682, 685–748, 750, 754, 758, 762, 766, 770, 774, 778, 782, 786, 790, 794, 798, 802, 806, 810, 814, 818, 822, 826, 830, 834, 838, 842, 846, 850, 854, 858, 862, 866, 870, 874, 878, 882, 886, 890, 894, 898, 902, 906, 910, 914, 918, 922, 926, 930, 934, 938.
- **Decision/action owner:** BA / Product + Dev: confirm intended feedback; QA lead triage known bug.

### Q-019 — What error and form state are required when settings Save fails?

- **Status/evidence:** OPEN; no server-error probe in CRUD matrix.
- **Affected cases:** listed (1): 030; referenced in B09 (1): 030.
- **Decision/action owner:** BA / Dev: failure response and safe fault setup.

### Q-022 — What are the approved responsive and spacing baselines?

- **Status/evidence:** OPEN; no approved layout baseline in pack.
- **Affected cases:** listed (1): 066; referenced in B09 (1): 066.
- **Decision/action owner:** Product / Design: approve responsive and spacing baseline.

### Q-023 — Naming rules for Active and Archived records after archive Move

- **Status/evidence:** PARTIAL: P-ARCH12 observed one manually named Manage Smartphone Archive Move; original ID Active at destination and new ID Archived at source after reload. Expected naming and other modes remain OPEN.
- **Affected cases:** listed (290): 093–094, 207–210, 215–218, 223–226, 231–234, 239–242, 247–250, 255–258, 263–266, 271–274, 279–282, 287–290, 295–298, 981–1000, 1021–1040, 1061–1080, 1101–1120, 1141–1160, 1181–1200, 1221–1240, 1261–1280, 1301–1320, 1341–1360, 1381–1400, 1421–1440; referenced in B09 (370): 093–094, 207–210, 215–218, 223–226, 231–234, 239–242, 247–250, 255–258, 263–266, 271–274, 279–282, 287–290, 295–298, 961–1120, 1141–1160, 1181–1200, 1221–1240, 1261–1280, 1301–1320, 1341–1360, 1381–1400, 1421–1440.
- **Decision/action owner:** BA / Product: approve archive naming; QA lead: safe fixture and residue.

### Q-024 — Device name list and export fields and refresh timing

- **Status/evidence:** PARTIAL: P-20261205-02/05 observed Team Smartphone ID/name after Move and reload. Manage-list timing and actual export availability/schema remain OPEN.
- **Affected cases:** listed (4): 095–098; referenced in B09 (4): 095–098.
- **Decision/action owner:** BA / Product: export availability, schema and refresh; QA lead: download authorization.

### Q-025 — Smart Search and Map label refresh and old-name behavior

- **Status/evidence:** OPEN; no Naming Convention probe or approved baseline.
- **Affected cases:** listed (2): 099–100; referenced in B09 (2): 099–100.
- **Decision/action owner:** BA / Product: search and label refresh contract.

### Q-026 — Name snapshot versus current name on old alerts and reports

- **Status/evidence:** OPEN; no Naming Convention probe or approved baseline.
- **Affected cases:** listed (4): 101–104; referenced in B09 (4): 101–104.
- **Decision/action owner:** BA / Product: historical snapshot contract.

### Q-028 — Map Move availability by device type and naming behavior

- **Status/evidence:** PARTIAL CLAR-NAMCONV-040: On/Off uniqueness expected is accepted; entry availability, permissions, archive and actual execution remain OPEN.
- **Affected cases:** listed (204): 070–081, 235–266, 1121–1280; referenced in B09 (257): 070–081, 235–266, 1121–1280, 1449, 1461, 1472, 1483, 1494, 1499–1542, 1549, 1560, 1571, 1582.
- **Decision/action owner:** Product / Dev: supported entries and device types; QA lead: fixture/access.

### Q-029 — Dashboard Move naming and validation parity

- **Status/evidence:** PARTIAL: P-NAM-20261205-20/21 observed Dashboard Smartphone Move via Manage Device and a destination preview; P-23 observed direct widget Actions Menu > Move Device and another preview with Naming settings read. All cancelled without Save. Persistence, combinations and other types remain OPEN.
- **Affected cases:** listed (195): 082–084, 267–298, 1281–1440; referenced in B09 (248): 082–084, 267–298, 1281–1440, 1449, 1461, 1472, 1483, 1494, 1505, 1516, 1527, 1538, 1543–1586.
- **Decision/action owner:** Product / Dev: Dashboard parity and availability; QA lead: safe fixture.

### Q-030 — Device Name edit availability and persistence by Site/Subsite/Team/Project

- **Status/evidence:** PARTIAL: Smartphone entries observed Site P-20261205-17/18, Subsite P-14/15/16, Team P-01/03/04 and Project P-20261204-11. Unique Save/reload seen Site/Subsite/Team; Project entry only. Duplicate On observed Site/Subsite; other types, roles and variants remain OPEN.
- **Affected cases:** listed (72): 085–092, 139–202; referenced in B09 (64): 139–202.
- **Decision/action owner:** Product / Dev: entry/type support; QA lead: approved scoped fixtures.

### Q-031 — Map element Create and Edit availability by type and entry

- **Status/evidence:** PARTIAL; Manage menu P-MAP1 and Geofence Create/Edit at Manage, Project and Subsite P-20261204-06/07/08/18 and P-20261205-07/09–13; other type/entry combinations remain open, including Main Map Edit. P-20261205-19 exposed Main Map Edit mode toolbar only; item editor, popup and Control Panel remain open. Observations are scoped, not an approved availability baseline.
- **Affected cases:** listed (640): 301–940; referenced in B09 (456): 052–060, 301–387, 389–556, 749–940.
- **Decision/action owner:** Product / Dev: entry/type availability and applicability; QA lead: fixtures.

### Q-032 — Annotation editable name and uniqueness applicability

- **Status/evidence:** OPEN; no Naming Convention probe or approved baseline.
- **Affected cases:** listed (4): 941–944; referenced in B09 (4): 941–944.
- **Decision/action owner:** BA / Product: annotation naming and uniqueness.

### Q-033 — Map element list, search and map refresh and duplicate display

- **Status/evidence:** PARTIAL: P-NAM-20261204-21/22/23 and P-NAM-20261205-11 observed scoped Control Panel, Smart Search, Manage and Subsite list behavior; search scope, map labels, completeness and approved baseline remain OPEN.
- **Affected cases:** listed (10): 945–954; referenced in B09 (10): 945–954.
- **Decision/action owner:** BA / Product: expected search/list/map behavior and scope.

### Q-034 — Rules, Reports and Audit name and snapshot behavior

- **Status/evidence:** OPEN; no Naming Convention probe or approved baseline.
- **Affected cases:** listed (4): 955–958; referenced in B09 (4): 955–958.
- **Decision/action owner:** BA / Product: Rules/Reports/Audit snapshot and fields.

### Q-036 — Empty or unavailable Part value handling and separators

- **Status/evidence:** PARTIAL: P-NAM13-1 and P-NAM16 observed Target None preview without extra separator in Manage Smartphone no-archive Move; other missing values, persistence and BA intent remain OPEN.
- **Affected cases:** listed (5): 1445–1449; referenced in B09 (137): 1445–1449, 1455–1586.
- **Decision/action owner:** BA / Product: empty-part handling; QA lead: valid missing-value fixture.

### Q-037 — Bulk Move names with Rename On or Off

- **Status/evidence:** PARTIAL: Camera no-archive Rename On/Off and Smartphone no-archive Rename Off retained names; Smartphone Archive Rename On/Unique Off retained names. Other combinations, entry availability and BA intent remain OPEN.
- **Affected cases:** listed (2): 1441–1442; referenced in B09 (134): 1441–1442, 1455–1586.
- **Decision/action owner:** BA / Product: bulk naming; QA lead: safe bulk fixtures.

### Q-038 — Rename and uniqueness toggle interaction with generated or manual duplicate names

- **Status/evidence:** PARTIAL: P-NAM13-2/3 and P-NAM17/19 observe scoped Manage Smartphone no-archive duplicate behavior; reload, archive, entry availability and remaining combinations remain OPEN.
- **Affected cases:** listed (4): 1450–1453; referenced in B09 (137): 048, 1450–1453, 1455–1586.
- **Decision/action owner:** BA / Product + Dev: remaining toggle/collision rules; QA lead: fixtures.

### Q-039 — With Unique Device Names On, must name comparisons ignore letter case and trim surrounding whitespace?

- **Status/evidence:** OPEN for BA/Dev intent; B23 observed Tracker Create rejection on build 1240. CLAR-NAMCONV-039/040 covers general duplicate outcomes but does not explicitly specify normalization..
- **Affected cases:** listed (1): 039; referenced in B09 (1): 039.
- **Decision/action owner:** BA / Product + Dev: case and whitespace normalization.

## Additional reconciliation and release gates

- **BA and exports:** Q-024 and Q-034 need a written supported-format/schema and historical-name contract; the actual downloaded file was not inspected. Team list observations do not establish Manage refresh or an export schema. QA lead must authorize any future download and identify a safe fixture; use export verification only in an authorized later session.
- **Fresh defaults:** P-NAM-20261205-22 is a repeat unsaved v41 observation, not first-ever/factory proof. Unique Device On, Rename Off, Unique Map On and hidden Parts/preview are observations for that workspace only, not defaults for QA. Any default assertion requires an approved fresh item/workspace, a requirement-backed expected value and separate execution; do not transfer these settings to other workspaces.
- **Residue / restoration:** P-NAM20 camera 23331 deletion was submitted but Deleted status was not directly verified; resolve by owner-led ID/status review if feasible, without assuming deletion. P-NAM16 restoration and 143353 Deleted were subsequently reread in Open Questions; earlier interruption is historical. Soft-deleted/archive records, audit history and intentionally retained fixtures remain; QA lead owns an ID-by-ID inventory, retention/cleanup decision and any unknown view/map extent. No cleanup or settings change occurred in B10.
- **Dependencies:** Q-021/027/035 and nine role cases were excluded by the admin-only decision; no role verdict. IDs 105/106, 299/300, 959/960 and 1443/1444 are absent, consistent with that scope; do not silently restore them. Do not repeat Dashboard 8558 → Smartphone 144114 autocomplete without changed conditions. Q-001–012, 014–017 and 020 also remain subject to their own Open Questions dispositions; B10 did not close them.
- **Release remains blocked:** BA/Product/Dev decisions above; safe fixtures/access and authorized export where needed; reconcile stale Spec Pack summaries and Q-to-case lists with latest P evidence; resolve actual gaps and verify semantic dispositions, guards, requirements and each affected assertion. Recheck current About build and bug states before any later testing. Preserve Not Run until actual execution. Validate final package/IDs/groups, styles, filter/freeze and native Excel readability, including long Steps; reconcile smoke readiness separately from planned tags. Structural 39/39 is not evidence of coverage or correctness. Release requires explicit final review; B10 does not publish.

## Next action

BA/Product/Dev and QA lead decide the question and fixture/export bundle, then reconcile the divergent affected-case mappings and Spec Pack summaries before any authorized targeted probe or release review.
