# Push-to-Talk (Zello) — QA notes

Sources: suite `Test_Cases\TC_PTT-AUTO.md` (22 cases, 11 Critical, 12 tester notes), `ADO_Digest` rules (grep "Push-to-Talk"), live ADO 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Needs a Zello test network and Portal access for most cases.

## Rules (SOURCE)
- Settings live under Workspace Settings > 3rd Party Integrations > Push-to-Talk: service provider Zello, Channels, Users. Users and Channels stay disabled while required Zello configuration is incomplete (162197). Channel Users must finish loading (162179). Delete icons/buttons are red in Users and Channels (162183, 162184).
- Create or delete a channel writes an audit event (Create Record / Delete Record Permanent) with type, name, user, IP, session, time (161331).
- Subscriptions that cannot cover all Active users without a PTT account show an error message (162100).
- Chat reports will later include channel conversations and PTT transcripts (161401, future).
- Custom security roles have Chat permission values No, Chats & Channels, Chats & Manage Channels (162186).

## Tester notes (unverified)
- 001 and 018: Portal / Active story; 003 test key only; 006 Zello service; 007, 008 retests of 162298, 162299, 162302; 015 SKIPPED_ACTIVE_BUG 162345; 020 audio; 021 needs a second client. OQ-01 and OQ-03 open.
- Never put the Zello key into notes, tickets or evidence.

## Bug state, VERIFIED-ADO 2026-11-13 (web only)
- Active: 162345 (Invite User > New User > Create new PTT user). Resolved: 162298, 162299, 162302, 162352, 163633 (French label). New: 162236 (French Chat Panel not translated), 162186 (Chat permission values).
- Resolved items are retest candidates only after confirming state.

## Pitfalls
- Chat options in custom roles: use your own role and restore it.
- Chips in Chats & Channels list follow `UI_Filter_Chips.md`.

## Design reference (Figma exports, saved 2026-11-13)
- User management: `Figma\PTT_User_Management_PLUS-5650\` (161373). Channel management: `Figma\PTT_Channel_Management_PLUS-5649\` (161926).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
