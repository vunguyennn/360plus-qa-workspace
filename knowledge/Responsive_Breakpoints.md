# Responsive layout checks (from ADO 162729 / PLUS-6058 and CS-004)

Screen classes defined by the task: <600, 600-959, 960-1279, 1280-1439, 1440-1599, >=1600 px (width of the browser viewport).
- Below 1280 px: the main navigation is hidden by default and opens as an elevated overlay; dimming applies to the page without pushing or resizing content.
- At 1280 px and above: the main navigation is persistent and the selected secondary menu is pinned.
- A control opens the navigation in overlay mode (was a regression: legacy combined drawer returned below 1280 px).

How to test (needs measured proof, else NOT TESTED):
1. `resize_window` to each class boundary pair (e.g. 599/600, 959/960, 1279/1280, 1439/1440, 1599/1600), read `innerWidth` with JavaScript before judging.
2. At each width: nav overlay vs persistent, content not shifted (compare `getBoundingClientRect().left` of the page content before and after opening), no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`).
3. Dialog check: Broadcast Create dialog and Review step at 1280 and 1600; buttons align with content edges (CS-004).
4. Restore the original window size. Record viewport in evidence.
Only the Broadcast dialog behaves differently in this workspace at some heights (Review Next button moved); screenshot before clicking after a resize.
