---
repo: "agent-guide/agent-gateway"
name: "agent-gateway"
description: "Self-hosted AI gateway for governed LLM, MCP, ACP, and A2A traffic"
readmeQualityOk: true
url: "https://github.com/agent-guide/agent-gateway"
homepage: "https://agentguide.online"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["a2a", "agent-client-protocol", "agent-gateway", "ai-gateway", "caddy", "golang", "llm-gateway", "mcp", "observability", "self-hosted"]
stars: 19
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-01-08T04:57:10Z"
lastCommitAt: "2026-12-15T23:35:08Z"
lastReleaseAt: "2026-12-15T23:35:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 59
maintainers: ["simpcl"]
openGraphImageUrl: "https://opengraph.githubassets.com/e763c3eb4171a5a43989b20b3680f1cad4b919b4db18a927623ad35a4cd47332/agent-guide/agent-gateway"
---

# Agent Gateway

[English](https://github.com/agent-guide/agent-gateway/blob/HEAD/README.md) | [简体中文](https://github.com/agent-guide/agent-gateway/blob/HEAD/README.zh-CN.md)

> Run and govern Codex, OpenCode, A2A agents, LLMs, and MCP tools through one
> self-hosted gateway.

Agent Gateway lets teams expose compatible existing agents as authenticated
internal APIs and gives their model and tool traffic the same control point for
routing, credentials, limits, configuration, and telemetry. Run Codex or
OpenCode through ACP, connect remote A2A Protocol 1.0 agents, host
configuration-defined builtin agents, and expose OpenAI-, Anthropic-, Claude
Code-, and MCP-compatible endpoints.

`agent-gateway` is the Apache-2.0 gateway engine behind
[AgentGuide](https://agentguide.online). It governs agents from the outside; it
is not an Agent framework or a durable workflow engine.
