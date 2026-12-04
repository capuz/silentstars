---
repo: "tmgr-dev/frontend"
name: "frontend"
description: "Task manager app"
readmeQualityOk: true
url: "https://github.com/tmgr-dev/frontend"
homepage: "https://tmgr.dev"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [58, 24]
stars: 5
forks: 1
openIssues: 7
closedIssues: 3
watchers: 1
contributors: 7
recentReleases: 8
createdAt: "2019-12-08T12:01:07Z"
lastCommitAt: "2026-12-04T03:00:36Z"
lastReleaseAt: "2026-09-26T21:44:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 86
undervaluedScore: 83
maintainers: ["acrossoffwest"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d30c68ef139b444c7f0362d099df32247707cbf5dabb84a01c3ef30d378b1cc/tmgr-dev/frontend"
---

# TMGR frontend

Source of the [TMGR](https://tmgr.dev) web app, the TMGR Desktop app and the `tmgr` command line tool. TMGR is a task manager that also supervises AI coding agents.

- Web app: Vue 3 and Vite, served at https://tmgr.dev.
- Desktop app: Tauri, with local workspaces that never touch the cloud, a built-in updater and a plugin system.
- `tmgr` CLI: work on tasks from the terminal (`tmgr start`, `tmgr done`).
- Agent runner: runs Claude Code and Codex sessions in an OS sandbox. You can watch a session (`tmgr attach`), stop it and roll back its changes.
- Manager chat: one chat on your desktop and your phone that sees and drives your agent sessions. The chat is end-to-end encrypted; the server relays ciphertext only.
- Decisions: agents send a question card with options. You answer once, on the desktop or the phone.

Trust point: runner execution is local only. The TMGR server and the web app never send commands to a runner.

The backend is a separate repository and is not public, so the web app needs a TMGR API to talk to. Chat and Decisions on a phone need the TMGR iOS app, which is also separate; there is no Android app.
