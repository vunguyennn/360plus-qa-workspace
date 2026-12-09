// Scope profiles apply to recognizable ticket scenarios, independent of the work item ID.
// Source paths and line ranges reference historical QA scope, not current test results.
const scope = (name, line, reason, matches = [], check = '') => ({name, line, reason, matches, check});
const notesRetest = 'Reports/Retest_Close_Readiness_163897_163946_164020_164021_20261123.md';
const operationalLogCases = /^OPERATIONAL-LOG-AUTO-/i;

export const profiles = [
  {
    name:'Notes rich-text focus', match:/\bnotes?\b.*\b(?:text field box|rich[ -]text editor)\b.*\b(?:click into|focus)\b/i,
    source:notesRetest, suites:operationalLogCases,
    areas:[
      scope('Operational Log > New Log Entry', 13, 'The click target includes blank space and padding in the editable content.',
        [], 'In an empty editor, click the blank bottom area, the blank right area and the left padding separately. Type after each click and verify the editor receives the keystrokes.'),
      scope('Standard Note > Info editor', 15, 'A populated template exercises caret placement beside an existing line.',
        [], 'Open a Standard Note with template text. Click the blank space to the right of a line, then verify caret placement on that line and type.')
    ]
  },
  {
    name:'Operational Log Previous Revisions · Collect fields',
    match:/\b(?:operational log|notes?\b.*\blog)\b(?=.*\b(?:show|previous) revisions?\b)(?=.*\bcollect (?:name|type)\b)/i,
    source:notesRetest, suites:operationalLogCases,
    areas:[
      scope('Operational Log > Previous Revision rows', 36, 'Previous rows must preserve Collect Name and Collect Type from the entry. The cached row checks cover names and types on the current entry.',
        [/one row per entry with all collect names/i, /collect type lists every type/i],
        'Start with an entry containing Image and Video Collects. Edit once with Previous Revisions on and verify both names and types in the previous row. Edit again and verify both previous rows.'),
      scope('Operational Log > CSV và Excel', 38, 'Both exported formats also carry the Collect fields for previous rows.',
        [/excel and csv export of entries/i, /revisions are exported only while revisions are displayed/i],
        'Export CSV and Excel with Previous Revisions displayed. Compare Collect Name and Collect Type for the previous rows against the grid.')
    ]
  },
  {
    name:'Operational Log export parity and encoding',
    match:/\b(?:operational log|notes?\b.*\blog)\b(?=.*\b(?:character encoding|utf-?8)\b)(?=.*\b(?:csv|excel)\b)/i,
    source:notesRetest, suites:operationalLogCases,
    areas:[
      scope('Operational Log > CSV và Excel Date & Time', 45, 'Each exported revision should agree with its grid row. The cached revision export case checks revision time without a format-by-format comparison.',
        [/revisions are exported only while revisions are displayed/i],
        'With Current and Previous rows displayed, compare each Date & Time in the grid to CSV, then compare the same rows to Excel.'),
      scope('Operational Log > Collect Name encoding', 47, 'Excel workbook display and Excel CSV import exercise different paths.',
        [], 'Use a Collect Name with an em dash. Check the XLSX cell displays it correctly. Check the raw CSV bytes and open that CSV in Excel to verify the rendered character.')
    ]
  },
  {
    name:'Operational Log custom Collect name',
    match:/\boperational log\b.*\bcustom collect display name\b/i,
    source:'Reports/PLUS_6000_Resolved_Retest/PLUS_6000_Resolved_Bugs_Retest_Summary.md', suites:operationalLogCases,
    areas:[
      scope('Operational Log > Collect display name', 30, 'The historical repro displays the typed name before save and loses it on reopen.',
        [/custom collect display name is kept after saving/i],
        'Set a custom Collect display name and verify it before Save. Save the log, reopen it and compare the displayed Collect Name with the configured value.')
    ]
  },
  {
    name:'User Profile phone number limit',
    match:/\buser profile\b(?=.*\bphone\b)(?=.*\b50[ -]character\b)(?=.*\bcountry code\b)/i,
    source:'Reports/Retest_163992_20261123/Retest_163992_Summary.md', suites:/^(?:USER-PROFILE|PROFILE)-AUTO-/i,
    areas:[
      scope('User Profile > Mobile & Phone', 13, 'The recorded resolution counts country code and local number together and reapplies the limit on country change.',
        [], 'Check a synthetic value at exactly 50 total characters including country code. Attempt 51 and verify the total stays at or below 50. Change to a country code of a different length and verify the allowed local length is recalculated.')
    ]
  },
  {
    name:'LBS Playback consistency', match:/\blbs\s+playback\b.*\b(?:inconsisten\w*|missing|disappear\w*)\b/i,
    source:'Reports/PLUS_5808_5982_Retest/PLUS_5808_5982_Retest.md', suites:/^MAP-AUTO-/i,
    areas:[
      scope('Playback > LBS shape', 2, 'The historical check used the affected device on the customer path.',
        [], 'Use the affected device with LBS playback data. Sample the LBS shape at multiple timestamps (11 in the historical run), then leave and re-enter Playback and repeat the check.')
    ]
  },
  {
    name:'Recipient List expansion', match:/\bbroadcast (?:event )?templates?\b.*\bexpand\w*\b.*\brecipient lists?\b/i,
    source:'Reports/Bug_163818_Retest_20261117.md', suites:/^BROADCAST-(?:EVENTS|SETTINGS)-AUTO-/i,
    areas:[
      scope('Broadcast Template > Recipients', 7, 'A template can expand a list into individual recipients before an event consumes it.',
        [/manual recipients do not change the selected recipient list/i],
        'Compare a small and a large Recipient List in Template. Confirm one list row with the matching Count on create. Add a manual recipient, Save and reopen, then verify the same list is still one row with the same Count.'),
      scope('Broadcast Event > Create, Draft và Review', 12, 'Events consume template recipients and may count rows differently from delivery destinations.',
        [/select a template and its recipients/i, /recipient list can be added and removed with its count/i, /recipient list and manual recipient can be combined/i, /draft keeps every recipient type and the review counts/i],
        'Create an event with a large Recipient List, then save and reopen a Draft with a list of more than 10 members. Verify one Recipient List row and its Count in each state. Apply a saved template with a list and reconcile its single row Count with Review destinations.'),
      scope('Broadcast > Schedule và Edit', 27, 'The historical follow-up retained row shape when reopening a scheduled event.',
        [/scheduled event keeps every details value when it is reopened/i],
        'Reopen a Scheduled event in Edit > Recipients. Verify one Recipient List row of the expected Type and Count.'),
      scope('Broadcast > Send Now', 29, 'The single-member send verified the status and response grid. The event and Review Recipient List rows were checked before sending.',
        [], 'Confirm the intended post-send surface and expected row type. A single-member fixture cannot distinguish an intact list from expansion. Confirm an approved setup that can distinguish them before any send.')
    ]
  },
  {
    name:'AFP History Reports / phone-input investigation',
    match:/\bAFP\b.*report execution failed.*history reports?.*operations/i,
    source:'Reports/Phone_Number_50char_Impacted_Areas_Retest_20261120.md', suites:/^SITE-DETAILS-AUTO-/i,
    // The historical report explicitly ties this narrow composite failure to the phone investigation.
    areas:[
      scope('AFP Operations > History Reports', 23, 'This is the reported failure. The historical QA investigation checked History with different data.',
        [], 'Recreate the ticket-specific AFP Operations data and run History. A load using unrelated default data does not reproduce the scenario.'),
      scope('Profile và Manage > New User', 7, 'The linked investigation separately compared the phone input boundary across Profile and New User.',
        [], 'Enter 60 digits in Profile Mobile, Profile Phone and New User Mobile. Compare the retained length against the 50-character condition used in the historical QA run.'),
      scope('Map > Share Live Link', 9, 'The prior investigation isolated the raw input limit and conversion to a recipient chip.',
        [], 'Enter 60 digits in the Share Live Link Mobile Number input. Check the retained 50-character boundary and the generated mobile recipient chip.'),
      scope('Manage > Devices > Smartphone', 20, 'Create and edit were separate save and persistence paths in QA.',
        [], 'Compare a 50-digit value and a valid 10-digit control. Verify Save on New Smartphone, then edit Device Details and check whether the state persists after reload.')
    ]
  },
  {
    name:'Operational Log Previous Revisions', match:/\bnotes?\b.*\blog\b.*(?:show|previous).*\brevisions?\b|\boperational log\b.*\bprevious revisions?\b/i,
    source:'Reports/Retest_163946_Previous_Revisions_20261123.md', suites:/^OPERATIONAL-LOG-AUTO-/i,
    areas:[
      scope('Operational Log > Previous Revisions', 9, 'The toggle changes the grid columns and which revisions are displayed.',
        [],
        'On a fresh note, compare unchecked and checked states, Entry Type, and the Current/Previous rows after one edit.'),
      scope('Operational Log > Export CSV', 12, 'The CSV is a separate output that should preserve the visible rows and revision fields.',
        [/revisions are exported only while revisions are displayed/i],
        'Export in both toggle states. Compare visible columns, row counts and each Current/Previous timestamp against the grid after an edit.'),
      scope('Operational Log > Search', 16, 'The previous row stayed visible with its matching Current row even though its text did not match. QA flagged this for BA confirmation.',
        [], 'Edit a note so only the Current text contains “edited”. With Previous Revisions checked, search for “edited” and record both rows. Confirm with BA whether search filters each row or keeps revisions grouped under a matching Current row.'),
      scope('Operational Log > Reopen', 17, 'The historical round observed different checkbox states after Cancel and Save.',
        [], 'Compare Cancel then reopen with Save then reopen. Record the Previous Revisions checkbox state for each path.')
    ]
  },
  {
    name:'Route Create/Edit', match:/\b(?:create\s*[\/-]\s*edit|create and edit|create or edit)\s+routes?\b|\broutes\b.*\bcreate\s*[/\-]\s*edit\b/i,
    source:'Reports/Story_162329_Route_Regression/Story_162329_Regression_2026-11-10.md', suites:/^ROUTE/i,
    areas:[
      scope('Manage > Routes > Follow Streets', 61, 'Choosing a route method and maintaining ordered destinations exercise the core create/edit path.',
        [/route creation method choice/i, /street route from addresses/i, /street route by clicking the map/i, /several destinations/i], 'Check Follow Streets vs Draw Manually, address lookup and map-click destinations. Add, reorder, edit and remove destinations.'),
      scope('Main Map > Draw Manually và Preview', 66, 'The map drawing path and styled preview differ from a route created by entering addresses.',
        [/manual drawing/i, /line styles/i, /colours, line weight and transparency/i], 'Add, move and delete manual points during Create and after reopening Edit, then verify redraw. Check line style, color, weight and transparency in edit preview and after reopening the map.'),
      scope('Overview và Subsite Map Elements', 70, 'A saved route is reused as an editable map element across these surfaces.',
        [/save and edit of the route element/i], 'Save and reopen an editable route in Overview and Subsite Map Elements. Verify the ordered destinations and saved style.')
    ]
  },
  {
    name:'Broadcast Event audit', match:/\baudit logs?\b.*\brecord management\b.*\bbroadcast events?\b|\bbroadcast event\b.*\bcrud\b.*\baudit\b/i,
    source:'Reports/Task_161048/Task_161048_Audit_Logs_Closure_Review.md', suites:/^AUDIT-BROADCAST-AUTO-/i,
    areas:[
      scope('Record Management > Event Create/Edit/Delete', 7, 'Compare the audit output for persisted mutations and an action that was canceled.',
        [/creating an event writes one create record/i, /permanent delete writes/i, /editing records the actually changed fields/i],
        'Record expected audit rows for Create, Edit and Permanent Delete. Verify a canceled edit leaves no extra row.'),
      scope('Record Management > Broadcast Response và filter', 22, 'Response submissions use a distinct audit event and must be retrievable by the task filter.',
        [/email response writes a broadcast event response row/i, /broadcast event and broadcast event response in event name and entity types filters/i]),
      scope('Record details, Event ID và Make a Copy', 34, 'The record must identify the numeric event ID. Copy should create a single row.',
        [/record management columns/i, /creating an event writes one create record/i, /editing records the actually changed fields/i, /make a copy writes exactly one create row/i])
    ]
  },
  {
    name:'User Time Zone / Alberta offset', match:/\brcmp\b.*\btime[ -]?zone offset\b|\b(?:alberta|mountain time)\b.*\b(?:dst|offset)\b/i,
    source:'Reports/Task_163581_Timezone/Task_163581_Acceptance_2026-11-10.md', suites:/^(?:TIME|DATE-TIME|BROADCAST-EVENTS)-AUTO-/i,
    areas:[
      scope('Preferences > Time Zone và toolbar', 22, 'The user time zone is applied after sign-in. Toolbar display is a separate consumer.',
        [], 'Check the Alberta label, locked DST control, preview, Save and re-sign-in. Compare toolbar time for the same instant.'),
      scope('Alert Center và Broadcast Scheduler', 26, 'Alerts format stored timestamps. Schedule for Later reads the user time zone as a default.',
        [], 'Compare Alberta timestamps on Info Alerts and Action Alerts. Check the default zone in Schedule for Later.'),
      scope('Reports và Manage > Devices', 30, 'The prior QA scope compared older DST periods separately from new data, and Device timestamps separately from Reports.',
        [], 'Compare Alberta offsets across historical DST and new dates in History, Stops, Logs, Events and Live Links. Check Last Report and Reported Ago for the same instant.')
    ]
  },
  {
    name:'Favorites Rename', match:/\bfavou?rites?\b.*\brename\b|\brename\b.*\bfavou?rite\b/i,
    source:'Reports/PLUS_5791_Full_Test/PLUS_5791_Favorites_Rename_QA_Summary.md', suites:/^(?:FAVORITES|FAVORITE)-AUTO-/i,
    areas:[
      scope('Favorites > Right-click Rename', 22, 'Context action, keyboard behavior and confirmation dialog are the first retest surface.',
        [/rename/i], 'Check right-click Rename, prefilled current label, initial focus and the approved inline/modal behavior. Verify blank Save, Cancel and Escape.'),
      scope('Favorites > Save và điều hướng', 23, 'A changed label must still resolve the same destination.',
        [], 'Rename with Save and Enter, verify the label updates without refreshing, then reload and open the same destination.'),
      scope('Rename dialog > Cancel/Save alignment', 26, 'Previously measured footer inset differs from the right edge of dialog content.',
        [], 'Measure the Cancel/Save row against the form content edge and compare with a sibling dialog.')
    ]
  },
  {
    name:'Street View visibility', match:/\bstreet view\b.*\b(?:disabl|off|icon|hidden|visibility)\w*\b/i,
    source:'Reports/PLUS_6132_StreetView_Off_Retest/PLUS_6132_StreetView_Off_Retest.md', suites:/^(?:MAP|COLLECTS|INTERACTIVE-DASHBOARDS)-AUTO-/i,
    areas:[
      scope('Main Map và Dashboard map', 2, 'Both maps were checked in the same configuration round.',
        [/street view/i], 'Compare the Street View control with the setting Off and On on Main Map and Dashboard map.'),
      scope('Device popup và Collects Map/Split', 2, 'The existing retest includes the popup and both Collects views, which can expose the same control independently.',
        [/street view/i], 'Compare Street View Off and On in the device popup, Collects Map and Collects Split.')
    ]
  },
  {
    name:'PWA branding', match:/\bweb application\b.*\bre[ -]?brand\w*\s+name\b|\bpwa\b.*\b(?:brand\w*|product name|favicon)\b/i,
    source:'Reports/PLUS_6351_PWA_Rebrand_163662/PLUS_6351_PWA_Rebrand_163662_Summary.md', suites:/^(?:PWA|BRANDING|PORTAL)-AUTO-/i,
    areas:[
      scope('Portal Branding và manifest', 16, 'Product Name and Custom Favicon feed the installed app metadata and browser title.',
        [/manifest.*name|custom favicon|maskable/i], 'Change Product Name and Custom Favicon. Verify browser title, manifest name and 192/512 icon variants including maskable, with the icon coming from Favicon rather than Splash.'),
      scope('Chrome > Install và shortcut', 22, 'The historical run checked the Chrome install path and desktop shortcut.',
        [/install dialog|desktop shortcut/i], 'Confirm Chrome install dialog and shortcut name/icon.'),
      scope('Installed PWA > Branding refresh', 25, 'Branding should follow Product Name and Custom Favicon. The historical run did not establish how an existing install receives the update.',
        [], 'Install with baseline branding, change Product Name and Custom Favicon, then inspect the existing app and shortcut. Confirm the supported update trigger and propagation time before judging the result.'),
      scope('Edge > Fresh install', 26, 'ADO Task 163662 names Edge and specifies installation after sign-in from a frontend page. The historical QA run covered Chrome on Windows 11.',
        [], 'Confirm the supported Edge version. Sign in and navigate to a frontend page, then start a fresh install. Verify the installed app and shortcut name/icon match Product Name and Custom Favicon.')
    ]
  },
  {
    name:'Device Log Archive', match:/\bdevice log\b.*\barchiv\w*\b|\barchive device logs?\b/i,
    source:'Reports/SpecPacks/Archive_Device_Log_SpecPack.md', suites:/^ARCHIVE-DEVICE-LOG-AUTO-/i,
    areas:[
      scope('Manage > Devices > Log: Archive và Restore', 30, 'The object under test is a log entry. Archive changes status while preserving its original content.',
        [/archive state is a status change and content is preserved/i, /archiving one entry/i, /restoring one entry/i, /bulk archive with/i, /bulk restore with/i]),
      scope('Device Log > Status, Search và quyền', 33, 'Default Active, archived-entry search and unauthorized access are distinct cases.',
        [/archived entries are hidden by default/i, /archived entries are searchable only/i, /user without permission sees no status column/i]),
      scope('Reports and Analytics > Logs', 36, 'Users without Archive Records must not see archived log entries in Reports Logs.',
        [/reports and analytics logs exclude archived entries/i]),
      scope('Device Log > Sanitized và Internal Export', 37, 'The two exports differ by permission and inclusion of Archived rows.',
        [/export without archive permission excludes archived/i, /export with permission includes archived/i]),
      scope('Record Management và Undo', 39, 'Archive and Restore audit output and Undo from the toast must both be checked.',
        [/archive and restore create record management audit rows/i, /undo from the toast reverses/i, /undo is reflected.*audit/i])
    ]
  }
];
