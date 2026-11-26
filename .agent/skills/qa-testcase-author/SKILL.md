---
name: qa-testcase-author
description: Write a 360 Plus test-case suite from a Spec Pack under the team V3.5 rules (ten-column one-sheet Excel, TC-<PREFIX>-NNN, group header rows, @smoke = Critical/High), raise its own Open Questions, answer them from the pack and by probing the QA UI in Chrome, then revise the affected cases and re-validate. Also revises an existing GPT/team workbook (Round N) by resolving its open questions. Use for "tạo test case", "viết test case từ spec pack", "tự open question rồi tự lấy answer", "update test case theo open question", "revise TC-<PREFIX>".
---

# QA Test-case Author (write -> question -> probe -> revise)

Policy = the team V3.5 rules, read once per task (do not paraphrase from memory):
`Reports\SpecPacks\GPT\V3.5\GPT_Rules_V3_5.md`, `GPT_Skill_Generate_TestCases_V3_5.md`, `Project_Instructions_V3_5.md` (amendment 2026-11-12: Tag column, group rows, ID naming).
Project rules still apply on top (qa-core, browser-execution, test-data-safety, token-optimization, specpack-findings-vs-knowledge, commit cadence).

**One deliberate difference from the GPT rules:** GPT is documentation-only (R1.3). This skill adds a PROBE phase that uses the QA UI to answer questions. Probe results are written into the Spec Pack first (as an observation section), then cited as evidence. Observed is not BA-approved unless the QA lead says so in chat. Record that permission as `CLAR-<PREFIX>-###` (example: "không cần đợi BA, test lấy expected result").

## Phase 0 - Intake (tokens: read once)
1. Find the Spec Pack (`Reports\SpecPacks\<Feature>_SpecPack.md`) and earlier probes (`kb_find.sh <feature>`, `Reports\*Probe*`). For a revision, also find the baseline workbook (often in `Downloads`). Copy it into `Reports\SpecPacks\GPT\V3.5\<PREFIX>\` before editing.
2. Dump a workbook to text: `knowledge\tools\dump_tc_xlsx.ps1 -Xlsx <file> -Out <scratchpad>\x.txt`. Validate it: `knowledge\tools\check_tc_xlsx.ps1 <file>`.
3. Read the build in Avatar > About when the probe needs the UI. Log it in `Workspace\QA_Build_Version.md`.

## Phase 1 - Author (new suite)
- Write a compact source file `Reports\SpecPacks\<PREFIX>_Claude\<PREFIX>_cases_src.txt`. The format is described in the header of `Reports\SpecPacks\DLA_Claude\DLA_cases_src.txt`. Groups use `@@`, cases use `## Priority | Type | Title`. Test Data uses R/C/I/U, steps S (macros), expected results E. Notes use Src/AE/Ph/B/DS/Rd/AS/AR/SR/CL/Q/X.
- Add the feature's tokens and macros (navigation paths, fixtures) to `knowledge\tools\build_tc_xlsx.ps1`; DLA tokens are the example.
- Coverage rules come from V3.5 R3-R4:
  - One principal outcome per case. A static inventory is one case.
  - Fixtures are literal and real (devices or records named in the pack); never invent records the UI cannot create.
  - Every assertion cites a pack anchor. Anything unknown becomes `NEEDS CLARIFICATION: Q-###`.
- Build the workbook: `build_tc_xlsx.ps1 -Src <src> -Out <xlsx>`. Validate until 39/39 PASS.

## Phase 2 - Open Questions
List every Q as `Q-### | question | affected case IDs`. Answer each one from the pack first (sections, earlier probes, chat CLARs). Mark each Q:
- ANSWERED-OBS
- ANSWERED-CLAR
- KEPT-REQ (the requirement stays the target while the build deviates)
- OPEN

Save the list as `<PREFIX>\..._Open_Questions_<PREFIX>.md`.

## Phase 3 - Probe the UI for OPEN questions (only when the user asks to test or "lấy answer")
- Use the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping) on the user's local Chrome: one ToolSearch for the tools, then `tabs_context_mcp`, then a new tab, closed at the end. Never type passwords: if the sign-in page shows, ask the user to sign in.
- Choose the cheapest safe probe:
  - read-only first;
  - otherwise a wizard you Cancel;
  - otherwise one archive/edit on an existing record that you restore in the same session.
- Never Send or notify, except as allowed by test-data-safety: one approved recipient, and only after checking the counts on the Review step.
- Never do bulk-limit or destructive probes on shared data.
- Do not create synthetic data without the user's go-ahead. When you do, prefix it `AI_QA_TEST_<PREFIX>_`.
- Batch the probe steps. Read results as DOM text (filter out `= ? &`). Take a screenshot only for layout or proof. Stop after 2 identical failures (qa-chrome-troubleshooting).
- Watch for side effects that persist and restore them: filters kept between visits (for example Reports Device Select), toggles, Time Format. Delete downloaded files. Write every touched record in `Workspace\Test_Data_Ledger.md`.
- Some things cannot be probed (mobile viewport when the window is maximized, the native app, language preference, no safe overlap fixture). Mark these NOT TESTED and say why.

## Phase 4 - Revise and re-validate
- Write the observations into the Spec Pack as a new section with anchors (P1..Pn), the build and the date. Update the Spec Pack's Q table.
- Turn answered Qs into definite Expected Results with Basis "Observed in source" (or "Documented + QA derived" with a Derivation line) and a `Clarification:` note line.
- **Do not turn a defect candidate into an expected result:** silent data loss, a screen that contradicts itself, a requirement-vs-build deviation. Keep the observed part definite and keep the questionable part as `NEEDS CLARIFICATION` + `NEED VERIFICATION` (KEPT-REQ).
- Apply the changes:
  - **New suite:** edit the src file, then rebuild.
  - **Existing workbook:** keep the IDs and use `knowledge\tools\revise_tc_xlsx.ps1 -In <RoundN> -Out <RoundN+1> -Rev <revisions.txt>`. In the revisions file, mark each case `### ID | resolved` or `### ID | keep`, followed by its `E:` and `N:` lines.
- Re-run the validator. Recount: Defined, Need Verification, setup pending, planned smoke versus execution-ready smoke.

## Phase 5 - Close
- Add the findings to the module knowledge note as a "Knowledge delta" (NEW/DIFFERS/CONFIRMS, rule specpack-findings-vs-knowledge). Then run `kb_find.sh --build`.
- Commit and push the batch. Stage only its files and never include downloads, log content or credentials.
- Last step, without asking (user rule 2026-11-25): publish the workbook over the module's R5.0 file in `F:\Test Case Knowledge` with `powershell -File knowledge\tools\publish_tc_r50.ps1 -Source <repo workbook> -Target "<R5.0 file>" -Note "<N cases, what changed>" -Check` (checks, MD5 copy, `manual_kb_sync.sh`, commit and push of the sync state). It stops if the user edited the target since the last sync: report that, do not force. One line in the reply.
- Reply in Vietnamese, result first:
  - counts and the file links;
  - a Q table (answered and how; still open and why);
  - data touched and its cleanup status;
  - what needs the user (another account, a send approval, a BA baseline).

## Reference runs
- New suite plus 2 probe rounds: TC-DLA (`Reports\SpecPacks\DLA_Claude\`, pack section 2E).
- Revision of a GPT Round 5 workbook: TC-BTPL Round 6 (`Reports\SpecPacks\GPT\V3.5\BTPL\`; probe report `Reports\Broadcast_Templates_Clarification_Probe_20261117.md`).

## Option-combination matrix (added 2026-11-20, CS-019)
- Phase 1 starts with the dimension list: option fields and their values (for Broadcast Events: Category 5, Priority 4 with Category defaults Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low; Response Mode None / Standard Response / Questionnaire) crossed with actions (Draft, Send Now, Schedule, Follow-Up, Make a Copy, filter, sort). Rule `.agent\rules\tc-option-combinations.md`.
- Every value gets default and override cases; no fixed value for a tested dimension in `@PRE` macros; sends are pairwise and counted in the Test Data sheet.
- Mark undefined behaviour NEEDS CLARIFICATION with an OQ (examples in BROADCAST-EVENTS-AUTO OQ-16..21).
- "Viết / update test case" never starts Phase 3. Run the UI only when the user asks ("chạy", "test thật", "lấy answer"). Reference: BROADCAST-EVENTS-AUTO sheet "Category Priority Response Mode".
