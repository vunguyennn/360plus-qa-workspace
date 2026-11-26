# Manage > Devices — QA notes

Sources: suite `Test_Cases\TC_MANAGE-DEVICES-AUTO.md` (51 cases, 18 Critical, tester notes), `ADO_Digest\Rules_07_Devices_and_Integrations.md` (188 machine-extracted rules, grep by ID), live ADO read 2026-11-13. Labels: SOURCE (requirement/rule text), VERIFIED-ADO (state read live), NOT RUN (no UI test for this note; page layout not walked). Rules are not tested behavior; written requirement and live state win.

## Rules worth knowing (SOURCE, rule id / ADO)
- **Command tab and queue** (B009-DEVICE-01..04; 158177, 159346, 162604): queue statuses Queued, Awaiting Ack, Processed, Timeout (queue limit, auto-cancelled), Cancelled by user, Failed; failover adds a record for the new bearer. Queue polls every 3 s while the Command tab is active (ETag, 304 keeps rows). Command text wraps, User Name is the last visible column and is exported. Archived, inactive or deleted device: Command tab and queue export stay accessible, new commands blocked.
- **Config > Features** (157626, 156472, 157621, 158055, 156027, 158599, 163291): Notes, Activity, Help, SOS countdown, Rotate Map, Automatic Collects on Calls are switches or selects, device-template configurable, placed alphabetically. SOS Countdown: No Delay, 3, 5, 10 seconds, first in SOS section, web plus app 4.7+ only. Automatic Collects: media types the device supports plus None, default None, Fun Slots R5.0+.
- **SRA smartphone** (161285): Cancel SOS, Emergency Contacts, Map, PIN Codes, SOS, Home sections and Features Activity/Chat/Files/Home/Sign In are hidden.
- **Collects destination** (155647): selected project or subsite persists; lost permission or deleted destination resets to home, and restoring permission does not restore the old selection.
- **Archive and Move** (157781, 139817/18, 163527, 137626-30): Archive and Move&Archive dialogs carry the warning "Have all records been uploaded..." and need typing CONFIRM; archive is compulsory in a move; the new copy is Active; archive-only choice keeps no successor (163527); Get Settings is hidden for archived or deleted devices.
- **PR500/PR510 schedule** (158332): modem per hour or day, apply to selected hour, next N hours, same hour all days, day or week, shows last applied; no Data Con setting.
- **Device Log archive** (160257, 160908): Archived hidden by default, Status filter Active/Archived below Direction, Archive Records permission needed, toast about 4-5 s, bulk toast counts only actual changes.
- **Landguard radio groups** (163574, by design): import via FRGS or RDSX, manual edit only renames, parameters read-only.
- **Forward/Share filter** (77806, 77809): Shared & Forwarded single select below Status (All default, Forwarded, Shared).

## Tester constraints from the suite (unverified notes)
- Cannot run without special hardware: LBS tracker icon (021), PR500/PR510 connect, log download, modem schedule (029-031), PR400/PR450 schedule (032), Landguard ranging (033), RTMP live view (038). Mark BLOCKED, never PASS.
- Side effects to undo: reactivate a deactivated device (023) or camera (039), unshare (041), restore config on the shared end (017); Archive and Move&Archive dialogs are Cancel-only for testing (045, 046).
- RTMP and RTMPS URL on the Credentials tab (035): never log the token.
- Open questions in the suite: OQ-01 battery/storage/thermal tile, OQ-02 Landguard ranging, OQ-03 excluded sort columns.

## Bug state, VERIFIED-ADO 2026-11-13 (Active/New, device and camera area; list is a title keyword match, not exhaustive)
- Active: 163423 ONVIF camera edit/save NullReferenceException; 163812 custom role with "Select Config Template Only" can edit Device Details and individual config.
- New: 163571 Genetec PTZ overlay controls; 158151 EdgeVis PTZ; 157495 Archiver (RTMP) Setup URL blank after navigation; 157607 RTMP Share Live Link preview "Waiting for stream"; 161090 RTMP Take Photo stops stream; 161114 RTMP recording does not match Start/Stop; 155232 XML StopReason after C2 stop.
- Also open but mobile or legacy (ignore for web): 152477, 155096, 159827, 160915.
- Resolved: 163061 media service stalled reads.
Re-read state right before testing or filing; check duplicates against live ADO plus `ADO_Digest\Bugs_Index.md`.

## Pitfalls
- Sorting: check supported columns and that excluded columns have no sort; sort must survive reload and export (001, 002).
- Shared devices: edit config on the shared end and confirm the owner end (017); move a shared device from the Access card (042).
- Permission cases (016..043): include a role with Config-template-only access (163812 is Active).
- Layout/tile claims need measurement (CS-004).

## Design reference (Figma exports, saved 2026-11-13)
- Device Log archive: `Figma\Device_Log_Archive_PLUS-5011\` (task 160256). Archive / Move & Archive warning dialogs: `Figma\Device_Archive_Warning_PLUS-4429\` (157781). UTP TI/LBS overview cards: `Figma\UTP_Device_Integration_PLUS-3594\` (154969).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.

## Settings > General > Devices (Spec Pack 2026-11-26, build 5.0.0.1220; SOURCE `Reports\SpecPacks\Devices_Settings_SpecPack.md`)
- OBSERVED: two switches, "Allow device move without archiving" (default On per ADO 139816, blank On) and "Require Fixed Asset ID" (default Off per ADO 142708; QA shows On = team-set). Blank workspace (Cameras + Trackers only, Targets apparently off) has no Require switch and no Fixed Asset ID field in New Tracker. One Save/Cancel pair for the panel; form stays dirty after toggling back; no unsaved-changes guard when opening another panel or leaving.
- OBSERVED: each Save writes Audit > Record Management "Edit Record", Entity Type Settings, Entity Name Device, "Field(s) Changed: Allow device move without archiving: true => false".
- OBSERVED Move dialog (switch On): two radios, "Archive the device as part of the move process" preselected, warning text ends "Type Archive below to continue." SUPERSEDED 2026-11-26 by UI: the Archive/Move dialog note above says typing CONFIRM; the live dialog (1220) requires typing `Archive`, case-sensitive ("archive" keeps Next disabled). Move without archive keeps the same device and renames it to <project>_Smartphone; Move with archive renames the old device "<name> - Archived <date>" (Archived) and creates a new Active device; duplicate device name disables Save without an error.
- OBSERVED round 2 (QA, saved then restored): Move Off hides both radios and goes straight to the Archive step; Require Off drops the asterisk and enables Next with only a name; Require On shows helper "Fixed Asset ID is required." and disables Save in Device Details; one Save of both switches writes 2 Audit rows.
- NOT PROBED: Security Roles, REST (143331 still New), export, other workspace types.
- OBSERVED round 5 (QA, 2026-11-26, build 1220): archived device has no Restore/Unarchive (row menu Tags, Reports, Merge, Delete; detail page only Favorite; only Device Name editable); bulk Move saves many devices at once (no Device Name/Target); Move to another workspace removes the device from the source and creates it in the target; with Move switch Off the dialog drops the radios but still requires typing `Archive`. Default Archive Name date format varied (2026/11/26 then 11/26/2026), cause unknown.
- OBSERVED round 6 (QA, 2026-11-26, build 1220): Move to another workspace WITH archive keeps an Archived copy in the source and creates the device in the target (AFP carries Fixed Asset ID, template, app name); the Move workspace dropdown (75 entries) has no SRA workspace; Target Singular options depend on the destination project; **bulk Move with archive hangs** (dialog never closes, only the first device gets an Archived copy, new copy stays in the old project) in 3 attempts with the Move switch Off and On, bulk without archive works. Duplicate archive name gets " - Copy (1)". Candidate bug, not filed (duplicate check pending).
- OBSERVED round 7 (QA, 2026-11-26, build 1223): **SUPERSEDED the round 6 statement "bulk Move with archive hangs"**: archive-Move hangs when a Receiver is involved (single Receiver and bulk Smartwatch+Receiver, Receiver+Emitter all hang, nothing or only the first device is archived); bulk archive of 2 Cameras completes with the switch On and Off; Emitter alone inconclusive. Bug 164073 filed with the bulk wording. Fixed Asset ID (Device Details, Require On): 1 char and Unicode/special chars save and persist; whitespace-only returns server 400 with no UI message; two Active devices may share a value; with Require Off an empty value saves. Export CSV is UTF-16, 34 columns, Excel has a header block, Device Type reads "Smartwatchs". Save of an unchanged Require/Move value sends POST 204 and writes no Audit row. Security Roles > Devices > Actions > Custom lists Forward, Live Links, Move, Share (Yes/No); new role defaults Edit None, Archive None. Bulk Move dialog has no Device Name (names not renamed); single Move has Device Name `<project>_<Model>`. Smart Search does not find by Fixed Asset ID. Archived row menu: Tags, Reports, Merge, Delete. See Reports\SpecPacks\Devices_Settings_SpecPack.md "Vòng 7".
