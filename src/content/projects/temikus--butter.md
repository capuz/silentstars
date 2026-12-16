---
repo: "Temikus/butter"
name: "butter"
description: "A blazingly fast AI proxy gateway."
readmeQualityOk: true
url: "https://github.com/Temikus/butter"
homepage: "https://butterproxy.org/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["ai", "gateway", "gateway-services", "generative-ai", "guardrails", "llm", "llm-gateway", "load-balancing", "model-router", "token-management"]
stars: 16
forks: 3
openIssues: 14
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-18T20:57:20Z"
lastCommitAt: "2026-12-16T09:09:12Z"
lastReleaseAt: "2026-04-25T04:34:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 51
maintainers: ["renovate[bot]", "Temikus", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a27dcb0d0943e945aa8e092440ddc6957606dcb178c8a1c2df7efda7a5a4dd1d/Temikus/butter"
---

A blazingly fast AI proxy gateway written in Go. Butter sits between your application and AI providers, offering a unified OpenAI-compatible API with minimal latency overhead.

Inspired by [Bifrost](https://github.com/maximhq/bifrost), but with a focus on simplicity, extensibility via WASM plugins, and raw performance.

```
Your App ──▶ Butter ──▶ OpenAI / Anthropic / Bedrock / Gemini / Groq / Mistral / ...
                │
                ├── Unified OpenAI-compatible API
                ├── Automatic failover & retries
                ├── Weighted key rotation
                └── Plugin hooks (Go + WASM)
```
