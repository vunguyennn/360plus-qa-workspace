# TC-DEVSET Round 7: open questions and not-covered register (2026-11-30)

Workbook: `Devices_Settings_Test_Cases_V3_5_Round7.xlsx` (130 cases). Source of the changes: review `DEVSET_TC_Review_20261130.md`. No new probe in this round: every new Expected cites existing Spec Pack anchors.

## Open questions added in Round 7
| Q | Question | Cases | Status |
|---|---|---|---|
| Q-R01 | Do the Map popup, Alert Detail > Device Info and Reports History show the Fixed Asset ID of a device that has one? (B61 only saw a camera with an empty Fixed Asset ID) | 122, 123, 124 | OPEN: needs a device with a Fixed Asset ID plus a location, an alert and history data |
| Q-R02 | In Arabic, is the Devices panel mirrored right-to-left, and on which side are the switches? | 121 | OPEN: display needs a sign-in in Arabic (the user signs in) |
| Q-R03 | Scope: are SRA, Track, AFP, Collect and Protect in the suite? | 114-119 | ANSWERED-CLAR by default for this round: included as read-only presence checks (Spec Pack candidate J2 is High and 6 bugs exist in this area). The user can still remove them. |
| Q-R04 | The Deleted suffix uses MM/DD/YYYY (095, 099: "Deleted 11/28/2026") while Archive Name follows the workspace Date Format YYYY/MM/DD (069, B30). Is the Deleted suffix meant to follow the workspace Date Format? | 095 | OPEN (BA); the Expected keeps the observed MM/DD/YYYY |
| Q-R05 | For a user whose role has Device Actions > Move = No, is "Move" hidden, disabled or rejected on Save? | 126 | OPEN: needs a custom role and a second account (QA lead) |
| Q-R06 | After deleting an Archived device, does it disappear (like a Camera, 099) or stay with Status "Deleted" (like a Smartwatch, 095)? | 130 | OPEN: the Delete is irreversible; needs owner approval |
| Q-005 (existing) | Message and form state after a failed Save | 125 | OPEN |

## Not covered (stated exclusions)
| Area | Reason | Bug / source |
|---|---|---|
| Emitter and Receiver devices | Removed from scope by the user on 2026-11-27 (few users). The Receiver Move-with-archive hang stays tracked by its bug. | Bug 164073 (Receiver Move with archive hangs) |
| Sensor Kit | Not offered in the New Device menu of the QA workspace (Spec Pack P10); R13 says Require does not apply | R13, bugs 142770, 143331 |
| REST API create/edit device | Out of UI scope; the only open bug of the area is New, so the pack excludes it (section 7) | R14, bug 143331 (New) |
| Two admins saving the Devices panel at the same time | Needs two admin sessions at once | Spec Pack 3B failure row |
| French/Arabic text of the Move dialog and the "Fixed Asset ID is required." helper | Only the Devices panel strings are in the Spec Pack (B62); the other strings were not read | B62 |
| Layout (spacing, alignment, switch colour) | Not measured in the Spec Pack (section 5): NOT TESTED | Bug 148847 (Closed) as reference |
