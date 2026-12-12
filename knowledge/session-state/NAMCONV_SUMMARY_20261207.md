# NAMCONV summary (replaces reading NAMCONV_2026-12-07.md, 145 KB; read that only to look up one detail with grep)

Written 2026-12-07 by Claude. Source: NAMCONV_2026-12-07.md entries (Codex sessions 1-4).

## State
- Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ArchiveBranchGuard_Partial.xlsx, SHA-256 A809513EFE52E387A7ECCE8DAD514873766B9C108BC1FE6693B159D56D4360B6. 1577 cases, 101 groups, all Not Run, partial, NOT publishable. Validator was 39/39. Native Excel readability/clipping never checked.
- Done (guard pass applied): 052-060, 070-104 (Map/Device/Archive/Move branches), 203-298 cleanup + duplicate-cancel guards, Bulk uncertain-Save wording (24 cases). Not yet semantically dispositioned: see batches.
- Excluded: nine role cases, Q-021/027/035. Dashboard 8558 -> Smartphone 144114 probe: do not retry (two identical autocomplete failures) without changed conditions.
- No git (Claude commits). No UI tests, no ADO, no product/QA data changes. Authoring is not execution.

## Guard pattern (the fix Codex has been applying; apply the same, only where the case lacks it)
1. Before any settings change: confirm the subject/reference is case-owned from this run or a specifically approved existing one, and that settings/edit/restore are authorized; record ID, name, scope, restore plan. Unresolved -> stop BLOCKED before changes.
2. Branches that end early (unavailable entry Q-028/Q-029, no-Save, cancel, active-bug skip, disabled Save): close any open wizard without Save, reload, verify original subject ID/name/source scope/actual state, then restore settings. Uncertain or changed state -> stop unresolved, no record or settings changes.
3. Disabled Save is not automatically BLOCKED: classify by scenario (UI blocking vs unverified server rejection); Cancel-only cannot prove server rejection.
4. Enabled Save with uncertain completion: no retry, no assumed failure; record observed state, close safely, reload, inspect each selected ID and scope; unresolved -> stop.
5. Never change Expected, requirements or Q-refs unless a source justifies it. Keep archive/audit residue notes.
6. Edit only the intended Steps cells; verify by package comparison (all other XML/ZIP parts unchanged); validator 39/39; preserve styles/filter/freeze.

## Batch plan (do in order; one brief per batch in NAMCONV_batches/)
B01 TC-105-122 (105/106 may not exist: check) | B02 TC-123-202 Details unique toggle (80) | B03 TC-203-298 audit what is left + 95-104 downstream | B04 TC-1-64 + 66-69 + 301-310 sanity (early groups, one pass) | B05 TC-301-556 Map Create (256) | B06 TC-557-940 Map Edit (384) | B07 TC-941-958 + 961-1060 Rename | B08 TC-1061-1300 Rename | B09 TC-1301-1440 + 1441-1586 | B10 reconcile Spec Pack/evidence, Q-013/018/019/022-026/028-034/036-039, BA/export, defaults, residue, release gates.
Cases inside R3/R4/R5 groups are matrix variants of a few templates: read one case per template variant fully, write one script that fixes every matching variant, then verify counts. Do not read 100s of cases one by one.

## Progress log (append one line per finished batch: batch, new workbook name, SHA-256, validator result)
(none yet after this summary)
- B01 | Naming_Convention_Test_Cases_NAMCONV_B01_Partial.xlsx | SHA-256 BC609D1C60D0428BB53F9BC3E0D533022C9013451B598405DE841E3436442E90 | validator 39/39, 1577 cases, 101 groups; 105/106 absent, 107-122 Steps updated (16); other ZIP parts unchanged. Next action: B02 TC-123-202.
- B02 | Naming_Convention_Test_Cases_NAMCONV_B02_Partial.xlsx | SHA-256 08BE008D1078F16239788AAC94BF9795D551A19572377F2EEC80A3628039B6C2 | validator 39/39, 1577 cases, 101 groups; 123-202 Steps updated (80); other ZIP parts and cells unchanged. Next action: B03 TC-203-298 audit + 95-104 downstream.
- B03 | Naming_Convention_Test_Cases_NAMCONV_B03_Partial.xlsx | SHA-256 204B1FE84D1AA23ED6885777F3DBD2B2053A16AAE6BF2E2489229A488D1966C6 | validator 39/39, 1577 cases, 101 groups; 203-298 and 095-104 Steps updated (106), no-Save identity/state guards and downstream ownership/restore; other ZIP parts and cells unchanged. Next action: B04 TC-001-064, 066-069 and 301-310 sanity.
- B04 | INCOMPLETE: B03 source unchanged; Excel COM dump did not complete and Python is unavailable; no case edits or validation performed. Next action: inspect TC-001–069 using a working workbook reader, apply guards, then validate and compare package.
- B04 | Naming_Convention_Test_Cases_NAMCONV_B04_Partial.xlsx | SHA-256 B97025BF2F3F98793F11D0C6CDCFFFDD610C9F68586D37B1725F02983DA45DEF | validator 39/39, 1577 cases, 101 groups; TC-001-069 semantic pass, 45 Steps cells updated; other ZIP parts and cells unchanged. Next action: B05 TC-301-556 Map Create.
- B05 | Naming_Convention_Test_Cases_NAMCONV_B05_Partial.xlsx | SHA-256 8C22AADAF143E20F38A8C536330138A7CC55C28E66A88513A151B7EF7F930C21 | validator 39/39, 1577 cases, 101 groups; TC-301-556 Steps updated (256), matrix and special templates guarded; other ZIP parts and cells unchanged. Next action: B06 TC-557-940 Map Edit.
- B06 | Naming_Convention_Test_Cases_NAMCONV_B06_Partial.xlsx | SHA-256 DD13620193953A01C6E6DC97B49432B5115763B4F0B2FEA5D5D8C25B8A246392 | validator 39/39, 1577 cases, 101 groups; TC-557-944 Steps updated (388), Map Edit and annotation guards; other ZIP parts and cells unchanged. Next action: B07 TC-945-958 and 961-1060 Rename (941-944 completed in B06).
- B07 | Naming_Convention_Test_Cases_NAMCONV_B07_Partial.xlsx | SHA-256 C06F68BB3A550B0EC21D962106D5363718D0D36766D17BB1C7BEB9897ECB118C | validator 39/39, 1577 cases, 101 groups; TC-945-958 and 961-1060 Steps updated (114), downstream and Rename guards; other ZIP parts and cells unchanged. Next action: B08 TC-1061-1300 Rename.
- B08 | Naming_Convention_Test_Cases_NAMCONV_B08_Partial.xlsx | SHA-256 1416F76F95AEA906073037DC0FBF4EF8B429C646A32D608D1513C7FA16473B18 | validator 39/39, 1577 cases, 101 groups; TC-1061-1300 Steps updated (240), Rename guards; other ZIP parts and cells unchanged. Next action: B09 TC-1301-1440 and 1441-1586.
- B09 | Naming_Convention_Test_Cases_NAMCONV_B09_Partial.xlsx | SHA-256 1F8BEB3879E036EF11178696898B57EC2B35430C5FA02F706DD2FEC9FE3EF510 | validator 39/39, 1577 cases, 101 groups; TC-1301-1440 and 1441-1586 Steps updated (284; 1443/1444 absent), Rename, Bulk Move, edge-value and uniqueness guards; other ZIP parts and cells unchanged. Next action: B10 reconcile Spec Pack/evidence, open questions, BA/export, defaults, residue and release gates.
- B10 | Naming_Convention_Test_Cases_NAMCONV_B10_Partial.xlsx | SHA-256 1F8BEB3879E036EF11178696898B57EC2B35430C5FA02F706DD2FEC9FE3EF510 | identical to B09; validator 39/39 inherited, 1577 cases, 101 groups; 19 questions reconciled in NAMCONV_B10_Reconciliation_20261207.md; no workbook edits, not released. Next action: BA/Product/Dev and QA lead decide open questions, fixtures/export, then reconcile case mappings and release gates.

- B11 | Answer impact analysis and Open Questions updated; 10 answers assessed as PARTIAL, 9 specified unanswered questions unchanged; B09 workbook unchanged, all cases Not Run; follow-ups recorded in NAMCONV_B11_Answer_Impact_20261208.md.

## Probe log (2026-12-08, Codex probes for high-priority Q; one line per probe batch: id, report file, Qs, result)
- P05 | Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Probe_P05_20261208.md | Q-018/028/029/030/036/037/038 | INCOMPLETE: Dashboard Smartphone Move previews; Q-030 Smartphone four scopes and Tracker Team settable; Geofence duplicate attempted twice with original reread; Route creation cancelled; remaining matrix and combinations NOT PROBED; see checkpoint.
- P01 | Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Probe_P01_20261208.md | Q-028/029/030/031 | INCOMPLETE: browser access host unavailable; build and all UI observations not verified.

- B12 | INCOMPLETE: B09 unchanged; Node template cannot import jszip because Workspace/namconv_dec07_artifact/node_modules points to an unavailable CodexPrimaryRuntime version. No B12 workbook, validator or Change List created; all 10 answers remain PARTIAL. Draft b12_edit.mjs is incomplete and must not be run as a finished batch. Next: restore a working Node dependency path, review each B11 proposal and Vu answer, then complete scoped edits and verification.

- B12 | INCOMPLETE (review resumed): B11 and Vu answers reviewed; all ten Q remain PARTIAL. Existing draft script in Workspace/namconv_b12 does not cover all proposed templates and needs a case-by-case scope and Steps/Expected consistency review; it was not run. B09 remains unchanged; no B12 workbook or 39/39 verification completed. Next: inspect representative cases per template, implement only supported assertions, retain unresolved Q labels, record SKIPPED with reasons, and validate package and workbook.


