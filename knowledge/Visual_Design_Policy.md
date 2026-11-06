# Visual comparison policy (Figma vs UI)

Source: USER-PROVIDED (PLUS-6317 instructions, 2026-11-02) + practice on task 162331. Applies to every Figma or mockup comparison. Complements qa-core "Layout/UI claims need a measured or full-scale check".

## Verdicts
- **FAIL** only for behaviour or usability: clipping, overlap, unreachable or invisible controls, responsive breakage, wrong state (hover/disabled/empty/loading/error), wrong data, or a difference written in the task AC.
- **DESIGN_CLARIFICATION** for text, spacing, size, default value, colour or layout differences when there is no approved Figma version, viewport/zoom/font baseline or tolerance. List them in the report for Design/BA; do not file bugs.
- **Not counted:** anti-aliasing and subpixel differences; colours that follow the user's theme colour (see ui-filter-chips); content length differences.
- **NOT TESTED** when no measured or full-scale check was made.

## How to report
- One line per difference: element, UI value (measured: px, rgb, label text), Figma value, classification.
- Name the Figma frame and say whether its version is approved. State browser, viewport and zoom.
- An item that also hurts usability (example: White swatch with no border, invisible on a white panel) stays DESIGN_CLARIFICATION but is marked "worth asking Design first".
- Behaviour found during a visual check (example: saved colour not highlighted) is reported separately as a candidate bug; file it only when the user asks.

## Example
Task 162331 vs Figma 162332: 7 differences classified, 0 bugs filed from pixel differences, 2 behaviour candidates kept separate. See `Routes_Map_Elements_UI_Notes.md`.
