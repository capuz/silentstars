---
repo: "Nalu-Lab/shifu"
name: "shifu"
description: "A macOS workbench for Claude Code, Codex and other coding agents. Live status, split terminals, persistent sessions and remote Mac access."
originalDescription: "A macOS workbench for Claude Code, Codex and other coding agents. Live status, split terminals, persistent sessions and remote Mac access."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Nalu-Lab/shifu"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [45, 21]
topics: ["ai-agents", "coding-agents", "claude-code", "codex", "developer-tools", "llm-agents", "shell", "tauri", "terminal", "tmux"]
stars: 46
forks: 1
openIssues: 14
closedIssues: 20
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-23T05:31:31Z"
lastCommitAt: "2026-12-01T08:55:44Z"
lastReleaseAt: "2026-11-24T03:36:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 38
maintainers: ["Longado"]
openGraphImageUrl: "https://opengraph.githubassets.com/87be1f6569f672677a52dc3653d0c50be3107a7a5e26be121b0e6d8e2459616d/Nalu-Lab/shifu"
---

## Why Shifu

- **Items waiting on you come first.** When an agent stops to wait for approval or a reply, it appears under 'Waiting on you' at the top of the sidebar. Press ⌘J to jump to the next one; approval requests take priority.
- **Each vendor's terminal is kept as-is.** Every agent runs its own CLI and interaction model. Shifu only adds status hooks and doesn't wrap anything on top.
- **Closing the window doesn't stop anything.** Sessions are managed by a separate tmux server. When you reopen Shifu, tasks and split layouts are restored.
- **Data stays on your machine.** No account, no telemetry. See [Privacy](#隐私).

Supports **Claude Code · Codex · Kimi · CodeBuddy · Antigravity · opencode · Pi**, plus optional **StepFun** and **Qwen Code**. You can add your own CLI in [`agents.json`](https://github.com/Nalu-Lab/shifu/blob/HEAD/docs/AGENTS.md).
