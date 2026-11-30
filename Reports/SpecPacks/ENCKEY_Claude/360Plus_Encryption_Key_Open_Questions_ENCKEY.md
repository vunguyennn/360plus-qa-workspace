ID prefix: TC-ENCKEY-

# Open Questions: TC-ENCKEY (Workspace Settings > General > Encryption Key)

Spec Pack: `Reports\SpecPacks\Encryption_Key_SpecPack.md` (sections 1-10, Appendix P1-P27). Builds observed: 5.0.0.1238 and 5.0.0.1240. Workbook: `TC-ENCKEY_Encryption_Key_Test_Cases_R1.xlsx` (43 cases). Date: 2026-11-30.
Status values: ANSWERED-OBS (answered by an observation in the pack), ANSWERED-CLAR (answered in chat by the QA lead), KEPT-REQ (the requirement stays the target while the build deviates), OPEN.
No question has a BA answer yet. Q-### numbers follow the pack's Q1-Q15.

| Q | Question | Affected cases | Status |
|---|---|---|---|
| Q-001 | On the panel, 1 or 63 hex characters keep Save disabled but show no helper text. Task 139193 asks for "Key must be 64 hexadecimal characters." when the number of characters is wrong. Should the helper text show for short hex? | 006 | KEPT-REQ (R4 is the target) |
| Q-002 | The panel enables Save for keys longer than 64 hex characters (65, 128, 1000), and the server saves them. AES256 needs exactly 64 hex. Should anything above 64 be rejected? | 007, 020 | OPEN |
| Q-003 | Emptying the field removes Cancel and Save, so a key can be neither cleared nor cancelled. Can an admin remove a saved key? If yes, how; if no, what message should show? | 011 | OPEN |
| Q-004 | No unsaved-changes warning is shown when you open another panel or leave the page while the key is edited. Is a warning required? | 015, 016 | OPEN |
| Q-005 | A forward with "AES256 Workspace Default" is running and the panel key is then changed. Does that forward use the new key or keep the key it started with? | Not covered (needs a receiver that decrypts) | OPEN |
| Q-006 | After Save there is only a spinner: no toast, and no success or error strings in i18n. Should a success or failure message be shown? | 018 | OPEN |
| Q-007 | The key is shown in plain text on the panel and in the Device Forward template list (Custom key). Is that intended for every admin, or should it be masked? | 002, 026 | OPEN |
| Q-008 | Do "Prompt for Hashing and Encryption" (Collects Download and Reports/Lists Exports, tasks 131532/131533) use this key? | Not covered | OPEN |
| Q-009 | Which Security Role permissions control viewing and editing this panel? Do AFP, Track and Protect workspaces have the panel? | Not covered (043 covers SRA only) | OPEN |
| Q-010 | Audit Logs > Record Management shows the old and new key in full, in clear text, for each Save (even 1000 characters). Is that intended? | 021 | OPEN (defect candidate) |
| Q-011 | Without a workspace key, both saving a Workspace Default template and Activating a Workspace Default forward show "Key must be 64 hexadecimal characters.", and no warning appears before the click. Should the message say the workspace has no Encryption Key? | 028, 033 | OPEN (block itself observed and expected per R8/R12) |
| Q-012 | The template dialog (AES256 Custom) enables Save for 64 characters or more even with non-hex characters, and shows no hint. R12 and bug 156736 require an invalid key to disable Save. | 025, 031 | KEPT-REQ (R12 is the target) |
| Q-013 | Is the device Setup tab (task 153940, a key on Landguard RF devices) related to this workspace key, or does it belong to the Devices suite? | Not covered | OPEN |
| Q-014 | The Forward Device dialog enables Activate for a Custom key of 64 characters or more with non-hex characters ("G", space, "0x"), and the server stores and activates that key. Is this a defect? | 031 | OPEN (defect candidate) |
| Q-015 | The permanent-delete dialog for a Subsite reads "To delete , type Delete" with no Subsite name. This is outside Encryption Key scope. | None (Spaces suite) | OPEN |

## Not covered (no case written)
| Scenario | Reason | What unblocks it |
|---|---|---|
| Key change while a forward is running (Q-005) | Needs a receiver that decrypts the forwarded data | BA answer plus a test receiver |
| Security Roles for the panel (Q-009, S9) | No documented role rule | BA answer plus a restricted test account |
| Template Export columns (S6) | Download approval not given | User approval (skill qa-export-verify) |
| Device Setup tab, Landguard RF (S7, Q-013) | Device-level key, no such device on QA | BA scope decision |
| AFP, Track, Protect workspaces (S10) | No such workspace available | Workspace access |
| Save failure from the server (3B) | Cannot simulate a server error safely | Dev-provided fault injection |
| fr/ar rendering (S12) | Dropped by the QA lead on 2026-11-30 | None |
| Hashing/Encryption prompt in exports (S13, Q-008) | Relation to this key unknown | BA answer |
| Responsive layout | Only a desktop width was measured | A layout probe at other widths |
