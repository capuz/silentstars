---
repo: "ndom91/llama-dash"
name: "llama-dash"
description: "The operations layer for your local LLM stack"
readmeQualityOk: true
url: "https://github.com/ndom91/llama-dash"
homepage: "https://llama-dash.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["llama-cpp", "llama-swap", "llmops", "ai-gateway", "local-llm", "self-hosted"]
stars: 31
forks: 5
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-17T18:55:22Z"
lastCommitAt: "2026-12-15T09:57:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 51
maintainers: ["ndom91"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb973c0a5e4564cf7aaaa0fb1c03dc651ba13c9063c81df17f909b2c5af81636/ndom91/llama-dash"
fundingLinks: ["GITHUB:https://github.com/ndom91"]
---

llama-dash is a dashboard and API gateway for your self-hosted [llama-swap](https://github.com/mostlygeek/llama-swap) + llama.cpp stack. Manage models, inspect requests, and control client access from one place.

```text
OpenAI SDK / Claude Code / Continue / Open WebUI
                    │
                    ▼
              llama-dash :3000
      dashboard · auth · logs · routing · metrics
             │                     │
             ▼                     ▼
      llama-swap :8080         direct /v1 upstreams
  llama.cpp models · peers      OpenAI · Anthropic
```

## What it does

https://github.com/user-attachments/assets/6aea9bf3-704a-4654-b324-319c21de99d0
