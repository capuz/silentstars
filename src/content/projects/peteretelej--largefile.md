---
repo: "peteretelej/largefile"
name: "largefile"
description: "MCP server for reading, searching, and editing files too large for LLM context windows"
readmeQualityOk: true
url: "https://github.com/peteretelej/largefile"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "mcp-server", "tree-sitter", "context-engineering", "mcp"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2025-07-12T13:06:18Z"
lastCommitAt: "2026-12-19T16:45:42Z"
lastReleaseAt: "2026-11-29T00:32:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 71
maintainers: ["peteretelej"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc8b15643c1b1c8e5bfac5f0bc1c685ec1d9328a7bc02a8ef913bb477b782510/peteretelej/largefile"
---

# Largefile MCP Server

**Navigate, search, and edit large codebases, logs, and data files without blowing AI context limits.**

Largefile is a local Model Context Protocol (MCP) server that gives AI coding assistants eight tools for reading, searching, and editing files too large to paste into a prompt. It runs as a native Rust executable with Tree-sitter code outlines, streaming search, and bounded replies so multi-gigabyte logs and repositories stay within context budgets. Cold start to the first verified read takes a median 9.7 ms (down from 1,011 ms in Python 1.1.0), peak scan memory stays under 2 MiB, and every edit saves a reversible backup before writing to disk ([benchmarks](https://github.com/peteretelej/largefile/blob/HEAD/docs/performance.md)).

## Quick Start

Install [uv](https://docs.astral.sh/uv/getting-started/installation/), then add `largefile` to your MCP client config:

```json
{
  "mcpServers": {
    "largefile": {
      "command": "uvx",
      "args": ["--from", "largefile", "largefile-mcp"]
    }
  }
}
```
