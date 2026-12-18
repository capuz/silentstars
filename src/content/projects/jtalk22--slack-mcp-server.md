---
repo: "jtalk22/slack-mcp-server"
name: "slack-mcp-server"
description: "Put your agent inside your Slack. Zero bots, zero admin queues, no Business+ upgrade. 25 tools for unreads, threads, search, files and catch-up — on the session you already have, or a read-only app Slack itself enforces."
readmeQualityOk: true
url: "https://github.com/jtalk22/slack-mcp-server"
homepage: "https://mcp.revasserlabs.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
topics: ["ai-agents", "claude", "cursor", "mcp", "mcp-server", "model-context-protocol", "slack", "slack-api", "claude-code", "local-first"]
stars: 33
forks: 25
openIssues: 1
closedIssues: 23
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-01-03T19:19:56Z"
lastCommitAt: "2026-12-18T15:08:39Z"
lastReleaseAt: "2026-01-09T00:36:28Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 97
undervaluedScore: 66
maintainers: ["jtalk22", "dependabot[bot]", "devsoniclk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1127385442/3b5fed6a-974a-45c1-9258-5e6e298a47cd"
fundingLinks: ["GITHUB:https://github.com/jtalk22", "KO_FI:https://ko-fi.com/jtalk22", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jtalk22"]
discussionCount: 3
---

Connects through your signed-in Slack Desktop or Chrome session, or a scoped Slack app.

| Why teams use it | How it works |
| :--- | :--- |
| **No app approval queue** | Reuses your local **Slack Desktop** or **Chrome** browser session on macOS and Windows — works on Slack Free without taking an app slot. |
| **Or bring a scoped Slack app** | Prefer OAuth user scopes enforced by Slack (`xoxp-` or rotating `xoxe.xoxp-`)? One command generates the manifest and stores the token. |
| **Every MCP client & runtime** | Works over `stdio`, Docker (`ghcr.io`), or stateless Streamable HTTP in **Cursor**, **Claude Code**, **VS Code**, **Windsurf**, **Codex CLI**, and **Gemini CLI**. |
| **Built for untrusted channels** | `--read-only` strips all 7 write tools, every message carries an origin stamp (`self`, `internal`, `external`, `bot`), and narrow profiles cut token overhead by up to **72%**. |

---

## Quick start

Requires **Node.js 20+** (Node 22/24 recommended). Follow your workspace’s acceptable-use policy; on Enterprise Grid, consider [Slack’s official MCP server](https://docs.slack.dev/ai/slack-mcp-server/).
