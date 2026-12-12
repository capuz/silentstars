---
repo: "scoutme/milk"
name: "milk"
description: "Switch models, not context. Terminal agent host that routes each prompt between a cheap primary and a deep escalation agent (local, Bedrock, Claude Code, aider, …) with full context handoff — plus tools, MCP, multi-agent workflows, persistent memory, loop detection, and milk eval."
readmeQualityOk: true
url: "https://github.com/scoutme/milk"
homepage: "https://www.milkai.dev/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agent-evaluation", "ai", "ai-agents", "bubbletea", "claude-code", "cli", "escalation", "golang", "llama-cpp", "llm"]
stars: 8
forks: 1
openIssues: 2
closedIssues: 144
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-05-04T22:15:20Z"
lastCommitAt: "2026-12-12T18:54:18Z"
lastReleaseAt: "2026-07-03T19:54:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 61
maintainers: ["scoutme"]
openGraphImageUrl: "https://opengraph.githubassets.com/51a09d28d43f8a1efbe468f6a24392c3aa6d0eafecd861d8b374c98d8d056bc1/scoutme/milk"
discussionCount: 0
---

milk routes each prompt between a cheap primary agent and a deeper escalation agent while keeping one shared conversation. Routine work stays fast and inexpensive; hard turns move to the stronger model with full context, and follow-up turns stay there until you switch back.

## Features

- **Automatic routing and handoff** — per-prompt routing from explicit flags, session state, a rules/scorer layer, and a primary-model classifier. The primary agent can escalate itself with `escalate(reason)`, and auto-sticky escalation keeps follow-ups on the stronger model.
- **Any backend, either role** — OpenAI-compatible HTTP, AWS Bedrock, Claude Code CLI, aider, smolagents, and Bearer-token providers. Any backend can be primary or escalation; escalation should be the stronger, usually pricier model.
- **Tools and MCP** — built-in bash, file I/O, grep/find, HTTP, memory, and task tools; MCP servers over stdio or HTTP with OAuth; agent-as-tool; inline images for `vision: true` agents.
- **Orchestration** — `spawn_background_agent` for asynchronous work, plus the native `/workflow` engine (`dev`, `pair`, `swarm`, `team`, or custom YAML) with typed verdicts, checkpoint/resume, and live attach.
