# Broadcast Templates — probe findings vs knowledge (2026-11-17)

SOURCE: Reports\Broadcast_Templates_Clarification_Probe_20261117.md (rounds 1-5), builds 5.0.0.1152 / 1156 / 1158. Status: OBSERVED (not BA-approved). Rule: specpack-findings-vs-knowledge.

## Knowledge delta
CONFIRMS 4 · NEW 6 · DIFFERS 2

## DIFFERS
- **Total Selected / Estimated Reach.** Knowledge (Broadcast_Events_161037_Knowledge.md ~l.844): Estimated Reach = recipients with a valid channel / Total selected recipients. Observed 1152/1156: Total Selected counts destinations per channel (1 User = Push 16 + Email 1 = 17; All Workspace Users 28+234+19 = 281), including a channel switched OFF; on 1158 Total Selected follows enabled channels (Email-only template: Total 2, Email 2) but the sentence still says "All 18 recipients will receive this broadcast". SUPERSEDED-CANDIDATE: do not use the old recipient-based formula for Templates until BA confirms (Q-037).
- **Expected Recipient List behaviour.** Selecting a Recipient List in a Template copies the members (snapshot); later changes of the source list or Inactive do not change the saved Template (Q-017). Inactive lists are not offered in the dropdown.

## NEW
- Backend rejects Name/Title/Subtitle of 600 chars (POST/PATCH 400, wizard closes silently, nothing saved); 255 accepted; Description and Message ~6000 accepted (Q-020, builds 1152/1156).
- Email Address recipient: local part 64 chars accepted, 65 shows "Invalid email address." and is not added (Q-039).
- Questionnaire: Next disabled with no question; 0 valid answer options -> dialog "Invalid Answers"; 1 option accepted; Edit Question button `Save Question` (Q-014, Q-028).
- Display Rule dependency dialogs `Unable to remove question` / `Unable to move question`; remove persists only after Save Template, Cancel rolls back (Q-015).
- Cancel Scheduled dialog defaults to `Send Follow-up` (Q-029).
- Long recipient name pushes Count/Contact outside the viewport; long values overflow Review > Event Details (Q-032, Q-038).

## CONFIRMS
- Active Event has `Send Follow-Up` with a Broadcast Template field; Draft row opens Edit; Template wizard steps Info/Details/(Questionnaire)/Recipients/Review.

## Knowledge delta 2026-11-22 (Round 7: shared dialog with Broadcast Events; no UI run, writing round)
SOURCE: QA lead chat 2026-11-22 (CLAR-BT-002) + Events Spec Pack updates (e)-(w), build 1199. Spec Pack section 11 of `Reports\SpecPacks\Broadcast_Templates_SpecPack.md`.
- NEW (QA LEAD STATEMENT, not re-observed): the Settings > Templates > Broadcasts dialog and the Alert Center Broadcast Event dialog are one component. Template-only parts: Info step, final Save, no Save as Draft, no Send/Schedule. Events behaviour of the shared steps (Details, Questionnaire, Recipients, Review) is used as the template Expected Result with Basis "Documented + QA derived" (59 cases TC-BTPL-258..316).
- CONFIRMS: Events Spec Pack 2.2 uses the id prefix `settings-broadcast-event-dialog-`, and ADO bugs 162844 / 162846 are filed for both "Broadcast Template / Broadcast Event List > Questionnaire Mode", which agrees with a shared component.
- DIFFERS (open, Q-040): Events Review shows inserted tokens literally (AA[Category]ZZ), while Template R18/B15 and TC-BTPL-050..052 expect Review to resolve them. SUPERSEDED: none yet; the three cases are kept as is until the QA lead decides.
- Still unproven for templates: duplicate Single select options after Save (Q-042), questionnaire limits (Q-043), Esc with a row menu open (Q-044), Review instruction text (Q-041), and the shared-component assumption itself (Q-045).
