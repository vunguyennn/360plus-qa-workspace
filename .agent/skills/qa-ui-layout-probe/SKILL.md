---
name: qa-ui-layout-probe
description: Measured UI/layout check of a 360 Plus dialog, form, panel or page - getBoundingClientRect insets, comparison with a sibling dialog, full-scale screenshot, responsive breakpoints (including phone width via a same-origin frame when the window cannot be resized), Figma/mockup comparison with the FAIL vs DESIGN_CLARIFICATION policy. Use for "kiểm tra layout/alignment/spacing", "UI/UX group", "responsive / mobile layout", "so với Figma", "button không thẳng hàng", or whenever a case lists UI/UX coverage. Unmeasured = NOT TESTED.
---

# QA UI Layout Probe

Origin: CS-004 (PLUS-5791 Rename: 17 PASS reported from DOM state, a 24 px offset missed, bug 163228), `knowledge\Responsive_Breakpoints.md`, `knowledge\Visual_Design_Policy.md`, TC-DLA pack 2N/2O (phone-width probe). Rules: `qa-core` (layout needs measurement), `ui-filter-chips`, `browser-execution`.

1. **Scope** - list each dialog/step/panel/page state to check (open, error, empty, loading, disabled, long text). One row per state in the report: `Layout measured: Y/N`. A state not measured is NOT TESTED, never implied covered.
2. **Baseline** - read build (Avatar > About), `innerWidth x innerHeight`, `devicePixelRatio`, browser zoom; record them. Open the item fresh (rule `default-values-fresh-item` for any default state).
3. **Full-scale proof** - screenshot of the element at full scale or zoomed (not the 0.6 overview; it hid a 24 px offset). Overview screenshots are for navigation only.
4. **Measure** with one `javascript_tool` call that returns numbers only (output containing `=`, `?`, `&` or URLs is blocked: return plain `name:left:right:top:width` strings, slice to ~800 chars):
   - dialog box, title, each input/field, footer actions row, the last button's right edge;
   - insets: field left edge vs dialog left, field right edge vs Save right edge, title left vs field left; same for top/bottom and between buttons;
   - overflow: `scrollWidth <= clientWidth` of the dialog/page, clipped text (`scrollWidth > clientWidth` on a text element), z-order/overlap by `elementFromPoint` at the corners of the element.
   Use `getBoundingClientRect` on elements found by `data-testid` or `find` refs, not by guessing coordinates.
5. **Sibling comparison** - open at least one same-type dialog (e.g. New Note vs Rename; another Broadcast step) and measure the same insets. The established product pattern decides what is a deviation; a difference between siblings is the finding (CS-004: 48 px vs 24 px).
6. **Responsive** - boundaries from `Responsive_Breakpoints.md` (599/600, 959/960, 1279/1280, 1439/1440, 1599/1600). Use `resize_window`, then read `innerWidth` before judging. At each width: nav overlay vs persistent, content not shifted (`left` of the content before/after opening the nav), `document.documentElement.scrollWidth <= innerWidth`, dialogs fit (no clipped button). Screenshot before clicking after a resize (a button can move, e.g. Broadcast Review Next). Restore the original window size at the end.
   - **Window cannot be resized** (`innerWidth` unchanged after `resize_window`, seen in 2N): load the same page in a same-origin iframe of the target width (e.g. 430 px, inner 427 px) over the signed-in page so the app's own responsive layout applies; read the frame's `innerWidth`, probe inside it, remove the frame afterwards. Say in the report that this is an emulation: native app, real touch, dark mode are NOT TESTED.
7. **Figma/mockup comparison** (when a frame is named) - `Figma_Mockup_Index.md`; policy `Visual_Design_Policy.md`: FAIL only for behaviour/usability (clipping, overlap, unreachable control, responsive breakage, wrong state, wrong data, written AC); text, spacing, size, colour, default differences without an approved frame/baseline are **DESIGN_CLARIFICATION** (listed, no bug). Colours that follow the user's theme colour are not a difference (`ui-filter-chips`). One line per difference: element, UI value in px/rgb/text, Figma value, class; name the frame and whether it is approved.
8. **Classify and report** - per state: measured values, sibling values, verdict (PASS / FAIL / DESIGN_CLARIFICATION / NOT TESTED), evidence file (full-scale, annotated copy if it goes to ADO). Behaviour found during a visual check goes in a separate "candidate bugs" list; file only when the user asks (`qa-azure-bug-filing`, Environment line with viewport and zoom).
9. **Close** - nothing changed (or restored), window size restored, frame removed, report saved under `Reports\`, quote counts from the saved report only, commit and push.

Never call a layout PASS from DOM labels or disabled state alone. Never file a bug from a pixel difference without a written rule or a usability impact.
