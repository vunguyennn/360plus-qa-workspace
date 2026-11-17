# Manage > Routes / Map Elements - UI notes (task 162331 PLUS-6015, build 5.0.0.1019, 2026-10-30)

Source: `Reports\Task_162331_Route_Create_Edit\Task_162331_acceptance.md` (VERIFIED on QA). Story 162329, BE task 162433, mockup task 162332 (Figma PLUS-6016). Requirements = task Description list (AC empty). Re-check the build and the dev note before reusing.

## Dev note (read first)
Map-based creation, manual drawing, add/move/delete points, path customization and preview were pending when tested. Mark those requirements NOT TESTED (never FAIL) until the dev says they are delivered.

## Flow (observed)
- Create: Details step (Name*, two cards "Follow streets" / "Draw manually" with text and image) -> Route step -> Create.
- Follow streets: Add Destination row with Places autocomplete; the address replaces the typed text. Add Destination is disabled until the last row is filled. Next is enabled only with 2 destinations.
- Destination list: drag handle, pin, input, trash, dotted connector. Deleting down to 1 row disables its trash and Next.
- Line style: 7 single-select buttons (Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer); saved and restored in Overview and Edit.
- Colours include Bright Yellow rgb 255,255,0 and Brown rgb 139,69,19. Thickness slider 1-20 px step 1; Transparency 0-100 % step 1; labels follow; both persist.
- Saved route appears in Manage > Map Elements (yellow icon); Overview editable with Cancel/Save; Edit Route form on the main map (Edit mode > click the route).
- After Create the panel closes and the page stays on the add map: no message, no redirect to the list.

## Known differences vs Figma (DESIGN_CLARIFICATION, not bugs; see Visual_Design_Policy.md)
Stepper "Details" vs "Detail"; no default empty destination row; placeholder "Enter location or destination" vs "Choose destination"; default 5 px vs 3 px; default colour Blue; White swatch has no border (20x20, border 0, invisible on white: usability, worth asking Design); no redirect after Create; "Transparency 100%" means opaque (wording). Pink info banner = theme colour, not counted.

## Candidate bugs (NOT filed; see Pending_QA_Items.md)
- Overview does not highlight the saved line colour (all swatches border 0) while Edit Route shows a ring.
- Main map draws a solid line whatever line style was saved.

## Automation pitfalls on these pages
- Map Elements search box keeps the previous text: clear it before typing, or the query doubles.
- Synthetic JS `.click()` on line-style buttons showed two highlighted buttons; real clicks are single-select. Verify with a real click before calling it a defect.
- Dragging a destination downward with the tool did not reorder; dragging upward did (tool limitation, not product).
- Right-click on the main map shows only the generic menu (Chat from Map, Create Map Element, New Bookmark, New Emitter Location...); no route action yet.

## Test data
AI_QA_TEST_ROUTE_FS_1030 (map element 29168, access 00 API - SV Subsite 1) left in QA; listed in `Workspace\Test_Data_Ledger.md`. Delete after the user reviews it.

## Design reference (Figma exports, saved 2026-11-13)
- Create/Edit Route screens (Step 1 Detail, Draw manually, Follow Streets, Edit Route, Access): `Figma\Routes_PLUS-6013\` (task 162332).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.

## Bug state, VERIFIED-ADO 2026-11-13 (live read)
- Story 162329 (PLUS-6013 Route Enhancements) is **Active**. Tasks 162331, 162332 (mockup) and 162433 (BE) are Closed.
- **Active:** 163808 (Route > Follow Streets > Edit Route: destination points issue). **Resolved (retest):** 163815 (Draw Manually > Edit Route: destination point disappears when dragged), 163761 (Security Role > Map Elements > Actions does not change to None automatically). **New:** 163566 (Edit Line Styles: line colour not applied).
- **Closed:** 163706, 163732, 163733, 163734, 163739 (Route edit family). Closed is not proof of a fix: retest first.
- Re-read states before testing or filing and search duplicates live.

## Knowledge delta 2026-11-17 (build 5.0.0.1160, OBSERVED; CLAR-ROUTE-001 lets the QA lead use it as expected, not BA-approved)
SOURCE: `Reports/SpecPacks/Routes_Open_Questions_Probe_2026-11-17.md` (rounds 1152 and 1160).
- NEW: New Route defaults: steps Details/Route/Access, Thickness 4px, Line Color "Blue" rgb(5,126,255), Transparency 0% (DIFFERS from 1104 5px and 1152 note rgb(37,85,228); SUPERSEDED 2026-11-17).
- NEW: palette names: Yellow (234,179,8), Light Yellow (253,224,71), Brown (122,64,11); no "Bright Yellow" (255,255,0) (DIFFERS from the 1019 note; SUPERSEDED 2026-11-17).
- NEW: Draw manually: points are deleted via row trash only; markers not draggable, no add after finish (R6 add/move deviation, kept as NEED VERIFICATION).
- NEW: saved line style shows on Overview after Save (no pre-save preview) and on the main map (1019 "solid on main map" not reproduced).
- CONFIRMS: Create keeps the add map, no toast (Q-007); 1 destination -> Next disabled (Q-008).
