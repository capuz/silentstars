---
repo: "jgravelle/jdocmunch-mcp"
name: "jdocmunch-mcp"
description: "Documentation retrieval for AI agents: fetch the section you need, not the whole doc. Markdown, RST, AsciiDoc, Jupyter, HTML, OpenAPI and more. Runs locally, works with Claude Code and any MCP client. Free for non-commercial use; commercial use needs a one-time license."
readmeQualityOk: true
url: "https://github.com/jgravelle/jdocmunch-mcp"
homepage: "https://j.gravelle.us/jDocMunch"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["claude", "claude-code", "docs", "documentation", "llm", "markdown", "mcp", "mcp-server", "codex", "copilot"]
stars: 208
forks: 50
openIssues: 0
closedIssues: 140
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-03-04T21:02:17Z"
lastCommitAt: "2026-11-30T15:21:36Z"
lastReleaseAt: "2026-03-11T23:54:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 37
maintainers: ["jgravelle", "outoftheblue9", "Indie-Siggi"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac918e8c84c64890d0df26f8952bc72e44056804f589063177bd554e7d2ece56/jgravelle/jdocmunch-mcp"
---

# jDocMunch MCP

**jDocMunch is an MCP server for coding agents that retrieves the exact documentation section a task needs, without loading whole files into the context window.**

Index a documentation set once by heading hierarchy, then fetch a single section, a heading subtree, or a ranked search result — extracted byte-precisely from the original file.

[**Install**](#install) · [**Quickstart**](#quickstart) · [**Benchmarks**](https://github.com/jgravelle/jdocmunch-mcp/blob/HEAD/benchmarks/) · [**Commercial licensing**](#licensing-and-commercial-use)

**Free for personal use.** Commercial use requires a paid license — [terms below](#licensing-and-commercial-use).

---

## Why jDocMunch?

**The problem.** An agent asked "how do I configure authentication?" opens a documentation file, skims hundreds of paragraphs it does not need, opens another, and repeats. Large context windows do not fix this. They just make the waste affordable enough to ignore until the bill arrives, and they crowd out the context the model actually needed.
