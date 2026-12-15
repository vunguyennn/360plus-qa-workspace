# Agent Workplace

Run `node Tools/QAChromeExtension/workplace/workplace-server.mjs` from the repo and open http://127.0.0.1:4761/. The server listens on loopback only and stays active while Node is running.

The page reads the latest Runner checkpoint every two seconds. Use the current numbered checkpoint for status updates.

## Agent activity

Append events in chronological order under `## Agent activity`. Use one of these five names: `Codex 1`, `Codex 2`, `Codex 3`, `Antigravity Neon`, `Antigravity Hydrogen`.

```markdown
- [queued] Codex 1: Verify the Encryption Key header.
- [running] Codex 1: Encryption Key header: checking the target on QA.
- [blocked] Codex 1: Waiting for QA sign-in.
- [done] Codex 1: Completed the read-only probe.
```

Only a slot whose latest entry is `running` appears in the office. Write `running` after dispatch is confirmed and `blocked` or `done` as soon as the agent reports that outcome. Keep the result in the checkpoint. Existing completion lines under `## Agent completions` also register as `done`; later events in the same file take precedence.
