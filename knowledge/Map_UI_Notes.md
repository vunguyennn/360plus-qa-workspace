# Map (Cesium 2D/3D, bookmarks, tree filter, annotations, RF, playback) — QA notes

Sources: suite `Test_Cases\TC_MAP-AUTO.md` (44 cases, 15 Critical, 24 tester notes), `ADO_Digest\Rules_04_Maps_and_Collects.md` (grep by ID), live ADO read 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Routes have their own note: `Routes_Map_Elements_UI_Notes.md`.

## Rules (SOURCE, rule id / ADO)
- **Sticky Note marker** (159435): Marker Icon single select below latitude, Marker Color below longitude; colours Red, Blue, Green, Amber, Black; icons alphabetical with numbers/# last.
- **Collects on the map** (11767, 11770, 11771, 163513): Collect pin sits at where the Collect started, not the latest device position; image thumbnail, video first frame with play overlay, audio graphic; an expanded cluster keeps per-marker thumbnails. Hover card shows device name, preview, address, lat/lon, size, type, length.
- **Tree filter** (163368, 45979): toggling Annotations or another tree item in fullscreen/split map must update selection, fire the API request and leave the filter responsive. Cameras without location are left out of the tree and List View.
- **Units** (60646): Accuracy and Altitude follow workspace imperial/metric (ft or m).
- **Default device marker** (163432): admin sets an overall default icon/colour plus rows per device type or type+model for new devices.
- **Overlap** (8410): overlapping markers/labels are separated with leader lines.
- **Signed-out user** (65208): the avatar stays on the device marker.

## Tester notes from the suite (unverified)
- RF cases (015, 022-025, 028-034) need an RF workspace or service: BLOCKED otherwise. 035 needs devices; 039 Go Invisible: restore Off; 007 layout: measured check; 001 and 042/043: OQ-01 / OQ-03.
- Cases skipped because of Active bugs when the suite was written: 002 (152758), 003 (152002, 152073, 152598, 151864, 152875, 152775, 152019, 151993), 004 (152140, 152087), 005 (151996), 010 (153007), 026 (153920, 153877, 153921). Those bugs are listed below; recheck state before skipping.

## Bug state, VERIFIED-ADO 2026-11-13 (keyword match, web only, Id above 150000)
- **Almost all are state New** (42 matched). 3D map family: 151759, 151861, 151864, 151914, 151993, 151996, 152002, 152019, 152073, 152087, 152140, 152598, 152681, 152758, 152771, 152775, 152875; RF: 153877, 153920, 150986, 155970, 159971; breadcrumbs: 155537, 155818, 155821; tree filter: 153007, 153937, 157068; playback: 157331; others: 153487, 155302, 155893, 158091, 159785, 161358, 156789 (translation).
- **Active**: 163831 (Map > Stream > Collect thumbnail appears black). **Resolved**: 163815 (Map > Route > Draw Manually > Edit Route), 163588 and 163778 (Collects List/Split view thumbnails, live collect).
- "New" for long-lived 3D bugs means untriaged, not fixed: still skip the exact scenarios, but retest if the user asks. Always re-search live before filing; this area has many near-duplicates.

## Pitfalls
- 3D vs 2D differ (context menu, bookmarks auto-move); record which mode every result used.
- Map claims about layout, overlay and breadcrumbs need a measured or full-scale check (CS-004).
- Do not leave synthetic bookmarks, annotations or sticky notes; prefix `AI_QA_TEST_` and delete your own.

## Design reference (Figma exports, saved 2026-11-13)
- Web Map UTP device popup: `Figma\Web_Map_UTP_Devices_PLUS-3535\` (154798). Map Element attach files: `Figma\Map_Element_Attach_Files_PLUS-4724\` (158154). Pen enhancements: `Figma\Pen_Enhanced_Features_PLUS-5829\` (161875, images local only). Routes: `Figma\Routes_PLUS-6013\`. ANZCTC icon set: not exportable (export disabled by the owner).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
