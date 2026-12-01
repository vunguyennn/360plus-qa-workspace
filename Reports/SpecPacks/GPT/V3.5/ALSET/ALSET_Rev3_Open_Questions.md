# TC-ALSET open questions after Rev3 (2026-12-01)

Source: Alerts_Settings_SpecPack.md (6b, P9). Status: ANSWERED-OBS = answered by observation on build 5.0.0.1248 (not BA-approved), KEPT-REQ, OPEN.

| Q | Question (short) | Cases | Status |
|---|---|---|---|
| Q-001 | Empty Status Label on first enable: intended default? | 006 | OPEN (observed empty, build 1219) |
| Q-002 | Label limits, whitespace, trim, reserved names, HTML | 010-013 | OPEN (observed: no client limit, 300 chars saved) |
| Q-003 | Subtitle mentions alert thresholds | none | OPEN |
| Q-004 | Off: Review alert redirects to Profile; role keeps permission after On? | 023, 086, 087 | OPEN (redirect observed, P56) |
| Q-005 | Old emails/SMS/exports keep the old label? | 061, 070, 071 | PARTIAL: History, card, cell follow the current label (P34); email/SMS/old export OPEN |
| Q-006 | Unsaved-changes warning | 024, 025 | OPEN |
| Q-007 | Who can view/edit the panel | 092 | OPEN, NOT TESTED |
| Q-008 | Audit contract (one Edit Record per field) | 076 | ANSWERED-OBS (P41), BA to confirm |
| Q-009 | Localization | none | OUT OF SCOPE (rule 2026-12-01) |
| Q-010 | Status text in Activity/email/SMS/push | 058, 093 | OPEN |
| Q-011 | Dashboard Alerts widget shows Review alert when Off | 068 | OPEN (observed, P48, DC-4) |
| Q-012 | Save error / offline message | none | OPEN |
| Q-013 | Two admins editing | 026 | OPEN |
| Q-014 | Home filter kept when Off | 062 | OPEN (DC-1) |
| Q-015 | Hard reload Home lacks Review chip | 063 | OPEN (DC-2) |
| Q-016 | Truncated chip/card with long label | 064, 065 | OPEN |
| Q-017 | Smart Search returns no alert records | 059, 066 | OPEN |
| Q-018 | All Statuses clears status cards | 082 | **ANSWERED-OBS** (P59: cards multi-select, All clears) |
| Q-019 | Whitespace-only Resolution Message | 077 | OPEN (Submit enabled, P54) |
| Q-020 | Export time zone vs UTC-4 text | 072 | OPEN, premise corrected (device time inside Rule Title) |
| Q-021 | Multi-tab sync | none | DROPPED (tool limit, not an app behaviour) |
| Q-022 | Which alerts Home Recent Alerts / Activity list | 046, 056, 057, 058 | OPEN (new, P61) |
| Q-023 | Expected text of role bugs 154995, 154820, 154845, 154956, 155017, 155138, 154944 | 091 | OPEN (new) |
| Q-024 | Rule options with the additional status | 094 | OPEN (new) |
