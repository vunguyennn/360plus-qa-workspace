# ADO digest - rules: 05_Alerts_and_Rules

Machine-extracted from ADO requirements and historical reports (not tested, not current implementation). Closed/Resolved does not prove a fix. Use as reference; the written requirement and live ADO state win. Format: `ID (ADO source) Condition -> Expected [Restrictions]`. Open the dossier: `knowledge\tools\kb_lookup.ps1 <ADO id>`.

- **B142-163359** (ADO 163359) Operational Log is saved while a Note Submitted rule with alert action is enabled. -> Trigger the Note Submitted rule and generate the alert.
- **B142-163365** (ADO 163365) Alert Details address is displayed. -> Show the address associated with the alert and its applicable device coordinates.
- **B143-163243** (ADO 163243) User time zone is UTC-5 with Daylight Saving Time disabled. -> Display Recent Alerts and Project Overview Alert timestamps using configured UTC-5 without DST; comment also flags relative day label yesterday versus today.
- **B143-163260** (ADO 163260) FEMA IPAWS time values are entered or left empty. -> Style validation consistently with Expires Date; show field-specific required messages for empty required values and appropriate 12/24-hour format hints for invalid input. Per comment, accept valid single-digit hour/minute inputs such as 1:3 AM and normalize to 01:03 AM; incomplete time must not sil...
- **B144-163146** (ADO 163146) Recent Alerts list is scrolled past the initial items. -> Load additional alert items rather than stopping at the initial eight.
- **B144-163188** (ADO 163188) FEMA IPAWS details appear in Alert Center Events or full Event Details popup. -> Apply workspace date/time formats to Effective, Onset and Expiration fields.
- **B144-163194** (ADO 163194) Project Rule List displays Device Type. -> Use singular names such as Smartphone instead of Smartphones.
- **B144-163205** (ADO 163205) FEMA Alert Details Alert tab or full alert popup shows date/time. -> Format Send Date/Time and Reference IDs consistently using workspace date and time preferences.
- **B145-163084** (ADO 163084) Note Submitted alert subscription API receives unsupported alertType such as 999. -> Reject the unsupported value with an appropriate validation response rather than HTTP 200 acceptance.
- **B146-162986** (ADO 162986) Recent Stops appears in Alert Detail with workspace 24-hour format. -> Use workspace time format for arrival timestamps, consistently with other alert timestamps.
- **B146-163014** (ADO 163014) FEMA IPAWS list displays Sent. -> Show date and time using workspace preferences.
- **B146-163017** (ADO 163017) FEMA IPAWS Effective, Onset and Expires times are saved. -> Retain entered times and display consistently in List, Details and Info popup instead of resetting to 00:00.
- **B149-162584** (ADO 162584) Rule Send C2 Command selects Landguard b801 tri-bearer Start/Update RF Tracking. -> Display human-readable option labels instead of raw numeric command sequences.
- **B150-162560** (ADO 162560) Every available Info Alert header category is selected. -> Show only All highlighted to represent inclusion of all categories.
- **B151-162493** (ADO 162493) Alert Activity Comment field and Add Comment action render. -> Use compact consistent spacing between input and action.
- **B152-162419** (ADO 162419) Alert is assigned/unassigned. -> Load EP data within reasonable time; source gives no numeric response threshold.
- **B152-162428** (ADO 162428) Note Submitted alerts are filtered/searched. -> Keep header count consistent with actual filtered results.
- **B152-162429** (ADO 162429) Project alert Rule Title filter selects Note Submitted rule. -> Return matching alerts rather than false empty results.
- **B152-162452** (ADO 162452) Alert Center toolbar has narrow supported viewport such as 600px. -> Keep date-range and Filter actions accessible via adapting layout/overflow without offscreen controls.
- **B152-162469** (ADO 162469) Rule Name/Title alert filter options are displayed and selected. -> Avoid unintended duplicate options; select only chosen rule and map selections to correct alert results.
- **B152-162475** (ADO 162475) Assign Alert activity is generated for Note Submitted. -> Use icon appropriate to Note Submitted alert activity.
- **B153-162382** (ADO 162382) Site and associated Subsite rules have been deleted. -> Do not trigger deleted rules or send notifications afterward.
- **B153-162387** (ADO 162387) Note Submit Alert Detail is rendered. -> Show Attachments field.
- **B153-162388** (ADO 162388) Note Submit alert has attachment. -> Place attachment link in Attachments rather than Additional Info.
- **B153-162403** (ADO 162403) Alert Detail Comment UI is rendered. -> Reduce excessive gap between text and action to consistent compact spacing.
- **B153-162408** (ADO 162408) Note Submit Task Assignment sends notification. -> Identify Note Submit Action Alert in title/message and include source Asset as clarified by comment; task/asset text is dynamic.
- **B153-162412** (ADO 162412) Project Info Alerts opens or refreshes. -> Load normally with necessary requests only and stop loading after completion rather than continuous pending endpoint calls.
- **B153-162413** (ADO 162413) Note Submitted rule selects All templates and note uses No Template. -> Do not trigger that template-scoped rule for No Template note, per bug expectation.
- **B156-162237** (ADO 162237) Note Submitted rule is saved with All Note Templates. -> Retain and visibly restore All selection on reopen.
- **B156-162245** (ADO 162245) Project Note Submitted Rule Name/Title filter opens. -> Show only current-project rule values rather than other projects’ options.
- **B156-162253** (ADO 162253) Rules C2 picker includes configurable commands. -> Exclude commands with CMD_CONFIG options entirely per corrected source decision; support for explicit configurable Rule commands is a separate future enhancement, not implicit saved/default execution.
- **B157-162203** (ADO 162203) French Project Rules Trigger column renders. -> Translate predefined triggers such as Note Submitted.
- **B157-162217** (ADO 162217) Home Recent Alerts Trigger filter is used. -> Include Note Submitted/FEMA and return correctly matching results when selected, not merely visible options.
- **B157-162218** (ADO 162218) Note Submitted Trigger configuration renders. -> Remove Action configuration according to source clarification while retaining Advanced Optional and Ignore Duplicates; distinguish this specific trigger control from separate task-assignment notification behavior.
