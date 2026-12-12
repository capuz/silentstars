---
repo: "mokksy/mokksy"
name: "mokksy"
description: "Mock server for LLM and agent APIs with real SSE/NDJSON streaming. Test OpenAI, Anthropic, Gemini, Ollama and A2A integrations locally, with Java, Kotlin and TypeScript clients."
readmeQualityOk: true
url: "https://github.com/mokksy/mokksy"
homepage: "http://mokksy.github.io/mokksy/"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [48, 28]
topics: ["kotlin", "ktor", "ktor-server", "langchain4j", "llm", "mock", "mock-server", "openai-api", "a2a-protocol", "agent-to-agent"]
stars: 53
forks: 4
openIssues: 8
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-01-30T09:34:08Z"
lastCommitAt: "2026-12-12T21:15:10Z"
lastReleaseAt: "2025-03-12T00:46:28Z"
status: "thriving"
tags: ["hidden_gem", "funded", "community_hub"]
healthScore: 73
undervaluedScore: 48
maintainers: ["kpavlov", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/924583734/1d12280e-f0b5-4017-8336-6ce9bdccfdf0"
fundingLinks: ["GITHUB:https://github.com/kpavlov", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mailsk"]
discussionCount: 37
---

# Mokksy for AI APIs

[Mokksy](https://mokksy.dev/) is a mock HTTP server with true response streaming and Server-Sent Events (SSE),
built for testing LLM and agent clients where WireMock-style mocks fall short. One standalone Rust binary serves
the mocks; thin Java, Kotlin and TypeScript clients register stubs, and the real provider SDK under test talks to it.

Full documentation: https://mokksy.dev/. If you are an LLM or agent, read https://mokksy.dev/llms.txt.

## Supported APIs

1. [OpenAI](https://platform.openai.com/docs/api-reference/)
2. [Anthropic](https://docs.anthropic.com/en/api)
3. [Google Gemini (Gen AI SDK, Vertex AI and Gemini API)](https://cloud.google.com/vertex-ai/generative-ai/docs/model-reference/inference)
4. [Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md)
5. [Agent-to-Agent (A2A) Protocol](https://a2a-protocol.org/latest/specification/)
6. [Model Context Protocol (MCP)](https://modelcontextprotocol.io/specification)
