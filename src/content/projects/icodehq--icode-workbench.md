---
repo: "icodehq/icode-workbench"
name: "icode-workbench"
description: "Run a fleet of agents. Keep the judgment. The open-source agent development environment for Claude Code, Codex, OpenCode, and Pi on Windows, Linux, and macOS — local, WSL, and remote hosts, Git worktrees, real terminals, and review in place. No telemetry."
readmeQualityOk: true
url: "https://github.com/icodehq/icode-workbench"
homepage: "https://icodehq.vercel.app/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [50, 31]
topics: ["agentic-development-environment", "git-worktrees", "parallel-agents", "task-orchestration", "worktree-manager", "wsl", "agent-ide", "multi-agent-ai", "qwen-code", "ai-bots"]
stars: 322
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-11-04T09:26:46Z"
lastCommitAt: "2026-12-29T10:27:29Z"
lastReleaseAt: "2026-11-15T18:13:16Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 28
maintainers: ["oliverxu1996"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1445418819/6f4d6139-0c6e-48e5-acea-b19ae4985189"
---

The open-source, cross-platform agent development environment for Claude Code, Codex, OpenCode, and Pi.<br/>
  Windows, Linux (including WSL2/WSLg), and macOS — local, WSL, and remote hosts
  in one workbench, with real terminals, Git worktrees, review in place, and a
  preview mobile companion for approvals on the go.

## Download

Download the latest desktop installer from the
[GitHub Releases page](https://github.com/icodehq/icode-workbench/releases/latest)
or [the website](https://icodehq.vercel.app/workbench/#install).
CI builds each release from its tagged commit.

| Platform | Installer |
|---|---|
| **Windows x64** | NSIS installer (`.exe`) |
| **Linux x64 (WSL2/WSLg)** | AppImage, deb, rpm |
| **macOS x64 / arm64** | dmg or zip |

Release builds sign when the CI signing credentials are configured; unsigned
builds still produce installers, and Windows SmartScreen or macOS Gatekeeper
will warn on first launch. On macOS, right-click the app and choose **Open** to
allow it. Android and iOS preview builds are covered under
[Mobile companion install](#mobile-companion-install-preview).
