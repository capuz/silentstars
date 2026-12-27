---
repo: "minhqdao/fortran-mcp"
name: "fortran-mcp"
description: "Local MCP server providing curated Fortran documentation for AI-assisted development"
readmeQualityOk: true
url: "https://github.com/minhqdao/fortran-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["fortran", "mcp", "mcp-server", "model-context-protocol", "modern-fortran", "rag", "vector-search", "ai-tools", "coding-assistant", "developer-tools"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 6
createdAt: "2026-08-13T07:50:25Z"
lastCommitAt: "2026-12-27T18:24:38Z"
lastReleaseAt: "2026-12-27T16:59:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 54
maintainers: ["minhqdao", "dependabot[bot]", "mjklemm"]
openGraphImageUrl: "https://opengraph.githubassets.com/821abee1875f47c73c06fe5ce4cdbc2aeba32258caf5ec125ff42d32cb7bb3a1/minhqdao/fortran-mcp"
---

# Fortran MCP

Use Fortran MCP to improve AI-assisted Fortran development with cited documentation on language features, compiler behavior, build systems, and the wider ecosystem.

It supports lexical search (matching words), semantic search (matching meaning), and hybrid search (combining both), returning relevant passages with source attribution, version information, and links to the original documentation.

## Installation

Requires Python 3.11+ and [uv](https://docs.astral.sh/uv/).

```bash
uv tool install fortran-mcp
```

Semantic and hybrid search require additional dependencies:

```bash
uv tool install "fortran-mcp[semantic]"
```

Data bundles are installed automatically on first run. You can also install them beforehand to avoid an initial delay:

```bash
fortran-mcp data install core       # for lexical search
fortran-mcp data install semantic   # for semantic and hybrid search
```

Check installation:

```bash
fortran-mcp doctor
```

To run the server in a container with bundled data, see [docs/docker.md](https://github.com/minhqdao/fortran-mcp/blob/HEAD/docs/docker.md):
