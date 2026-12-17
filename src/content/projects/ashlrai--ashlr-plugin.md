---
repo: "ashlrai/ashlr-plugin"
name: "ashlr-plugin"
description: "Token-efficiency plugin for Claude Code and Codex: MCP tools and hooks that replace high-volume Read/Grep/Edit/Bash calls with compact equivalents, powered by @ashlr/core-efficiency."
readmeQualityOk: true
url: "https://github.com/ashlrai/ashlr-plugin"
homepage: "https://plugin.ashlr.ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["anthropic", "bun", "claude", "claude-code", "claude-code-plugin", "mcp", "mcp-server", "token-efficiency", "typescript", "ashlrcode"]
stars: 5
forks: 4
openIssues: 3
closedIssues: 14
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-15T03:49:59Z"
lastCommitAt: "2026-12-17T05:27:02Z"
lastReleaseAt: "2026-04-18T01:40:48Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 78
maintainers: ["masonwyatt23", "ashlr-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ee172179f148e5ce7f7e78332aec8289bf0759e85be696740168fe1224a2074/ashlrai/ashlr-plugin"
discussionCount: 0
---

# ashlr-plugin

> **Install with npm, call the CLI with --json, and register the ashlr-mcp server.**

ashlr-plugin is an open source efficiency layer for coding agents. It gives Claude Code, Codex, Cursor, and other MCP hosts shorter file, search, edit, and shell results, then records the difference in a local ledger.

## Get started

Requires Node.js with npm and Bun 1.3 or newer on PATH. Install ripgrep (`rg`) to use `ashlr__grep`. No account required.

1. Install the CLI and MCP server:

```bash
npm install -g ashlr-plugin
```

2. Run `ashlr-plugin tools --json`. You should see a JSON object with `schema: "ashlr-plugin.tools.v1"`, `count`, and a `tools` list whose entries include tools named `ashlr__read` and `ashlr__grep`.
3. Add the [MCP server configuration for your host](#mcp-server), then restart the host so it loads the tools.
4. Open a project and ask your agent to read a file in it with `ashlr__read`. Run `ashlr-plugin stats --json` to see the local ledger. `lifetime.calls` starts at zero and increases as the plugin records tool use.
