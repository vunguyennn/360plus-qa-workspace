---
trigger: always_on
description: Commit and push cadence authorized by the user for all work in this workspace
---

# Rule 02 - Commit cadence (always on)

The user has explicitly authorized and requires incremental commits and pushes.
- Commit right after each finished feature, task or batch (report set, test-case pack, KB sync batch, script, rule/skill edit). Do not pile work up into one big commit.
- One logical unit per commit. Run `git status` first, then `git add <paths>` for that unit only. Never `git add -A` when unrelated changes exist (this workspace usually has unrelated pending files).
- Commit message: short, what was done (e.g. `Task 163581 timezone: report + checkpoint`).
- Push after each commit: `git push` to the current branch's upstream (`git push -u origin <branch>` if missing). Never force-push, amend or rewrite history unless asked. Never skip hooks. If the push fails (auth, non-fast-forward) stop and report; do not force.
- Never commit credentials: skip `Account\`, `Backup\`, tokens, cookies, passwords, `.env`. If a unit contains them, exclude and tell the user. Push only to the existing remote; never add a new remote the user did not name.
- Before ending a session or a long checkpoint make sure nothing finished is left uncommitted.
- After adding/renaming notes: `bash knowledge/tools/kb_find.sh --build` and commit `KB_Headings.tsv` with the batch. After editing `.claude\rules` or `.claude\skills`: run `knowledge\tools\sync_antigravity.ps1` and commit `.agent\` with it.
