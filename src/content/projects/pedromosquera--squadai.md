---
repo: "PedroMosquera/squadai"
name: "squadai"
description: "The agent config you can verify. Declare it once, apply it to seven agent harnesses, fail CI on drift, leaks or overspend."
readmeQualityOk: true
url: "https://github.com/PedroMosquera/squadai"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-agents", "bubbletea", "claude-code", "cli", "cursor", "developer-tools", "github-copilot", "golang", "homebrew", "mcp"]
stars: 10
forks: 2
openIssues: 6
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T13:12:51Z"
lastCommitAt: "2026-12-27T12:46:26Z"
lastReleaseAt: "2026-07-06T14:13:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 51
maintainers: ["PedroMosquera", "fuleinist"]
openGraphImageUrl: "https://opengraph.githubassets.com/fadde8a0958b9a3d4c4703855cc56c03ccddc1ce904d33e56a5340e74347480a/PedroMosquera/squadai"
---

# SquadAI

The agent config you can verify. Declare it once, apply it to every harness, and fail CI when it drifts, leaks, or overspends.

---

A repo that uses coding agents carries config for each one: OpenCode, Claude Code, Grok Build (Cursor), Devin Desktop (Windsurf), VS Code Copilot, Pi and Codex. Each has its own instruction file, MCP file, hooks and skills. The copies drift apart, a token lands in a committed MCP file, a hook runs an unpinned `npx` package, and nobody sees the token bill until it arrives.

SquadAI keeps one declaration in `.squadai/project.json` and writes each harness's native files from it. Then it checks the committed result: drift from the declaration, a security scan of hooks, MCP servers, settings and skills, policy allow-lists, and token budgets enforced inside agent sessions.

---

## Verify in CI

Commit the files `squadai apply` writes, then fail pull requests that drift from `.squadai/project.json` or carry risky agent config:
