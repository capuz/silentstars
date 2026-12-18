---
repo: "goadesign/goa-ai"
name: "goa-ai"
description: "Design-first agentic systems in Go: declare agents, tools, MCP servers, policies, and structured model output in Goa, then generate the durable runtime."
readmeQualityOk: true
url: "https://github.com/goadesign/goa-ai"
homepage: "https://goa.design/docs/2-goa-ai/"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["agentic-ai", "ai-agents", "code-generation", "go", "goa", "golang", "llm", "mcp", "model-context-protocol", "temporal"]
stars: 17
forks: 6
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2025-08-08T06:08:04Z"
lastCommitAt: "2026-12-18T05:38:33Z"
lastReleaseAt: "2025-12-01T23:33:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 61
maintainers: ["raphael", "NeenuAVarghese", "nitinmohan87"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1034273709/ad4353d9-9e98-4cdd-a347-9218b1c0993c"
discussionCount: 2
---

# Goa-AI: agents, MCP, and tool registries in Go

**Design your capabilities once. Generate the contracts that connect your services, AI agents, and MCP clients.**

Goa-AI extends [Goa](https://goa.design) with AI agents, the Model Context Protocol
(MCP), and distributed tool registries. Write a design in Go; generate typed
clients, servers, model schemas, validation, and runtime wiring. Implement your
application's behavior in ordinary Go.

Design tools can read the generated [per-agent schema catalog](https://github.com/goadesign/goa-ai/blob/HEAD/docs/dsl.md#agent-specs-specs),
including consumer-bound, lookup, and text-only input contracts, without running
application bindings.

For engineers, this means fewer contracts to maintain and compiler feedback when
they change. For coding agents, it means explicit types, generated validation,
and an application-specific guide to the code they need to implement.

**[Run the quickstart](#quick-start)** · **[Explore the guides](https://goa.design/docs/2-goa-ai/)** · **[Upgrade to v0.89.0](https://github.com/goadesign/goa-ai/blob/HEAD/docs/releases/v0.89.0.md#required-upgrade-actions)**
