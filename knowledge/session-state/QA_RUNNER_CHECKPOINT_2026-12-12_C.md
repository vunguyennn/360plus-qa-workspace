# QA Runner checkpoint C (2026-12-12, after commit b51d130; extension tests 110/110)
Loop and rules: same as checkpoint B (read it for the loop steps). New since B: always check `runner_merge.sh` output for "CONFLICTS" BEFORE copying/committing (once pushed markers by mistake, fixed in 67c7fdd). `runner_inventory_agy.sh <agy> <label> <wb...>` dispatches agy P0.

## Merged since B (committed, pushed)
Subsite Details, Route Enhancements, Encryption Key, Team Details, Media Player, Push To Talk, Audit Logs View Page.

## In flight
- a1 `a1\home-page-P1` (inv: F:\Claude_agy_work\inv3-P0\inventory_Home_Page_Test_Cases_R5_0.md)
- a2 `a2\shell-help-misc-P1`
- a3 `a3\main-map-P1` (inv3-P0 Main_Map, 1635 candidates)
- a4 `a4\user-detail-P1`
- agy `F:\Claude_agy_work\inv5-P0` (redundant Shell inventory, ignore)

## Inventories ready (no probe yet)
inv3-P0: Device_Log_Archive_R5_0, KML_Network_Links. inv4-P0: Reach_Portal_Licensing, All_Dashboard_V3_5, Broadcast_Events_Templates_R5.0, Interactive_Dashboards_R5.0, Recipient_Lists, Broadcast_Events_R5.0. Others: Broadcast_Event_Response (P1 only a blank context shot, redo), ANZCTC (inventory in a4\reports-misc-P0), REST_API (manual).

## Residue
Media Player and Push To Talk probes: only View Page audit lines from navigation (not removable). Route probe: Route filter applied then restored. Others as in checkpoint B.
