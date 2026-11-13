# 360 Portal (Mapping, API Keys, Email, Licensing, Reports) and Reach license gating — QA notes

Sources: suites `Test_Cases\TC_PORTAL-AUTO.md` (43 cases, 19 Critical) and `TC_REACH-PORTAL-AUTO.md` (14 cases, 5 Critical), `ADO_Digest` rules (grep "Reach", "Okta"), live ADO 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Portal access is a separate login: ask the user to sign in; never type or print keys.

## Portal rules and areas (SOURCE)
- Mapping page: providers list with Edit, separate Google frontend and backend/mobile keys, basemaps (add/edit/delete own), overlays including custom WMS (add, edit, delete) shown on the web map (suite 001-011).
- Authorized Workspaces for trackers and Auto Add to Project/Subsite (013-016); API Keys follow the rolled-back 4.6 behaviour (017, OQ-01 Active story); Okta settings hosted vs on-prem (019); Okta enabled makes Identity Management appear under Settings > 3rd Party Integrations (163554, Closed).
- Email outgoing methods incl. OAuth2 (020-023: approved mailbox only); FEMA IPAWS retention (024-025, data deletion: do not run); Google Analytics switch (026); License Keys list/edit (027-028, test keys from Dev only); Workspace Add-ons, expired Cesium license, RF workspace creation (029-031).
- Reports in Portal: Feature Usage, User Engagement, User Details (032-036); Mobile Apps list and App Open Message (039).

## Reach license gating (SOURCE, 161508 and suite)
- Reach is available only with BOTH a valid environment license (Portal > Global Settings > Licensing) AND the workspace Reach add-on enabled by a Portal Administrator. Valid + disabled = unavailable; missing, invalid or expired license = unavailable even if enabled (suite 009-011).
- Scheduled events must not send after expiry (012: one approved recipient only). The response web page must handle an expired license (014).
- Tester notes: 001 and 002 never log the key; 005 Portal audit of license changes (OQ-01); 006 one key per environment (License Manager access).

## Bug state, VERIFIED-ADO 2026-11-13 (web only)
- New: 163509 (Reach License Expired > SMS/Email response page; the suite called it Active, it is **New**), 156260 (Portal User Engagement sort by Workspace ID), 157473 (FEMA IPAWS details Incident ID).
- Closed: 163554 (Identity Management missing when Okta enabled), 162963 and 163396 (license gating UI, per digest).

## Pitfalls
- License and add-on changes are shared workspace state: record original values, restore, ask first.
- Never run FEMA retention cleanup or expiry tests on shared data without approval.
