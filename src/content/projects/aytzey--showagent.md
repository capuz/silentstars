---
repo: "aytzey/showagent"
name: "showagent"
description: "Switch coding agents mid-task and keep the conversation. Find every local Claude Code, Codex, Gemini CLI, OpenCode, Antigravity & Pi session in one terminal picker; resume it, branch it from any message, or hand it off to another agent as a native session. TUI + CLI + MCP server."
readmeQualityOk: true
url: "https://github.com/aytzey/showagent"
homepage: "https://github.com/aytzey/showagent/releases/latest"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["claude-code", "codex", "tui", "ai-agents", "gemini-cli", "opencode", "session-manager", "mcp", "pi-coding-agent", "ai-coding"]
stars: 74
forks: 10
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-22T07:18:43Z"
lastCommitAt: "2026-12-01T23:58:13Z"
lastReleaseAt: "2026-06-22T13:21:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 38
maintainers: ["aytzey", "dependabot[bot]", "overflowy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1276660664/0f5de307-60ab-4194-923e-b9c75c1f4f3e"
discussionCount: 0
---

# showagent

**Switch coding agents mid-task and keep the conversation.**

Hit your Claude Code limit halfway through a fix? Find the conversation in your
terminal and open it in Codex as a native session in the same workspace. Or
branch from an earlier user message and take the conversation in a new
direction.

The picker reads [eight agents' local histories](#supported-agents), including
Gemini CLI, OpenCode, Antigravity, and Pi.

[Watch a 23-second hand-off](https://github.com/aytzey/showagent/blob/HEAD/docs/demo.gif) in the real picker with sample
sessions and simulated agent CLI output. See the [real CLI compatibility
checks](https://github.com/aytzey/showagent/blob/HEAD/docs/compatibility.md) for tests with installed agents.

**Try it with an empty history.** Run `showagent demo` to move a sample checkout
bug from Codex into a temporary Claude Code session and read back the three
messages. It works offline without either agent installed. The demo, workspace
views, and list filters require showagent v0.18.0 or newer.

## Install

**Linux and macOS**

```sh
curl -fsSL https://raw.githubusercontent.com/aytzey/showagent/main/scripts/install.sh | sh
```
