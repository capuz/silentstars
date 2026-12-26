---
repo: "kulapard/aiohttp-mcp"
name: "aiohttp-mcp"
description: "Tools for building Model Context Protocol (MCP) servers on top of aiohttp"
readmeQualityOk: true
url: "https://github.com/kulapard/aiohttp-mcp"
homepage: "https://pypi.org/project/aiohttp-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["aiohttp", "asyncio", "llm", "mcp", "model-context-protocol", "python"]
stars: 8
forks: 5
openIssues: 12
closedIssues: 82
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-03-29T09:00:28Z"
lastCommitAt: "2026-12-26T11:58:59Z"
lastReleaseAt: "2025-11-03T19:24:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 86
maintainers: ["kulapard", "dependabot[bot]", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdf09bf99d83165d4c971bfaf3d692b50ebdfc5160197b1190fe96c689c620b3/kulapard/aiohttp-mcp"
---

# aiohttp-mcp

---

Tools for building [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers on top of [aiohttp](https://docs.aiohttp.org/).

Implements the MCP protocol natively — no heavy SDK dependencies. Only 3 runtime dependencies: `aiohttp`, `aiohttp-sse`, `pydantic` (see [Requirements](#requirements)).

## Features

- Native MCP protocol implementation: 2026-07-28 and the legacy versions 2025-11-25, 2025-06-18 and 2025-03-26 (see [Protocol 2026-07-28](#protocol-2026-07-28))
- Streamable HTTP transport, with SSE streaming or JSON responses (see [Response Modes](#response-modes))
- Easy integration with aiohttp web applications
- Tool, Resource, and Prompt support with decorator-based registration (see [Tools, Resources and Prompts](#tools-resources-and-prompts))
- Shared state via `ctx.app` and per-request data via `ctx.request` (see [Context Access](#context-access))
- No sessions: any instance of a multi-instance deployment can serve any request (see [No Sessions](#no-sessions))
- `Origin` check against DNS rebinding, configured with `allowed_origins` (see [Allowed Origins](#allowed-origins))
- Async-first design with full type hints
