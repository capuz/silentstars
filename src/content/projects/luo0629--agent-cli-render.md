---
repo: "luo0629/agent-cli-render"
name: "agent-cli-render"
description: "Render Mermaid diagrams, align CJK tables, and highlight Markdown alerts in Codex CLI and Claude Code. Unofficial terminal adapter for Windows, Linux, and macOS."
originalDescription: "Render Mermaid diagrams, align CJK tables, and highlight Markdown alerts in Codex CLI and Claude Code. Unofficial terminal adapter for Windows, Linux, and macOS."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/luo0629/agent-cli-render"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-15T12:02:25Z"
lastCommitAt: "2026-12-18T05:43:32Z"
lastReleaseAt: "2026-12-17T10:22:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 42
maintainers: ["luo0629"]
openGraphImageUrl: "https://opengraph.githubassets.com/20bbfaa26c4db5fdf5bb81f3f8e6d41e75b972d4772e0be3551341ef9f7374a7/luo0629/agent-cli-render"
---

Simplified Chinese &nbsp;·&nbsp; <a href="README.en.md">English</a>

## Quick Start

Requires Node.js ≥ 22.12, plus Codex CLI, Claude Code (≥ 2.1.152), or OpenCode (supports `serve` and `attach`).

**1. Install and open the selection screen.**

```sh
npm install -g agent-cli-render
agent-render
```

**2. Choose the CLI to connect.**

Reopen the terminal, run `codex`, `claude`, or `opencode` directly, and try asking: **Draw a user login flowchart with Mermaid.**

If you only see text, exit the session and run `agent-render graphics-test` to check whether the terminal can display images.

### Temporary Launch, Resume, and Uninstall

If you don't want to modify your shell configuration, you can launch temporarily:

```sh
agent-render codex
agent-render claude
agent-render opencode
```

Codex can also render with launch arguments. If the launcher does not load shell configuration, replace `codex` in the launch command with `agent-render codex`; the remaining arguments stay the same. Some local-only arguments use terminal character enhancement, and only complete content that fits within the original number of lines is processed.
