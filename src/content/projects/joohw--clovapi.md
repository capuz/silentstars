---
repo: "joohw/clovapi"
name: "clovapi"
description: "Built-in local proxy, easily manage Agent APIs. An open-source CLI and desktop app that saves profiles and switches to Claude Code, Codex, OpenCode, and other Agents."
originalDescription: "内置本地代理，轻松管理 Agent API — 开源 CLI 与桌面端，保存 profile、switch 到 Claude Code / Codex / OpenCode 等 Agent。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/joohw/clovapi"
homepage: "https://clovapi.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [72, 24]
topics: ["agent-cli", "ai-tools", "api-gateway", "api-proxy", "claude-code", "cli", "codex", "desktop-app", "golang", "hermes-agent"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-01T11:38:16Z"
lastCommitAt: "2026-12-21T11:05:10Z"
lastReleaseAt: "2026-06-01T06:36:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 59
maintainers: ["joohw", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/adb3ef05e2e1506113678b1c88e407adc1b53c7a37b15195f2e560ffe973acea/joohw/clovapi"
---

# clovapi

A minimal, lightweight, high-speed local unified AI API gateway and multi-provider aggregation manager.

It aggregates OpenAI, Anthropic, Google Gemini, DeepSeek, Kimi, GLM, Ark, Qwen, OpenRouter, SiliconFlow, Groq, xAI, Claude/Codex OAuth subscriptions, and Ollama local models into **one local unified entry point**:

- **Unified OpenAI Base URL**: `http://127.0.0.1:27483/v1` (`/v1/models`, `/v1/chat/completions`, `/v1/responses`)
- **Unified Anthropic / Gemini entry**: `http://127.0.0.1:27483` (`/v1/messages`, `/v1beta/models/{model}:generateContent`)
- **[Decision Protocol](https://github.com/joohw/clovapi/blob/HEAD/docs/decisions.md)** supports binary judgments, finite-option classification, and graded score conversion across OpenAI Decisions, Gemini Decisions, and TypeSafe Jev.
- **Automatic cross-protocol conversion**: clients can send requests in OpenAI Chat, OpenAI Responses, Anthropic Messages, or Gemini format, and the gateway automatically performs the protocol conversion (supports SSE streaming, tool calls, reasoning, and usage).
