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
lastCommitAt: "2026-12-14T09:38:25Z"
lastReleaseAt: "2026-11-29T00:32:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 68
maintainers: ["peteretelej"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc8b15643c1b1c8e5bfac5f0bc1c685ec1d9328a7bc02a8ef913bb477b782510/peteretelej/largefile"
---

# Largefile MCP Server

Navigate, search, and edit large codebases, logs, and data files that exceed AI context limits.

## Why Largefile?

- **Go beyond context limits** - Read, search, and edit files too large to fit in AI context windows
- **Semantic code navigation** - Tree-sitter extracts functions/classes for Python, JS/TS, Rust, Go, Java, C#, PowerShell, Bash, C/C++, Ruby, PHP, Kotlin
- **Fewer LLM errors** - Search/replace editing eliminates line number mistakes common with line-based edits
- **Smart search** - Fuzzy matching, regex, case-insensitive, inverted, and count-only modes
- **No size limits** - Handles multi-GB files via tiered memory strategy (RAM → mmap → streaming)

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

### Faster Startup

`uvx` has a slow cold start, especially on Windows. Install `largefile` once so your MCP client runs `largefile-mcp` directly instead of going through `uvx`:
