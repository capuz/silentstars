---
repo: "hot-dev/hot"
name: "hot"
description: "Hot Dev: Hot Language and AI Workflow/Agents Platform"
readmeQualityOk: true
url: "https://github.com/hot-dev/hot"
homepage: "https://hot.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["ai", "ai-agents", "ai-memory", "automation", "event-driven", "language", "mcp", "mcp-server", "queues", "rag"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-29T20:57:28Z"
lastCommitAt: "2026-12-26T22:46:18Z"
lastReleaseAt: "2026-05-25T20:03:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["csummers"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f986160f6bc19d8d6f36ece93262ec6b6328bc1f418a7b2149021273ba7cbb1/hot-dev/hot"
---

# Hot Dev

Hot Dev is an open source language, runtime, and set of services for event
handlers, schedules, AI agents, MCP tools, and long-running tasks. It includes
execution tracing, a local development runtime, and deployment through
`hot deploy`.

This repository contains the Hot compiler, VM, standard library, `hot` CLI,
API, web app, scheduler, event worker, task worker, and LSP server. Public Hot
packages are under `hot/pkg`, including `hot-std` and provider/tool integrations.

Hot Dev Cloud hosts Hot deployments. Its deployment infrastructure and private
operational tooling are outside this repository.

- Website: [hot.dev](https://hot.dev)
- Download: [hot.dev/download](https://hot.dev/download)
- Documentation: [hot.dev/docs](https://hot.dev/docs)
- License: [Apache-2.0](https://github.com/hot-dev/hot/blob/HEAD/LICENSE)

## Example

This example shows how Hot wires webhooks, events, schedules, and MCP tools with
the same `meta` mechanism:
