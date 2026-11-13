# Shell UI (Help, Resources, Create Account, misc) and REST API R5.0 notes

## Scope and entry path
Shell UI digest ("Shell, Help, Search, Dashboards, Misc"): Workspace Settings > Resources panel, Help > Resources, What's New widget, favorites pin/unpin, Smart Search on the main toolbar, Portal Create Account / Reset Password, header access filters, Device Tracker widget quick actions, archived device message blocking, web map routes. REST API R5.0: SE.CreateTemplate, Recipient Lists, Note Submitted alert subscription, Broadcast Event endpoints.

## Sources
- SOURCE: `Test_Cases\TC_SHELL-UI-AUTO.md` (read 2026-11-13), `TC_REST-API-R50-AUTO.md`; open questions BA-27 to BA-29, BA-45 (`Open_BA_Questions.md`). Favorites/Smart Search checklist: `Favorites_SmartSearch_Manual_Notes.md`.
- Bug state DIGEST sync batch 382; not read live. NOT RUN.

## Business rules
1. Resources panel in Workspace Settings: Upload Document, toolbar actions depend on the selection; Help > Resources is shown to end users; the Portal switch "Hide Help and Release Notes" hides Resources (TC 1-9, 15).
2. What's New widget is generic in Plus and AFP (TC 11). Favorites pin/unpin (TC 16). Smart Search sits on the main toolbar (TC 20; task 155799; Figma `Figma\Smart_Search_Main_Toolbar_PLUS-3869\`).
3. Create Account: configured in the Portal; sign-in page link and form; request sent and invite; Reset Password entry points and dialog; New Password page after reset (TC 24-31; BA-29: which default settings a self-registered user inherits is open).
4. Header access filters (TC 34); Device Tracker widget quick actions for smartphones (TC 36); messages must not reach the real device of an archived device (TC 40); route calculation and route map element creation on the web map (TC 43, 44).
5. REST: SE.CreateTemplate rejects invalid input and duplicate template names; Recipient List validation message for "active" (bug 163164); Note Submitted alert subscription rejects unsupported alertType; Broadcast Event endpoints must be tested without sending (REST TC 1, 2, 5, 8, 9).

## Messages and validation
Reset Password: the tester types the test password (never me). Exact texts from the build.

## Settings dependencies
Portal config (Create Account, Hide Help and Release Notes: restore Off); basemap/time format/language defaults for new accounts (BA-29).

## Roles and permissions
Portal-level access is required for Hide Help and Create Account tests. Request/invite emails only to the approved mailbox (TC 27).

## Test data
Approved mailbox only; restore Portal switches; no real sends for Broadcast endpoints; endpoint payloads are attachments of tasks 162821-162823, 163063 (BA-45: who provides them).

## Bug state
DIGEST 2026-11-13: 163164 Closed per watchlist (Recipient List active message; retest TC REST 5). BA-27 pagination story 160429 Active; BA-28 Google APIs uses unclear. Re-read live before use.

## Known pitfalls
Tablet/mobile layout needs a full-scale check and Smart Search width a measurement (TC 20, 23); Reset Password and New Password need a human sign-in step.

## Design reference
`Figma\Smart_Search_Main_Toolbar_PLUS-3869\`, `Figma\Improved_Navigation_PLUS-4806\`.

## Test cases
Prefixes SHELL-UI and REST-API-R50 (`tools\tc_lookup.ps1 <PREFIX>-AUTO-NNN`).
