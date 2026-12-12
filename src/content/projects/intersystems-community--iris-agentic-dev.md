---
repo: "intersystems-community/iris-agentic-dev"
name: "iris-agentic-dev"
description: "AI coding tools for InterSystems IRIS — single binary MCP server for VS Code Copilot and Claude Code"
readmeQualityOk: true
url: "https://github.com/intersystems-community/iris-agentic-dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
stars: 51
forks: 18
openIssues: 18
closedIssues: 99
watchers: 7
contributors: 26
recentReleases: 0
createdAt: "2026-04-21T19:45:08Z"
lastCommitAt: "2026-12-12T21:27:10Z"
lastReleaseAt: "2026-04-24T13:19:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["isc-tdyar", "dependabot[bot]", "TomoOkuyama"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd5083c764f173629ee580f90fb341430d975e6c929561a166b734c3f699613d/intersystems-community/iris-agentic-dev"
---

# iris-agentic-dev

MCP server and CLI that connects AI coding agents to a live InterSystems IRIS instance.
Compile ObjectScript, run SQL, search namespaces, run unit tests, inspect productions —
from any MCP-compatible agent or from the command line.

Requires IRIS 2023.1 or later. Works with native IRIS on Windows or Linux, and with Docker.

**Coding agents:** start with the [agent brief](https://github.com/intersystems-community/iris-agentic-dev/blob/HEAD/docs/agent-brief.md). It says how to connect, which
skills to load, which tool chains work, and what iad does not do.

---

## Pick your mode

### Mode 1 — MCP server

81 tools exposed over the Model Context Protocol by default (`iris-agentic-dev tool --list` prints them). Connect once; your agent calls tools
by name. Works with Claude Code, GitHub Copilot, OpenCode, or any MCP client.

```bash
iris-agentic-dev mcp
```
