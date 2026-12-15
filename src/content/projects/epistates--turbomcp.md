---
repo: "Epistates/turbomcp"
name: "turbomcp"
description: "A full featured, enterprise grade rust MCP SDK"
readmeQualityOk: true
url: "https://github.com/Epistates/turbomcp"
homepage: "https://turbomcp.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["mcp", "mcp-client", "mcp-sdk", "mcp-server", "mcp-servers", "rust"]
stars: 101
forks: 21
openIssues: 0
closedIssues: 15
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-08-26T16:29:41Z"
lastCommitAt: "2026-12-15T05:46:52Z"
lastReleaseAt: "2025-09-10T01:52:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 51
maintainers: ["nicholasjpaterno", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79cab99b2a3fa1b821e981ab6ba181204bcde54d1f25774bbd4b8bd16379a405/Epistates/turbomcp"
---

# TurboMCP

A ground-up Rust SDK for the [Model Context Protocol](https://modelcontextprotocol.io) —
both halves of the protocol, server **and** client — with a macro-driven,
zero-boilerplate surface and strict spec compliance as a feature.

> **Status: `4.0.0-rc.1` — the release candidate for `4.0.0`.** Until
> `4.0.0`, only defect fixes change the API. v4 is a
> from-scratch rewrite of TurboMCP; the stable line is `3.x`. Edition 2024,
> MSRV 1.95. It interoperates in both directions, on `2025-11-25` and
> `2026-07-28`, with the official SDKs: tool calls with the Rust, TypeScript,
> Python and Go SDKs, resources and prompts with the Rust SDK, and elicitation,
> progress and cancellation with the TypeScript SDK. Both halves are scored against the official MCP conformance
> suite: 276 successful server assertions, Tasks extension included, and 534
> distinct successful client scenario/check pairs using pinned client fixture
> corrections, with zero failures, skips, or warnings. The suite's own
> `tier-check`, without those corrections, scores 67 of 67 required server
> scenarios and 50 of 50 required client scenarios.
