---
repo: "signalridge/mare"
name: "mare"
description: "Hyperextensible AI coding agent harness — Rust core with hot-reloadable Lua 5.5 plugins, TUI, RPC, and ACP"
readmeQualityOk: true
url: "https://github.com/signalridge/mare"
homepage: "https://signalridge.github.io/mare/"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["acp", "agent-harness", "agentic-workflows", "ai-agents", "ai-coding", "automation", "cli", "coding-agent", "developer-tools", "extensible"]
stars: 7
forks: 1
openIssues: 184
closedIssues: 166
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-27T15:05:06Z"
lastCommitAt: "2026-11-30T12:38:47Z"
lastReleaseAt: "2026-11-27T15:53:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 88
undervaluedScore: 53
maintainers: ["signalridge"]
openGraphImageUrl: "https://opengraph.githubassets.com/a72504699f760f4d07ec49efd520a33fef548191b5839eaff793f3db06a2f47f/signalridge/mare"
---

At its core, mare is a small Rust kernel that confines processes, keeps sessions durable, renders the terminal UI (`mare-tui`), and runs plugins. The agent loop, tools, model providers, compaction, permission policy, status line, and UI components and themes are Lua 5.5 plugins built on [cordis-lua](https://github.com/signalridge/cordis-lua).

## Highlights

- **Built-in and user plugins**: built-ins use the same public Cordis service and event API as user plugins. Run `mare runtime` to inspect shipped sources; to replace a plugin, provide a same-name definition in a higher-precedence source with `override = true`, then run `/reload`.
- **Rust safety boundary**: OS sandboxing (bubblewrap or Landlock on Linux, Seatbelt on macOS, restricted tokens and an optional enhanced tier on Windows), project trust, crash-safe JSONL sessions, pre-edit file snapshots (`/rewind`), and a Lua watchdog stay in Rust.
- **Configured in Lua**: `~/.config/mare/init.lua` plus trusted `.mare/init.lua`, typed for LuaLS via `mare init`, with git package management (`mare.plugins.add` and `mare-lock.json`) and `mare --clean`.
