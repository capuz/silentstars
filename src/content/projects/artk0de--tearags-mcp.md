---
repo: "artk0de/TeaRAGs-MCP"
name: "TeaRAGs-MCP"
description: "The Codebase Intelligence layer for AI coding agents. Semantic indexing, graph navigation, and repository intelligence"
readmeQualityOk: true
url: "https://github.com/artk0de/TeaRAGs-MCP"
homepage: "https://artk0de.github.io/TeaRAGs-MCP/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ast", "code-analytics", "code-index", "code-indexing-semantic-search-mcp-mcp-server", "code-navi", "code-navigation", "codegraph", "git-analysis", "mcp", "rag"]
stars: 34
forks: 7
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-01-29T16:35:06Z"
lastCommitAt: "2026-12-21T18:53:28Z"
lastReleaseAt: "2026-03-14T12:11:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["artk0de"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f9e7ff59cf9c8115c6b833c94536b243d12fcde54b0784101ff859c75cf926e/artk0de/TeaRAGs-MCP"
discussionCount: 1
---

---

**🧠 Your codebase grows faster than your team can understand it.**

Even experienced developers know only parts of a large system. AI agents face
the same problem: finding similar code is easier than knowing whether it is a
good example or what a change might affect.

**🔬 TeaRAGs is a microscope for your codebase.** It gives coding agents
semantic search, a code graph, Git history, and architecture and naming signals
over MCP — helping them find relevant code, investigate risks, and prepare
changes for review. Fully local by default; cloud embeddings are optional.

## 🚀 Quick Start

We recommend Node.js 24+. With Node.js and [Ollama](https://ollama.com)
installed:

```bash
npm install -g tea-rags
ollama pull unclemusclez/jina-embeddings-v2-base-code:latest
tea-rags index-codebase /path/to/repo --name myrepo
tea-rags prime /path/to/repo
```

[Connect your agent](#-installation): setup instructions for Claude Code, Codex,
Cursor, ZCode, and other MCP clients are below. Qdrant downloads and starts
automatically on first use. For cloud embeddings or an alternative local
provider, see the
[installation guide](https://artk0de.github.io/TeaRAGs-MCP/quickstart/installation).
