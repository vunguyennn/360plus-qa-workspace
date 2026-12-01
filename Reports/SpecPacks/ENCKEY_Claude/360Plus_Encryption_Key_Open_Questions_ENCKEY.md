ID prefix: TC-ENCKEY-

# Open Questions: TC-ENCKEY (Workspace Settings > General > Encryption Key)

Spec Pack: `Reports\SpecPacks\Encryption_Key_SpecPack.md` (sections 1-10, Appendix P1-P31). Builds observed: 5.0.0.1238, 5.0.0.1240 and 5.0.0.1250 (round 6, 2026-12-01). Workbook: `TC-ENCKEY_Encryption_Key_Test_Cases_R1.xlsx` (43 cases); R2 revised 13 cases; **R3 (2026-12-01)**: 48 cases, 043 retired (SRA workspace type is out of scope by user rule 2026-12-01), 044-049 added from the round 6 Spec Pack (persisted forwards and template after a key change, New Tracker and Setup device key, Security Roles table, 10000-character key). IDs 001-042 are unchanged; the question table below was written for R1/R2 and the Affected cases column of Q-005, Q-009, Q-013 and Q-016 now points at the R3 cases.
Round 1 created 2026-11-30. Answer round 2026-11-30: QA author answered from ADO text (descriptions, repro and expected results of the linked items), probes and sibling Settings packs. These answers are not BA-approved: a CLAR in chat is needed before an answer replaces NEEDS CLARIFICATION in the workbook.
Status values:
- ANSWERED-REQ: an ADO requirement or bug expected result gives the target.
- ANSWERED-OBS: observed, and consistent with the other General panels; no requirement exists.
- KEPT-REQ: the requirement is the target and the build deviates.
- OPEN: no source answers it, so BA must decide.

| Q | Question | Affected cases | Proposed answer | Evidence | Status |
|---|---|---|---|---|---|
| Q-001 | Short hex (1 or 63 characters): should the helper text show? | 006 | **Yes.** The helper text "Key must be 64 hexadecimal characters." must show for any value that is not exactly 64 hex characters, including short hex. Build 5.0.0.1238 shows nothing (defect candidate, possible regression of 139256). | Task 139193: "Helper Text (Wrong number of characters entered)". Bug 139256 title: "Display the helper text when text is not 64 hexadecimal characters" (Closed Verified). | ANSWERED-REQ (KEPT-REQ vs build) |
| Q-002 | Keys longer than 64 characters? | 007, 020 | **Reject.** Only exactly 64 hex characters are valid: show the helper text and disable Save for 65 or more. The build accepts and saves 65 and 1000 (defect candidate). | Same helper text and bug 139256 ("not 64 hexadecimal characters"); bug 156736 Expected for the template ("until a valid Encryption Key is entered", "not 64 hexadecimal characters"). AES-256 needs a 256-bit key = 64 hex. | ANSWERED-REQ (KEPT-REQ vs build) |
| Q-003 | Can an admin remove a saved key? | 011 | **No.** The field is required ("AES256 Encryption Key *"), so an empty value must not be saved and the required error is correct. Open point: Cancel disappears when the field is empty. R6 (bug 139299) says Cancel restores the saved value, so Cancel should stay visible. That Cancel part needs a BA yes. | Task 139193 label with "*"; R6 / 139299; B2. | ANSWERED-REQ for no-delete; Cancel-visibility OPEN |
| Q-004 | Unsaved-changes warning? | 015, 016 | **No warning.** The edit is discarded silently, the same as every other General panel (Alerts B10, Devices B5/B6, Media Player B6/B7). A guard would be a new requirement. | Sibling packs; no requirement asks for a guard. | ANSWERED-OBS |
| Q-005 | Key change while a "Workspace Default" forward runs? | 044 (assertion 5) | **No source.** Needs a BA/Dev answer and a receiver that decrypts. Round 6 (B38, B39, 5.0.0.1250): after the key changed A -> B -> A the Workspace Default forward stayed Active and kept its label, the Custom forward kept its own key; which key the server encrypts with is not visible in the UI. | Pack B37-B39, P30. | OPEN |
| Q-006 | Toast after Save? | 018 | **No toast.** The spinner on Save is the only feedback, the same as the other General panels (Devices round 8, Media Player). | Bug 139720 asks only for loading on Save; i18n has no toast string; sibling packs. | ANSWERED-OBS |
| Q-007 | Plain-text key on the panel and in the template list? | 002, 026 | **Plain text is by design.** The task specifies a "Text Field" (not a password field), and the template list has a dedicated "Encryption Key" column (bugs 156713/156721). Masking would be a security improvement, not a defect against the spec. | Task 139193 Component: Text Field; R12. | ANSWERED-REQ |
| Q-008 | Does "Prompt for Hashing and Encryption" use this key? | Not covered | **No.** That dialog has its own "Zip Password *" text field per download/export, plus SHA-256 Hashing and Encryption switches. It does not use the workspace AES256 key, so it is out of scope. | Tasks 131532, 131533 description. | ANSWERED-REQ |
| Q-009 | Security Roles for the panel (AFP/Track/Protect are out of scope by user rule 2026-12-01)? | 048 | **No role permission covers it.** Security Roles are Site Custom roles, and their permission table (Sites, Subsites, Devices, Map Elements, Collects, Files, Rules, Dashboards, Members, Main Menu, Report - ...) has no Settings or Encryption row. Workspace Settings access comes from the workspace admin (User Management "Configure workspace admins"); whether a non-admin can open it is not probed. "Report - Device Forwards" is a role permission, so it controls who sees the report. AFP/Track/Protect are still unknown. | Probe QA 5.0.0.1240, Settings > Security Policies > Security Roles, role "Site Custom Admin" expanded read-only. | ANSWERED-OBS (roles); workspace types OPEN |
| Q-010 | Audit shows old and new key in clear? | 021 | **Recommend masking (security).** Every Settings audit line uses "Field(s) Changed: <field>: <old> => <new>" (Media Player L5, Devices B9), so this follows the generic audit format. No requirement says secrets must be masked. Treat it as a security defect candidate for BA/Dev. | Sibling packs; B21. | OPEN (BA/Dev decision) |
| Q-011 | Message when the workspace has no key? | 028, 033 | **Keep the blocking error dialog; drop the exact-wording assertion.** The bugs require "an error dialog" / "display error message" and blocking, but give no text. The current text "Key must be 64 hexadecimal characters." meets the documented expectation. A clearer wording is a suggestion only. | Bug 156737 Expected, bug 139298 repro; B14, B30. | ANSWERED-REQ |
| Q-012 | Template dialog accepts a non-hex key of 64+ characters? | 025, 031 | **Must disable Save.** Bug 156736 Expected: "The Save button should be grayed out (disabled) until a valid Encryption Key is entered". The build enables Save (defect candidate, possible regression of 156736). | Bug 156736 (Closed Verified). | ANSWERED-REQ (KEPT-REQ vs build) |
| Q-013 | Device Setup tab part of this suite? | 046, 047 (related suite) | **No.** Task 153940 concerns the device's own encryptionKey (Landguard RF, SETargets hasEncryptionKey), not the workspace key. It belongs to the Devices suite. Round 6 probe confirms it: the key is typed in New Tracker, shown in clear in the Setup tab and is independent of the panel key. Cases 046 and 047 are kept here (Scope: Related suite) and can move to the Devices suite. | Task 153940 description; pack B34-B36, P29, P30. | ANSWERED-REQ |
| Q-016 | Device Encryption Key in New Tracker and the Setup tab (Landguard B30 and similar): must it be hex with a fixed length, and should it be masked? Why do the RF models (B60, B62, B63R) have no such field although task 153940 names Landguard RF? | 047 (assertion 3), 046 | **No source.** The field is optional with no validation and no hint at creation, and shows in clear text in Setup. | Pack S7, S14, B34-B36 (5.0.0.1250). | OPEN |
| Q-014 | Forward Device Custom key with non-hex characters? | 031 | **Must disable Activate.** For consistency with the panel (R5, 139251), the template (156736) and the length rule for Forward (139301, 139802), a valid Custom key is 64 hex characters. A non-hex key of 64+ characters must not activate. The build activates and stores it (defect candidate). | Derived from R5, 156736, 139802 (no Forward-specific text for non-hex). | ANSWERED-REQ (derived; BA confirm) |
| Q-015 | Subsite delete dialog without name? | None | **Out of scope.** Report it in the Spaces suite (defect candidate: the name is missing in "To delete , type Delete"). | B33. | Out of scope |

## CLAR-ENCKEY-001 (2026-11-30)
In chat, the QA lead said there is no need to wait for BA ("không cần đợi BA, update workbook R2 luôn"), so the answers above are accepted. The ANSWERED rows count as ANSWERED-CLAR. Workbook `TC-ENCKEY_Encryption_Key_Test_Cases_R2.xlsx` keeps every ID; R1 is kept unchanged.
- Revised in R2 (13 cases): 002, 006, 007, 011 (partly), 015, 016, 018, 020, 025, 026, 028, 031, 033.
- Expected results now follow the requirement even where the build deviates: 006, 007, 020, 025, 031. These are defect candidates and are not filed.
- Still Need Verification (2): 011 (Q-003, whether Cancel stays visible when the field is empty) and 021 (Q-010, keys shown in clear in the audit).

## Summary of the answer round
- ANSWERED-REQ: Q-001, Q-002, Q-003 (no delete), Q-007, Q-008, Q-011, Q-012, Q-013, Q-014.
- ANSWERED-OBS: Q-004, Q-006, Q-009 (roles).
- Still OPEN: Q-003 (Cancel stays visible when empty?), Q-005, Q-009 (workspace types), Q-010.
- Defect candidates against the requirement on 5.0.0.1238/1240: Q-001, Q-002, Q-012, Q-014. Q-010 is a security finding. None is filed: filing only when the user asks.

## Not covered (no case written)
| Scenario | Reason | What unblocks it |
|---|---|---|
| Which key a running Workspace Default forward encrypts with after a key change (Q-005, case 044 assertion 5) | Needs a receiver that decrypts | BA answer plus a test receiver |
| Non-admin access to Settings (Q-009) | Needs a restricted account | Account from the QA lead |
| Template Export columns (S6) | Download approval not given | User approval (skill qa-export-verify) |
| Save failure from the server (3B) | Cannot simulate a server error safely | Dev-provided fault injection |
| Hashing/Encryption prompt in exports (S13, Q-008) | Answered: separate Zip Password, out of scope | — |
| Responsive layout | Only a desktop width was measured | A layout probe at other widths |

## R3 changes (2026-12-01, from Spec Pack round 6, build 5.0.0.1250)
- Retired: 043 (SRA workspace has no panel). Out of scope by user rule 2026-12-01: workspace types other than 360 Plus (SRA/QASRA, AFP, Track, Protect), fr/ar localization, Emitter/Receiver/Sensor Kit devices. No case is written for them.
- Added: 044 (forwards keep Encryption setting after a key change, High, Need Verification for assertion 5 / Q-005), 045 (template Workspace Default unchanged after a key change, derived, not probed), 046 and 047 (New Tracker device key and Setup tab, related suite, Q-016), 048 (Security Roles table has no Settings or Encryption row), 049 (10000-character key, defect candidate like 007).
- Changed: the Activate cases of the Forward group (activates, is blocked, keeps the key after reopening) got a note in the automation rationale: click Activate once and wait 3 to 6 seconds, a second click deactivates the forward (observed 5.0.0.1250).
- Still Need Verification: 011 (Q-003), 021 (Q-010), 044 (Q-005), 047 (Q-016).
- Not covered, added in R3: template saved under Key A then the key changed to the same value in another letter case (no observed behaviour, needs a probe); a restricted user opening Settings > General (needs an account from the QA lead); Save failure from the server (no safe fault injection; tried 65, 1000 and 10000 characters, all accepted).
