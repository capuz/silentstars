---
repo: "PruvCode/Trace"
name: "Trace"
description: "Persistent, local-first memory infrastructure for AI coding agents. Combines structural code intelligence, adaptive hybrid retrieval and evidence-backed engineering memory to reduce redundant context and unnecessary token consumption. Supports Claude Code, Codex, OpenCode and Antigravity."
readmeQualityOk: true
url: "https://github.com/PruvCode/Trace"
homepage: "https://trace-memory.vercel.app/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent-memory", "antigravity", "claude-code", "code-search", "code-search-full-text-search-ai-agents", "codex", "coding-agents", "coding-agents-memory", "coding-agents-plugins", "developer-tools"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-09-12T06:52:55Z"
lastCommitAt: "2026-12-17T10:20:47Z"
lastReleaseAt: "2026-12-17T10:10:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["PruvCode", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d6deb488a4a2e493a13cefcde8e933ce0d854096faa64d67957c2cd28e1e91a/PruvCode/Trace"
---

# TRACE Memory

TRACE keeps decisions, conversations and code references in a local project
database. Search for a symbol, check what calls it, or recover a past decision
from another coding session.

## Install in your project

Start in a trusted project with Git, [uv](https://docs.astral.sh/uv/) and a persistent Python 3.11–3.13 with SQLite FTS5. Tested on macOS (Apple Silicon and Intel), Linux (x86-64 and ARM64) and Windows x64.

```sh
uvx --from trace-recall trace bootstrap
```

Bootstrap creates a persistent runtime in your home directory, initializes local memory and configures detected Claude Code, Codex, OpenCode and Antigravity clients. No model download or API key is required. Use `--preview` to inspect changes, `--interactive` for confirmation or `--agent codex` to select one host. Review host permissions and open a fresh session. For other MCP clients use `trace mcp`.

Use the **printed executable path** in place of `trace` below. Bootstrap leaves PATH unchanged. Keep the base Python installed.
