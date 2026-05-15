# agent-kanban ideas

## UI
- Card actions: archive / unarchive / delete via `Agent.archive`, `Agent.unarchive`, `Agent.delete`
- "Archived" filter toggle flipping `includeArchived` on `Agent.list`
- Run history drawer per card via `Agent.listRuns(agentId)` (status, durationMs, prUrl, result)
- Model picker with `params` and `variants` from `Cursor.models.list` (e.g. `thinking: high`)
- Filter by PR URL using `prUrl` on `Agent.list`

## Live activity
- Side panel streams the active run: `Agent.resume` + `Agent.getRun` + `run.stream()`
- Use `onDelta` for per-token text-delta updates
- Cancel button wired to `run.cancel()`; status reflected via `onDidChangeStatus`
- PR badge updates mid-stream from `run.git.branches[].prUrl` on `status: FINISHED`

## Capability extensions
- "Send follow-up" composer on cards via `agent.send(message)` on a resumed agent
- Image prompts: `agent.send({ text, images: [{ data, mimeType }] })`
- Per-agent MCP toggle (Linear, GitHub, etc.) via inline `mcpServers` on `Agent.create`
- Subagent presets (`code-reviewer`, `test-writer`) via `agents: { ... }` on create
- "Inject secrets" textarea filling `cloud.envVars` (names can't start with `CURSOR_`)

## Different runtime / shape
- Local runtime tab: `Agent.list({ runtime: "local", cwd })` against a working tree
- One-shot mode using `Agent.prompt(...)` instead of create+send
- Usage panel aggregating `durationMs` + `turn-ended` `usage` tokens
