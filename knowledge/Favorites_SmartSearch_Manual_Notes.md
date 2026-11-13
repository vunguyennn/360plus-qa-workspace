# Favorites and Smart Search: manual checklist knowledge

SOURCE: `F:\Test Case Knowledge\Favorites.docx`, `Smart Search.docx` (tester checklists, 2026-11-13; text in `Manual_Knowledge\src\`). Checklist environments: web laptop, iPhone/iPad, PWA. NOT RUN against a build. Tasks named in the files: 145587/145567/145565/145568 (Home widgets favorite), 143274 (security trim), 143224/143220/143221 (filters), 143275/143272 (hotkeys). Figma: `Figma\Smart_Search_Main_Toolbar_PLUS-3869\`.

## Favorites
- Add/Unfavorite from the quick action or star icon in: Home widgets (Recently Visited, Recent Projects, Recent Devices, Recent Dashboards), Sidebar sections (Alert Center, Collects, Dashboards, Map, Reports & Analytics, Audit Logs, Spaces, Manage, Settings, project details), and the secondary toolbar of any detail page.
- Not favorited: action "Favorite", star not highlighted. Click shows snackbar "Favorite has been added" and the item appears in the sidebar Favorite tab; the action becomes "Unfavorite" with a highlighted star. Unfavorite reverses it.
- Rename inside the Favorite section persists after reload and is stored for that user only.
- Project detail tabs: Favorite adds the project name to the primary toolbar; clicking it from another page goes to that project/list; Smart Search "Show Favorites" lists it.

## Smart Search
- Open: sidebar "Smart Search" or Ctrl+K (Windows/Linux) / Cmd+K (Mac; the label follows the OS). Close with ESC.
- Sections: Recently Visited (3 items), Filters (Search Project, Search Device, Show Favorites, Show Recently Visited = max 20), Quick Actions, Site Navigation, Recent Chat (3), Preferences (toggle Dark/Light mode), Help.
- Quick-create shortcuts: Camera Ctrl/Cmd+Shift+C, Smartphone +S, Smartwatch +H, Tracker +K, Dashboard +D, Project +P (dialogs save with Ctrl/Cmd+S). In a subsite/project the create dialogs only offer that scope.
- Navigation keys: H Home, M Main Map, A Alert Center, S Workspace Settings, U Users, D Devices, B Dashboards, P Projects, C Collects, G User Guide, N Release Notes. "View all Hotkeys" opens the Hotkeys Cheatsheet (Ctrl/Cmd+K Smart Search, +B sidebar, +A Activity, +M Chat, +S Save, ESC close).
- Search Project: chip added; sort by last visited desc, then alphabetical; picking a project lists its pages (Overview, Controller, ...) in sidebar order. Search Device/Favorites/Recent: click or Enter navigates, matches are highlighted. No results: "No results found" + "Clear your search and try again" (clears) and "Cancel Smart Search" (closes).
- Security trim: results and actions depend on the user's security roles (task 143274).
