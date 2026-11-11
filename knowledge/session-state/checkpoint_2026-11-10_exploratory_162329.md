# Checkpoint 2026-11-10 — Exploratory run story 162329 (plan Reports\Story_162329_Route_Regression\Exploratory_Plan_162329.md)
User: run full; old route = "Route 21" (2023-07-13, access 00 Vu Web Plus Project 02/03/23 &); KML: export+reimport our own route allowed.
Not provided -> BLOCKED: I2 non-admin, I4 setting ON, I5 live link/alert, I6 variants.
Build 5.0.0.1115 (07:46 CST). Tab 1291905805.
Skip exact scenarios of Active: 163566,163609,163623,163651(subsite),163739. Keep routes 29620/29621.
Results:
X10 FAIL: Route 21 (id 14559, 2023-07-13) Edit opens Follow Streets (x2) -> 163610 still failing (Closed). Overview of Route 21 Solid/5px/Blue/0%. Not saved.
X1: free text w/o suggestion silently cleared, no "no results" msg (NEEDS CLAR); same address twice accepted, zero-length route (NEEDS CLAR); delete middle/first row PASS; 1 row -> Next+trash disabled PASS; 29 destinations: route recomputed, no limit msg.
X5: double-click Create -> 1 record only PASS (29624).
NEW N3 (P1): FS route with 28/29 destinations saved WITHOUT access and with only part of destinations (29625: 28 added -> 15 markers in Overview; 29622: 29 -> 25). 12 dest (29626) -> 12 markers + access OK; 2 pts (29623/29624) OK. Network (12 dest): POST SERoutes -> N sequential POST SERouteDestination -> POST SE.MoveEntitySecurityGroup. Evidence EXP_N3_*.jpg
Test data: EXP_1110_1..5 = 29622..29626 (ACTIVE)
X2: switching method (Back -> other method -> Next) silently clears all destinations, no confirm; switching back does not restore (NEEDS CLAR). No leftover markers/lines PASS.
NEW N4 (P2): Draw manually, double-click as FIRST map action -> 1 point, drawing ends; further clicks add nothing, trash disabled, no Add Destination, Next disabled; clear X leaves empty row. Dead end, only Back/Cancel. x2. Evidence EXP_N4_*.jpg
X3: DM toolbar actions Finish/Delete last/Cancel drawing are display:none (obs); trash delete point while drawing PASS; drag FIRST point in Create -> address+street route update PASS (163739 Edit-only).
X4: EXP_1110_X3 (29627) Cordon Outer/20px/Black/50% preview (stroke 10, opacity .5) and persisted in Overview PASS. Obs: Overview page opens scrolled to Files.
X6: spaces-only -> Next disabled, no error message (minor). NEW N5 (P2): Name 312 chars (no maxlength) -> Create sends POST SERoutes 400, dialog stays, NO error shown (x2); 48-char name with <b> and accents saves OK (29628).
NEW N6 (P2): Route Name loses non-Latin-1 chars: "Été Việt" -> "Été Vi?t"; Overview rename "Tiếng Việt 中文 Été" -> "Ti?ng Vi?t ?? Été" (x2, create + Overview save). HTML <b> shown as text (safe) PASS. Destination addresses with Vietnamese OK (Route 21). Route 29628.
X8: Export menu has CSV/Excel/JSON/XML/KML; KML export of 7 filtered routes OK; ExtendedData has lineOpacity/lineStyle/lineWidth/method/destinations but NO line colour; all styleUrl #blue. Export confirms N3 counts (EXP_1 25/29, EXP_4 15/28, EXP_5 12/12). Re-import 1 route (29629 _IMP): Cordon Outer/20px/50% kept (163618 PASS), colour Black -> Blue (N7). Import Marker Color list 16 colours (no Gray, no Brown) vs form 17.
Dup search ADO (Id>162000 Route/Map Element + keywords): none for N3-N7. Related: 163620 (Closed).
BLOCKED: X7 non-admin, X9 live link/alert, X13 language change (account setting), X14 variants, 163575 setting ON. NOT TESTED (time/tools): X11 multi-element edit mode, 100% transparency clickability, X12 viewport resize, X15 offline, X16 audit.
Test data: 29622-29629 (EXP_1..5, X3, H, IMP) ACTIVE; Downloads\map elements (2).kml left in user's Downloads; copy in scratchpad; Reports\...\kml\EXP_X3_reimport.kml
