# QA Runner checkpoint S (2026-12-14 ~16:20; last commit see git log; extension tests 350/350)
Supersedes R for state. Vu (16:00): "xong batch này thì ngưng lại" -> this batch is finished; NO runs active, nothing unmerged. Rules unchanged (+ delete-only-Vu-named items, test-data-safety).

## Merged and pushed this chat (all full-screen probes, 6 agents: 2 Sonnet, 2 Codex, 2 agy)
- Team Test + Site Overview hints, 8 pins lifted (7880cce). Main Map fs2 (50d2f83, TC-MAP-003 stays manual). Broadcast Events fs (a01ba20, single-match guard). ANZCTC Icon Set (861c428, agy P2 from Sonnet P1). All Dashboard fs (20aa362, Open Full Screen left manual). Broadcast Templates fs (7ec406a, generated #mat-select id left manual). Recipient Lists fs (f4c293a). Device Log Archive fs (this checkpoint's commit; 8 pins lifted).
- Result dirs (all processed): a1/main-map-fs2, a2/broadcast-events-fs, a2/broadcast-templates-fs3, a1/broadcast-templates-fs-P2, a4/anzctc-icon-set-fs-S-P1 + agy anzctc P2, a3/all-dashboard-fs-S-P1 + agy all-dashboard-fs-P2, a3/recipient-lists-fs-S-P1, a1/recipient-lists-fs-P2, a4/device-log-archive-fs-S-P1, a1/device-log-archive-fs-P2.

## Lessons
- agy headless cannot do browser P1 ("command permission" denied, hydrogen): use agy only for offline P2 (neon works; first launch must wait for quota reset, 429 otherwise).
- Chrome profiles 9231/9233/9234/9235 showed 404/blank pages for minutes at times (server/loading blip, curl returned 200): wait and reload; 9231 is the flakiest.
- Sonnet subagents (Agent tool, background) work as P1 browser probes with a generated brief dir (a3/a4 ids, `-S-P1` suffix).
- Pins: lift only when the text was marked unprobed/unreachable and a fresh probe measured the control; keep pins that encode state/ambiguity.

## Environment
Chrome 9231-9235 up (one tab each, all on home), 9236 DOWN. Residue in Workspace/Test_Data_Ledger.md (Recipient Lists sort Name ascending not restorable).

## Not done (next, if Vu wants)
Workbooks not yet redone at full screen: Customize/others merged earlier at 1038px: Export Project Data, Manage Devices, Encryption Key (2), Broadcast Event Response, Interactive Dashboards Automation, Archive Device Log, Operational Log done. Real-page check of the Team Test and Overview hints (not run).
