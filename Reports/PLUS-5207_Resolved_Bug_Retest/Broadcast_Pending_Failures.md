# Broadcast Pending Failures

## 163059 - Follow-up creates a separate Activity entry
- **Preconditions:** Active/completed Broadcast event sent to one approved QA user with Activity/Push on
- **Steps:** Send event (AI_QA_TEST_BE_01) > open event row menu > Send Follow-Up > Send Now > open the notification bell Activity panel
- **Actual:** "Updated Broadcast" entry (4:46 pm) appears in addition to the original "Broadcast Event" entry (4:42 pm)
- **Expected:** Original Activity entry updated; no separate follow-up entry
- **Evidence:** evidence\FAIL_163059_separate_updated_activity_entry.jpg

## 163060 - Completing without follow-up loses response totals
- **Preconditions:** Event with a recipient response (Need Help) 
- **Steps:** Respond Need Help from the Activity panel (details show Need Help 1) > Complete Broadcast > No Follow-up with reason > reload Broadcast Events list
- **Actual:** Recipients 0 of 1, Delivery Channels -, Response Mode None, Responded 0, Need Help 0
- **Expected:** Totals preserved (1 of 1 responded, Need Help 1)
- **Evidence:** evidence\FAIL_163060_totals_zero_after_complete.jpg
