---
repo: "renjiegod/godbot"
name: "godbot"
description: "Run Claude Code, Codex, Antigravity, and DSH as one team on macOS and Linux. Delegate tasks, review results, and take over native agent sessions from the Web or Android."
readmeQualityOk: true
url: "https://github.com/renjiegod/godbot"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [46, 41]
topics: ["deepseek-harness", "dsh-plugin", "agent-orchestration", "ai-agents", "claude-code", "codex", "dsh", "google-antigravity", "local-first", "mcp"]
stars: 176
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-21T00:49:08Z"
lastCommitAt: "2026-12-18T09:56:54Z"
lastReleaseAt: "2026-11-21T23:45:24Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 72
undervaluedScore: 24
maintainers: ["renjiegod"]
openGraphImageUrl: "https://opengraph.githubassets.com/d74de837faa2fd09914fe4ef3807d5cb94820a2dddd8c0d1c6543113d94be1ff/renjiegod/godbot"
---

## Quick start

Run this in a **macOS or Linux** terminal on arm64 or amd64. The installer verifies the publisher signature and SHA-256 checksum and starts Godbot under your user account. Linux works without systemd.

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

On a desktop, the workbench opens automatically. To return, run `godbot open` or visit [127.0.0.1:3090](http://127.0.0.1:3090/) in the same browser. [SSH and CLI-only installs](#installation-options)

### Send your first message

Choose how to connect your first Bot.

- **Already using a coding CLI?** Install and sign in to Codex, Claude Code, OpenCode, Antigravity, Cursor CLI, or DeepSeek Harness as the user running Godbot. Create a Bot in the sidebar, select that agent and a project folder, and choose **CLI default** to keep its settings. [CLI sign-in guide (中文)][cli]
- **Prefer a model API?** Add a provider in **Settings → Local agents → Godbot** and pick a model at the top of the **GodBot** chat. You can also set up the built-in agent while creating a Bot.
