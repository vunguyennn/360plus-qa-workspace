# Open Questions - Archive Device Log (DLA)

**Feature:** Manage > Devices > Device Details > Log > Archive/Restore Device Log Records  
**Story / release:** 160252 / PLUS-5011 R5.0  
**Spec Pack:** `Archive_Device_Log_SpecPack.md`  
**Test suite:** `360Plus_Device_Log_Archive_Test_Cases_DLA.xlsx`  
**Observed build:** 5.0.0.1156 (2026-11-17)  
**ID prefix:** `TC-DLA-`  
**Document date:** 2026-11-17  
**Status:** Open questions for BA / Dev / QA review; **no product tests executed by this test-case author**.

## Summary

- **23 open questions**, including requirement decisions, build re-verification and setup/design evidence gaps.
- `Q-009` is intentionally **not open**: the original Spec Pack withdrew its former Q9 about the Status column and recorded the requirement-versus-build discrepancy in **C1**. The generated suite tracks that discrepancy as `Q-012`, without treating it as an approved requirement change.
- **C1 / Q-012:** The `Status` grid column is required by task 160257 but absent on build 5.0.0.1156. Test cases target the requirement and carry **NEED VERIFICATION**; this is a potential discrepancy, **not a confirmed new bug**.
- **C5 / Q-010:** The requirement mentions standard Archive/Restore toast icons, while the observed toast showed the Undo action icon only. Clarify icon intent against the unavailable Figma export. Cases carry **NEED VERIFICATION**.
- Section 7 lists **45 closed bugs: 16 recorded as OK in the source's earlier scan, 2 partially checked, and 27 NOT TESTED**. All 27 remain **regression candidates**, never PASS results for this suite. Closed state alone does not prove a fix.
- **No attachments of Figma export or historical SRA export reference** were provided; links in the pack are not accessible as product evidence.

## Open Questions Register

| Q ID | Category / suggested owner | Question requiring an answer | Affected test cases / scope | Status |
|---|---|---|---|---|
| **Q-001** | Permission - BA / Security owner | For `Devices > Archive = None` and `Archive = Custom > Device Log Entries = No`, is the intended final behavior that the user cannot see Archived entries or access Archive/Restore actions and selection controls? Confirm the precise difference, if any, between None and Custom/No; earlier bug 161980 noted conflicting behavior. | `TC-DLA-093`, `TC-DLA-094` | Open |
| **Q-002** | Permission rule - BA | Is automatically switching `Devices > Archive` to `All` after selecting `Create` or `Delete` an approved product rule, as described in bug 161639? Does the same dependency apply to `Edit` or other record types? | `TC-DLA-082`, `TC-DLA-083` | Open |
| **Q-003** | Mobile copy/behavior - BA / UX | Is mobile snackbar wording (`[#] Device Log Entries Archived`) intentionally different from desktop toast wording (`[#] device log entries archived.`)? Does mobile Restore have a separate snackbar and, if so, what is its approved text/action? | `TC-DLA-118`, `TC-DLA-120` | Open |
| **Q-004** | Audit contract - BA / Backend | What are the approved `Event Name`, `Event Description`, and `Category/Module` values in Record Management for Archive versus Restore? Build 5.0.0.1156 displayed `Archive Device Log Entries` / `Restore Device Log Entries`, but the requirement formally specifies the Additional Information pattern only. | `TC-DLA-073` | Open |
| **Q-005** | Bulk selection - BA / Dev | When Device Log spans multiple pages, does `Select All` select the current page or all filtered records? What count and header checkbox state must be displayed after changing page, and when a new log arrives? | `TC-DLA-114` | Open |
| **Q-006** | Bulk boundary/Undo - BA / Dev | Is there a maximum number of entries for a single bulk Archive/Restore? What should happen at/above that limit? What is the supported Undo behavior when the toast has disappeared or the user navigates away? | `TC-DLA-063`, `TC-DLA-064` | Open |
| **Q-007** | Export after clear - BA / Dev | After clearing a Date Range filter, must Excel export include records according to the **current unfiltered date state** (rather than the previous range)? What exact date scope and expected records should be asserted? | `TC-DLA-105` | Open |
| **Q-008** | Product scope - QA lead / Product | Does acceptance require verification only on **360 Plus QA**, or also on Track, Protect, Collect and AFP, which story 160252 names? If other products are required, provide separate authorized environments and fixtures. | **Scope exclusion**, no DLA case currently covers the other products | Open |
| **Q-010** | **C5 - build discrepancy** - BA / UX / Dev | The requirement asks for a standard **Archive** icon on an Archive toast and a standard **Restore** icon on a Restore toast. Is that a separate, non-interactive **action icon**, or the clickable **Undo** icon (which naturally depicts the opposite action)? Please provide the relevant Figma/mockup or an explicit icon contract. | `TC-DLA-039`, `TC-DLA-040` | **NEED VERIFICATION** |
| **Q-011** | Fixture eligibility - QA lead | An existing role named `Site Custom Viewer` currently shows `Devices > Archive = All` on build 5.0.0.1156, while a *new* custom role defaults to `None`. Is that an intentionally customized/legacy role, and can QA safely use it as a named fixture without altering its shared permissions? | `TC-DLA-075`, `TC-DLA-084` | Open |
| **Q-012** | **C1 - build discrepancy** - QA / Dev; BA only if scope changed | Task 160257 still requires a visible Device Log **Status** column (`Active` / `Archived`) for users with Archive Records permission. It is missing on build 5.0.0.1156 even with Archived records visible. Please re-verify the discrepancy. If intentional removal is proposed, supply a **new explicit BA-approved requirement change**; otherwise retain the current documented target. | `TC-DLA-001`, `TC-DLA-109` | **NEED VERIFICATION** |
| **Q-013** | Design evidence - UX / QA | Can the approved Figma export or measurable design baseline be provided for (a) Archive Records dialog border, (b) Status filter count spacing, (c) No Results grid height, and (d) No Data content centering? The pack contains no approved measurement/reference for these presentation assertions. | `TC-DLA-123`, `TC-DLA-124`, `TC-DLA-125`, `TC-DLA-126` | Open |
| **Q-014** | Environment/reference data - QA lead / SRA owner | Is an SRA QA workspace approved for testing? Supply a safe test Device and the **historical SRA export format** to compare against, as required for regression bug 161607; do not infer that format from 360 Plus. | `TC-DLA-108` | Open |
| **Q-015** | Manual UI path - QA / Dev | After saving `Custom > Device Log Entries = Yes` for a newly created, authorized test role, what are the exact documented UI controls for reopening that role's **Archive Records** dialog to verify persistence? | `TC-DLA-079` | Open |
| **Q-016** | Role fixture/UI path - QA / Security owner | Which named **predefined** role is approved for the test, and by which exact UI control can QA inspect its `Devices > Archive = All` (disabled) and `Device Log Entries = Yes` state? | `TC-DLA-084`, `TC-DLA-085` | Open |
| **Q-017** | Navigation/setup - QA / BA | What is the exact UI entry path and safe, named Team/Project/Site/Subsite fixture for `Members > Add Users > Security Roles`, where `Archive` must precede `Delete`? | `TC-DLA-086` | Open |
| **Q-018** | Report navigation/filters - QA / BA | In `Reports & Analytics > Logs`, which exact UI filter controls and values select the prepared Device and its applicable date/time so an unprivileged user's exclusion of Archived entries can be evaluated? | `TC-DLA-096` | Open |
| **Q-019** | Realtime test setup - QA / Device owner | Who will prepare an owned QA Device and an authorized, repeatable way to generate an incoming Device Log **while the Log list is open**? Supply the expected visible Device name and a safe trigger method so incoming-log regression cases can run. | `TC-DLA-109` through `TC-DLA-113` | Open |
| **Q-020** | Date Range interaction - BA / QA / Dev | What is the documented Date Range input format, its exact Clear control/path, and the visible new-log signal when an in-range Device Log arrives? Are date-range boundaries inclusive? Only specify boundary expectations if confirmed. | `TC-DLA-104`, `TC-DLA-105`, `TC-DLA-113` | Open |
| **Q-021** | Loading/selection safety - BA / Dev | When `Select All` is pressed while the Device Log is loading and the UI briefly shows selections from the previous view (observation F19), what is the intended safe state? Should the action be disabled until the current list is ready, or must the stale selection be cleared before any Archive/Restore command is enabled? | `TC-DLA-115` | Open |
| **Q-022** | Dark Mode baseline - UX / QA | Supply the approved visual/contrast baseline for readable text in Dark Mode `Confirm archive` and `Confirm restore` dialogs (regression bug 161779); no measured contrast threshold was provided. | `TC-DLA-121` | Open |
| **Q-023** | Conflicting bug evidence - BA / UX | Bug 161608's **title** requests a transparent-white Search bar background in Light Theme, but its **Expected Result** describes an unrelated success toast. Which assertion is intended, and what approved design/color reference should QA use? | `TC-DLA-122` | Open |
| **Q-024** | Mobile manual UI path - Mobile QA / Dev | What is the documented mobile navigation path to **Device > Log**, and which exact selection, Archive, snackbar and Restore controls must be used? Supply a safe mobile viewport/device fixture for regressions 162110, 162128 and 162130. | `TC-DLA-117`, `TC-DLA-118`, `TC-DLA-119` | Open |

## Handling notes

1. **Requirement remains the test target.** For C1 (`Q-012`) and C5 (`Q-010`), preserve the explicit requirements and mark the affected cases `NEEDS CLARIFICATION` / `NEED VERIFICATION`; do **not** treat a build observation as automatic BA approval to change the expected product behavior.
2. **A missing setup path or fixture does not invalidate a supported product outcome.** It blocks execution readiness until QA/Dev supplies the named fixture, access or UI path.
3. **Questions are distinct from execution status.** The prior source's statuses `DA XAC NHAN OK`, `MOT PHAN` and `NOT TESTED` do not mean the generated suite was run; the 27 `NOT TESTED` bugs remain regression candidates.
4. **Safety:** Run archive/restore only on explicitly QA-owned entries, restore entries modified by the test, use owner-approved synthetic roles and do not modify an existing shared role without authorization. Do not delete audit records.
5. After receiving decisions, send answers in the exact form `Q-###: <answer>` together with the baseline workbook. Revise only affected cases and preserve all test case IDs.

### BA / QA answer template

```text
Q-001: ...
Q-002: ...
Q-010: ...
Q-012: ...
```

**Reference:** `Archive_Device_Log_SpecPack.md` - sections 1, 1B, 2A-2C, 3, 4, 5, 6, 7, 8 and 10; `360Plus_Device_Log_Archive_Test_Cases_DLA.xlsx` - `Test Cases` sheet.  
**Execution:** Not Run.
