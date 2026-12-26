---
repo: "mokksy/mokksy"
name: "mokksy"
description: "Mock server for LLM and agent APIs with real SSE/NDJSON streaming. Test OpenAI, Anthropic, Gemini, Ollama, MCP, and A2A integrations locally, with TypeScript, Python, Java and Kotlin clients."
readmeQualityOk: true
url: "https://github.com/mokksy/mokksy"
homepage: "https://mokksy.dev"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [31, 24]
topics: ["kotlin", "ktor", "ktor-server", "langchain4j", "llm", "mock", "mock-server", "openai-api", "a2a-protocol", "agent-to-agent"]
stars: 56
forks: 4
openIssues: 5
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-01-30T09:34:08Z"
lastCommitAt: "2026-12-25T22:46:59Z"
lastReleaseAt: "2025-03-12T00:46:28Z"
status: "thriving"
tags: ["hidden_gem", "funded", "community_hub"]
healthScore: 89
undervaluedScore: 50
maintainers: ["kpavlov", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/924583734/c313a8a3-f972-4f12-885d-b974189e3b7d"
fundingLinks: ["GITHUB:https://github.com/kpavlov", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mailsk"]
discussionCount: 37
promoted: true
postedAt: "2026-12-26T20:48:48.429Z"
---

# Mokksy: mock server for LLM, agent and HTTP API tests

**Mokksy** is a local mock server for integration tests of code that calls **OpenAI, Anthropic, Google Gemini,
Ollama, MCP and A2A** APIs, or any other HTTP API. Your code keeps using its real SDK (the official OpenAI client,
LangChain4j, Spring AI and so on). It just points at Mokksy instead of the provider, and gets back the responses
you stubbed, including true **SSE and NDJSON streaming**, tool calls, delays and errors.

- **No API keys, no token bills, no flaky network:** tests are fast and deterministic, locally and in CI.
- **Real wire format:** streams are sent chunk by chunk, so you test what your client actually parses.
- **Any language:** clients for Java, Kotlin, TypeScript and Python, and a plain HTTP admin API for everything else.
- **Failure paths:** stub HTTP errors, slow chunks, broken streams and dropped connections.
