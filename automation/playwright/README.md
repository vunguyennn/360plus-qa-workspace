# 360 Plus QA - Playwright runner

Repeatable smoke and regression for 360 Plus (UI only, read-only by default). Uses the installed Google Chrome; no browser download.

## Use
1. One-time sign-in per environment (you sign in by hand; nothing types a password):
   `npm run login -- qa` and/or `npm run login -- blank`
   The session is saved to `auth/<env>.json` (gitignored: never commit, print or share it). Re-run when it expires.
2. Run: `npm run test:qa` or `npm run test:blank`. Runner check without sign-in: `npx playwright test --project=toolcheck`.
3. Result summary: `results/last-run.json` (pass, fail, flaky per test; traces and failure screenshots in `results/artifacts`). Read the summary, not the traces, unless a test failed.

## Rules (see F:\Claude\.claude\rules)
- Environment = Playwright project (`qa`, `blank`); never switch silently.
- A test that only passes on retry is reported flaky, not PASS. A FAIL is re-checked once in Claude in Chrome before it is called a defect (qa-core).
- Test titles start with the case ID (`TC-XXX-NNN`) so results can be written back to the workbook.
- Layout is PASS only with a measured assertion (`boundingBox`), else NOT TESTED.
- Created data is `AI_QA_TEST_` and deleted at the end; no sends except the approved recipient.
