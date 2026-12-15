# QA Runner checkpoint AH (2026-12-15)

Continues AG. Vu requested a one-hour window and completion updates for two Codex and two AGY slots. Verified outputs or blockers for all four slots. The eligible work stopped early after both Codex workers failed and both AGY workers completed their synthetic tasks.

| Slot | Work | Verified outcome |
| --- | --- | --- |
| Codex a1 | All Dashboard Non-Interactive 041–045, step 5 | BLOCKED. After Vu explicitly confirmed sending this inventory to Codex CLI, the original launcher started. CLI could not read its brief because its Windows Core process lacked package identity. Exit 0 at 20:49:11, no report.md. Log: F:/Claude_codex_work/a1/all-dashboard-ni-ah2/run.log. |
| Codex a2 | Alert Center probe shortlist | BLOCKED. Same launch authorization and package-identity failure. Exit 0 at 20:49:10, no report.md. Log: F:/Claude_codex_work/a2/alert-center-ah2/run.log. |
| AGY Neon | Synthetic overlay and click checks | Two verified CLI outputs, 5 initial vectors and 4 follow-up vectors. Logs: F:/Claude_agy_work/runner-ah-neon/run.log and F:/Claude_agy_work/runner-ah2-neon/run.log. |
| AGY Hydrogen | Synthetic P2 eligibility checks | Two verified CLI outputs, 6 initial vectors and 4 follow-up vectors. Use follow-up V1–V4 to correct the initial assumption that sharing a selector across distinct contexts disqualifies a step. Logs: F:/Claude_agy_work/runner-ah-hydrogen/run.log and F:/Claude_agy_work/runner-ah2-hydrogen/run.log. |

The coordinator cross-checked the Dashboard inventory lines 188, 193, 198, 203 and 208 for Name, Description, Layout, Access and Tags respectively. Each requires a second sort click after ascending setup and remains NOT TESTED. The Alert Center inventory lists the Alert wizard step after opening Project Rules and New Rule. Its readiness requires an eligible QA project and reaching that wizard state without saving. Alert detail steps require a matching record and, where specified, the selected role or alert status. Keep these NOT TESTED.

Local Chrome showed a signed-in QA tab with Runner and an in-progress Encryption Key run at case 2 of 48, with one saved result. The coordinator only read that state. No tab was created, no draft was changed, no QA data was changed, and no fresh About build was read. The build label in the open Runner belongs to the existing run. No new P1 observations or P2 merge; no extension code change. An attempted local Node test invocation was blocked by the managed process pipe before starting.

Resume when the external Codex CLI can read a local brief. Use the Dashboard P1 fixture and sort prerequisites from AG and the Alert Center wizard probe from AE. For P3, use a Runner profile without an active draft or wait until the Encryption Key run is finished. Keep both comparator state and test fixture prerequisites in the evidence. Do not retry the same CLI fault without a changed condition.
