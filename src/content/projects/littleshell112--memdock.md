---
repo: "littleshell112/MemDock"
name: "MemDock"
description: "Local-first Markdown memory for Claude Code, Cursor & Codex (MCP) — zero Docker, zero vector DB, zero Git pollution, built-in secret scanner."
readmeQualityOk: true
url: "https://github.com/littleshell112/MemDock"
homepage: "https://pypi.org/project/memdock/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "ai-memory", "antigravity", "developer-tools", "local-first", "mcp", "mcp-server", "mcp-tools", "model-context-protocol", "claude-code"]
stars: 5
forks: 3
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-20T10:25:11Z"
lastCommitAt: "2026-12-24T12:35:52Z"
lastReleaseAt: "2026-12-23T11:10:49Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 43
maintainers: ["littleshell112", "littleshell112-blip"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1504233177/3b7832c7-1ebf-48cb-84a2-ecbd0b8b38ed"
discussionCount: 2
---

---

## Quickstart

### Option A: Let your AI agent install and bind it (Recommended)

Paste this prompt into Claude Code, Cursor, Codex CLI, or Antigravity inside any project directory:

```text
Follow docs/INSTALL_FOR_AGENTS.md in https://github.com/littleshell112/MemDock
to install MemDock (`uv tool install memdock`, or fallback to
`uv tool install git+https://github.com/littleshell112/MemDock`),
bind this workspace with `memdock init --json`,
run `memdock doctor --json` to verify health,
and tell me when to reload MCP.
```

### Option B: Manual install (Python 3.11+ & [`uv`](https://docs.astral.sh/uv/))

```bash
# Recommended: install the published CLI and MCP server from PyPI
uv tool install memdock

# Alternative: install directly from GitHub
# uv tool install git+https://github.com/littleshell112/MemDock

# Preview, then bind the current Git repository (auto-detects client markers)
memdock init --dry-run --json
memdock init --json

# Verify health
memdock doctor --json
```

---
