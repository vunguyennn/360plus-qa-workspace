# TC-BTPL Round 10 - Open Questions (2026-11-22)

Round 10 = 392 cases; 51 revised in total. Round 10 resolved 13 of the 19 Need Verification cases of Round 9 from probes (sections D of the probe report): 244, 246, 247, 251, 256, 257, 289, 294, 295, 301, 302, 303, 305. Expected Results are observed behaviour (CLAR-BT-001), not BA approved.

Still Need Verification (6): 
- TC-BTPL-135 layout at 1707 x 811: the window could not be resized; measured at 1920 x 1080 (Count column 5 px outside the dialog).
- TC-BTPL-197 French copy: needs a temporary account language change (not authorized yet).
- TC-BTPL-236 AD Group and Security Role overlap: needs an AD Group and a Security Role with a known common member.
- TC-BTPL-286 Questionnaire limits: none reached at 101 questions and 60 options; the product limit is unknown (Q-043).
- TC-BTPL-304 Recipient List row count: the list option did not add a row in two tries; needs a list with known members.
- TC-BTPL-306 amber state below 100 percent (Q-054): no sub-100 state could be produced; TC-BTPL-160 to 163 depend on it.

Product questions raised by the observations (defect candidates): silent close without a message on 600-character Name/Title/Subtitle Save (244, 246, 247, 257); Security Role list capped at 20 roles with no further load (301); Make a Copy suffix grows by 2 (203); Estimated Reach never drops below 100% when the channel of a recipient is off (306, 160-163).
Open from earlier rounds: Q-043, Q-045 (BA/Dev), Q-047, Q-048, Q-052.
