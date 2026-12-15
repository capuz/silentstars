---
repo: "memtomem/memtomem"
name: "memtomem"
description: "Local-first long-term memory for AI coding agents, kept as Markdown you own. Hybrid keyword + semantic search over your notes and code via MCP — one store shared across Claude Code, Codex, Cursor, OpenCode, and more. Hook-free by default."
readmeQualityOk: true
url: "https://github.com/memtomem/memtomem"
homepage: "https://memtomem.com/ltm/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["bm25", "markdown", "mcp", "python", "rag", "agent-memory", "claude-code-plugin", "codex-plugin", "ai-agents", "antigravity"]
stars: 26
forks: 54
openIssues: 131
closedIssues: 1346
watchers: 0
contributors: 47
recentReleases: 0
createdAt: "2026-03-28T06:33:51Z"
lastCommitAt: "2026-12-15T23:35:48Z"
lastReleaseAt: "2026-04-13T13:40:59Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 64
maintainers: ["memtomem", "tsdata", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1194290694/34173b40-3ed6-4afe-93be-f37e1e8865f6"
discussionCount: 1
---

# memtomem

**English** · [한국어](https://github.com/memtomem/memtomem/blob/HEAD/README.ko.md)

[Official website](https://memtomem.com/ltm/) · [한국어](https://memtomem.com/ko/ltm/) · [Try a handoff](https://memtomem.com/ltm/#handoff) · [Documentation](https://memtomem.com/ltm/overview/) · [Python SDK docs](https://memtomem.com/developers/memtomem/)

> Local-first long-term memory for AI coding agents: Markdown files you own, found again with hybrid keyword + semantic search. Core usage is hook-free by default: memory changes happen only when you or your agent call memtomem.

**[Try the Web UI in your browser](https://memtomem.github.io/memtomem/)**: an interactive demo over synthetic notes. There is nothing to install, and what you type stays in the page.

## Install

You need [uv](https://docs.astral.sh/uv/getting-started/installation/), which also provides the `uvx` the plugins start their server with, and the agent you add the plugin to, installed and signed in ([Claude Code](https://code.claude.com/docs/en/quickstart), [Codex CLI](https://learn.chatgpt.com/docs/codex/cli)). Install the `mm` CLI:

```bash
uv tool install --python 3.12 'memtomem[all]'
```
