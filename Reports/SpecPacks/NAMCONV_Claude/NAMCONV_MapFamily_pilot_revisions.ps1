$lines = [System.Collections.Generic.List[string]]::new()
$lines.Add('### TC-NAMCONV-144 | keep')
$lines.Add('Z: 3. NEEDS CLARIFICATION: Q-030 - required duplicate feedback wording and presentation. => 2. NEEDS CLARIFICATION: Q-030 - required duplicate feedback wording and presentation.')
$lines.Add('')
foreach ($id in 52..60) {
 $type = switch ($id) { 52 {'Point of Interest'} 53 {'Geofence'} 54 {'Route'} 55 {'Overlay'} 56 {'Geofence and Point of Interest'} 57 {'Point of Interest'} 58 {'Geofence'} 59 {'Route'} 60 {'Overlay'} }
 $edit = $id -ge 57
 $lines.Add(('### TC-NAMCONV-{0:D3} | keep' -f $id))
 $reference = if ($id -eq 53 -or $id -eq 58) { 'Point of Interest' } else { 'Geofence' }
 $lines.Add("K: Prepare an approved synthetic reference $reference named AI_QA_TEST_NAMCONV_REF in the target Project; record its ID and name. $(if($edit){"Prepare a distinct $type subject named AI_QA_TEST_NAMCONV_OLD and record its ID."})")
 $lines.Add('U: Retain fixtures, restore any changed subject name, Naming settings and known list search; Save, reload and reread. Record audit residue.')
 $lines.Add('S: 1. Open Settings > General > Naming Convention and record the original settings.')
 $switch = if ($id -eq 56) {'Off'} else {'On'}
 $lines.Add("S: 2. Set Require Unique Map Element Names $switch; Save if changed, reload and reread.")
 $lines.Add('S: 3. Open Manage > Map Elements and record the existing search.')
 if ($id -lt 56) {
   $lines.Add("S: 4. Click New Map Element and select $type.")
   $lines.Add('S: 5. Complete the type-specific required inputs using approved synthetic data; if a required control or input is unknown, stop and record Q-031 rather than guessing.')
   $lines.Add('S: 6. Enter AI_QA_TEST_NAMCONV_REF in Name and move focus away; record validation and whether Next or Create is available.')
   $lines.Add('S: 7. Cancel the unsaved creation; restore the original settings and search, Save where needed, reload and reread; retain reference and record audit residue.')
   $lines.Add('E: 1. The duplicate name is rejected across map element types (R3, R4, R16).')
   $lines.Add('E: 2. NEEDS CLARIFICATION: Q-031 - type-specific inputs and entry; Q-013 - required validation wording.')
 } elseif ($id -eq 56) {
   $lines.Add('S: 4. Create a Geofence with AI_QA_TEST_NAMCONV_REF using a valid rectangle and the approved Project; record its ID.')
   $lines.Add('S: 5. Create a Point of Interest with the same name in the approved Project; record its ID. If required inputs are unknown, stop and record Q-031.')
   $lines.Add('S: 6. Reload the list and compare the names and distinct IDs; restore original settings and known search by Save/reload/reread, retain fixtures and record audit residue.')
   $lines.Add('E: 1. Both records persist with the same name and distinct IDs (R3, B44).')
   $lines.Add('E: 2. NEEDS CLARIFICATION: Q-031 - required type-specific creation inputs.')
 } else {
   $lines.Add("S: 4. Open the prepared $type subject by ID; open Overview and locate Name. If this entry or control is unavailable, stop and record Q-031.")
   $lines.Add('S: 5. Enter AI_QA_TEST_NAMCONV_REF and move focus away; record validation and Save availability.')
   $lines.Add('S: 6. If Save is enabled, click Save; otherwise cancel the unsaved edit. Reload the subject and reference and compare names by ID.')
   $lines.Add('S: 7. Restore the subject original name if changed; restore settings and known search by Save/reload/reread, retain fixtures and record audit residue.')
   $lines.Add('E: 1. The duplicate is rejected and the subject retains AI_QA_TEST_NAMCONV_OLD after reload (R3, R16).')
   $lines.Add('E: 2. NEEDS CLARIFICATION: Q-018 - required feedback; Q-031 - type-specific edit entry and control.')
 }
 if ($id -eq 53) { $lines.Add('N: Recheck bug 164126 before execution; do not reproduce its exact New/Active Manage New Geofence missing-message scenario.') }
 if ($id -eq 57) { $lines.Add('N: Recheck bug 164128 before execution; do not reproduce its exact New/Active POI duplicate-edit scenario.') }
 $lines.Add('Z: Basis: Observed in source => Basis: Need Verification')
 $lines.Add('Z: Design status: Defined => Design status: Needs clarification')
 $lines.Add('N: R3/R4/R16 are requirement targets; representative Geofence observations do not directly establish cross-type behavior or this type-specific workflow. B44 applies only to its actual Geofence/POI Unique Off scenario. No case execution is implied.')
 $lines.Add('C: Restore any changed subject name, original settings and known search by Save/reload/reread; retain fixtures and record audit residue.')
 $lines.Add('')
}
[System.IO.File]::WriteAllLines('F:\Claude\Reports\SpecPacks\NAMCONV_Claude\NAMCONV_MapFamily_pilot_revisions.txt',$lines,[System.Text.UTF8Encoding]::new($false))
