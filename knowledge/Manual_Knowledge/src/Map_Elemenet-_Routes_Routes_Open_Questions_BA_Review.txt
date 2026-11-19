# 360 Plus – Routes: Open Questions for BA Review

> **Status:** Pending BA/Spec Owner confirmation. Questions are design/requirements clarifications, **not confirmed product defects**.

| Field | Value |
|---|---|
| Spec Pack | `Routes_SpecPack.md` |
| Related test suite | `360Plus_Routes_Test_Cases_V3_5.xlsx` (`Test Cases`) |
| Source build | 5.0.0.1104 / 5.0.0.1105; older evidence on 5.0.0.1019 |
| Spec Pack status | DRAFT v3 (needs review) |
| Review date | 2026-11-17 |
| Questions | **13 unresolved questions** |
| Note | No route tests were executed as part of authoring this document |

## Quick index

| ID | Area | Affected case IDs | Status |
|---|---|---|---|
| Q-001 | Access / authorization | `TC-ROUTE-059`, `TC-ROUTE-060` | Open |
| Q-002 | Map-selected Follow streets / UX confirmation | `TC-ROUTE-072`, `TC-ROUTE-073`, `TC-ROUTE-074` | Open |
| Q-003 | Follow streets / pre-save preview | `TC-ROUTE-034` | Open |
| Q-004 | Line Color / Bright Yellow RGB | `TC-ROUTE-054` | Open |
| Q-005 | Design baseline / labels and defaults | `TC-ROUTE-058` | Open |
| Q-006 | Manual route / geometry editing | `TC-ROUTE-040` | Open |
| Q-007 | Create / post-save feedback | `TC-ROUTE-066` | Open |
| Q-008 | Follow streets / destination minimum | `TC-ROUTE-032` | Open |
| Q-009 | Share / safety authorization | `TC-ROUTE-082` | Open |
| Q-010 | Import KML & Export / contract | No active case (coverage excluded) | Open |
| Q-011 | Main map / saved line style | `TC-ROUTE-079` | Open |
| Q-012 | Route Name / validation boundaries | No active case (coverage excluded) | Open |
| Q-013 | Address autocomplete / focus lost | `TC-ROUTE-035` | Open |

## Questions and source evidence

### Q-001 — Access / authorization

**Question for BA:** Clarify which users/roles can view a route assigned to a site/subsite/project, whether Access is mandatory, and whether Move/Share changes visibility.

**Current evidence:** The Access step presents a searchable tree and enables **Create** after one child selection on build 5.0.0.1105. The specification does not define visibility, assignment propagation, or the permission matrix.

**Source anchors:** `U24; B9; R14; L5; source Q1` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-059`, `TC-ROUTE-060`

**Coverage IDs:** None with active case; **Not covered:** `COV-089`, `COV-090`, `COV-093`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-002 — Map-selected Follow streets / UX confirmation

**Question for BA:** Confirm whether this is the approved UX for R3 and whether the same workflow must support end-to-end creation/saving.

**Current evidence:** On build 5.0.0.1105, the user could right-click the main map, choose **Create Map Element > Route**, and use **Add first destination** and **Add next destination**.

**Source anchors:** `R3; U30; B24; source Q2` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-072`, `TC-ROUTE-073`, `TC-ROUTE-074`

**Coverage IDs:** `COV-072`, `COV-073`, `COV-074`; **Not covered:** `COV-100`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-003 — Follow streets / pre-save preview

**Question for BA:** Specify whether zoom and route line are required before Create, and at what point.

**Current evidence:** On builds 5.0.0.1104/1105, selecting two addresses enabled **Next**, but the creation map showed a single marker without auto-zoom or a road-following line; the street-following line appeared after Create on Overview.

**Source anchors:** `R5; R9; B8; B21; source Q3` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-034`

**Coverage IDs:** `COV-034`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-004 — Line Color / Bright Yellow RGB

**Question for BA:** Confirm the approved swatch and saved-stroke RGB values.

**Current evidence:** The historical 1019 note says Bright Yellow RGB(255,255,0), while the 1104 swatch reads RGB(234,179,8). The saved stroke was not compared.

**Source anchors:** `R11; U21; L4; source Q4` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-054`

**Coverage IDs:** `COV-054`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-005 — Design baseline / labels and defaults

**Question for BA:** Approve the expected label, placeholder, thickness and initial color separately, or attach the approved design baseline.

**Current evidence:** Figma is referenced but not attached. Its notes describe **Detail**, **Choose destination**, default **3 px**, initial dark swatch; build 1104 shows **Details**, **Enter location or destination**, **5 px**, initial Blue.

**Source anchors:** `U13; U18; U20; U21; Section 5; source Q5` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-058`

**Coverage IDs:** `COV-058`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-006 — Manual route / geometry editing

**Question for BA:** Identify the supported entry point/controls, when edits are permitted, and observable save/cancel outcomes for point/path changes.

**Current evidence:** R6/R7 require point move/delete and path customization; the scan only confirmed drawing and toolbar labels. The creation-map edit tool reported **No map elements to edit**; point-edit operations were not exercised.

**Source anchors:** `R6; R7; U10; U12; B15; source Q6` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-040`

**Coverage IDs:** `COV-040`; **Not covered:** `COV-086`, `COV-087`, `COV-088`, `COV-103`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-007 — Create / post-save feedback

**Question for BA:** Confirm required redirect/destination and whether a success notification is expected.

**Current evidence:** After Create on 1105, the panel closed and the user remained on the add map, without an observed toast or list redirect. The route was available in Map Elements.

**Source anchors:** `B13; Section 2026-11-10 update; source Q7` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-066`

**Coverage IDs:** `COV-066`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-008 — Follow streets / destination minimum

**Question for BA:** Confirm minimum completed destination count and Next state with exactly one completed row.

**Current evidence:** The older 1019 rule says two destinations are required. Build 1104 observed Next enabled with two destinations, but the one-completed-destination state was not conclusively re-verified.

**Source anchors:** `R4; L1; B5; B7` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-032`

**Coverage IDs:** `COV-032`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-009 — Share / safety authorization

**Question for BA:** Provide one approved QA recipient label, the environment, pre-send effective-recipient verification, and intended visibility/notification outcome; otherwise delivery stays Not covered.

**Current evidence:** The **Share Map Elements** dialog and disabled Share state before selection were observed, but no single QA recipient/environment or dispatch outcome was approved.

**Source anchors:** `U29; spec QA knowledge / no approved share recipient` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-082`

**Coverage IDs:** `COV-082`; **Not covered:** `COV-090`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-010 — Import KML & Export / contract

**Question for BA:** Specify accepted KML content, validation/failure behavior, Export selection scope, file format and expected exported fields.

**Current evidence:** Only the **Import KML** and **Export** menu entries were observed; no actual input/output file contract was supplied.

**Source anchors:** `U3` — `Routes_SpecPack.md`.

**Related test cases:** None; scenario is not yet covered by an active case.

**Coverage IDs:** None with active case; **Not covered:** `COV-091`, `COV-092`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-011 — Main map / saved line style

**Question for BA:** Confirm that the saved line style must be preserved on the main map, and whether any view-specific exception applies.

**Current evidence:** Create and Overview on build 1105 displayed Dash Dot; the main-map view was not rechecked. Build 1019 had a candidate observation that the main map rendered solid regardless of saved style.

**Source anchors:** `R8; B18; Section 7 historical candidate` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-079`

**Coverage IDs:** `COV-079`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-012 — Route Name / validation boundaries

**Question for BA:** Specify maximum length (if any), permitted/forbidden characters, duplicate-name handling, and corresponding errors.

**Current evidence:** Name required is supported and shows **Name is required.** on empty input; the Name field has no maxlength attribute in the scan. No maximum, prohibited-character or duplicate-name rule is supplied.

**Source anchors:** `U14; B20; Section 8 coverage checklist` — `Routes_SpecPack.md`.

**Related test cases:** None; scenario is not yet covered by an active case.

**Coverage IDs:** None with active case; **Not covered:** `COV-099`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

### Q-013 — Address autocomplete / focus lost

**Question for BA:** Clarify whether the spinner should resolve on blur, the suggestion list should recover without retyping, and the expected handling of pending requests.

**Current evidence:** Build 1105 observed address suggestions after roughly 2–4 seconds; clicking outside before results appeared could leave a spinner until text was retyped.

**Source anchors:** `B23; R2` — `Routes_SpecPack.md`.

**Related test cases:** `TC-ROUTE-035`

**Coverage IDs:** `COV-035`.

**BA answer:** _Pending_

**Approved by / date / target build:** _Pending_

## Instructions for replying

Reply using the **same Q IDs** so only affected test cases can be revised without renumbering. For example:

```text
Q-003: <approved expected preview behavior>
Q-005: <approved labels and defaults>
Q-009: <approved recipient and QA environment, or explicitly keep sharing out of scope>
```

After BA confirmation, revise only the affected cases; leave the other case IDs unchanged. Keep any unresolved outcome as `NEEDS CLARIFICATION: Q-###`.

### Evidence limitations

- The referenced Figma screens/ADO links were not separately inspected; this review uses the text and observation statements in the attached Spec Pack only.
- The historical 1019 observations are not confirmed behavior on the 1104/1105 builds.
- Share/notification delivery is not approved by this document; no real recipient or account has been designated.

## Round 2 answers (Claude, 2026-11-17, build 5.0.0.1160) — CLAR-ROUTE-001: observed behaviour used as Expected Result

| ID | Status | Answer / reason | Cases |
|---|---|---|---|
| Q-001 | OPEN | Visibility per role needs a second account with another role; not probed. | 059, 060 |
| Q-002 | ANSWERED-OBS | Right-click > Create Map Element > Route works (1105); cases already observation-based. | 072-074 |
| Q-003 | KEPT-REQ | No pre-save preview on 1104-1152 while R9 requires it; case keeps NEED VERIFICATION. | 034 |
| Q-004 | ANSWERED-OBS | "Yellow" rgb(234,179,8), "Brown" rgb(122,64,11); no "Bright Yellow". | 054 |
| Q-005 | ANSWERED-OBS | Details/Route/Access, placeholder "Enter location or destination", 4px, Blue rgb(5,126,255), 0%. | 058 |
| Q-006 | KEPT-REQ (partly) | Delete via row trash works; move/add after finish not possible (R6). | 040 |
| Q-007 | ANSWERED-OBS | Stays on add map, no toast, route listed. | 066 |
| Q-008 | ANSWERED-OBS | 1 destination: Next disabled; 2: enabled. | 032 |
| Q-009 | OPEN | Share needs an approved recipient and explicit send approval. | 082 |
| Q-010 | OPEN | Menu observed (Import KML; Export CSV, Excel, JSON, XML, KML on 1152); file contract needs download/import approval. | none |
| Q-011 | ANSWERED-OBS | Saved style shown on Overview and main map. | 079 |
| Q-012 | OPEN (defect candidate) | 284-char name with special characters: POST 400 and no UI message (1152); 33 chars OK. No active case; suggest adding a case when the limit is known. | none |
| Q-013 | ANSWERED-OBS | No stuck spinner on 1152; suggestions return on refocus. | 035 |
