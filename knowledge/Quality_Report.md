# Knowledge System Quality Report — 2026-10-21

## Created / verified
- `F:\Claude\CLAUDE.md` (27 lines; imports 3 core rules automatically, others on demand)
- 10 rules in `F:\Claude\.claude\rules\` (9 new + azure-devops-bugs.md renamed from azure-devops-bug-reporting.md and extended)
- `F:\Claude\knowledge\INDEX.md`, 8 case studies + INDEX, 4 templates (30 files total)

## Checks
| Check | Result |
|---|---|
| All paths exist | Pass (30 files) |
| Backtick path references valid | 0 invalid |
| CLAUDE.md @imports valid | 0 invalid |
| Plaintext credentials/passwords in rules/knowledge/memory | 0 findings (scanned for the known password strings) |
| Conflicting rules | 0 found (single authoritative rule per behavior; skills/case studies reference rules) |
| Case studies separate facts from assumptions | Yes (Confidence + Verified/User-provided/Inferred labels) |
| Rules loaded automatically | CLAUDE.md + ALL 10 rule files load at startup (Claude Code loads .claude/rules/*.md unless path-scoped); skills (body)/case studies/templates on demand; see Phase 1 update below (corrected 2026-10-21) |

## Limitations / source gaps
1. ChatGPT conversation history: not accessible, not reviewed (user seed only).
2. Only 2 Claude Code transcripts exist locally (one reviewed in depth: this project's main session; the other only skimmed — it concerns a permission-bypass question).
3. CS-008's original incident (missing report files) is USER-PROVIDED and could not be verified.
4. Prompt-listed folders `requirement`, `user guide`, `figma` do not exist; real folders are Requirements, Guides, Figma (documented in INDEX).
5. Bug states in case studies are dated snapshots — rules say to re-verify.
6. Rules are scoped by trigger text inside each file (Claude Code `.claude/rules` path-scoping frontmatter was not used because task-based, not file-based, triggers are needed).
7. Existing folder `Reports\Lessons\` kept (detailed Rename alignment study); old `Bạn ...txt` prompt files left untouched.


## Phase 1 update 2026-10-21
- Procedures moved from always-on rules/playbooks into 7 skills (`.claude\skills`); playbooks folder removed. Only 5 rule files remain always-on.

