---
repo: "QuakeWang/forkeep"
name: "forkeep"
description: "Let your coding agent delegate to another — Codex, Agy, Claude Code, Cursor — each in an isolated Git worktree with a persistent session. They work in the background; you review diffs, steer, or take over anytime."
readmeQualityOk: true
url: "https://github.com/QuakeWang/forkeep"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["agent-orchestration", "ai-agents", "antigravity", "claude-code", "cli", "codex", "coding-agent", "cursor", "developer-tools", "git-worktree"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-22T06:53:09Z"
lastCommitAt: "2026-12-26T10:25:54Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["QuakeWang", "liwuhen", "lds56"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3788d54ed8f6e94078a76f25c98531dc24b54a05f17a4a1f7eee19529b9fea4/QuakeWang/forkeep"
---

# forkeep

Fork local CLI coding agents, keep their sessions and workspaces under control.

Forkeep is a lightweight, headless Go daemon and CLI for coordinating local `codex`, `agy`, `claude`, and `cursor` CLI workers over a Unix domain socket. A task owns a workspace and a resumable provider session; each turn creates a dispatch with its own process group, structured status, diff inspection, and logs.

## Scope & non-goals

Forkeep focuses on **CLI-first, single-machine, agent-to-agent delegation**:

- **In scope**: asynchronous `spawn` / `wait` / `send` / `diff` / `logs` / `close` orchestration, persistent per-repo partner sessions (`--name` + `--reuse`) with workspace delta notices, Git worktree isolation (`--worktree new`), bounded reports for LLM coordinators, and version-matched skill installation (`install-skill`).
- **Non-goals**: no desktop GUI, no interactive PTY terminal multiplexer, no cross-host SSH/WSL routing, no pre-warmed worktree pool, and no Windows support.
