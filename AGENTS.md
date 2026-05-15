# AGENTS.md

## Cursor Cloud specific instructions

This repository is the **Cursor Cookbook** — a collection of independent example projects under `sdk/` demonstrating the Cursor SDK. There is no root-level workspace; each sub-project is self-contained.

### Projects overview

| Project | Type | Dev command | Lint | Typecheck |
|---------|------|------------|------|-----------|
| `sdk/quickstart` | Node CLI | `pnpm dev` | — | `pnpm typecheck` |
| `sdk/app-builder` | Next.js | `pnpm dev` (port 3000) | `pnpm lint` | via `next build` |
| `sdk/agent-kanban` | Next.js | `pnpm dev` (port 3001) | `pnpm lint` | via `next build` |
| `sdk/dag-task-runner` | Node CLI | `pnpm dev -- --dag ...` | — | `pnpm typecheck` |
| `sdk/coding-agent-cli` | Bun CLI | `bun run dev` | — | `pnpm typecheck` |

### Key notes

- **No root workspace**: Each project has its own `pnpm-lock.yaml`. Run `pnpm install` separately in each sub-project directory.
- **Node.js >= 22** is required (already available via nvm).
- **pnpm** is the package manager for all projects (declared via `packageManager` field).
- **CURSOR_API_KEY** environment variable is required for any SDK operation that calls the Cursor API. Without it, the Next.js apps render onboarding screens and the CLI tools exit with an auth error.
- **`sdk/coding-agent-cli`** additionally requires Bun >= 1.3 for its native TUI renderer (`bun:ffi`).
- **`sdk/dag-task-runner`** has a useful `pnpm init-canvas` command that renders the initial canvas without needing an API key — useful for verifying the project works.
- **`sdk/agent-kanban`** may show a pnpm warning about ignored build scripts (msw, sharp, unrs-resolver). This is expected — the `pnpm.onlyBuiltDependencies` field in its `package.json` only allows `sqlite3`. The app works without those postinstall scripts.
- To run the Next.js apps on non-default ports, use `pnpm dev --port <port>`.
