---
repo: "therealm-tech/oas2mcp"
name: "oas2mcp"
description: "Turn any OpenAPI spec into an MCP server. Feed it an openapi.json, get a fully functional Model Context Protocol endpoint out."
readmeQualityOk: true
url: "https://github.com/therealm-tech/oas2mcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 13
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-25T11:25:55Z"
lastCommitAt: "2026-12-29T11:31:58Z"
lastReleaseAt: "2026-08-13T11:46:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["leroyguillaume", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/06adbd04d4e2e9dce528824d439f42afe4d2ca602a8b1fcab874df23fd07033a/therealm-tech/oas2mcp"
---

# oas2mcp

Load an [OpenAPI](https://www.openapis.org/) document at startup and expose
every operation it describes as a tool of a
[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server.

**Documentation: <https://oas2mcp.therealm.tech/>**
— also for LLMs, at <https://oas2mcp.therealm.tech/llms.txt>.

## Description

Each OpenAPI operation becomes one MCP tool: calling it sends the matching HTTP
request to the upstream API, so an agent can drive that API without glue code.

It reads OpenAPI 3.0 and 3.1, serves MCP over `stdio`, Streamable HTTP or SSE,
authenticates upstream with static, forwarded or OAuth2 credentials, and gates
tools by the caller's verified JWT. The
[feature list](https://oas2mcp.therealm.tech/#features) has the details.

See [ARCHITECTURE.md](https://github.com/therealm-tech/oas2mcp/blob/HEAD/ARCHITECTURE.md) for how it is put together.

## Getting started

### Prerequisites

Docker, to run the published image; or a Rust toolchain, to build from source —
[mise](https://mise.jdx.dev) installs the version pinned in
[`mise.toml`](https://github.com/therealm-tech/oas2mcp/blob/HEAD/mise.toml) with `mise install`.
