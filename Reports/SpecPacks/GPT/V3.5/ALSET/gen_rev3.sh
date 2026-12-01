#!/bin/bash
# Generates ALSET_Rev3_revisions.txt (input of knowledge/tools/revise_tc_xlsx.ps1).
# Source: ALSET_TC_Review_20261201.md (RV-001 .. RV-016) and Alerts_Settings_SpecPack.md (P54-P61, Q-018..Q-023).
cd "$(dirname "$0")"
OUT=ALSET_Rev3_revisions.txt
declare -A BODY MODE
L="Statut de l'examen"
NL=$'\n'
a() { local id=$1; shift; local x; for x in "$@"; do BODY[$id]+="$x$NL"; done; }
for n in $(seq 1 83); do MODE[$(printf 'TC-ALSET-%03d' $n)]=resolved; done
keep() { MODE[$1]=keep; }

fxz() { local id=$1
 a $id "Z: Search/name value = AI_QA_TEST_Alerts_Review_001. => Fixture FX-R (existing Review alert: Check-in, rule \"Check in\", device \"SV TCL CP00 Check rule\", Date and Time 2026/11/30 01:07 AM)."
 a $id "Z: Alert name = AI_QA_TEST_Alerts_Review_001. => Fixture FX-R (existing Review alert, see Note)."
 a $id "Z: Open the row named AI_QA_TEST_Alerts_Assigned_001 => Open an Assigned alert from fixture FX-A"
 a $id "Z: Open AI_QA_TEST_Alerts_Assigned_001 => Open an Assigned alert from fixture FX-A"
 a $id "Z: Locate the row named AI_QA_TEST_Alerts_Review_001 => Locate the FX-R row"
 a $id "Z: Open the row named AI_QA_TEST_Alerts_Review_001 => Open the FX-R alert"
 a $id "Z: Open AI_QA_TEST_Alerts_Review_001 and click \"History\" => Open the FX-R alert and click \"History\""
 a $id "Z: Open AI_QA_TEST_Alerts_Review_001 => Open the FX-R alert"
 a $id "Z: Open the row named AI_QA_TEST_Alerts_Unassigned_001 => Open an Unassigned alert (fixture FX-U)"
 a $id "Z: Open AI_QA_TEST_Alerts_Unassigned_001 => Open an Unassigned alert (fixture FX-U)"
 a $id "Z: Open the row named AI_QA_TEST_Alerts_Resolved_001 => Open a Resolved alert (fixture FX-S)"
 a $id "Z: Open AI_QA_TEST_InfoAlert_001 => Open any Info Alert row (fixture FX-I)"
 a $id "Z: Locate the item named AI_QA_TEST_Alerts_Review_001 in the recent alert items. => Locate FX-R in the recent alert items."
 a $id "Z: Locate the Activity item for AI_QA_TEST_Alerts_Review_001 => Locate the Activity item for FX-R"
 a $id "Z: Locate the item for AI_QA_TEST_Alerts_Review_001 and inspect => Locate the item for FX-R and inspect"
 a $id "Z: Locate AI_QA_TEST_Alerts_Review_001. => Locate the FX-R row."
 a $id "Z: AI_QA_TEST_Alerts_Review_001 => FX-R"
 a $id "Z: AI_QA_TEST_Alerts_Assigned_001 => FX-A"
 a $id "Z: AI_QA_TEST_Alerts_Unassigned_001 => FX-U"
 a $id "Z: AI_QA_TEST_Alerts_Resolved_001 => FX-S"
 a $id "Z: AI_QA_TEST_InfoAlert_001 => FX-I"
 a $id "Z: AI_QA_TEST_Alerts_Project => 00 Vu Web Plus Project 02/03/23 &"
 a $id "Z: FX-R (synthetic; To be prepared) => FX-R (existing Review alert; read only)" "Z: FX-A (synthetic; To be prepared) => FX-A (existing AI_QA_TEST_ alert in Assigned)" "Z: FX-U (synthetic; To be prepared) => FX-U (existing Unassigned alert; read only)" "Z: FX-S (synthetic; To be prepared) => FX-S (existing Resolved alert; read only)" "Z: FX-I (synthetic; To be prepared) => FX-I (existing Info Alert; read only)"
}
lblz() { local id=$1
 a $id "Z: Ready for AI_QA_TEST_Review => Ready for $L" "Z: Status Label = AI_QA_TEST_Review => Status Label = $L" "Z: label = AI_QA_TEST_Review => label = $L" "Z: with label AI_QA_TEST_Review => with label $L" "Z: in AI_QA_TEST_Review => in $L" "Z: Status card = AI_QA_TEST_Review => Status card = $L" "Z: label: AI_QA_TEST_Review => label: $L"
}
# list navigation: FX-R (Nov 2026 via "<"), FX-A (range All + search)
navr() { a $1 "Z: Click \"Action Alerts\". => Click \"Action Alerts\" and press the \"<\" arrow of the Month range once (Nov 2026)."; }
navr2() { a $1 "Z: Click \"Action Alerts\". => Click \"Action Alerts\", press the \"<\" arrow of the Month range once (Nov 2026) and click the \"$L\" card."; }
nava() { a $1 "Z: Click \"Action Alerts\". => Click \"Action Alerts\", select the date range \"All\", type \"AI_QA_TEST\" in the list search and press Enter."; }
navu() { a $1 "Z: Click \"Action Alerts\". => Click \"Action Alerts\", select the date range \"All\" and click the \"$2\" card."; }

NR="Fixtures: FX-R = the existing Review alert (Alert Center > Action Alerts > Month range \"<\" once = Nov 2026 > card \"$L\" = 1 row on 2026-12-01; Check-in, rule \"Check in\", device \"SV TCL CP00 Check rule\", assignee SV - WPA roles). Read-only. Rev3 RV-001."
NA="Fixtures: FX-A = an AI_QA_TEST_ Note Submitted alert in status Assigned (Action Alerts > date range \"All\" > list search \"AI_QA_TEST\"; 7 existed on 2026-12-01). Ready for and Resolve cannot be reversed: every used alert is consumed and recorded in Workspace\\Test_Data_Ledger.md. Rev3 RV-001."
NU="Fixtures: FX-U, FX-S, FX-I = any alert whose Status is Unassigned, any Resolved alert, any Info Alert (Action Alerts, date range \"All\", click the card). Read-only. Rev3 RV-001."
BW41="Blank workspace v41 vublankv41.360awareqa.com (Alerts setting never saved: read the panel first; v40 is not valid, it keeps a saved Off and a residue label)"
BW40="Blank workspace v40 vublankv40.360awareqa.com"
PRJ='Z: Click "Projects" in the application navigation. => Click the Projects item of the left navigation (labelled "Project Plural..." on the QA workspace).'
ROLEP="Z: Click \"Security Roles\" in the application navigation. => Click \"Settings\" in the application navigation, then \"Security Policies\", then \"Security Roles\"."
DASH="Z: AI_QA_TEST_ALERTS_WIDGET_20261201 => AI_QA_TEST_ALSET_WIDGET_<yyyymmdd> (the dashboard created for this run)"
DASHU="The tester creates the personal Interactive Dashboard AI_QA_TEST_ALSET_WIDGET_<yyyymmdd> (Dashboards > + > name > Interactive Dashboard > Personal > Save > Edit Mode > 1 Column > Alerts widget > Save) and deletes it afterwards (row menu > Delete); FX-R is read-only."

# ---------- RV-003 blank workspaces
a TC-ALSET-004 "Z: Fresh isolated workspace where the Alerts setting has never been changed; factory-default snapshot. => $BW41; factory-default snapshot." "N: Rev3 RV-003: workspace named (rules blank-workspace, default-values-fresh-item)."
a TC-ALSET-005 "Z: Isolated QA workspace; Alerts setting is Off and has never been enabled. => $BW41; switch Off." "N: Rev3 RV-003."
for id in 006 007 014; do a TC-ALSET-$id "Z: Fresh isolated workspace => $BW41" "N: Rev3 RV-003."; done
for id in 008 009 010 011 012 013 015 016 017 018 019 020 021 022 024 025 026; do
 a TC-ALSET-$id "Z: Isolated QA workspace => $BW40" "Z: Isolated workspace => $BW40" "N: Rev3 RV-003: label-changing case runs on a blank workspace; label constant AI_QA_TEST_Review (the shared QA label \"$L\" is never edited here)."
done
# ---------- RV-007 cleanup on commit cases
a TC-ALSET-014 "C: Restore by Save: switch Off, reload, re-read Off. RESIDUE: the label AI_QA_TEST_Review stays stored on the server after Off; list the Saves and the residue in Workspace\\Test_Data_Ledger.md (rule settings-probe-restore)." "N: Rev3 RV-007."
a TC-ALSET-015 "C: Restore by Save: label back to AI_QA_TEST_Review, reload, re-read the recorded value; list the Saves in Workspace\\Test_Data_Ledger.md." "N: Rev3 RV-007."
a TC-ALSET-016 "C: Restore by Save: switch On with label AI_QA_TEST_Review, reload, re-read both values; list the Saves in Workspace\\Test_Data_Ledger.md." "N: Rev3 RV-007."
a TC-ALSET-017 "C: Restore by Save: type AI_QA_TEST_Review, switch On, Save, reload, re-read both values; list the Saves in Workspace\\Test_Data_Ledger.md." "N: Rev3 RV-007."

# ---------- RV-004 relational counts
navr TC-ALSET-023
a TC-ALSET-023 "Z: Open AI_QA_TEST_Alerts_Review_001 and note its additional status. => Note the five status card counts (All Statuses, Unassigned, Assigned, the additional status, Resolved), then click the \"$L\" card and open the FX-R alert."
a TC-ALSET-023 "Z: Click \"Alert Center\" and then \"Action Alerts\". => Click \"Alert Center\" and then \"Action Alerts\"; press the \"<\" arrow of the Month range once (Nov 2026, the same period as step 2)."
a TC-ALSET-023 "E: 1. With the setting Off, the additional-status card is absent and the FX-R alert is not listed (Nov 2026)." "E: 2. All Statuses with the setting Off equals the All Statuses recorded in step 3 minus the additional-status card count recorded in step 3, and equals Unassigned + Assigned + Resolved." "E: 3. After the setting is restored to On with \"$L\", the card and the FX-R alert are listed again and the counts equal those recorded in step 3." "E: 4. NEEDS CLARIFICATION: Q-004 - on build 5.0.0.1248, returning to the existing alert detail while Off redirected to Manage > Users (Profile) without a message; BA must confirm whether this redirect is intended and whether the role retains the status permission after re-enabling." "N: $NR" "N: Rev3 RV-004: relational counts. Snapshot 2026-12-01 (not asserted): 90 -> 89."
a TC-ALSET-023 "K: The FX-R alert is in the additional status; setting On with label Statut de l'examen; the Nov 2026 list is used for every count." "U: Workspace owner authorizes the Off/On Saves on the QA workspace (window of about 3 minutes); FX-R is only read; restore On with \"$L\" by Save, reload and re-read (rule settings-probe-restore)." "C: Restore On with \"$L\" by Save, reload, re-read both values; list the Saves in Workspace\\Test_Data_Ledger.md; no alert is changed."
keep TC-ALSET-023

a TC-ALSET-027 "Z: Workspace setting On; Status Label = $L; Action Alerts date range = Month, November 2026. => Workspace setting On; Status Label = $L; Action Alerts date range = Month." "E: 1. The status cards, in this order, are All Statuses, Unassigned, Assigned, \"$L\" and Resolved." "E: 2. The \"$L\" card is positioned between Assigned and Resolved." "E: 3. Unassigned + Assigned + \"$L\" + Resolved equals All Statuses." "N: Rev3 RV-004: relational counts. Snapshot 2026-11 (not asserted): 90 = 80 + 7 + 1 + 2."
a TC-ALSET-031 "U: Record the On-state card counts first, switch the setting Off (Settings > General > Alerts > Save), run the case, restore On with \"$L\" by Save, reload and re-read (rule settings-probe-restore)." "E: 1. With the setting Off, the status cards are All Statuses, Unassigned, Assigned and Resolved." "E: 2. The additional-status card is absent." "E: 3. All Statuses equals Unassigned + Assigned + Resolved and equals the On-state All Statuses minus the On-state additional-status card count." "N: Rev3 RV-004. Snapshot 2026-12-01 (not asserted): 90 -> 89."
a TC-ALSET-073 "K: Workspace setting On; Action Alerts and Insights & KPIs use the same period." "Z: Click \"Insights & KPIs\" in the application navigation. => Click \"Alert Center\" and then \"Insights & KPIs\"." "E: 1. The Action Alerts count on Insights & KPIs equals All Statuses on Alert Center > Action Alerts for the same period, which includes the alert in the additional status." "N: Rev3 RV-004, RV-012. Snapshot 2026-11 (not asserted): 90."
a TC-ALSET-074 "U: Record the Info Alerts count with the setting On first (Alert Center > Info Alerts, same period), switch the setting Off, run the case, restore On by Save and re-read." "E: 1. The Info Alerts count with the setting Off equals the count recorded with the setting On for the same period." "E: 2. Info Alert Detail loads with breadcrumb \"Alert Center > Info Alerts > <alert title>\"." "E: 3. The detail displays the \"Info Alert\" chip and the Add Comment, Person Details and Quick Actions toolbar actions." "N: Rev3 RV-004. Snapshot 2026-12-01 (not asserted): 167 (Nov 2026)."
a TC-ALSET-075 "U: Record the Project Info Alerts count with the setting On first, switch the setting Off, run the case, restore On by Save and re-read." "$PRJ" "E: 1. The Project Info Alerts count with the setting Off equals the count recorded with the setting On." "N: Rev3 RV-004, RV-012. Snapshot 2026-12-01 (not asserted): 4619."
a TC-ALSET-080 "U: Record the On-state card counts first, switch the setting Off, run the case, restore On by Save and re-read." "$PRJ" "E: 1. The \"$L\" card is absent while the setting is Off." "E: 2. All equals Unassigned + Assigned + Resolved and equals the On-state All minus the On-state additional-status card count; the alerts in the additional status are neither counted nor listed." "N: Rev3 RV-004, RV-012. Snapshot 2026-12-01 (not asserted): 477 -> 471."
a TC-ALSET-081 "$PRJ" "Z: Open \"Project 4.7\". => Open \"SV Project 4.7\" (or any project whose \"$L\" card shows 0)." "E: 1. The \"$L\" card is displayed even when its count is 0." "E: 2. Unassigned + Assigned + \"$L\" + Resolved equals All." "N: Rev3 RV-004, RV-012. Snapshot 2026-12-01 (not asserted): All 57 = 50 + 7 + 0 + 0."
a TC-ALSET-053 "$PRJ" "Z: Open the project named AI_QA_TEST_Alerts_Project. => Open the project \"00 Vu Web Plus Project 02/03/23 &\"." "Z: Locate AI_QA_TEST_Alerts_Review_001. => Click the \"$L\" card." "Z: Inspect its status chip. => Inspect the Status chip of the first listed row." "E: 1. The Action Alerts tab of the project shows the \"$L\" card between Assigned and Resolved." "E: 2. Selecting the card lists only rows whose Status chip shows \"$L\" in the amber chip colour (record the computed colour at first execution)." "E: 3. Unassigned + Assigned + \"$L\" + Resolved equals All Statuses." "N: Rev3 RV-008, RV-012: Expected now verifies the chip named in the title. Snapshot 2026-12-01 (not asserted): All 477 = 396 + 61 + 6 + 14."
a TC-ALSET-054 "$PRJ" "N: Rev3 RV-001, RV-012: the Overview widget lists alerts the signed-in user is a recipient of; the probe account is not a recipient of any alert in the additional status (2026-12-01), so a recipient account or an alert created for the probe account is required. NOT TESTED until then."
a TC-ALSET-055 "$PRJ"

# ---------- RV-001 / RV-002 / RV-011 alert-detail cases
for id in 028 030 032 033 034 035 036 037 038 040 041 044 056 057 058; do lblz TC-ALSET-$id; done
for id in 023 028 029 032 033 034 035 036 037 038 039 040 041 042 043 046 053 054 055 056 057 058 059 061 064 067 068 070 071 072 077 078 079; do fxz TC-ALSET-$id; done

navr2 TC-ALSET-028
a TC-ALSET-028 "U: Existing Review alert FX-R (see Note); read-only, nothing is changed." "Z: The Status cell displays AI_QA_TEST_Review. => The Status cell displays \"$L\"." "Z: uses the semantic amber status color => uses the amber status colour (record the computed colour at first execution)" "N: $NR" "N: Rev3 RV-001, RV-002, RV-011."
a TC-ALSET-030 "Z:  and All Statuses clears the selection => " "K: Additional status On with label $L; the Nov 2026 list contains the FX-R alert and rows of other statuses." "I: Status card = $L." "U: Read-only; fixture FX-R (see Note)." "E: 1. Selecting the \"$L\" card highlights it and filters the Action Alerts list to the rows whose Status is \"$L\" (1 row for Nov 2026 on 2026-12-01)." "N: Rev3 RV-002, RV-013: the All Statuses behaviour is asserted in TC-ALSET-082."
navr TC-ALSET-030
nava TC-ALSET-032
a TC-ALSET-032 "U: Fixture FX-A (see Note); read-only hover, the alert is not changed." "N: $NA" "N: Rev3 RV-001, RV-002." "Z: uses the semantic amber status color => uses the amber status colour"
nava TC-ALSET-033
a TC-ALSET-033 "U: Fixture FX-A (see Note); the dialog is cancelled, the alert is not changed." "N: $NA" "N: Rev3 RV-001, RV-002."
nava TC-ALSET-034
a TC-ALSET-034 "K: Alert from fixture FX-A is Assigned; additional status On with label $L; signed in with the privileged QA account." "U: Fixture FX-A is consumed: Assigned -> Review is not reversible. Record the asset name of this alert as FX-A1 in Workspace\\Test_Data_Ledger.md; cases TC-ALSET-078, 079 and 041 continue on FX-A1." "C: Alert consumed (not restorable): record FX-A1 in Workspace\\Test_Data_Ledger.md; do not reuse it." "N: $NA" "N: Run order on FX-A1: 034, then 078 and 079, then 041. Rev3 RV-001, RV-002, RV-005, RV-007."
a TC-ALSET-035 "Z: after reload => after the alert is reopened" "K: Review alert FX-R (see Note); setting On with label $L." "U: Read-only; fixture FX-R (see Note)." "S: 1. Click \"Alert Center\" in the application navigation." "S: 2. Click \"Action Alerts\" and press the \"<\" arrow of the Month range once (Nov 2026)." "S: 3. Click the \"$L\" card and open the listed alert (FX-R)." "S: 4. Inspect the area beneath the alert title." "S: 5. Click \"Alert Center\", then \"Action Alerts\" and open FX-R again the same way (do not reload the alert page: a fresh load of an alert URL lands on the user profile)." "S: 6. Inspect the area beneath the alert title again." "E: 1. No \"Resolution Message\" line is displayed beneath the alert title while the alert is in the additional status." "E: 2. The same absence holds after the alert is reopened from the list." "N: $NR" "N: Rev3 RV-009."
nava TC-ALSET-036
a TC-ALSET-036 "U: Fixture FX-A (see Note); read-only toolbar inspection." "N: $NA" "N: Rev3 RV-001, RV-002."
navu TC-ALSET-037 Unassigned
a TC-ALSET-037 "U: Read-only; fixture FX-U (see Note)." "N: $NU" "N: Rev3 RV-001."
navu TC-ALSET-038 Resolved
a TC-ALSET-038 "U: Read-only; fixture FX-S (see Note)." "N: $NU" "N: Rev3 RV-001."
navu TC-ALSET-039 Resolved
a TC-ALSET-039 "U: Read-only; fixture FX-S (see Note)." "N: $NU" "N: Rev3 RV-001."
nava TC-ALSET-040
a TC-ALSET-040 "U: Fixture FX-A2 (another Assigned AI_QA_TEST_ alert) is consumed by the transition. The tester creates the role AI_QA_TEST_ALSET_Role_Unassigned_Assigned (Action Alert = Unassigned and Assigned only, Settings > Security Policies > Security Roles > +) and the QA lead assigns it to a test user who signs in." "C: Alert FX-A2 consumed (record it in Workspace\\Test_Data_Ledger.md); delete the role AI_QA_TEST_ALSET_Role_Unassigned_Assigned (expand it > Delete) and restore the test user's role." "N: $NA" "N: Rev3 RV-001, RV-002, RV-007."
a TC-ALSET-041 "K: FX-A1: the alert that TC-ALSET-034 moved to the additional status (status \"$L\"); setting On; signed in with the privileged QA account (Resolve Alert observed with this account on 2026-12-01)." "U: Uses FX-A1; Resolve is not reversible: record it in Workspace\\Test_Data_Ledger.md." "C: Alert consumed (not restorable): FX-A1 is now Resolved; record it in Workspace\\Test_Data_Ledger.md." "S: 1. Click \"Alert Center\" in the application navigation." "S: 2. Click \"Action Alerts\", select the date range \"All\", type the asset name recorded as FX-A1 in the list search and press Enter." "S: 3. Open FX-A1 (its Status is \"$L\")." "S: 4. Click \"Resolve Alert\" in the Alert Detail toolbar." "S: 5. Type \"AI_QA_TEST_Resolve_Review_001\" into \"Resolution Message*\"." "S: 6. Click \"Submit\"." "E: 1. The Alert Detail toolbar displays \"Resolve Alert\" for the alert in \"$L\"." "E: 2. The dialog title is \"Resolve\" and the Resolution Message field is required." "E: 3. After Submit the alert status is Resolved and the line \"Resolution Message: AI_QA_TEST_Resolve_Review_001\" is displayed beneath the title." "E: 4. The user remains on Alert Detail; the toolbar contains Add Comment and More." "E: 5. Add Comment is displayed in the active style without reloading the page (regression of bug 154870)." "N: Run order on FX-A1: 034, 078, 079, then 041. Rev3 RV-001, RV-005, RV-007."
a TC-ALSET-042 "Z: Readiness: Setup pending => Readiness: Setup blocked (needs a workspace that never enabled the setting and also has Action Alerts; v40 and v41 have none)" "N: $NU" "N: Rev3 RV-001, RV-003."
a TC-ALSET-043 "Z: Readiness: Setup pending => Readiness: Setup blocked (needs a workspace that never enabled the setting and also has Info Alerts; v40 and v41 have none)" "N: $NU" "N: Rev3 RV-001, RV-003."

# ---------- RV-006 Home / Activity / Smart Search cannot-fail cases -> NEEDS CLARIFICATION
for id in 046 056 057 058 059; do keep TC-ALSET-$id; done
a TC-ALSET-046 "E: 1. NEEDS CLARIFICATION: Q-022 - with the setting On, Home Recent Alerts did not list the FX-R Review alert (P35) nor an alert moved to Review by TC-ALSET-034 (P61), so \"not displayed when Off\" cannot be asserted until BA states which alerts Home Recent Alerts lists." "Z: Basis: Documented + Observed in source => Basis: Need Verification" "Z: Design status: Defined => Design status: Needs clarification" "N: Q IDs: Q-022" "N: Rev3 RV-006: the case could not fail."
a TC-ALSET-056 "E: 1. NEEDS CLARIFICATION: Q-022 - the Activity panel did not list the FX-R Review alert with the setting On (P39), so the amber icon cannot be asserted until BA states which alerts Activity lists." "Z: Basis: Documented => Basis: Need Verification" "Z: Design status: Defined => Design status: Needs clarification" "N: Q IDs: Q-022" "N: Rev3 RV-006, RV-011."
a TC-ALSET-057 "E: 1. NEEDS CLARIFICATION: Q-022 - the Activity panel never listed the FX-R Review alert with the setting On (P39), so \"hidden when Off\" cannot be asserted until BA states which alerts Activity lists." "Z: Basis: Documented => Basis: Need Verification" "Z: Design status: Defined => Design status: Needs clarification" "N: Q IDs: Q-022" "N: Rev3 RV-006."
a TC-ALSET-058 "N: Q IDs: Q-010, Q-022" "N: Rev3 RV-006: Activity did not list the FX-R alert (P39)."
a TC-ALSET-059 "E: 1. NEEDS CLARIFICATION: Q-017 - Smart Search returned no alert records for the tested queries even with the setting On (P40), so \"not returned when Off\" cannot be asserted." "Z: Basis: Documented => Basis: Need Verification" "Z: Design status: Defined => Design status: Needs clarification" "N: Q IDs: Q-017" "N: Rev3 RV-006: the case could not fail; same open question as TC-ALSET-066."

# ---------- RV-016 / RV-014 / RV-013 / dashboards / export
keep TC-ALSET-062; keep TC-ALSET-063; keep TC-ALSET-072
a TC-ALSET-062 "E: 1. Observed on 5.0.0.1248: while the setting is On, the selected \"$L\" filter stays applied after the page is reloaded." "E: 2. Observed on 5.0.0.1248: after the setting is Off, the chip \"$L\" is absent from the Status group but the Home Recent Alerts list is still filtered by it and no chip is available to clear it." "E: 3. NEEDS CLARIFICATION: Q-014 - BA must confirm whether disabling the setting should clear the persisted filter value." "N: Rev3 RV-016: defect candidate DC-1; the case result stays NEED VERIFICATION until Q-014 is answered."
a TC-ALSET-063 "E: 1. Observed on 5.0.0.1248: immediately after a hard reload of Home, the Status group does not include \"$L\"." "E: 2. Observed on 5.0.0.1248: after visiting Action Alerts and returning to Home, \"$L\" appears in the Status group." "E: 3. NEEDS CLARIFICATION: Q-015 - BA must confirm whether the missing chip after hard reload is intended or a configuration-loading defect." "N: Rev3 RV-016: defect candidate DC-2; the case result stays NEED VERIFICATION until Q-015 is answered."
navr2 TC-ALSET-064
a TC-ALSET-064 "N: $NR" "N: Rev3 RV-001, RV-011."
a TC-ALSET-067 "$DASH" "Z: Time = Last 7 Days => Time = a range that covers 2026/11/30 (Last 7 Days until 2026-12-07, Custom range afterwards)" "U: $DASHU" "Z: Last 7 Days => the range that covers 2026/11/30" "Z: displays the semantic amber status icon => displays the amber status icon (record the computed colour at first execution)" "N: $NR" "N: Rev3 RV-001, RV-011."
a TC-ALSET-068 "$DASH" "Z: Time = Last 7 Days => Time = a range that covers 2026/11/30 (Last 7 Days until 2026-12-07, Custom range afterwards)" "U: $DASHU Workspace owner authorizes the Off/On Save; restore On with \"$L\" by Save and re-read." "N: $NR" "N: Rev3 RV-001."
a TC-ALSET-069 "$DASH" "U: $DASHU" "N: Rev3 RV-001."
a TC-ALSET-070 "N: $NR" "N: Rev3 RV-001."
navr TC-ALSET-070
navr TC-ALSET-071
a TC-ALSET-071 "N: $NR" "N: Rev3 RV-001."
navr2 TC-ALSET-072
a TC-ALSET-072 "E: 1. For the same alert, the exported \"Date and Time\" value is compared with the \"Date and Time\" value shown in the Action Alerts list and with the date and time in the Rule Title text; record all three." "E: 2. NEEDS CLARIFICATION: Q-020 - the Rule Title / message text carries the device time zone (UTC-4: 02:07 AM) while the Date and Time column and the export file use the workspace zone (EST: 01:07 AM) on build 5.0.0.1248; BA must confirm that this is intended." "N: $NR" "N: Rev3 RV-014: corrected premise (the UTC-4 text is device time inside the Rule Title, not the Date and Time column)."

# ---------- RV-013 All Statuses
a TC-ALSET-082 "Z: Verify the list behavior after selecting All Statuses => Verify the status cards are multi-select and All Statuses clears the selection" "S: 1. Click \"Alert Center\" in the application navigation." "S: 2. Click \"Action Alerts\" and press the \"<\" arrow of the Month range once (Nov 2026)." "S: 3. Click the \"Unassigned\" card." "S: 4. Click the \"Assigned\" card." "S: 5. Inspect which cards are highlighted and the list." "S: 6. Click the \"All Statuses\" card." "S: 7. Inspect which cards are highlighted and the list again." "E: 1. After steps 3 and 4 both the \"Unassigned\" and the \"Assigned\" cards are highlighted (multi-select; observed on 5.0.0.1248, P59)." "E: 2. After step 6 only the \"All Statuses\" card is highlighted; the \"Unassigned\" and \"Assigned\" highlights are removed (observed, P59)." "E: 3. After step 6 the list shows rows of every status again and its total equals the All Statuses card (requirement of bug 154846)." "K: Workspace setting On; Status Label = $L; the Nov 2026 list has alerts in Unassigned and Assigned." "U: Read-only." "N: Clarification: Q-018 answered by observation P59 (build 5.0.0.1248, 2026-12-01): cards are multi-select and All Statuses clears all selections; observed, not BA-approved. Rev3 RV-013."

# ---------- RV-012 security roles navigation + RV-001 roles
a TC-ALSET-047 "K: Blank workspace v40 (setting On, label AI_QA_TEST_Review saved by TC-ALSET-014/015); the role \"Site Admin\" exists there (observed P22)." "S: 1. Click \"Settings\" in the application navigation." "S: 2. Click \"Security Policies\"." "S: 3. Click \"Security Roles\"." "S: 4. Expand the role \"Site Admin\"." "S: 5. Inspect its Action Alert row." "N: Rev3 RV-012."
a TC-ALSET-048 "K: Blank workspace v40 with the setting Off (read after the Off Save of TC-ALSET-016)." "S: 1. Click \"Settings\" in the application navigation." "S: 2. Click \"Security Policies\"." "S: 3. Click \"Security Roles\"." "S: 4. Expand the role \"Site Admin\"." "S: 5. Inspect its Action Alert row." "N: Rev3 RV-012."
for pair in "049:Site:Site Custom Security Roles" "050:Subsite:the section of the Subsite scope" "051:Team:the section of the Team scope" "052:Project:the section of the Project scope"; do
 id=${pair%%:*}; rest=${pair#*:}; sc=${rest%%:*}; sec=${rest#*:}
 a TC-ALSET-$id "K: Blank workspace v40; setting On with label AI_QA_TEST_Review; the tester creates the role AI_QA_TEST_ALSET_Role_$sc." "U: The tester creates the role AI_QA_TEST_ALSET_Role_$sc on Settings > Security Policies > Security Roles (+ button, scope $sc) and deletes it afterwards (expand it > Delete); no existing role is modified." "C: Delete the role AI_QA_TEST_ALSET_Role_$sc (expand it > Delete) and confirm it is gone from the list; record it in Workspace\\Test_Data_Ledger.md." "S: 1. Click \"Settings\" in the application navigation." "S: 2. Click \"Security Policies\"." "S: 3. Click \"Security Roles\"." "S: 4. In $sec, expand the role \"AI_QA_TEST_ALSET_Role_$sc\" (create it with the + button first if it does not exist)." "S: 5. Open the \"Action Alert\" dropdown of the role." "S: 6. Tick \"AI_QA_TEST_Review\"." "S: 7. Click \"Save\" (the Save control appears once the role is changed)." "S: 8. Reload the page, return to Security Roles and expand the same role." "S: 9. Open the \"Action Alert\" dropdown again." "N: Rev3 RV-001, RV-012: the scope section title is verified for Site only (\"Site Custom Security Roles\"); confirm the other titles at first execution."
done
a TC-ALSET-060 "S: 1. Click \"Settings\" in the application navigation." "S: 2. Click \"Security Policies\"." "S: 3. Click \"Security Roles\"." "S: 4. Expand the role \"Vu Action Alert - Review\"." "S: 5. Open the \"Action Alert\" dropdown." "S: 6. Inspect the selected and disabled options." "N: Rev3 RV-012."
for id in 029 055; do a TC-ALSET-$id "U: The tester creates the role AI_QA_TEST_ALSET_Role_Unassigned_Assigned (Action Alert = Unassigned and Assigned only) and the QA lead assigns it to a test user who signs in; delete the role afterwards (expand it > Delete) and record it in Workspace\\Test_Data_Ledger.md." "N: Rev3 RV-001."; done
a TC-ALSET-061 "Z: Click \"Alert Center\" and then \"Action Alerts\". => Click \"Alert Center\" and then \"Action Alerts\"; press the \"<\" arrow of the Month range once and click the \"$L\" card." "U: FX-R is only read. The label change is a real Save on the QA workspace authorized by the workspace owner (window of about 3 minutes); restore \"$L\" by Save, reload and re-read." "C: Restore \"$L\" by Save, reload, re-read; list the Saves in Workspace\\Test_Data_Ledger.md; the audit lines of the Saves remain (RESIDUE)." "N: $NR" "N: Rev3 RV-001, RV-007."
navr2 TC-ALSET-061
a TC-ALSET-077 "U: Fixture FX-A (see Note); the Submit button is only inspected, never clicked; Cancel the dialog." "N: $NA" "N: Rev3 RV-001."
nava TC-ALSET-077
nava TC-ALSET-078
a TC-ALSET-078 "K: FX-A1: the alert that TC-ALSET-034 moved to the additional status; setting On; Status Label = $L." "U: Read-only; run after TC-ALSET-034 on FX-A1." "C: None - read-only (FX-A1 is already consumed by TC-ALSET-034)." "S: 1. Click \"Alert Center\" in the application navigation." "S: 2. Click \"Action Alerts\", select the date range \"All\", type the asset name recorded as FX-A1 in the list search and press Enter." "S: 3. Open FX-A1 (its Status is \"$L\")." "S: 4. Click the \"Comments\" tab." "S: 5. Locate the submitted message." "N: Rev3 RV-005: no second Submit; the Submit happens once in TC-ALSET-034."
a TC-ALSET-079 "K: FX-A1: the alert that TC-ALSET-034 moved to the additional status; setting On; Status Label = $L." "U: Read-only; run after TC-ALSET-034 on FX-A1." "C: None - read-only (FX-A1 is already consumed by TC-ALSET-034)." "S: 1. Click \"Alert Center\" in the application navigation." "S: 2. Click \"Action Alerts\", select the date range \"All\", type the asset name recorded as FX-A1 in the list search and press Enter." "S: 3. Open FX-A1 (its Status is \"$L\")." "S: 4. Click the \"History\" tab." "S: 5. Locate the status transition entry." "N: Rev3 RV-005: no second Submit; the Submit happens once in TC-ALSET-034."

# ---------- RV-012 Projects navigation for remaining cases
for id in 054 055; do a TC-ALSET-$id "$PRJ"; done

for id in 011 014 015 016 017 018 062 063; do a TC-ALSET-$id "Z: Reload the page. => Reload the browser tab."; done
a TC-ALSET-069 "Z: Navigate to another application page. => Navigate to another application screen."
for id in 070 071; do a TC-ALSET-$id "Z: Open the export menu on the Action Alerts page. => Open the export menu on the Action Alerts screen."; done
for id in 006 010 011 012 013 024 025 026 064 068 077; do keep TC-ALSET-$id; done
source "$(dirname "$0")/gen_rev3_extra.sh"
# ---------- output
: > "$OUT"
for n in $(seq 1 83); do
  id=$(printf 'TC-ALSET-%03d' $n)
  [ -z "${BODY[$id]}" ] && continue
  printf '\n### %s | %s\n%s' "$id" "${MODE[$id]}" "${BODY[$id]}" >> "$OUT"
done
echo "blocks: $(grep -c '^### ' $OUT)"
