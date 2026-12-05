$out = 'F:\Claude\Reports\SpecPacks\NAMCONV_Claude\NAMCONV_Pilot_SiteDevice_revisions.txt'
$lines = [System.Collections.Generic.List[string]]::new()
for ($id = 139; $id -le 154; $id++) {
  $offset = $id - 139
  $type = @('Camera','Smartphone','Smartwatch','Tracker')[[int][math]::Floor($offset / 4)]
  $variant = $offset % 4
  $toggle = if ($variant -lt 2) { 'On' } else { 'Off' }
  $duplicate = $variant -in @(1,3)
  $value = if ($duplicate) { 'AI_QA_TEST_NAMCONV_REF' } else { 'AI_QA_TEST_NAMCONV_NEW' }
  $lines.Add(('### TC-NAMCONV-{0:D3} | keep' -f $id))
  $lines.Add('S: 1. Open Settings > General > Naming Convention and record the original settings.')
  $lines.Add("S: 2. Set Require Unique Device Names $toggle; Save if changed, reload and reread the switch.")
  $lines.Add('S: 3. Open Manage > Sites and open the prepared target Site.')
  $lines.Add("S: 4. Open Devices, record the search and open the prepared subject $type by name and ID.")
  $lines.Add('S: 5. Open Overview > Device Details and locate Device Name.')
  $lines.Add("S: 6. Enter $value in Device Name and move focus away.")
  if ($variant -eq 1) {
    $lines.Add('S: 7. Record duplicate feedback and Save availability; attempt Save only if enabled.')
    $lines.Add('S: 8. Cancel any unsaved edit, reload and compare the subject and reference names by ID.')
    $lines.Add('E: 1. The duplicate is rejected; after reload the subject retains AI_QA_TEST_NAMCONV_OLD and the reference retains AI_QA_TEST_NAMCONV_REF (CLAR-NAMCONV-039).')
  } else {
    $lines.Add('S: 7. Click Save; reload and compare the subject and reference names by ID.')
    $lines.Add("E: 1. After reload the subject retains $value and the reference retains AI_QA_TEST_NAMCONV_REF (CLAR-NAMCONV-039).")
  }
  $lines.Add('S: 9. If changed, restore the subject name and original Naming settings by Save; reload and reread. Restore the recorded Site Devices search, retain fixtures and record audit residue.')
  if ($variant -ne 1) { $lines[$lines.Count - 1] = $lines[$lines.Count - 1].Replace('S: 9.', 'S: 8.') }
  if ($type -ne 'Smartphone') { $lines.Add("E: 2. NEEDS CLARIFICATION: Q-030 - confirm $type Site entry and edit availability.") }
  if ($variant -eq 1) { $lines.Add('E: 3. NEEDS CLARIFICATION: Q-030 - required duplicate feedback wording and presentation.') }
  $lines.Add('N: Pilot family review: P-NAM-20261205-17 directly observes only a Site Smartphone unique edit with Unique On; P-18 observes Site Smartphone duplicate under On. CLAR-NAMCONV-039 is the basis for the expected On/Off rule; other-type Site capabilities and Site Unique Off were not directly observed.')
  $lines.Add('')
}
[System.IO.File]::WriteAllLines($out, $lines, [System.Text.UTF8Encoding]::new($false))
