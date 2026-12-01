---
repo: "mloda-ai/mloda"
name: "mloda"
description: "mloda.ai - Open Data Access for AI and ML. Plugin-based. Traceable. Framework-agnostic."
readmeQualityOk: true
url: "https://github.com/mloda-ai/mloda"
homepage: "https://mloda.ai"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["community-driven", "context-engineering", "data-engineering", "feature-engineering", "plugin-framework", "ai-agents", "data-access", "data-pipeline", "llm", "mlops"]
stars: 103
forks: 118
openIssues: 13
closedIssues: 1544
watchers: 2
contributors: 69
recentReleases: 0
createdAt: "2025-01-04T16:31:21Z"
lastCommitAt: "2026-12-01T21:46:39Z"
lastReleaseAt: "2025-03-30T18:53:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "fork_magnet"]
healthScore: 100
undervaluedScore: 58
maintainers: ["TKaltofen", "klezmloda", "YousefKurchaloy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/912112456/b609d6b1-084b-4171-893a-28e5542e852b"
---

mloda is an open-source, deterministic data layer between your AI agents and your data sources. Instead of writing SQL and
glue code on the fly, your agent asks for what it needs, and mloda reads and transforms the data with logic your team
verified once. Every run is traceable and auditable, and everything runs on your own infrastructure.

---

## Get started

```bash
pip install mloda   # Install with pip
uvx mloda demo      # Or try the demo with uv
```

Or let your coding agent set it up with this prompt:

```text
Add the Python library mloda to this project with its package manager. Install the mloda
Agent Skills from https://github.com/mloda-ai/mloda-skills. Run `mloda demo`, explain the
output, then show me how to request one of my own columns by name.
```

### Connect your AI assistant via MCP

```bash
pip install "mloda[mcp]"           # Install the MCP extra
claude mcp add mloda -- mloda-mcp  # Add the server to Claude Code
```

Or let your coding agent set it up with this prompt:
