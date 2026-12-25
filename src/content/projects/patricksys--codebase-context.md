---
repo: "PatrickSys/codebase-context"
name: "codebase-context"
description: "Helps coding agents find the right files, symbols, and team patterns in your repository via a local MCP server and CLI."
readmeQualityOk: true
url: "https://github.com/PatrickSys/codebase-context"
homepage: "https://www.npmjs.com/package/codebase-context"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["ai-coding", "claude", "cursor", "developer-tools", "mcp", "model-context-protocol", "semantic-search", "copilot", "mcp-server", "code-intelligence"]
stars: 70
forks: 12
openIssues: 3
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-11-24T21:32:52Z"
lastCommitAt: "2026-12-25T10:58:03Z"
lastReleaseAt: "2026-03-05T22:33:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 52
maintainers: ["PatrickSys", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f71854b0fe3cc121ba7972dcf05a83d13510c84a17ce2754abafdcd241b7c011/PatrickSys/codebase-context"
---

# Codebase Context

Helps coding agents find the right files, symbols, and team patterns in your repository via a local MCP server and CLI.

## Install

Requires **Node.js 22 or newer**. From your repository root, run:

```bash
npx -y codebase-context init
```

The setup wizard detects **Claude Code**, **Codex**, **Cursor**, and **OpenCode** and writes their local **stdio** MCP config. Restart your client and approve the server if prompted. `init` writes client config only; the first `map` or search builds the local index. For manual setup (including **Windsurf**, Gemini CLI, VS Code, and optional HTTP mode), see [Client setup](https://github.com/PatrickSys/codebase-context/blob/HEAD/docs/client-setup.md).

## First prompt

After restarting your AI client, paste this into a chat in your repository (one registration can serve multiple repos, so passing the path selects this repo):

> Use Codebase Context to find [feature] in this repository. Pass this repository's absolute path as `project`, wait for indexing if needed, and open the relevant source files.
