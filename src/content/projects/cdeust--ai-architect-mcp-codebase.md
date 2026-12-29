---
repo: "cdeust/ai-architect-mcp-codebase"
name: "ai-architect-mcp-codebase"
description: "AI Architect Codebase: cross-platform code intelligence MCP for Claude Code, Codex, Gemini, Cursor, VS Code, and Zed. Tree-sitter AST to LadybugDB graph, hybrid search, and impact analysis."
readmeQualityOk: true
url: "https://github.com/cdeust/ai-architect-mcp-codebase"
homepage: "https://ai-architect.tools"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["bm25", "claude-code", "claude-code-plugin", "clean-architecture", "code-intelligence", "codebase-analysis", "community-detection", "cypher", "graph-database", "hybrid-search"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 186
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T23:58:19Z"
lastCommitAt: "2026-12-29T00:12:13Z"
lastReleaseAt: "2026-06-02T10:27:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 69
maintainers: ["cdeust", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/77c93d759675594952653d961b0e1ea531b230164d2dad9df7192bde4c1390b2/cdeust/ai-architect-mcp-codebase"
---

An MCP server that indexes a repository into a local code graph and answers
  structural questions about it: who calls this, what depends on it, what a
  diff touches, how execution reaches a function.

---

## What it is

`ai-architect-mcp-codebase` parses a repository with tree-sitter, stores the
symbols and their relationships (definitions, calls, imports, implementations,
uses) in an embedded LadybugDB graph database on your machine, and exposes
that graph to an agent through MCP tools. An agent can search the graph, look
up a symbol with its callers and callees, list the reverse dependencies of a
symbol, follow execution flows from entry points, map a git diff onto the
symbols it changes, and compare two graphs of the same code. Answers about
symbols carry source locations and the limits of the analysis behind them.

The server does not edit the files it indexes. It writes its graph and
sidecar files under the `output_dir` you pass, plus a snapshot in the
repository only when you ask for the team-shared artifact. Indexing and queries
run locally without network calls, no language model reads the code, and
nothing is uploaded. The graph is a directory you own.
