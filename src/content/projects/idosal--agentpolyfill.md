---
repo: "idosal/AgentPolyfill"
name: "AgentPolyfill"
description: "Polyfills for MCP support across hosts (Claude Code, Codex, Copilot, Pi, OpenCode, etc.)"
readmeQualityOk: true
url: "https://github.com/idosal/AgentPolyfill"
homepage: "https://agentpolyfill.com"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [44, 40]
topics: ["claude-code", "claude-code-plugin", "mcp", "mcp-apps", "mcp-events", "mcp-skills", "model-context-protocol", "polyfill"]
stars: 11
forks: 3
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-11-23T22:13:02Z"
lastCommitAt: "2026-12-01T21:46:35Z"
lastReleaseAt: "2026-11-28T16:03:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 50
maintainers: ["idosal", "codex", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c05e1f2c9d49f018aa74241a8da6e0946c4817471ab792644b762f5884a0848/idosal/AgentPolyfill"
---

# <img src="https://raw.githubusercontent.com/idosal/AgentPolyfill/HEAD/site/public/mark.svg" alt="" width="32" height="32"> AgentPolyfill

MCP extensions for coding agents. Open an interactive app inside a tool call,
wake an idle session when a deployment fails, or load a skill directly from an
MCP server.

[Watch the full demo (48 s)](https://agentpolyfill.com/media/launch.mp4) · [Installation](#install) · [Supported hosts](#polyfills) · [Documentation](https://agentpolyfill.com)

## Install

> AgentPolyfill is an independent community project with no affiliation to the maintainers of supported protocols or the vendors of supported hosts.
> The plugins are experimental and may have unintended effects in your agent sessions or host configuration. Use them at your own risk.

**Claude Code** · In Claude Code 2.1.329+, install the bundle and start a new session.
It includes Apps, Events and Server Cards.

```text
/plugin install agent-polyfill --marketplace idosal/AgentPolyfill
```

**Codex** · With Codex 0.170+ and Node.js 20+, add the marketplace once, then install Events and Skills for the examples below.
