---
repo: "mokksy/mokksy"
name: "mokksy"
description: "Mock server for LLM and agent APIs with real SSE/NDJSON streaming. Test OpenAI, Anthropic, Gemini, Ollama, MCP, and A2A integrations locally, with TypeScript, Python, Java and Kotlin clients."
readmeQualityOk: true
url: "https://github.com/mokksy/mokksy"
homepage: "https://mokksy.dev"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [26, 24]
topics: ["kotlin", "ktor", "ktor-server", "langchain4j", "llm", "mock", "mock-server", "openai-api", "a2a-protocol", "agent-to-agent"]
stars: 57
forks: 4
openIssues: 8
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2025-01-30T09:34:08Z"
lastCommitAt: "2027-01-02T07:26:49Z"
lastReleaseAt: "2027-01-01T12:49:37Z"
status: "thriving"
tags: ["hidden_gem", "funded", "community_hub"]
healthScore: 88
undervaluedScore: 55
maintainers: ["kpavlov", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/924583734/c313a8a3-f972-4f12-885d-b974189e3b7d"
fundingLinks: ["GITHUB:https://github.com/kpavlov", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mailsk"]
discussionCount: 37
promoted: true
postedAt: "2026-12-26T20:48:48.429Z"
---

# Mokksy

**A mock server for testing code that calls LLMs, agents and HTTP APIs.**

[Website](https://mokksy.dev/) · [Quick start](#get-started) · [Examples](#examples) · [Guides](https://mokksy.dev/docs/mokksy/) · [Blog](https://mokksy.dev/blog/)

> **Note**
>
> Mokksy 1.0 is in preview, and APIs may still change. Coming from `1.0.0-alpha.2` or earlier? Read the
> [breaking changes](https://github.com/mokksy/mokksy/blob/HEAD/CHANGELOG.md#100-alpha3).

Mokksy stands in for **OpenAI, Anthropic, Google Gemini, Ollama, MCP, A2A** and any other HTTP API while your tests run.
Your code keeps its real SDK and only changes the base URL. It is one native server written in Rust, with clients for
TypeScript, Python, Java and Kotlin.
