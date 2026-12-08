---
repo: "Coding-Dev-Tools/engraphis"
name: "engraphis"
description: "Local-first, inspectable memory for coding agents: durable context across sessions and repositories, code-aware recall, bi-temporal history, MCP, and a self-hosted WebUI."
readmeQualityOk: true
url: "https://github.com/Coding-Dev-Tools/engraphis"
homepage: "https://engraphis.com/"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["agent-memory", "ai-agents", "developer-tools", "knowledge-graph", "local-first", "mcp", "python", "self-hosted", "bi-temporal", "claude-code"]
stars: 184
forks: 31
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-06-30T05:04:56Z"
lastCommitAt: "2026-12-08T13:43:40Z"
lastReleaseAt: "2026-08-06T00:11:49Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 32
maintainers: ["Coding-Dev-Tools", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/68128b143fd2454884f663a83bfeb53b7cc0593afae493afb72fe34fcbf60529/Coding-Dev-Tools/engraphis"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/Jaixii"]
discussionCount: 4
---

# Engraphis


**Your coding agent forgets decisions between sessions. Engraphis gives MCP-capable coding agents one local memory store with receipts.**

Engraphis stores scoped project knowledge in SQLite, keeps temporal history instead of silently overwriting it, and returns bounded context with citations, or abstains when the evidence is weak. The local core is Apache-2.0 and works offline.

[Watch the demo](https://www.youtube.com/watch?v=qw-rTnAA_Z4) · [Open the interactive demo](https://engraphis.com/demo) · [See how it compares](https://engraphis.com/product#comparison)

[Star the repo](https://github.com/Coding-Dev-Tools/engraphis/stargazers) so other coding-agent users can find it.


## Install and connect an agent in three commands

The MCP server and `[all]` extras need Python 3.10 or newer. The NumPy-only core still supports Python 3.9+.

```bash
python -m pip install "engraphis[mcp]"
engraphis-init
claude mcp add engraphis -- engraphis-mcp
```

`engraphis-init` writes a local config, generates an API token, and prints ready-to-paste setup for Claude Code, Codex, Cursor, Cline, Zed, and Windsurf.
