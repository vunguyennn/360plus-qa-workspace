# Case Study — Local Chrome Connection Failures (CS-003)

## Context
Browser-driven QA across sessions. Source: this project's session transcripts (VERIFIED) and the user-provided seed.

## Original Goal
Run real UI tests in the user's authenticated Chrome.

## Observed Problem
Verified events: ToolSearch found no `mcp__claude-in-chrome__*` tools several times; "Browser extension is not connected" after the Claude account changed; "This session has no tab group" (fixed with `createIfEmpty:true`, which opens a NEW group so old tabs are not visible); permission denied per domain (Outlook page text/screenshot, ADO JavaScript); a permission prompt rejected once by the user; Microsoft sign-in page shown in the Outlook tab (user had to sign in).

## Root Cause
Verified: tools load only at session start; the extension must be signed in with the same claude.ai account as Claude Code; site permissions are per domain; sessions lose their tab group.

## Incorrect Approach
Assuming an installed extension works; retrying the same failing call; entering credentials myself; silently switching browser; reusing old tab IDs; reporting results without execution.

## Improved Approach
Follow skill `qa-chrome-troubleshooting`: call tabs_context, then (if needed) createIfEmpty, report the exact error, ask the user for the specific fix (sign in with the right account, `/chrome`, restart Chrome, allow the site), stop after 2-3 failures.

## Permanent Rule
`.claude/rules/browser-execution.md`

## Verification Checklist
- [ ] tabs_context returns tabs  - [ ] Needed domains accessible  - [ ] No fabricated results when blocked

## Sources
Session transcripts under `C:\Users\appvityuser\.claude\projects\f--Claude\`.

## Confidence
Verified.

